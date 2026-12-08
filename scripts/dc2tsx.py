#!/usr/bin/env python3
"""Convert a OneIAS design screen (design/*.dc.html) into a Next.js page component.

Usage: python3 scripts/dc2tsx.py design/Drill.dc.html app/prelims/drill/page.tsx

The design files use: {{path}} holes, <sc-for list= as=>, <sc-if value=>, <dc-import name=...>,
inline style strings, and a `class Component extends DCLogic { renderVals() {...} }` script.
DCLogic has the same API as React.Component (props/state/setState/lifecycle), so the class is kept
as-is and a render() is generated from the markup.
"""
import json, re, sys
from html.parser import HTMLParser

ROUTES = {
    'Main.dc.html': '/', 'Dashboard.dc.html': '/desk', 'Progress.dc.html': '/progress',
    'PYQMaps.dc.html': '/pyq-maps', 'Tests.dc.html': '/prelims/test-centre', 'Drill.dc.html': '/prelims/drill',
    'PrelimsMistakes.dc.html': '/prelims/mistakes', 'MapPractice.dc.html': '/prelims/map-practice',
    'AnswerLab.dc.html': '/mains/answer-lab', 'Decoder.dc.html': '/mains/decoder', 'ErrorBook.dc.html': '/mains/error-book',
    'Revision.dc.html': '/revision', 'PlateLab.dc.html': '/prelims/plate-tectonics', 'Library.dc.html': '/library', 'Community.dc.html': '/community',
}
VOID = {'input', 'img', 'br', 'hr', 'meta', 'link', 'source'}
SVG_KEEP = {'viewBox', 'preserveAspectRatio'}


def camel(s):
    return re.sub(r'-([a-z])', lambda m: m.group(1).upper(), s)


def style_obj(css):
    out = []
    for decl in css.split(';'):
        if ':' not in decl:
            continue
        k, val = decl.split(':', 1)
        k, val = k.strip(), val.strip()
        if not k:
            continue
        key = k if k.startswith('--') else camel(k)
        if key == 'fontFamily' and val in ("'Space Grotesk'", 'Space Grotesk'):
            val = "'Space Grotesk', Inter, sans-serif"
        out.append(f'{json.dumps(key)}: {json.dumps(val)}')
    return '{' + ', '.join(out) + '}'


HOLE = re.compile(r'\{\{\s*([^}]+?)\s*\}\}')


class Conv(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out = []
        self.scope = []          # loop variable names in scope
        self.stack = []          # closing strings
        self.inside = False      # inside <x-dc>
        self.skip = 0            # inside <helmet>
        self.helmet_css = []
        self.imports = set()

    def expr(self, path):
        path = path.strip()
        if re.fullmatch(r'-?\d+(\.\d+)?|true|false|null', path):
            return path
        if path == '$index':
            return 'index'
        head = path.split('.')[0]
        if head in self.scope:
            return path
        return 'v.' + path

    def attr_val(self, val):
        holes = HOLE.findall(val)
        if not holes:
            return json.dumps(val)
        m = HOLE.fullmatch(val.strip())
        if m:
            return '{' + self.expr(m.group(1)) + '}'
        tpl = HOLE.sub(lambda mm: '${' + self.expr(mm.group(1)) + '}', val.replace('`', '\\`'))
        return '{`' + tpl + '`}'

    def text(self, data):
        parts = []
        pos = 0
        for m in HOLE.finditer(data):
            parts.append(self.lit(data[pos:m.start()]))
            parts.append('{' + self.expr(m.group(1)) + '}')
            pos = m.end()
        parts.append(self.lit(data[pos:]))
        return ''.join(parts)

    @staticmethod
    def lit(s):
        return s.replace('{', "{'{'}").replace('}', "{'}'}").replace('<', '&lt;').replace('>', '&gt;')

    def handle_starttag(self, tag, attrs, selfclose=False):
        if tag == 'x-dc':
            self.inside = True
            return
        if not self.inside:
            return
        if tag == 'helmet':
            self.skip += 1
            return
        if self.skip:
            if tag == 'style':
                self._in_style = True
            return
        a = dict(attrs)
        if tag == 'sc-for':
            var = a.get('as', 'item')
            lst = self.attr_val(a['list'])[1:-1]
            self.out.append('{(' + lst + ' || []).map((' + var + ', index) => (<React.Fragment key={index}>')
            self.scope.append(var)
            self.stack.append(('sc-for', '</React.Fragment>))}'))
            return
        if tag == 'sc-if':
            cond = self.attr_val(a['value'])[1:-1]
            self.out.append('{(' + cond + ') ? (<>')
            self.stack.append(('sc-if', '</>) : null}'))
            return
        if tag == 'dc-import':
            raw = self.get_starttag_text() or ''
            case = {n.lower(): n for n in re.findall(r'\s([A-Za-z_:][-A-Za-z0-9_:.]*)\s*=', raw)}
            a = {case.get(k, k): v for k, v in a.items()}
            name = a.pop('name')
            a.pop('hint-size', None)
            self.imports.add(name)
            props = ' '.join(f'{camel(k)}={self.attr_val(v)}' for k, v in a.items())
            self.out.append(f'<{name} {props} />')
            self.stack.append(('dc-import', ''))
            return
        parts = [tag]
        # html.parser lowercases attribute names; recover the original casing from the raw tag text
        raw = self.get_starttag_text() or ''
        case = {n.lower(): n for n in re.findall(r'\s([A-Za-z_:][-A-Za-z0-9_:.]*)\s*=', raw)}
        attrs = [(case.get(k, k), val) for k, val in attrs]
        for k, val in attrs:
            if val is None:
                val = ''
            if k == 'class':
                k = 'className'
            elif k == 'for':
                k = 'htmlFor'
            elif k.startswith('aria-') or k.startswith('data-'):
                pass
            elif k in SVG_KEEP:
                pass
            elif '-' in k:
                k = camel(k)
            if k == 'href':
                val = re.sub(r'(?:\.\/)?([A-Za-z]+\.dc\.html)', lambda m: ROUTES.get(m.group(1), m.group(1)), val)
            if k == 'style' and not HOLE.fullmatch(val.strip()):
                parts.append(f'style={{{style_obj(val)}}}')
            elif k in ('checked', 'disabled') and not HOLE.search(val):
                parts.append(k)
            else:
                parts.append(f'{k}={self.attr_val(val)}')
        if tag in VOID or selfclose:
            self.out.append('<' + ' '.join(parts) + ' />')
        else:
            self.out.append('<' + ' '.join(parts) + '>')
            self.stack.append((tag, f'</{tag}>'))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs, selfclose=True)

    def handle_endtag(self, tag):
        if tag == 'x-dc':
            self.inside = False
            return
        if not self.inside:
            return
        if tag == 'helmet':
            self.skip -= 1
            return
        if self.skip:
            if tag == 'style':
                self._in_style = False
            return
        if tag in VOID:
            return
        while self.stack:
            t, close = self.stack.pop()
            if t == 'sc-for':
                self.scope.pop()
            self.out.append(close)
            if t == tag:
                break

    def handle_data(self, data):
        if not self.inside:
            return
        if self.skip:
            if getattr(self, '_in_style', False):
                self.helmet_css.append(data)
            return
        self.out.append(self.text(data))

    def handle_comment(self, data):
        pass


def convert(src_path, dst_path, comp_name):
    src = open(src_path, encoding='utf8').read()
    for k, r in ROUTES.items():
        src = src.replace("'" + k + "'", "'" + r + "'")
    c = Conv()
    c.feed(src)
    jsx = ''.join(c.out).strip()
    m = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', src, re.S)
    script = m.group(1) if m else 'class Component extends DCLogic { renderVals() { return {}; } }'
    script = script.replace('class Component extends DCLogic', 'class Logic extends React.Component')
    imports = ''.join(f"import {n} from '@/components/{n}';\n" for n in sorted(c.imports))
    out = (
        "// @ts-nocheck\n'use client';\n"
        "// Generated from " + src_path + " by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.\n"
        "import React from 'react';\n" + imports + "\n" + script.strip() + "\n\n"
        "Logic.prototype.render = function () {\n  const v = this.renderVals();\n  return (\n" + jsx + "\n  );\n};\n\n"
        f"export default function {comp_name}(props) {{\n  return <Logic {{...props}} />;\n}}\n"
    )
    open(dst_path, 'w', encoding='utf8').write(out)
    return ''.join(c.helmet_css)


if __name__ == '__main__':
    css = convert(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else 'Page')
    if len(sys.argv) > 4:
        open(sys.argv[4], 'w').write(css)
