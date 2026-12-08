#!/bin/sh
# Regenerate pages from design/*.dc.html (only run for screens you redesign on the canvas)
set -e
c() { mkdir -p "$(dirname "$2")"; python3 scripts/dc2tsx.py "design/$1" "$2" "$3"; }
c Sidebar.dc.html components/Sidebar.tsx Sidebar
c Main.dc.html app/page.tsx HomePage
c Dashboard.dc.html app/desk/page.tsx DeskPage
c Progress.dc.html app/progress/page.tsx ProgressPage
c PYQMaps.dc.html app/pyq-maps/page.tsx PyqMapsPage
c Tests.dc.html app/prelims/test-centre/page.tsx TestCentrePage
c Drill.dc.html app/prelims/drill/page.tsx DrillPage
c PrelimsMistakes.dc.html app/prelims/mistakes/page.tsx PrelimsMistakesPage
c MapPractice.dc.html app/prelims/map-practice/page.tsx MapPracticePage
c AnswerLab.dc.html app/mains/answer-lab/page.tsx AnswerLabPage
c Decoder.dc.html app/mains/decoder/page.tsx DecoderPage
c ErrorBook.dc.html app/mains/error-book/page.tsx ErrorBookPage
c Revision.dc.html app/revision/page.tsx RevisionPage
c Library.dc.html app/library/page.tsx LibraryPage
c Community.dc.html app/community/page.tsx CommunityPage
c PlateLab.dc.html app/prelims/plate-tectonics/page.tsx PlateTectonicsPage
