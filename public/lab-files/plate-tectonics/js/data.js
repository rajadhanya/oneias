// Content for the Plate Tectonics Lab. Plate codes follow Bird (2003) PB2002.

export const MAJOR = ['PA','NA','SA','EU','AF','AN','IN','AU'];
export const MINOR = ['SO','NZ','CO','CA','AR','PS','JF','SC','SU','BU','OK','AM','YA','AT','AS','MA','TO','KE','NH','ON','RI','TI','BS','MS','BH'];

export const COLORS = {PA:'#3f8efc',NA:'#ff9f43',SA:'#2ecc71',EU:'#e84393',AF:'#f1c40f',SO:'#ff7f50',AN:'#a3e4ff',IN:'#ff5e57',AU:'#a66bd6',
NZ:'#00d2d3',CO:'#48dbfb',CA:'#1dd1a1',AR:'#feca57',PS:'#7b5cff',SU:'#ff6b81',JF:'#dfe6ee',SC:'#54a0ff',OK:'#10ac84',AM:'#ee5253',YA:'#ff9ff3',
BU:'#f368e0',ON:'#8395a7',MA:'#c56cf0',TO:'#ffb8b8',KE:'#7efff5',NH:'#ffda79',AT:'#ff793f',AS:'#34ace0',TI:'#ff5252',BS:'#33d9b2',MS:'#ffb142',BH:'#706fd3'};

// label anchor overrides (representative points can sit awkwardly)
export const LABEL_AT = {PA:[-8,-150],NA:[50,-100],SA:[-12,-58],EU:[55,75],AF:[8,18],AN:[-78,40],IN:[12,78],AU:[-24,134],SO:[-12,58],NZ:[-20,-92],
CO:[8,-96],CA:[15,-74],AR:[23,46],PS:[18,134],SU:[4,110],JF:[46,-128],SC:[-57,-50],OK:[55,150],AM:[45,122],YA:[28,113],BU:[12,94.5],AT:[39,33],AS:[37.5,24],MA:[16,145],TO:[-19,-174],KE:[-32,-178],NH:[-17,168],ON:[27,128],TI:[-9,126.5],BS:[-6,127],MS:[0,125.5],BH:[-1.5,133],RI:[20,-107],GP:[2,-101.5],EA:[-25,-113.5],JZ:[-33.5,-110.5],SW:[-58,-27],SL:[-62,-58],PM:[9,-82],ND:[6,-73],AP:[-17,-69],CL:[4,141],WL:[-7,148],SB:[-5,149],NB:[-2,147],SS:[-7.5,152],MN:[-3.4,150.5],MO:[-3.5,138],NI:[-17,-175.5],FT:[-15,-177.5],CR:[-19.5,174.5],BR:[-15.5,176]};

// [code, lat, lon, azimuth°, speed cm/yr] — rounded textbook values, direction in a hotspot frame
export const MOTION = [['PA',-5,-140,295,8],['PA',28,-168,300,8],['NA',45,-95,248,2],['SA',-12,-55,275,2.5],['EU',55,60,85,1],['AF',5,18,40,2],
['SO',-15,60,60,2.5],['IN',15,78,15,5],['AU',-25,133,25,7],['NZ',-20,-95,80,7],['CO',10,-96,40,8],['CA',15,-75,85,2],['AR',22,47,25,2.5],
['PS',20,136,300,6],['JF',46,-128,60,4],['SU',3,112,100,1],['AT',39,33,265,2],['AS',37,23.5,220,3],['YA',28,115,110,1],['AN',-80,40,120,1]];

// kind: v volcano, t trench, r ridge/rift, f transform fault, h hotspot, q earthquake, m mountains/landform, s sea/basin
export const KIND = {v:['Volcano','#ff7a3c'],t:['Trench','#ffd23f'],r:['Ridge / rift','#ff6b5b'],f:['Transform fault','#4fe3a0'],h:['Hotspot','#ff4fd8'],q:['Earthquake','#ffffff'],m:['Landform','#c792ff'],s:['Sea / basin','#8fd3ff']};
export const FEATURES = [
// trenches
['marT','t','Mariana Trench · Challenger Deep ~10.9 km',11.35,142.2,'Deepest point on Earth. Pacific plate sinks under the Mariana plate.'],
['tonT','t','Tonga Trench · Horizon Deep ~10.8 km',-23.3,-174.7,'Second-deepest trench; fastest convergence on Earth, about 24 cm/yr at its north end.'],
['kerT','t','Kermadec Trench',-32,-177,''],
['kurT','t','Kuril–Kamchatka Trench',46,155,'Pacific under Okhotsk. Source of the M8.8 Kamchatka quake, 29 July 2025.'],
['japT','t','Japan Trench',38.5,144,'Pacific under NE Japan. 2011 Tohoku M9.0 quake and tsunami.'],
['izuT','t','Izu–Bonin Trench',30,142.5,''],
['phT','t','Philippine Trench · ~10.5 km',10.5,127,'Philippine Sea plate dives west under the Philippines.'],
['manT','t','Manila Trench',17,119,'South China Sea floor dives east under Luzon.'],
['ryuT','t','Ryukyu Trench',25.5,127.5,''],
['nanT','t','Nankai Trough',32.5,135,'Philippine Sea plate under SW Japan; Japan’s feared next megaquake.'],
['sunT','t','Sunda (Java) Trench · ~7.2 km',-10.5,110,'Deepest point of the Indian Ocean.'],
['andT','t','Andaman Trench',10,92,'India–Australia dives under the Burma plate.'],
['prT','t','Puerto Rico Trench · ~8.4 km',19.7,-66.5,'Deepest point of the Atlantic.'],
['ssT','t','South Sandwich Trench',-57,-25,''],
['pcT','t','Peru–Chile (Atacama) Trench',-23,-71.5,'Nazca under South America; builds the Andes.'],
['maT','t','Middle America Trench',14,-94,'Cocos under North America and Caribbean.'],
['alT','t','Aleutian Trench',51,-170,''],
['casT','t','Cascadia subduction zone',45,-125.5,'Juan de Fuca under North America.'],
['helT','t','Hellenic Trench',35,23,'Africa under the Aegean plate.'],
['makT','t','Makran subduction',24.5,62,'Arabia under Eurasia; 1945 Makran tsunami.'],
['hikT','t','Hikurangi Trough',-40.5,178.5,''],
['nhT','t','New Hebrides (Vanuatu) Trench',-17,167,'Here the Australian plate dives under the Pacific side: polarity reversed from Tonga.'],
['laT','t','Lesser Antilles subduction',15.5,-59.5,'Atlantic floor under the Caribbean plate.'],
// ridges and rifts
['mar','r','Mid-Atlantic Ridge',30,-42,'Slow ridge, ~2.5 cm/yr. Splits Eurasia/Africa from the Americas.'],
['ice','r','Iceland (ridge + hotspot)',64.9,-18.5,'Ridge sits on a plume, so it rises above sea level.'],
['epr','r','East Pacific Rise',-15,-112,'Fast ridge, up to ~15 cm/yr.'],
['carl','r','Carlsberg Ridge',5,62,'India–Somalia spreading ridge.'],
['cir','r','Central Indian Ridge',-15,66,''],
['swir','r','SW Indian Ridge',-40,40,''],
['seir','r','SE Indian Ridge',-45,95,''],
['par','r','Pacific–Antarctic Ridge',-60,-150,''],
['gal','r','Galápagos Rift',2,-95,''],
['jfr','r','Juan de Fuca Ridge',46,-129.5,''],
['red','r','Red Sea (young ocean)',20,38.5,'Africa and Arabia pulling apart; new ocean floor since ~5 Ma.'],
['aden','r','Gulf of Aden',12.5,47,''],
['afar','r','Afar triple junction',11.5,41.5,'Red Sea, Gulf of Aden and East African Rift meet.'],
['ear','r','East African Rift (Gregory Rift)',0,36.5,'Continental rift: Nubia and Somalia separating.'],
['wrift','r','Western Rift · Lake Tanganyika',-6,29.5,'Rift lakes: Tanganyika is the second-deepest lake.'],
['baik','r','Baikal Rift',53.5,108,'Continental rift; Lake Baikal, deepest lake on Earth.'],
['okt','s','Okinawa Trough (back-arc)',27,126.5,''],
['ands','s','Andaman Sea (back-arc spreading)',10.5,95.5,''],
['soj','s','Sea of Japan (back-arc basin)',40,134,'Opened ~25–15 Ma, splitting Japan from Asia.'],
['gcal','r','Gulf of California',27,-111,'Baja California being torn off Mexico.'],
// transforms
['saf','f','San Andreas Fault',36,-120.7,'Pacific slides NW past North America.'],
['naf','f','North Anatolian Fault',40.7,33,'Izmit 1999 quake.'],
['eaf','f','East Anatolian Fault',37.7,38.5,'6 Feb 2023 M7.8 Türkiye–Syria quake.'],
['dst','f','Dead Sea Transform',31.5,35.5,'Arabia slides north past Sinai.'],
['alp','f','Alpine Fault',-43.5,170,'Pacific–Australia transform across New Zealand.'],
['sag','f','Sagaing Fault',21,96,'Burma–Sunda transform; 28 Mar 2025 M7.7 Myanmar quake.'],
['sum','f','Great Sumatran Fault',1,99.6,'Strike-slip fault that takes up the sideways part of oblique subduction.'],
['phf','f','Philippine Fault',13,123.5,'1990 Luzon M7.7.'],
['cham','f','Chaman Fault',31,66.4,'India–Eurasia transform on the west.'],
['cay','f','Cayman Trough',18.5,-80,'Pull-apart basin on the Caribbean–North America transform.'],
['elp','f','El Pilar–San Sebastián faults',10.6,-66,'24 Jun 2026 Venezuela M7.2 + M7.5 doublet.'],
['qcf','f','Queen Charlotte Fault',53,-133,''],
// hotspots
['haw','h','Hawaii hotspot',19.4,-155.3,'Kilauea: lava-fountaining record in 2025–26. Chain bends at ~47 Ma (Emperor seamounts).'],
['emp','h','Emperor–Hawaii bend',32,172,''],
['yel','h','Yellowstone hotspot',44.4,-110.7,''],
['reu','h','Réunion hotspot',-21.1,55.5,'India passed over it ~66 Ma: Deccan Traps.'],
['galh','h','Galápagos hotspot',-0.5,-91,''],
['ker','h','Kerguelen hotspot',-49.3,69.5,'Rajmahal Traps (~118 Ma) linked to it.'],
['can','h','Canary hotspot',28.3,-16.6,'La Palma (Tajogaite) eruption 2021.'],
['azo','h','Azores',38.5,-28,''],
['tdc','h','Tristan da Cunha',-37.1,-12.3,''],
['dec','m','Deccan Traps',19,75,'Flood basalt from the Réunion plume, ~66 Ma; black cotton soil.'],
// volcanoes
['krak','v','Krakatoa',-6.1,105.42,'1883 eruption; Anak Krakatau collapse tsunami 2018.'],
['tamb','v','Tambora',-8.25,118,'1815: largest eruption in recorded history; "year without a summer".'],
['toba','v','Toba',2.6,98.8,'Supervolcano, ~74,000 years ago.'],
['mera','v','Merapi',-7.54,110.45,'Java’s most active volcano.'],
['lewo','v','Lewotobi Laki-laki',-8.54,122.78,'Deadly eruption Nov 2024.'],
['ruan','v','Ruang',2.3,125.37,'Apr 2024 eruption.'],
['pina','v','Pinatubo',15.13,120.35,'1991: cooled the globe ~0.5 °C.'],
['mayo','v','Mayon',13.26,123.69,'Erupting since Jan 2026.'],
['kanl','v','Kanlaon',10.41,123.13,'Explosive eruptions Dec 2024 and Feb 2026.'],
['taal','v','Taal',14,120.99,''],
['fuji','v','Mt Fuji',35.36,138.73,''],
['saku','v','Sakurajima',31.58,130.66,''],
['barr','v','Barren Island',12.28,93.86,'India’s only active volcano; on the inner (volcanic) arc.'],
['narc','v','Narcondam',13.43,94.27,'Dormant; same inner arc as Barren.'],
['etna','v','Etna',37.75,14.99,''],
['vesu','v','Vesuvius',40.82,14.43,'Buried Pompeii, AD 79.'],
['strom','v','Stromboli',38.79,15.21,'"Lighthouse of the Mediterranean".'],
['sant','v','Santorini',36.4,25.4,'Earthquake swarm early 2025.'],
['kili','v','Kilimanjaro',-3.07,37.35,'Rift-shoulder volcano.'],
['nyir','v','Nyiragongo',-1.52,29.25,'Lava lake; erupted 2021.'],
['hayl','v','Hayli Gubbi',13.5,40.72,'First known eruption, 23 Nov 2025; ash drifted over north India.'],
['ertal','v','Erta Ale',13.6,40.67,''],
['msh','v','Mt St Helens',46.2,-122.18,'1980 lateral blast.'],
['popo','v','Popocatépetl',19.02,-98.62,''],
['coto','v','Cotopaxi',-0.68,-78.44,''],
['tung','v','Tungurahua',-1.47,-78.44,'UNESCO Global Geopark, 2025 (Prelims 2026).'],
['ojos','v','Ojos del Salado',-27.1,-68.54,'Highest active volcano.'],
['hung','v','Hunga Tonga–Hunga Haʻapai',-20.55,-175.39,'Jan 2022 blast; global pressure wave.'],
['eyja','v','Eyjafjallajökull',63.63,-19.62,'2010 ash closed European airspace.'],
['reyk','v','Reykjanes (Sundhnúkur)',63.88,-22.4,'Repeated fissure eruptions since 2023.'],
['ereb','v','Mt Erebus',-77.53,167.17,'Southernmost active volcano.'],
['pele','v','Mont Pelée',14.81,-61.17,'1902 destroyed St-Pierre.'],
['klyu','v','Klyuchevskoy',56.06,160.64,''],
['chik','v','Chikurachki',50.32,155.46,'Explosive eruption Sep 2026.'],
['ambr','v','Ambrym',-16.25,168.12,'New eruption Sep 2026.'],
['dama','v','Damavand',35.95,52.1,''],
// mountains & landforms
['him','m','Himalaya',28.6,84,'India–Eurasia collision since ~50 Ma.'],
['tib','m','Tibetan Plateau',33,88,'Thickened crust, ~70 km.'],
['igp','m','Indo-Gangetic plain (foreland basin)',26.8,80.9,'Sediment-filled trough in front of the Himalaya; Uttar Pradesh sits in it.'],
['alps','m','Alps',46.5,10,'Africa (Adria) against Europe.'],
['zag','m','Zagros',31,51,'Arabia against Eurasia; oil traps in folds.'],
['and','m','Andes',-15,-70,'Ocean–continent subduction.'],
['roc','m','Rockies',45,-112,''],
['atl','m','Atlas',31.5,-6,''],
['cauc','m','Caucasus',42.7,44,''],
['hk','m','Hindu Kush',35.5,70.5,'Deep quakes in a sinking slab.'],
['ural','m','Urals (old collision)',60,59.5,'Palaeozoic collision; no longer a plate boundary.'],
['app','m','Appalachians (old)',38,-80,''],
['arav','m','Aravalli (oldest fold, India)',25,73.8,''],
['ara','m','Arakan Yoma',19,94.5,''],
['tai','m','Taiwan (arc–continent collision)',23.7,121,''],
['tim','m','Timor (arc–continent collision)',-9,125.5,''],
['ng','m','New Guinea Highlands · Puncak Jaya',-4.08,137.16,''],
['ana','m','Andaman & Nicobar (outer arc)',11.6,92.7,'Uplifted accretionary prism, not volcanic.'],
['ment','m','Mentawai & Nias (outer arc)',-1.5,99.3,'Forearc islands made of scraped-off sediment.'],
['pan','m','Isthmus of Panama',9,-80,'Closed ~3 Ma by arc volcanism and uplift.'],
['jfs','s','Juan Fernandez / Easter microplates',-28,-112,''],
// earthquakes
['q04','q','2004 Sumatra–Andaman M9.1',3.3,95.85,'Indian Ocean tsunami; ~2.3 lakh dead.'],
['q11','q','2011 Tohoku M9.0',38.3,142.37,''],
['q60','q','1960 Valdivia M9.5 (largest ever)',-38.24,-73.05,''],
['q64','q','1964 Alaska M9.2',61,-147.6,''],
['q15','q','2015 Gorkha, Nepal M7.8',28.23,84.73,''],
['q23','q','2023 Türkiye–Syria M7.8',37.17,37.03,''],
['q25m','q','2025 Myanmar M7.7',22,95.92,''],
['q25k','q','2025 Kamchatka M8.8',52.5,160.3,''],
['q24n','q','2024 Noto, Japan M7.5',37.5,137.27,''],
['q24t','q','2024 Hualien, Taiwan M7.4',23.82,121.56,''],
['q25t','q','2025 Tibet (Dingri) M7.1',28.5,87.4,'Normal faulting: Tibet stretching east–west.'],
['q26m','q','2026 Molucca Sea M7.4',1.12,126.3,'2 Apr 2026 (local); small tsunami, up to ~0.75 m.'],
['q26v','q','2026 Venezuela M7.2 + M7.5',10.45,-68.51,'24 Jun 2026, Caribbean–South America strike-slip boundary.'],
['q26t','q','2026 Tonga M7.5 (238 km deep)',-18.7,-175.4,'24 Mar 2026; inside the sinking Pacific slab.'],
['q01','q','2001 Bhuj M7.7 (intraplate)',23.42,70.23,'Not on a plate boundary: old Kachchh rift reactivated.'],
['q93','q','1993 Latur M6.2 (intraplate)',18.07,76.45,''],
['q10','q','2010 Haiti M7.0',18.46,-72.53,''],
['q05','q','2005 Kashmir M7.6',34.49,73.63,'']
];

// curated plate notes
export const PLATE_NOTES = {
PA:{t:'Oceanic',m:'NW, ~7–10 cm/yr',n:`Largest plate (~103 million km²) and almost entirely ocean floor. It is the plate whose edges make most of the <b>Ring of Fire</b>: it sinks at the Aleutian, Kuril–Kamchatka, Japan, Izu–Bonin, Mariana and Tonga–Kermadec trenches. It is born at the East Pacific Rise and the Pacific–Antarctic Ridge, and slides past North America (San Andreas) and Australia (Alpine Fault). The Hawaii–Emperor chain is its track over a fixed plume.`,trap:`The Pacific plate is not the "Pacific Ocean": parts of the Pacific floor belong to the Nazca, Cocos, Juan de Fuca and Philippine Sea plates.`},
NA:{t:'Continental + oceanic',m:'WSW, ~2 cm/yr',n:`Carries North America, Greenland, the western half of the North Atlantic and even NE Siberia (its boundary with Eurasia runs through Iceland and up into Siberia). The Pacific and Juan de Fuca plates sink under its west coast (Alaska 1964 M9.2, Cascades), the Cocos plate under Mexico. The San Andreas transform is its boundary with the Pacific.`,trap:`Iceland straddles the boundary: its west is on the North American plate, its east on the Eurasian.`},
SA:{t:'Continental + oceanic',m:'W, ~2–3 cm/yr',n:`Moves west away from Africa along the Mid-Atlantic Ridge, and overrides the Nazca plate at the Peru–Chile Trench. That collision built the <b>Andes</b>, the longest continental range, with volcanoes like Cotopaxi and Tungurahua. Its north edge slides past the Caribbean plate (Venezuela, June 2026 M7.5 doublet).`,trap:`The Andes are fold mountains made by ocean–continent subduction, not by continent–continent collision.`},
EU:{t:'Mostly continental',m:'Slow, ~1 cm/yr E',n:`A huge, slow plate. On the west it is born at the Mid-Atlantic Ridge; on the south it meets Africa (Alps), Arabia (Zagros) and India (Himalaya). In PB2002, East and South-East Asia are split off as the Amur, Yangtze, Okhotsk and Sunda plates; in NCERT they are all "Eurasian".`,trap:`The Himalaya, Alps and Zagros are all on the Alpine–Himalayan belt, the world’s second great earthquake belt after the Ring of Fire.`},
AF:{t:'Continental + oceanic',m:'NE, ~2 cm/yr',n:`Called the Nubian plate when the Somali plate is split off. Ridges on three sides (Mid-Atlantic, SW Indian) make it almost surrounded by spreading. It pushes north into Europe: the Alps, Atlas, Etna, Vesuvius and the Hellenic arc (Santorini) are results. The East African Rift is tearing off the Somali plate.`,trap:`Because Africa is ringed by ridges, the Atlantic and Indian oceans are widening while the Mediterranean (a Tethys remnant) is closing.`},
SO:{t:'Continental + oceanic',m:'ENE, ~2–3 cm/yr',n:`Horn of Africa, East Africa east of the rift, Madagascar and the western Indian Ocean floor. It is separating from Nubia along the <b>East African Rift</b> at only a few mm/yr. Its ridges with India (Carlsberg) and Antarctica (SW Indian Ridge) are divergent.`,trap:`NCERT counts it within the African plate.`},
AN:{t:'Continental + oceanic',m:'Very slow',n:`Ringed almost completely by spreading ridges (Pacific–Antarctic, SE Indian, SW Indian, American–Antarctic), so it is growing in area. Subduction occurs only in small stretches (south Chile, South Shetland, South Sandwich).`,trap:`The Antarctic plate is bigger than the Antarctic continent: most of it is ocean floor.`},
IN:{t:'Continental + oceanic',m:'N, ~4–5 cm/yr',n:`Broke from Gondwana ~130 Ma, raced north (up to ~15–20 cm/yr), crossed the Réunion plume (<b>Deccan Traps</b>, ~66 Ma) and hit Asia ~50 Ma. The collision built the <b>Himalaya and Tibet</b> and is still squeezing them (Nepal 2015). On the east it sinks under the Burma plate (Andaman Trench, 2004 tsunami); on the west it slides past Eurasia on the Chaman Fault and past Arabia on the Owen fracture zone. The Indo-Gangetic plain, including all of Uttar Pradesh, is the foreland basin filled with Himalayan sediment.`,trap:`NCERT’s "Indo-Australian plate" is split here into India and Australia; the boundary between them is a broad diffuse zone in the central Indian Ocean.`},
AU:{t:'Continental + oceanic',m:'NNE, ~7 cm/yr',n:`The fastest-moving continental plate. Its north edge dives under the Sunda plate at the <b>Sunda–Java Trench</b>, building the volcanic islands of Sumatra, Java and the Lesser Sundas (Krakatoa, Merapi, Tambora). Further east its continental shelf has jammed into the Banda arc, lifting <b>Timor</b>, and into New Guinea (Puncak Jaya). In New Zealand it meets the Pacific along the Alpine Fault.`,trap:`Polarity flips across the SW Pacific: the Pacific sinks under Australia at Tonga–Kermadec, but Australia sinks under the Pacific side at Vanuatu.`},
NZ:{t:'Oceanic',m:'E, ~6–7 cm/yr',n:`Named after the Nazca region of Peru. Born at the East Pacific Rise, it is consumed at the Peru–Chile Trench under South America. Its subduction makes the Andes, the Atacama Trench and the 1960 Valdivia M9.5 quake, the largest ever recorded.`,trap:`Young and buoyant Nazca crust subducts at a shallow angle under Peru: that "flat slab" leaves a gap in volcanoes.`},
CO:{t:'Oceanic',m:'NE, ~7–8 cm/yr',n:`Small, fast plate off Central America. It sinks at the Middle America Trench under Mexico and the Caribbean plate, feeding the volcanoes of Central America (Popocatépetl, Fuego).`,trap:''},
CA:{t:'Oceanic + continental',m:'E, ~2 cm/yr',n:`Bounded by transforms on the north (Cayman Trough, Haiti 2010) and south (Venezuela 2026). On its east edge the Atlantic floor sinks under it to build the <b>Lesser Antilles</b> island arc (Mont Pelée, Montserrat). The Puerto Rico Trench is the Atlantic’s deepest point.`,trap:''},
AR:{t:'Continental',m:'NNE, ~2–3 cm/yr',n:`Pulled away from Africa, opening the <b>Red Sea</b> and Gulf of Aden; slides north past Sinai along the <b>Dead Sea Transform</b>; jams into Iran to raise the <b>Zagros</b>, whose folds trap much of the Gulf’s oil; and sinks under Iran at the Makran coast (1945 tsunami).`,trap:`The Red Sea is a young ocean, not a rift valley any more: it has true basaltic ocean floor in its axis.`},
PS:{t:'Oceanic',m:'NW, ~5–8 cm/yr',n:`An oceanic plate caught between subduction zones on almost all sides. The Pacific sinks under it (Izu–Bonin, Mariana); it sinks under Japan (Nankai Trough), the Ryukyus and the Philippines (Philippine Trench). Its Luzon arc is colliding with Asia to make <b>Taiwan</b>.`,trap:''},
SU:{t:'Continental',m:'ESE, ~1 cm/yr',n:`South-East Asia: Indochina, Malay Peninsula, Sumatra, Java, Borneo and the Sunda Shelf. The interior (Borneo) is quiet; the edges are not. Australia dives under it at the Sunda Trench, the Philippine Sea plate at the Philippine Trench, and the Molucca Sea plate on its east. Andaman Sea spreading and the Sagaing Fault separate it from the Burma plate.`,trap:`Borneo has almost no active volcanoes: it sits on the stable Sunda core, not on an arc.`},
BU:{t:'Continental microplate',m:'N with India, partly',n:`A sliver between India and Sunda. India sinks under it obliquely along the Arakan–Andaman Trench (the 2004 rupture ran 1,300 km along it). It carries the <b>Andaman & Nicobar Islands</b> (outer-arc ridge) and the inner volcanic arc of <b>Barren Island</b> and Narcondam. The Andaman Sea behind is a spreading back-arc; the Sagaing Fault (Myanmar 2025 M7.7) is its east edge.`,trap:`The Andaman & Nicobar Islands are not volcanic: they are uplifted sediment scraped off the sinking plate. Barren Island lies further east, on the volcanic arc.`},
OK:{t:'Continental + oceanic',m:'Slow',n:`Kamchatka, the Kurils, Sakhalin and NE Japan (Hokkaido, NE Honshu). The Pacific sinks under it at the Kuril–Kamchatka and Japan trenches: 2011 Tohoku M9.0, 2025 Kamchatka M8.8.`,trap:`Many textbooks put NE Japan on the North American plate; PB2002 calls that block Okhotsk.`},
AM:{t:'Continental',m:'ESE, slow',n:`NE China, Korea and SW Japan. Separated from Eurasia by the <b>Baikal Rift</b>. The Philippine Sea plate sinks under its Japanese edge at the Nankai Trough.`,trap:''},
YA:{t:'Continental',m:'ESE, ~1 cm/yr',n:`South China. Squeezed east as India pushes into Tibet (an "escape" block). Its east edge rifts at the Okinawa Trough and collides with the Luzon arc in Taiwan.`,trap:''},
AT:{t:'Continental',m:'W, ~2 cm/yr',n:`Türkiye. Squeezed west like a melon seed between Arabia and Eurasia, it slides on the <b>North Anatolian</b> (Izmit 1999) and <b>East Anatolian</b> (Feb 2023 M7.8) faults.`,trap:''},
AS:{t:'Continental',m:'SW, ~3 cm/yr',n:`Greece and the Aegean, stretching as Africa sinks under it at the Hellenic Trench. Volcanic arc: Santorini, Milos.`,trap:''},
MA:{t:'Oceanic',m:'—',n:`Behind the Mariana Trench. The Pacific sinks under it to the deepest point on Earth (Challenger Deep, ~10.9 km); behind the arc the Mariana Trough is a spreading back-arc basin.`,trap:''},
TO:{t:'Oceanic',m:'Fast',n:`Tonga arc. Convergence at the north Tonga Trench reaches ~24 cm/yr, the fastest on Earth. Hunga Tonga 2022; deep M7.5 quake inside the sinking slab on 24 Mar 2026.`,trap:''},
KE:{t:'Oceanic',m:'—',n:`Kermadec arc north of New Zealand; the Pacific sinks under it.`,trap:''},
NH:{t:'Oceanic',m:'—',n:`Vanuatu. Here Australia sinks under the arc: subduction polarity is the reverse of Tonga. Ambrym erupted in Sep 2026.`,trap:''},
ON:{t:'Oceanic + continental',m:'—',n:`Ryukyu arc. The Philippine Sea plate sinks under it at the Ryukyu Trench; behind it the Okinawa Trough is a young back-arc rift.`,trap:''},
JF:{t:'Oceanic',m:'ENE, ~4 cm/yr',n:`A remnant of the old Farallon plate. Born at the Juan de Fuca Ridge, it sinks under North America at Cascadia, feeding the Cascade volcanoes (Mt St Helens). Cascadia last broke in a ~M9 quake in 1700.`,trap:''},
SC:{t:'Oceanic',m:'E, slow',n:`Between South America and Antarctica. The Scotia arc links the Andes to the Antarctic Peninsula; the South Sandwich plate on its east is an island arc where the South American plate sinks.`,trap:''},
TI:{t:'Continental microplate',m:'—',n:`Timor. Australian continental crust has entered the trench and jammed the Banda arc: an arc–continent collision lifting coral terraces.`,trap:''},
BS:{t:'Oceanic',m:'—',n:`Banda Sea. The Banda arc curves ~180° around it, the tightest arc on Earth, wrapping around the Australian margin.`,trap:''},
MS:{t:'Oceanic',m:'—',n:`Molucca Sea: the best-known plate that is subducting on both sides at once, under the Sangihe arc to the west and the Halmahera arc to the east. The two arcs are now colliding. 2 Apr 2026 M7.4 quake.`,trap:''},
BH:{t:'Continental microplate',m:'—',n:`Bird’s Head of New Guinea, sheared between Pacific-side plates and Australia.`,trap:''},
RI:{t:'Oceanic',m:'—',n:`Tiny plate off Mexico, a broken-off piece of the Cocos plate.`,trap:''}
};

// pair notes keyed "A-B" with codes sorted alphabetically
export const PAIR = {
'EU-NA':'Mid-Atlantic Ridge and Iceland: Atlantic widens ~2.5 cm/yr.',
'NA-PA':'San Andreas and Queen Charlotte transforms; Aleutian Trench (Pacific sinks: Aleutian arc, Alaska 1964 M9.2).',
'NZ-SA':'Peru–Chile Trench → Andes, Atacama, Cotopaxi; 1960 Valdivia M9.5.',
'AF-SA':'South Atlantic ridge: Africa and South America drift apart (matching coasts, Wegener).',
'AF-EU':'Collision and subduction in the Mediterranean → Alps, Atlas, Apennines, Etna, Vesuvius.',
'AF-AS':'Hellenic Trench: Africa sinks under the Aegean → Santorini, Crete.',
'AF-SO':'East African Rift: Kilimanjaro, rift lakes; future new ocean.',
'AF-AR':'Red Sea spreading: a young ocean.',
'AR-SO':'Gulf of Aden spreading ridge.',
'AR-EU':'Zagros collision and Makran subduction.',
'EU-IN':'Himalaya and Tibet (collision since ~50 Ma); Chaman Fault on the west.',
'BU-IN':'Arakan–Andaman subduction → Andaman & Nicobar outer arc; 2004 M9.1 tsunami.',
'BU-SU':'Andaman Sea back-arc spreading and the Sagaing Fault (Myanmar 2025 M7.7).',
'IN-SO':'Carlsberg Ridge (spreading).',
'AU-IN':'Diffuse boundary: why NCERT keeps one Indo-Australian plate.',
'AU-SU':'Sunda–Java Trench → Sumatra, Java, Lesser Sunda islands; Krakatoa, Merapi, Tambora; Toba.',
'AU-PA':'Alpine Fault (NZ) and Hikurangi subduction; Tonga–Kermadec via the small TO/KE plates.',
'AN-AU':'SE Indian Ridge.',
'AN-PA':'Pacific–Antarctic Ridge.',
'AF-AN':'SW Indian Ridge.',
'AN-SA':'South Chile subduction (Chile triple junction).',
'OK-PA':'Kuril–Kamchatka and Japan trenches → Kurils, NE Japan; 2011 Tohoku, 2025 Kamchatka M8.8.',
'AM-PS':'Nankai Trough → SW Japan; future megaquake risk.',
'MA-PA':'Mariana Trench → Challenger Deep; Mariana island arc.',
'PA-PS':'Izu–Bonin Trench → Izu–Bonin arc.',
'PS-SU':'Philippine Trench (PS sinks west) and Manila Trench (South China Sea sinks east under Luzon) → Philippine islands; Mayon, Pinatubo.',
'MS-SU':'Molucca Sea sinks west under the Sangihe arc.',
'BH-MS':'Molucca Sea sinks east under the Halmahera arc.',
'BS-TI':'Banda arc colliding with Australian crust → Timor uplift.',
'CO-NA':'Middle America Trench → Mexican volcanoes (Popocatépetl).',
'CA-CO':'Central American volcanic arc.',
'CA-NA':'Cayman Trough transform; Haiti 2010.',
'CA-SA':'Strike-slip boundary across Venezuela: Jun 2026 M7.2 + M7.5 doublet; Lesser Antilles arc at the east end.',
'JF-NA':'Cascadia → Cascade volcanoes (Mt St Helens).',
'JF-PA':'Juan de Fuca Ridge.',
'NZ-PA':'East Pacific Rise (fast spreading).',
'CO-PA':'East Pacific Rise.',
'CO-NZ':'Galápagos Rift.',
'KE-PA':'Kermadec Trench.',
'PA-TO':'Tonga Trench: fastest convergence on Earth; Hunga Tonga.',
'AU-NH':'Vanuatu Trench: Australia sinks (reverse polarity).',
'AM-EU':'Baikal Rift.',
'AT-EU':'North Anatolian Fault.',
'AR-AT':'East Anatolian Fault (Feb 2023 M7.8).',
'ON-PS':'Ryukyu Trench.',
'ON-YA':'Okinawa Trough back-arc rift.',
'PS-YA':'Taiwan collision.',
'SA-SC':'Scotia arc boundary (transform).',
'SA-SW':'South Sandwich Trench: South American plate sinks.'
};

// boundary class info
export const BCLASS = {OSR:['div','Oceanic spreading ridge'],CRB:['div','Continental rift'],SUB:['sub','Subduction zone'],OCB:['col','Oceanic convergence'],CCB:['col','Continental collision'],OTF:['tra','Oceanic transform'],CTF:['tra','Continental transform']};

// Guided tours. Each step: lat, lon, d (camera distance), f focus plates, m features, b boundary pairs, x text, r result
export const TOURS = [
{id:'world',name:'World tour: the major plates',sub:'Nine stops, about 2 minutes',steps:[
 {lat:10,lon:20,d:3.4,x:`The outer shell of the Earth, the <b>lithosphere</b> (crust plus the rigid top of the mantle, ~100 km thick), is broken into plates that ride on the softer <b>asthenosphere</b>. NCERT counts <b>7 major</b> plates; this model maps 52.`,r:`Almost every earthquake, volcano and young fold mountain sits on a coloured line.`},
 {lat:5,lon:-160,d:3.1,f:['PA'],m:['epr','haw','marT','saf'],x:`<b>Pacific plate</b>: the largest, almost all ocean floor, moving north-west at 7–10 cm/yr. It is made at the East Pacific Rise and destroyed in trenches all round its edge.`,r:`Its edges make the Ring of Fire; the Hawaii chain is its track over a plume.`},
 {lat:45,lon:-100,d:3.1,f:['NA'],m:['mar','saf','casT','yel','alT'],x:`<b>North American plate</b>: born at the Mid-Atlantic Ridge on its east, it overrides the Pacific and Juan de Fuca plates on its west.`,r:`Rockies, Cascade volcanoes, the San Andreas transform.`},
 {lat:-15,lon:-60,d:3.1,f:['SA','NZ'],m:['pcT','and','coto'],b:['NZ-SA'],x:`<b>South American plate</b> drifts west from Africa. Its leading edge overrides the oceanic <b>Nazca</b> plate.`,r:`Andes, Atacama Trench, volcanoes of Ecuador and Chile.`},
 {lat:45,lon:60,d:3.1,f:['EU','AM','YA','SU','OK'],m:['alps','him','zag','baik'],x:`<b>Eurasian plate</b>: big and slow. Its southern edge is the Alpine–Himalayan collision belt. PB2002 splits East Asia into the Amur, Yangtze, Okhotsk and Sunda plates.`,r:`Alps, Zagros, Himalaya — the second great earthquake belt.`},
 {lat:0,lon:25,d:3.1,f:['AF','SO'],m:['ear','afar','red','mar','swir'],x:`<b>African plate</b> (Nubia), with the <b>Somali plate</b> tearing away along the East African Rift. Ridges surround Africa on three sides.`,r:`Rift valleys, Kilimanjaro, the Red Sea opening.`},
 {lat:-5,lon:105,d:3.2,f:['IN','AU'],m:['him','sunT','andT','dec'],b:['EU-IN','AU-SU','BU-IN'],x:`<b>Indo-Australian plate</b> (here India and Australia). India hit Asia ~50 Ma; Australia’s northern edge sinks under Indonesia.`,r:`Himalaya, Tibet, the Sunda arc, the 2004 tsunami.`},
 {lat:-80,lon:60,d:3.2,f:['AN'],m:['par','seir','swir'],x:`<b>Antarctic plate</b>: ringed by spreading ridges almost everywhere, so it is growing.`,r:`Very few volcanoes (Erebus) and few large quakes.`},
 {lat:10,lon:-120,d:3.6,f:['NZ','CO','CA','AR','PS','JF','SC'],m:[],x:`The <b>minor plates</b> NCERT names: Nazca, Cocos, Caribbean, Arabian, Philippine Sea, Juan de Fuca, Scotia (and Fuji–Turkish/Anatolian, Caroline). Small plates are often where the action is most intense.`,r:`Next: open a complex-zone tour to see them up close.`}
]},
{id:'indo',name:'Indonesia and the Sunda arc',sub:'Why 17,000 islands? Nine stops',steps:[
 {lat:-3,lon:115,d:2.0,f:['SU','AU'],m:['sunT'],b:['AU-SU'],x:`Indonesia sits where the <b>Australian plate</b> (moving NNE ~7 cm/yr) meets the <b>Sunda plate</b>, with the Pacific and Philippine Sea plates closing from the east. Over 5,000 km of trench wrap the archipelago.`,r:`Three kinds of islands: volcanic arcs, uplifted sediment ridges, and continental blocks.`},
 {lat:3,lon:108,d:1.8,f:['SU'],m:['toba'],x:`The <b>Sunda core</b>: Borneo, the Malay Peninsula and the shallow Sunda Shelf. This is stable continental crust; in the Ice Age it was dry land (Sundaland).`,r:`Borneo and Bangka/Belitung are continental islands with few volcanoes.`},
 {lat:0,lon:98,d:1.55,f:['SU','AU','IN','BU'],m:['sum','ment','toba','q04'],b:['AU-SU','BU-IN','AU-BU'],x:`Off <b>Sumatra</b> the Australian plate meets the trench at a slant (oblique subduction). The squeeze is split: thrusting at the trench, and sideways slip on the <b>Great Sumatran Fault</b> inland.`,r:`Mentawai and Nias are forearc islands of scraped-up sediment; Toba and the Barisan range are the volcanic arc. 2004 M9.1 ruptured here.`,sec:'sumatra'},
 {lat:-7.5,lon:108,d:1.55,f:['SU','AU'],m:['sunT','krak','mera'],b:['AU-SU'],x:`Off <b>Java</b> the plate hits head-on. Old, cold Indian Ocean floor sinks steeply, melting ~100 km down. The Java Trench is the deepest point of the Indian Ocean (~7.2 km).`,r:`A single line of volcanoes down Java: Krakatoa, Merapi, Semeru.`,sec:'oc'},
 {lat:-8.5,lon:120,d:1.55,f:['SU','AU','TI','BS'],m:['tamb','lewo'],x:`The <b>Lesser Sunda Islands</b> (Bali, Lombok, Sumbawa, Flores) continue the same volcanic arc eastward.`,r:`Tambora 1815, the largest eruption in recorded history; Lewotobi 2024.`},
 {lat:-7,lon:127,d:1.55,f:['TI','BS','AU'],m:['tim'],b:['BS-TI','AU-TI'],x:`At the <b>Banda arc</b> the trench has swallowed all the ocean in front of Australia. Thick, light continental crust cannot sink, so it jams into the arc: an <b>arc–continent collision</b>. The arc bends ~180° around the Banda Sea.`,r:`Timor is pushed up out of the sea; volcanoes behind it have gone quiet.`,sec:'banda'},
 {lat:1,lon:126.3,d:1.45,f:['MS','SU','BH'],m:['q26m','ruan'],b:['MS-SU','BH-MS'],x:`The <b>Molucca Sea plate</b> sinks on both sides at once: west under the Sangihe arc, east under the Halmahera arc, like an upside-down U. The two arcs are now crashing into each other.`,r:`Squeezed-up mélange islands (Talaud); the 2 Apr 2026 M7.4 quake and small tsunami.`,sec:'molucca'},
 {lat:-4,lon:137,d:1.6,f:['AU','BH','MO','PA','CL'],m:['ng'],x:`In <b>New Guinea</b> Australia’s northern edge collides with Pacific-side arcs.`,r:`Puncak Jaya (4,884 m), the highest peak between the Himalaya and the Andes.`},
 {lat:-2,lon:118,d:2.4,f:['SU','AU','PS','MS','BS','TI','BH'],m:['sunT','phT','krak','tamb','tim'],x:`<b>Why so many islands?</b> (1) volcanic island arcs above sinking slabs, (2) uplifted sediment from the trench (forearc islands), (3) pieces of continent and collided arcs, (4) a drowned continental shelf whose hills became islands when the sea rose after the Ice Age, and (5) coral reefs growing on all of them.`,r:`This is the answer frame for UPSC Mains 2014 Q18.`}
]},
{id:'phil',name:'The Philippines: squeezed from both sides',sub:'Six stops',steps:[
 {lat:12,lon:124,d:1.9,f:['PS','SU'],b:['PS-SU'],m:['phT','manT'],x:`The Philippines are a <b>mobile belt</b> trapped between two oppositely-dipping subduction zones.`,r:`Over 7,600 islands, about 25 active volcanoes.`},
 {lat:10,lon:127,d:1.55,f:['PS','SU'],m:['phT','mayo'],x:`East side: the <b>Philippine Sea plate</b> sinks west at the <b>Philippine Trench</b> (~10.5 km).`,r:`The eastern volcanic arc: Mayon, erupting again since January 2026.`},
 {lat:16,lon:119.5,d:1.55,f:['PS','SU'],m:['manT','pina'],x:`West side: the floor of the <b>South China Sea</b> sinks east at the <b>Manila Trench</b> under Luzon. In PB2002, Luzon belongs to the Philippine Sea plate.`,r:`The western Luzon arc: Pinatubo (1991).`,sec:'philippines'},
 {lat:13,lon:123.5,d:1.55,f:['PS','SU'],m:['phf','taal','kanl'],x:`Between the trenches, the sideways part of the squeeze is taken by the <b>Philippine Fault</b>, a 1,200 km strike-slip fault like the San Andreas.`,r:`1990 Luzon M7.7 quake; Kanlaon erupted Dec 2024 and Feb 2026.`},
 {lat:23.5,lon:121,d:1.6,f:['PS','YA','ON'],m:['tai','q24t'],b:['PS-YA'],x:`North: the Luzon arc runs into the edge of China. This <b>arc–continent collision</b> is building <b>Taiwan</b>, one of the fastest-rising mountain belts.`,r:`2024 Hualien M7.4.`},
 {lat:3,lon:126,d:1.7,f:['MS','SU','PS'],m:['q26m'],x:`South: the Philippine arcs merge into the Molucca Sea collision zone.`,r:`The islands are a collage: volcanic arcs, ophiolites (slices of ocean floor) and continental fragments glued together.`}
]},
{id:'japan',name:'Japan: four plates meet',sub:'Seven stops',steps:[
 {lat:37,lon:140,d:1.9,f:['PA','PS','OK','AM'],m:['japT','nanT','izuT'],x:`Japan stands where <b>four plates</b> meet: Pacific, Philippine Sea, Okhotsk (North American in many books) and Amur (Eurasian).`,r:`About a tenth of the world’s active volcanoes; ~20% of M6+ quakes.`},
 {lat:38.5,lon:143,d:1.5,f:['PA','OK'],m:['japT','q11'],b:['OK-PA'],x:`The old, cold <b>Pacific plate</b> sinks under NE Japan at the <b>Japan Trench</b>.`,r:`2011 Tohoku M9.0, the tsunami and the Fukushima disaster.`,sec:'japan'},
 {lat:33,lon:135,d:1.5,f:['PS','AM'],m:['nanT','saku'],b:['AM-PS'],x:`The younger <b>Philippine Sea plate</b> sinks under SW Japan at the <b>Nankai Trough</b>.`,r:`Japan’s planned-for next megaquake.`},
 {lat:34.5,lon:141,d:1.55,f:['PA','PS','OK'],m:['fuji','izuT'],x:`Off the Boso Peninsula three trenches meet: the only <b>trench–trench–trench triple junction</b> on Earth. Nearby the Izu arc pushes into Honshu.`,r:`Mt Fuji sits close to this junction.`},
 {lat:40,lon:134,d:1.7,f:['AM','OK'],m:['soj'],x:`The <b>Sea of Japan</b> is a <b>back-arc basin</b>: ~25–15 Ma, stretching behind the arc tore Japan off the Asian mainland and swung it out.`,r:`Japan became an island arc separated from Asia.`},
 {lat:48,lon:153,d:1.7,f:['PA','OK'],m:['kurT','q25k','chik','klyu'],b:['OK-PA'],x:`North: the <b>Kuril–Kamchatka</b> trench.`,r:`29 Jul 2025 M8.8 Kamchatka quake (Pacific-wide tsunami alerts); Chikurachki erupted Sep 2026.`},
 {lat:20,lon:143,d:1.8,f:['PA','MA','PS'],m:['marT','izuT'],b:['MA-PA','PA-PS'],x:`South: the Izu–Bonin–<b>Mariana</b> arc, where the oldest Pacific floor (~180 Ma) sinks almost vertically.`,r:`Challenger Deep ~10.9 km; Mariana Trough back-arc spreading.`,sec:'oo'}
]},
{id:'him',name:'Himalaya, Burma and Andaman',sub:'Eight stops, with the UP connection',steps:[
 {lat:28,lon:85,d:1.9,f:['IN','EU'],m:['him','tib'],b:['EU-IN'],x:`India hit Asia ~50 Ma and is still moving north ~4–5 cm/yr. Neither continent can sink, so the crust stacks up.`,r:`Himalaya, Karakoram, Tibetan Plateau (crust ~70 km thick).`,sec:'cc'},
 {lat:27,lon:81,d:1.6,f:['IN'],m:['igp','q15'],x:`In front of the mountains the Indian plate bends down under their weight. The trough fills with river sediment: the <b>Indo-Gangetic plain</b>, a <b>foreland basin</b>. Uttar Pradesh lies in it.`,r:`Deep alluvium amplifies shaking. Districts near the Nepal border and the Himalayan front are in seismic zone IV, most of UP in zone III. Nepal 2015 was felt across UP.`},
 {lat:31,lon:88,d:1.7,f:['EU'],m:['tib','q25t'],x:`Tibet is so high that it now spreads sideways: north–south rifts cut it.`,r:`Jan 2025 Dingri M7.1 was a normal-fault (stretching) quake.`},
 {lat:34,lon:70,d:1.7,f:['IN','EU'],m:['cham','hk','q05','makT'],x:`Western edge: India slides past Eurasia on the <b>Chaman Fault</b>; the Hindu Kush has a sinking slab with deep quakes; further south Arabia sinks at Makran.`,r:`Kashmir 2005; Afghanistan quakes (2023, 2025).`},
 {lat:28,lon:95,d:1.6,f:['IN','EU','BU'],m:['ara'],x:`Eastern edge: the Himalaya bends sharply at Namcha Barwa (the Brahmaputra’s U-turn) into the <b>Arakan Yoma</b> and the Indo-Burman ranges.`,r:`NE India: seismic zone V (Assam 1950, M8.6).`},
 {lat:21,lon:95,d:1.5,f:['BU','SU'],m:['sag','q25m'],b:['BU-SU'],x:`The <b>Sagaing Fault</b> lets the Burma plate slide north past Sunda.`,r:`28 Mar 2025 M7.7 Myanmar (Mandalay) quake.`},
 {lat:11,lon:93.5,d:1.45,f:['IN','BU','SU'],m:['andT','ana','barr','narc','ands'],b:['BU-IN','BU-SU'],x:`Andaman Sea section: trench → <b>Andaman & Nicobar Islands</b> (outer arc of scraped-up sediment) → <b>Barren Island</b> and Narcondam (inner volcanic arc) → <b>Andaman Sea</b> (back-arc spreading).`,r:`Barren Island: India’s only active volcano (Prelims 2018).`,sec:'sumatra'},
 {lat:5,lon:94,d:1.6,f:['IN','AU','BU','SU'],m:['q04'],x:`26 Dec 2004: a 1,300 km rupture from Sumatra to the Andamans, M9.1.`,r:`The Indian Ocean tsunami; India set up its tsunami early-warning centre (INCOIS, 2007).`}
]},
{id:'med',name:'Mediterranean and Middle East',sub:'Seven stops',steps:[
 {lat:38,lon:20,d:2.0,f:['AF','EU','AS','AT','AR'],m:['alps','helT'],x:`Africa is closing on Europe at ~1 cm/yr. The Mediterranean is what is left of the <b>Tethys Ocean</b>.`,r:`Alps, Apennines, Dinarides, Atlas.`},
 {lat:46,lon:10,d:1.6,f:['AF','EU'],m:['alps'],x:`The <b>Alps</b>: the Adriatic promontory of Africa pushes into Europe.`,r:`Young fold mountains with nappes (overturned folds).`},
 {lat:38.5,lon:15,d:1.5,f:['AF','EU'],m:['etna','vesu','strom'],x:`Under southern Italy a narrow slab of old Tethys floor sinks under the <b>Calabrian arc</b>.`,r:`Vesuvius, Etna, Stromboli.`},
 {lat:36,lon:24,d:1.5,f:['AF','AS'],m:['helT','sant'],b:['AF-AS'],x:`Africa sinks under the Aegean at the <b>Hellenic Trench</b>; the Aegean stretches above it.`,r:`Santorini caldera; early-2025 quake swarm.`},
 {lat:39,lon:35,d:1.6,f:['AT','AR','EU'],m:['naf','eaf','q23'],b:['AT-EU','AR-AT'],x:`Arabia pushes north; <b>Anatolia</b> escapes west between two big strike-slip faults.`,r:`6 Feb 2023 Türkiye–Syria M7.8 on the East Anatolian Fault.`},
 {lat:30,lon:36,d:1.6,f:['AR','AF'],m:['dst','red'],b:['AF-AR'],x:`Arabia slides north past Sinai along the <b>Dead Sea Transform</b>, while the Red Sea opens behind it.`,r:`Dead Sea: lowest land on Earth, in a pull-apart basin.`},
 {lat:29,lon:54,d:1.7,f:['AR','EU'],m:['zag','makT','dama'],b:['AR-EU'],x:`Arabia jams into Iran: the <b>Zagros</b> fold belt. Further east the Arabian sea floor sinks at <b>Makran</b>.`,r:`Folded anticlines that trap Gulf oil; 1945 Makran tsunami hit Mumbai coast.`}
]},
{id:'afr',name:'East Africa, Afar and the Red Sea',sub:'Five stops: a rift becoming an ocean',steps:[
 {lat:5,lon:38,d:2.0,f:['AF','SO','AR'],m:['ear','afar','red','aden'],x:`Here you can watch the life cycle of an ocean: a <b>continental rift</b> (East Africa) → a <b>young ocean</b> (Red Sea) → an <b>open ocean</b> (Gulf of Aden widening into the Indian Ocean).`,r:`Wilson cycle, stages 1–3.`,sec:'rift'},
 {lat:-2,lon:33,d:1.55,f:['AF','SO'],m:['ear','wrift','kili','nyir'],b:['AF-SO'],x:`The <b>East African Rift</b>: the crust stretches, blocks drop between normal faults (graben), magma rises.`,r:`Rift lakes (Tanganyika, Malawi), Kilimanjaro, Nyiragongo.`},
 {lat:12,lon:41,d:1.45,f:['AF','SO','AR'],m:['afar','hayl','ertal'],x:`<b>Afar</b>: three rifts meet over a mantle plume (triple junction).`,r:`Hayli Gubbi’s first known eruption, 23 Nov 2025, sent ash across north India.`},
 {lat:20,lon:38.5,d:1.55,f:['AF','AR'],m:['red'],b:['AF-AR'],x:`The <b>Red Sea</b> has real basaltic ocean floor in its middle: a new ocean ~5 million years old.`,r:`Hot brines and metal-rich muds on its floor.`},
 {lat:-5,lon:45,d:2.1,f:['SO'],m:['carl','cir','swir'],x:`In tens of millions of years the Somali plate may drift off with Somalia, Kenya, Tanzania and Madagascar.`,r:`A new ocean in East Africa.`}
]},
{id:'atl',name:'Atlantic: ridges, Iceland and arcs',sub:'Six stops',steps:[
 {lat:20,lon:-35,d:2.6,f:['NA','SA','EU','AF'],m:['mar','ice','azo','tdc'],x:`The <b>Mid-Atlantic Ridge</b>, 16,000 km long, runs down the middle of the ocean. It is a slow ridge (~2.5 cm/yr) with a deep central rift valley.`,r:`Ocean floor gets older and deeper away from it, with mirror-image magnetic stripes.`,sec:'ridge'},
 {lat:64.5,lon:-19,d:1.45,f:['NA','EU'],m:['ice','reyk','eyja'],x:`<b>Iceland</b> sits on the ridge and on a plume, so the ridge rises above the sea. You can stand in the rift (Þingvellir).`,r:`Reykjanes fissure eruptions since 2023.`},
 {lat:0,lon:-20,d:1.9,f:['SA','AF'],m:[],x:`<b>Transform faults</b> offset the ridge into segments. Only the part between ridge tips is an active plate boundary; beyond, the scars are fracture zones.`,r:`Equatorial Atlantic: long transforms (St Paul, Romanche).`,sec:'tf'},
 {lat:16,lon:-62,d:1.6,f:['CA','NA','SA'],m:['laT','pele','prT'],x:`On the Atlantic’s west side, old Atlantic floor sinks under the Caribbean plate: the <b>Lesser Antilles</b> island arc.`,r:`Mont Pelée 1902; La Soufrière (St Vincent) 2021.`},
 {lat:-57,lon:-35,d:1.8,f:['SC','SA','AN','SW'],m:['ssT'],x:`The <b>Scotia arc</b> links the Andes to the Antarctic Peninsula; South American floor sinks under the South Sandwich arc.`,r:`South Sandwich Trench, the deepest in the Southern Ocean.`},
 {lat:28,lon:-17,d:1.7,f:['AF'],m:['can','azo'],x:`Atlantic islands far from boundaries (Canaries, Cape Verde) are <b>hotspot</b> volcanoes.`,r:`La Palma 2021.`,sec:'hs'}
]},
{id:'rof',name:'Pacific Ring of Fire',sub:'Ten stops round the Circum-Pacific belt',steps:[
 {lat:5,lon:-170,d:3.6,f:['PA','NZ','CO','JF','PS'],m:[],x:`The <b>Circum-Pacific belt</b>: about 40,000 km of trenches, arcs and transforms round the Pacific. It holds ~75% of active volcanoes and ~80–90% of big quakes.`,r:`UPSC Mains 2020: "geophysical characteristics of the Circum-Pacific zone".`},
 {lat:-40,lon:175,d:1.8,f:['PA','AU'],m:['alp','hikT'],x:`New Zealand: subduction flips direction across a transform (Alpine Fault).`,r:`Southern Alps; Whakaari/White Island eruptions 2026.`},
 {lat:-22,lon:-176,d:1.7,f:['PA','TO','KE','AU'],m:['tonT','hung','q26t'],x:`Tonga–Kermadec: fastest convergence; deep quakes to ~700 km.`,r:`24 Mar 2026 M7.5 at 238 km depth.`},
 {lat:-3,lon:120,d:2.3,f:['SU','AU','PS','MS'],m:['sunT','phT'],x:`Indonesia and the Philippines: the most complex stretch.`,r:`See their own tours.`},
 {lat:36,lon:140,d:2.0,f:['PA','PS','OK','AM'],m:['japT','fuji'],x:`Japan: four plates.`,r:`Tohoku 2011, Noto 2024.`},
 {lat:52,lon:175,d:2.0,f:['PA','NA','OK'],m:['kurT','alT','q25k'],x:`Kuril–Kamchatka and the <b>Aleutian</b> arc.`,r:`Kamchatka 2025 M8.8.`},
 {lat:45,lon:-125,d:2.0,f:['PA','NA','JF'],m:['casT','saf','msh'],x:`West coast of North America: Cascadia subduction, then the <b>San Andreas transform</b> — a stretch of the ring without a trench.`,r:`Mt St Helens 1980.`},
 {lat:15,lon:-95,d:1.9,f:['CO','NA','CA'],m:['maT','popo'],x:`Middle America Trench: Cocos sinks.`,r:`Mexico and Central American volcanoes.`},
 {lat:-20,lon:-72,d:2.1,f:['NZ','SA'],m:['pcT','and','ojos','q60'],x:`Andes: ocean–continent subduction for 7,000 km.`,r:`Valdivia 1960, M9.5.`},
 {lat:-30,lon:-150,d:3.4,f:['PA'],m:['epr','par'],x:`Why a ring? The Pacific floor is made at ridges in the east and south and consumed at trenches on almost every other side.`,r:`Fold mountains, deep trenches, island arcs and volcanoes all line up along it.`}
]},
{id:'carib',name:'Caribbean and Central America',sub:'Five stops',steps:[
 {lat:15,lon:-75,d:2.0,f:['CA','NA','SA','CO'],m:['cay','laT','elp'],x:`The <b>Caribbean plate</b> moves east ~2 cm/yr relative to the Americas, with transforms on its north and south edges.`,r:`Two strike-slip belts, one island arc, one trench arc.`},
 {lat:14,lon:-91,d:1.6,f:['CO','CA','NA'],m:['maT','popo'],b:['CA-CO','CO-NA'],x:`Pacific side: the <b>Cocos plate</b> sinks at the Middle America Trench.`,r:`Central American volcanic arc.`},
 {lat:9,lon:-80,d:1.6,f:['CA','NZ','CO','SA','PM'],m:['pan'],x:`The <b>Isthmus of Panama</b> rose ~3 Ma from arc volcanism and uplift.`,r:`It joined the Americas and cut the Atlantic from the Pacific, reshaping ocean currents.`},
 {lat:18.5,lon:-73,d:1.6,f:['CA','NA'],m:['cay','q10','prT'],x:`North edge: the Cayman Trough pull-apart and the Enriquillo fault.`,r:`2010 Haiti M7.0.`},
 {lat:10.5,lon:-67,d:1.5,f:['CA','SA'],m:['elp','q26v'],b:['CA-SA'],x:`South edge: right-lateral faults run along Venezuela’s coast at ~2 cm/yr.`,r:`24 Jun 2026: M7.2 and M7.5 quakes 39 seconds apart near Caracas.`,sec:'tf'}
]},
{id:'nam',name:'North America’s west coast',sub:'Four stops',steps:[
 {lat:46,lon:-127,d:1.6,f:['JF','NA','PA'],m:['casT','jfr','msh'],b:['JF-NA','JF-PA'],x:`The small <b>Juan de Fuca plate</b> is born at its ridge and sinks at Cascadia a few hundred km later.`,r:`Cascade volcanoes; a ~M9 quake in 1700.`},
 {lat:36,lon:-121,d:1.55,f:['PA','NA'],m:['saf'],b:['NA-PA'],x:`The <b>San Andreas Fault</b>: Pacific slides NW past North America ~5 cm/yr.`,r:`San Francisco 1906 inspired the elastic-rebound theory.`,sec:'tf'},
 {lat:27,lon:-111,d:1.6,f:['PA','NA','RI'],m:['gcal'],x:`The <b>Gulf of California</b>: Baja California is being torn off Mexico by spreading and transforms.`,r:`A young, narrow sea like the Red Sea.`},
 {lat:44.4,lon:-110.7,d:1.8,f:['NA'],m:['yel'],x:`<b>Yellowstone</b>: a hotspot under a continent, far from any boundary.`,r:`Supervolcano calderas, geysers.`,sec:'hs'}
]},
{id:'swp',name:'Tonga, Vanuatu and New Zealand',sub:'Four stops',steps:[
 {lat:-20,lon:-178,d:1.9,f:['PA','TO','KE','AU','NH','NI','FT'],m:['tonT','nhT'],x:`A cluster of small plates between Australia and the Pacific.`,r:`Opposite-facing subduction zones on either side of Fiji.`},
 {lat:-21,lon:-175,d:1.5,f:['PA','TO'],m:['tonT','hung','q26t'],x:`<b>Tonga</b>: the Pacific sinks west; convergence up to ~24 cm/yr.`,r:`Hunga Tonga 2022; M7.5 deep quake 2026.`},
 {lat:-16.5,lon:168,d:1.5,f:['AU','NH'],m:['nhT','ambr'],x:`<b>Vanuatu</b>: the Australian plate sinks east — reverse polarity.`,r:`Ambrym 2026.`},
 {lat:-42,lon:173,d:1.6,f:['PA','AU'],m:['alp','hikT'],x:`<b>New Zealand</b>: Pacific under North Island (Hikurangi), Australia under the south-west (Puysegur), joined by the Alpine Fault.`,r:`Southern Alps rise ~1 cm/yr.`}
]}
];

// boundary-type quiz pairs for map practice: [pair, answer kind, place]
export const BQUIZ = [['NZ-SA','sub','off Peru–Chile'],['EU-NA','div','through Iceland'],['NA-PA','tra','in California'],['EU-IN','col','in the Himalaya'],['AF-SO','div','across East Africa'],
['AU-SU','sub','off Java and Sumatra'],['AR-AT','tra','in eastern Türkiye'],['MA-PA','sub','east of the Marianas'],['AF-AR','div','down the Red Sea'],['BU-SU','tra','through central Myanmar'],['JF-NA','sub','off Oregon–Washington'],['AU-PA','tra','across New Zealand’s South Island'],['OK-PA','sub','east of Japan'],['AM-EU','div','through Lake Baikal'],['CA-SA','tra','along Venezuela'],['AN-PA','div','in the South Pacific'],['AR-EU','col','in the Zagros'],['PS-SU','sub','east of the Philippines']];

// "what built this?" quiz: feature id -> options
export const FQUIZ = [
['him','India–Eurasia continental collision',['Pacific–Eurasia subduction','Africa–Eurasia collision','Hotspot volcanism']],
['ana','Indian plate sinking under the Burma plate (outer-arc ridge)',['Volcanic eruptions of the Réunion hotspot','Coral growth on a mid-ocean ridge','Collision of India and Sunda continents']],
['soj','Back-arc spreading behind the Japan arc',['A sunken continental rift of the Pacific','Transform faulting','Hotspot track']],
['tim','Australian continental crust jamming into the Banda arc',['Pacific plate subduction','Mid-ocean ridge uplift','Hotspot volcanism']],
['red','Divergence of Africa and Arabia',['Collision of Africa and Eurasia','Subduction of the Indian plate','Transform motion only']],
['tai','Luzon arc colliding with the China margin',['Pacific plate sinking under Asia','A hotspot','A continental rift']],
['dec','Réunion mantle plume under the Indian plate',['India–Eurasia collision','Subduction under the Western Ghats','Rifting of Arabia']],
['zag','Arabia–Eurasia collision',['India–Eurasia collision','Africa–Arabia divergence','Hotspot']],
['marT','Pacific plate sinking under the Mariana plate',['Philippine Sea plate sinking under Japan','Spreading of the Mariana Trough','Collision of Australia']],
['dst','Arabia sliding past Africa (Sinai)',['Arabia sinking under Africa','Africa–Eurasia collision','Opening of the Atlantic']],
['ice','Mid-Atlantic Ridge on top of a mantle plume',['Subduction of the Atlantic floor','Collision of Greenland and Norway','Transform fault']],
['pan','Arc volcanism and uplift where Cocos/Nazca meet the Caribbean',['Hotspot volcanism','Continental rifting','Glacial deposition']]
];

// Concept practice (written for this page, not PYQs)
export const PRACTICE = [
{q:`Consider the following statements:\n1. The Andaman and Nicobar Islands are a volcanic island arc.\n2. Barren Island lies on the inner (volcanic) arc east of the Andaman Islands.\n3. The Andaman Sea is a back-arc basin with active spreading.\nWhich of the statements given above is/are correct?`,o:['1 and 2 only','2 and 3 only','1 and 3 only','1, 2 and 3'],a:1,e:`The Andaman–Nicobar chain is an outer-arc ridge: sediments scraped off the sinking Indian plate and pushed up (non-volcanic). Barren and Narcondam form the inner volcanic arc. Behind them the Andaman Sea opens by back-arc spreading.`},
{q:`The Molucca Sea plate is unusual because it`,o:['is the fastest-moving plate','subducts beneath arcs on both its eastern and western sides','lies entirely on a mid-ocean ridge','is a continental microplate colliding with Australia'],a:1,e:`It sinks westward under the Sangihe arc and eastward under the Halmahera arc: a double (divergent-dip) subduction, an inverted U. The arcs above are now colliding.`},
{q:`Which one of the following is formed by an arc–continent collision?`,o:['Iceland','Timor','Hawaii','Sri Lanka'],a:1,e:`Australian continental crust entered the Banda trench and jammed against the arc, pushing up Timor. Taiwan is another example.`},
{q:`Consider the following statements about Japan:\n1. The Pacific plate subducts at the Japan Trench while the Philippine Sea plate subducts at the Nankai Trough.\n2. The Sea of Japan formed by back-arc spreading.\nWhich of the statements given above is/are correct?`,o:['1 only','2 only','Both 1 and 2','Neither 1 nor 2'],a:2,e:`Both correct. The Sea of Japan opened ~25–15 Ma as the arc pulled away from Asia.`},
{q:`The Great Sumatran Fault mainly accommodates`,o:['the trench-normal component of oblique subduction','the trench-parallel (strike-slip) component of oblique subduction','spreading of the Andaman Sea only','collision between India and Sunda'],a:1,e:`Off Sumatra the Australian plate approaches at a slant. The head-on part is taken at the trench; the sideways part by the strike-slip Sumatran Fault (slip partitioning).`},
{q:`Which pair of trenches faces in opposite directions on either side of the Philippines?`,o:['Philippine Trench and Manila Trench','Java Trench and Andaman Trench','Japan Trench and Nankai Trough','Mariana Trench and Izu–Bonin Trench'],a:0,e:`The Philippine Sea plate dips west at the Philippine Trench; South China Sea floor dips east at the Manila Trench. The Philippine Fault runs between them.`},
{q:`Why is there no oceanic trench along the Himalayan front today?`,o:['India is moving away from Eurasia','The oceanic Tethys crust was consumed and continental crust is too buoyant to sink','The boundary there is a transform fault','The Himalaya formed over a hotspot'],a:1,e:`After the Tethys floor was subducted, buoyant continental India could not sink. It underthrusts and the crust thickens, so there are mountains and a plateau but no trench or volcanic arc.`},
{q:`The Indo-Gangetic plain is best described as`,o:['a rift valley','a foreland basin filled with Himalayan sediment','a back-arc basin','an uplifted ocean floor'],a:1,e:`The Himalaya’s load bends the Indian plate down; rivers fill the trough. Uttar Pradesh lies in this foreland basin.`},
{q:`Consider the following:\n1. Mariana Trench\n2. Tonga Trench\n3. Philippine Trench\n4. Java (Sunda) Trench\nWhat is the correct order of maximum depth, deepest first?`,o:['1-2-3-4','1-3-2-4','2-1-3-4','1-2-4-3'],a:0,e:`Challenger Deep ~10.9 km, Horizon Deep (Tonga) ~10.8 km, Galathea Depth (Philippine) ~10.5 km, Java ~7.2 km.`},
{q:`Which of the following earthquakes did NOT occur on a plate boundary?`,o:['Gorkha 2015','Bhuj 2001','Tohoku 2011','Türkiye–Syria 2023'],a:1,e:`Bhuj (M7.7) was intraplate: an old rift fault in Kachchh, far from the plate edge, was reactivated by India’s northward push.`},
{q:`Iceland lies above sea level mainly because`,o:['it is a continental fragment','a mantle plume sits beneath the Mid-Atlantic Ridge','it is an island arc','glacial rebound lifted the ridge'],a:1,e:`Extra magma from the Iceland plume thickens the crust so much that the ridge rises above sea level.`},
{q:`Subduction polarity reverses between the Tonga and Vanuatu (New Hebrides) arcs. Which plate subducts at Vanuatu?`,o:['Pacific','Australian','Philippine Sea','Nazca'],a:1,e:`At Tonga the Pacific sinks westward; at Vanuatu the Australian plate sinks eastward under the arc.`}
];

// PYQs (UPSC). Prelims and Mains wording from the OneIAS depth maps.
export const PYQ_PRE = [
{y:2025,n:25,q:`Which of the following are the evidences of the phenomenon of continental drift?\nI. The belt of ancient rocks from Brazil coast matches with those from Western Africa.\nII. The gold deposits of Ghana are derived from the Brazil plateau when the two continents lay side by side.\nIII. The Gondwana system of sediments from India is known to have its counterparts in six different landmasses of the Southern Hemisphere.\nSelect the correct answer using the code given below.`,o:['I and III only','I and II only','I, II and III','II and III only'],a:2,e:`All three are NCERT (Class XI, Fundamentals of Physical Geography, ch. 4) evidences: matching ancient rocks (Jigsaw fit, ~2,000 million-year rock belts of Brazil and W Africa), placer gold in Ghana with no source rock in Ghana (source lies in Brazil), and Gondwana sediments with counterparts in six southern landmasses. Others: tillite, Glossopteris and Mesosaurus fossils.`,w:`Static NCERT line. UPSC lifted the evidence list almost word for word from NCERT — read NCERT chapters line by line.`},
{y:2018,n:57,q:`Consider the following statements:\n1. The Earth's magnetic field has reversed every few hundred thousand years.\n2. When the Earth was created more than 4000 million years ago, there was 54% oxygen and no carbon dioxide.\n3. When living organisms originated, they modified the early atmosphere of the Earth.\nWhich of the statements given above is/are correct?`,o:['1 only','2 and 3 only','1 and 3 only','1, 2 and 3'],a:2,e:`Reversals recorded in the symmetric magnetic stripes either side of ridges (watch them form in the ridge section) are the proof of sea-floor spreading. The early atmosphere had almost no free oxygen; photosynthesis added it.`,w:`Asked as studies on the weakening geomagnetic field and the South Atlantic Anomaly were in the news (2018). Pattern: paleomagnetism links to sea-floor spreading.`},
{y:2018,n:85,q:`Consider the following statements:\n1. The Barren Island volcano is an active volcano located in the Indian territory.\n2. Barren Island lies about 140 km east of Great Nicobar.\n3. The last time the Barren Island volcano erupted was in 1991 and it has remained inactive since then.\nWhich of the statements given above is/are correct?`,o:['1 only','2 and 3','3 only','1 and 3'],a:0,e:`Barren Island is India’s only active volcano, ~138 km north-east of Port Blair (not near Great Nicobar). It has erupted repeatedly since 1991 (2005, 2017 and later).`,w:`Triggered by reports of renewed eruptions in 2017. It sits on the inner volcanic arc above the sinking Indian plate — see the Himalaya–Andaman tour.`},
{y:2024,n:3,q:`Consider the following:\n1. Pyroclastic debris\n2. Ash and dust\n3. Nitrogen compounds\n4. Sulphur compounds\nHow many of the above are products of volcanic eruptions?`,o:['Only one','Only two','Only three','All four'],a:3,e:`Eruptions emit pyroclasts, ash and dust, and gases including water vapour, CO₂, sulphur compounds (SO₂, H₂S) and nitrogen compounds.`,w:`Volcanic eruptions in the news through 2022–24 (Hunga Tonga, Reykjanes, Ruang). Pattern: "how many" format on basic volcanology.`},
{y:2024,n:10,q:`Consider the following information :\n(Region — Name of the mountain range — Type of mountain)\n1. Central Asia — Vosges — Fold mountain\n2. Europe — Alps — Block mountain\n3. North America — Appalachians — Fold mountain\n4. South America — Andes — Fold mountain\nIn how many of the above rows is the given information correctly matched?`,o:['Only one','Only two','Only three','All four'],a:1,e:`Vosges are in Europe and are block mountains (horst); Alps are fold mountains. Appalachians (old fold) and Andes (young fold, ocean–continent convergence) are correct.`,w:`Static. UPSC tests mountain type against the plate setting that made it: collision/subduction → fold; rifting → block.`},
{y:2026,n:31,q:`Tungurahua Volcano, which was declared a Global Geopark by UNESCO in 2025, is situated in which one among the following countries ?`,o:['Ecuador','Peru','Bolivia','Colombia'],a:0,e:`Tungurahua is in the Ecuadorian Andes, an arc volcano above the Nazca plate sinking under South America.`,w:`Current affairs: UNESCO Global Geopark designation in 2025. Pattern: "in-news place → locate it" — learn the arc volcanoes by plate pair.`},
{y:2026,n:34,q:`Which of the following geographical features or phenomena is/are associated with the Peninsular Block of India ?\n1. Submergence of parts of the western coast due to tectonic activity\n2. Presence of residual mountain ranges such as the Veliconda hills and Mahendragiri hills\n3. Deep, V-shaped river valleys formed by fast-flowing rivers\nSelect the answer using the code given below :`,o:['1 only','1 and 2','2 and 3','3 only'],a:1,e:`The Peninsula is an old, stable block: residual (relict) hills, broad shallow valleys, and a faulted western margin partly submerged. Deep V-shaped valleys belong to the young, rising Himalaya.`,w:`Static NCERT (India: Physical Environment, ch. 2). Pattern: contrast Himalaya (young, tectonically active) with the Peninsula (old, stable).`},
{y:2013,n:35,q:`Consider the following :\n1. Electromagnetic radiation\n2. Geothermal energy\n3. Gravitational force\n4. Plate movements\n5. Rotation of the earth\n6. Revolution of the earth\nWhich of the above are responsible for bringing dynamic changes on the surface of the earth?`,o:['1, 2, 3 and 4 only','1, 3, 5 and 6 only','2, 4, 5 and 6 only','1, 2, 3, 4, 5 and 6'],a:3,e:`Endogenic forces (geothermal energy, plate movements) and exogenic forces (solar radiation, gravity) plus rotation and revolution (winds, currents, tides, seasons) all reshape the surface.`,w:`Static concept on endogenic vs exogenic forces.`},
{y:2013,n:38,q:`The Narmada river flows to the west, while most other large peninsular rivers flow to the east. Why?\n1. It occupies a linear rift valley.\n2. It flows between the Vindhyas and the Satpuras.\n3. The land slopes to the west from Central India.\nSelect the correct answer using the codes given below.`,o:['1 only','2 and 3','1 and 3','None'],a:0,e:`The Narmada (and Tapi) follow rift valleys (graben) formed by faulting; that structural control, not the general slope, explains the westward flow.`,w:`Static. A rift is a divergent structure — compare with the East African Rift section.`},
{y:2017,n:98,q:`Which of the following is geographically closest to Great Nicobar?`,o:['Sumatra','Borneo','Java','Sri Lanka'],a:0,e:`Indira Point on Great Nicobar is ~150 km from Sumatra (Aceh), across the Grand Channel. Both lie on the same Sunda–Andaman arc system.`,w:`Map-location pattern; Great Nicobar later came into the news for its development project.`},
{y:2025,n:22,q:`Consider the following countries :\nI. Bolivia\nII. Brazil\nIII. Colombia\nIV. Ecuador\nV. Paraguay\nVI. Venezuela Andes mountains pass through how many of the above countries?`,o:['Only two','Only three','Only four','Only five'],a:2,e:`The Andes cross Venezuela, Colombia, Ecuador, Peru, Bolivia, Chile and Argentina. From the list: Bolivia, Colombia, Ecuador, Venezuela = four. Brazil and Paraguay lie east of the range.`,w:`Static map question built on a plate-boundary range.`},
{y:2023,n:65,q:`Consider the following statements:\n1. In a seismograph, P waves are recorded earlier than S waves.\n2. In P waves, the individual particles vibrate to and fro in the direction of wave propagation whereas in S waves, the particles vibrate up and down at right angles to the direction of wave propagation.\nWhich of the statements given above is/are correct?`,o:['1 only','2 only','Both 1 and 2','Neither 1 nor 2'],a:2,e:`P waves are faster (longitudinal), S waves slower (transverse) and cannot pass through liquids — the evidence for the liquid outer core.`,w:`The Feb 2023 Türkiye–Syria quake was in the news months before the exam.`}
];

export const PYQ_MAINS = [
{y:2014,n:18,m:10,q:`Explain the formation of thousands of islands in Indonesian and Philippines archipelagos.`,a:`<p><b>Intro.</b> Indonesia (~17,000 islands) and the Philippines (~7,600) lie at the junction of the Australian, Sunda (Eurasian), Philippine Sea and Pacific plates — the most complex convergent zone on Earth.</p>
<h5>How the islands formed</h5><ul>
<li><b>Volcanic island arcs:</b> Australian plate subducts under Sunda at the Sunda–Java Trench → melting at ~100 km → Sumatra, Java, Bali–Flores arc (Krakatoa, Tambora). In the Philippines, the Philippine Sea plate sinks west (Philippine Trench, Mayon) and the South China Sea sinks east (Manila Trench, Pinatubo).</li>
<li><b>Forearc / outer-arc islands:</b> sediments scraped off the sinking plate pile into an accretionary prism that rises above sea — Nias, Mentawai (and Andaman–Nicobar further north).</li>
<li><b>Collision islands:</b> Australian continental crust jammed into the Banda arc → Timor uplifted; Molucca Sea plate subducts on both sides → colliding Sangihe and Halmahera arcs; New Guinea highlands.</li>
<li><b>Accreted terranes:</b> the Philippine Mobile Belt is a collage of arcs, ophiolites and continental slivers welded together; the Philippine Fault slices it.</li>
<li><b>Continental-shelf islands:</b> Borneo, Bangka, Belitung are hills of the drowned Sunda Shelf, isolated when sea level rose ~120 m after the last glaciation.</li>
<li><b>Coral islands and reefs</b> grow on all of these in warm, shallow seas (Coral Triangle).</li></ul>
<p><b>Diagram:</b> a cross-section trench → forearc island → volcanic arc → back-arc; and a sketch map with trenches and arrows.</p>
<p><b>Conclusion.</b> Plate convergence, aided by sea-level change and reef growth, explains the archipelagos; the same processes make them hazard-prone (2004 tsunami, 2026 Molucca Sea quake), so disaster resilience is integral to their development.</p>`},
{y:2020,n:4,m:10,q:`Discuss the geophysical characteristics of Circum-Pacific Zone.`,a:`<p><b>Intro.</b> The Circum-Pacific zone ("Ring of Fire") is a ~40,000 km horseshoe of convergent and transform boundaries around the Pacific Ocean.</p>
<h5>Characteristics</h5><ul>
<li><b>Plate setting:</b> Pacific, Nazca, Cocos, Juan de Fuca and Philippine Sea plates subduct under surrounding plates; transforms at San Andreas and the Alpine Fault.</li>
<li><b>Volcanism:</b> ~75% of active volcanoes; explosive andesitic arcs (Fuji, Pinatubo, St Helens, Cotopaxi).</li>
<li><b>Seismicity:</b> ~80–90% of big quakes; Benioff zones down to ~700 km; largest events (Chile 1960 M9.5, Alaska 1964, Tohoku 2011, Kamchatka 2025 M8.8).</li>
<li><b>Deep trenches:</b> Mariana (~10.9 km), Tonga, Kuril, Peru–Chile.</li>
<li><b>Young fold mountains and island arcs:</b> Andes, Rockies; Japan, Philippines, Aleutians.</li>
<li><b>Tsunami generation</b> and high geothermal gradients (geothermal energy in NZ, Philippines).</li></ul>
<p><b>Diagram:</b> outline Pacific map with trenches and arcs.</p>
<p><b>Conclusion.</b> The zone is both a hazard belt and a resource belt (minerals, geothermal); Pacific-wide warning systems and building codes are essential.</p>`},
{y:2014,n:17,m:10,q:`Why are the world's fold mountain systems located along the margins of continents? Bring out the association between the…`,a:`<p><b>Intro.</b> Fold mountains form where plates converge, and convergent boundaries lie mostly along continental margins.</p>
<h5>Why on margins</h5><ul>
<li>Ocean–continent subduction crumples the continental edge and its sediments: Andes, Rockies.</li>
<li>Continent–continent collision closes oceans (geosynclines) and squeezes their sediments: Himalaya, Alps from the Tethys.</li>
<li>Sediment thickest along margins (continental shelves, geosynclines) — the raw material for folding.</li></ul>
<h5>Association with earthquakes and volcanoes</h5><ul>
<li>The same plate boundaries produce quakes (Benioff zone, thrust faults) and volcanoes (melting of the sinking slab) — Circum-Pacific and Alpine–Himalayan belts.</li>
<li>Collision zones (Himalaya) have big quakes but few volcanoes, because no oceanic slab is melting.</li></ul>
<p><b>Diagram:</b> world map with fold belts, quake belts and volcanoes overlapping.</p>
<p><b>Conclusion.</b> The coincidence of the three is the strongest evidence for plate tectonics.</p>`},
{y:2013,n:19,m:10,q:`(a) What do you understand by the theory of 'continental drift'? Discuss the prominent evidences in its support. (b) …`,a:`<p><b>Intro.</b> Alfred Wegener (1912) proposed that all continents formed one supercontinent, <b>Pangaea</b>, surrounded by <b>Panthalassa</b>, which split ~200 Ma into Laurasia and Gondwanaland and drifted to present positions.</p>
<h5>Evidence</h5><ul>
<li><b>Jigsaw fit</b> of South America and Africa (best at the 1,000-fathom line, Bullard 1964).</li>
<li><b>Matching rocks</b> of the same age on both sides of the Atlantic (Brazil–West Africa belts).</li>
<li><b>Tillite</b> (glacial deposits) in India, Africa, South America, Antarctica, Australia — Gondwana glaciation.</li>
<li><b>Placer gold</b> in Ghana with its source rock in Brazil.</li>
<li><b>Fossils:</b> Glossopteris flora; Mesosaurus (freshwater reptile) in South Africa and Brazil; lemurs in India, Madagascar, Africa.</li></ul>
<p><b>Limitation:</b> Wegener’s forces (pole-fleeing, tidal) were too weak; later sea-floor spreading and paleomagnetism supplied the mechanism.</p>
<p><b>Conclusion.</b> Continental drift evolved into plate tectonics, today’s unifying theory of Earth’s surface.</p>`},
{y:2018,n:6,m:10,q:`Define mantle plume and explain its role in plate tectonics.`,a:`<p><b>Definition.</b> A mantle plume is a narrow column of hot, buoyant rock rising from deep in the mantle (possibly the core–mantle boundary) that melts near the surface to form a <b>hotspot</b>.</p>
<h5>Role</h5><ul>
<li><b>Hotspot tracks record plate motion:</b> the Hawaii–Emperor chain shows the Pacific plate’s direction and its change ~47 Ma; Réunion–Chagos–Maldives–Lakshadweep track shows India’s path.</li>
<li><b>Flood basalts:</b> plume heads produce LIPs — Deccan Traps (Réunion, ~66 Ma), Rajmahal Traps (Kerguelen).</li>
<li><b>Continental break-up:</b> plumes weaken lithosphere and start rifts — Afar triple junction, opening of the Red Sea; Gondwana break-up.</li>
<li><b>Ridge interaction:</b> Iceland rises above sea because the plume feeds the Mid-Atlantic Ridge.</li>
<li><b>Mantle convection:</b> plumes are the upwelling limbs; with slab pull and ridge push they drive the system.</li></ul>
<p><b>Diagram:</b> plate moving over a fixed plume with an age-progressive island chain.</p>
<p><b>Conclusion.</b> Plumes explain intraplate volcanism that plate-boundary theory alone cannot, and give a fixed reference frame to measure absolute plate motion.</p>`},
{y:2025,n:16,m:15,q:`Discuss how the changes in shape and sizes of continents and ocean basins of the planet take place due to tectonic…`,a:`<p><b>Intro.</b> The map of the Earth is not fixed: continents and oceans change shape through the <b>Wilson cycle</b> of rifting, spreading, subduction and collision driven by plate tectonics.</p>
<h5>Ocean basins grow and shrink</h5><ul>
<li><b>Birth:</b> continental rift (East African Rift) → narrow sea (Red Sea, Gulf of California) → wide ocean (Atlantic widens ~2.5 cm/yr at the Mid-Atlantic Ridge).</li>
<li><b>Death:</b> subduction consumes ocean floor — the Pacific shrinks (Ring of Fire); the Mediterranean is a closing remnant of the Tethys.</li></ul>
<h5>Continents change shape and size</h5><ul>
<li><b>Collision adds and thickens:</b> India joined Asia → Himalaya and Tibet; Arabia → Zagros.</li>
<li><b>Accretion:</b> island arcs and terranes welded on (Japan, Philippines, western North America, Timor).</li>
<li><b>Splitting:</b> rifting splits continents (Arabia from Africa; future Somali plate).</li>
<li><b>New crust:</b> arc magmatism adds continental crust (Andes, Japan).</li>
<li><b>Sea-level and isostasy:</b> tectonic uplift/subsidence changes coastlines (submerged western coast of India; Sunda Shelf).</li></ul>
<h5>Evidence</h5><p>Fit of continents, sea-floor age symmetry, magnetic stripes, GPS rates, hotspot tracks.</p>
<p><b>Diagram:</b> Wilson cycle panels.</p>
<p><b>Conclusion.</b> Over 200 Myr, Pangaea split into today’s continents; in ~250 Myr they may rejoin (Pangaea Proxima). Tectonics thus continuously redraws the planet’s geography.</p>`},
{y:2021,n:14,m:15,q:`Briefly mention the alignment of major mountain ranges of the world and explain their …`,a:`<p><b>Intro.</b> Major ranges follow plate boundaries: the Circum-Pacific belt (N–S along the Americas) and the Alpine–Himalayan belt (E–W across Eurasia).</p>
<h5>Alignment</h5><ul><li>N–S: Rockies, Andes (ocean–continent subduction).</li><li>E–W: Alps, Caucasus, Zagros, Himalaya (collision).</li><li>Old ranges: Appalachians, Urals, Aravallis (ancient collisions).</li></ul>
<h5>Impact on local weather</h5><ul>
<li><b>Barrier to winds:</b> Himalaya block cold Central Asian air and trap the monsoon → heavy rain on the south, rain-shadow Tibet.</li>
<li><b>Orographic rain and rain shadow:</b> Western Ghats; Andes — wet Chilean south vs Patagonian desert; Atacama.</li>
<li><b>Local winds:</b> Chinook (Rockies), Foehn (Alps), Zonda (Andes).</li>
<li><b>N–S ranges in the Americas</b> let polar and tropical air sweep along (tornado alley, cold waves).</li>
<li><b>Altitudinal zonation</b> of temperature and vegetation.</li></ul>
<p><b>Conclusion.</b> Tectonics sets the ranges; the ranges set regional weather.</p>`},
{y:2025,n:7,m:10,q:`What are Tsunamis? How and where are they formed? What are their consequences? Explain with examples.`,a:`<p><b>Definition.</b> Tsunamis are long-wavelength sea waves caused by sudden displacement of a large volume of water; in deep ocean they travel ~700–800 km/h with small height, and rise sharply in shallow water.</p>
<h5>How</h5><ul><li>Megathrust earthquakes at subduction zones lift the sea floor (2004 Sumatra–Andaman M9.1; 2011 Tohoku).</li><li>Volcanic eruptions/collapse (Krakatoa 1883, Anak Krakatau 2018, Hunga Tonga 2022).</li><li>Submarine landslides; rarely meteorite impact.</li></ul>
<h5>Where</h5><p>Mostly the Ring of Fire and the Sunda arc; also Makran (1945), Hellenic arc, Cascadia.</p>
<h5>Consequences</h5><ul><li>Loss of life (~2.3 lakh in 2004), coastal flooding, salinisation of farmland, destruction of ports and mangroves; nuclear hazard (Fukushima).</li></ul>
<p><b>India:</b> INCOIS Tsunami Early Warning Centre (2007); mangroves and coastal shelter belts as natural buffers.</p>
<p><b>Conclusion.</b> Early warning, coastal zoning and ecosystem buffers reduce risk.</p>`},
{y:2021,n:7,m:10,q:`Mention the global occurrence of volcanic eruptions in 2021 and their impact on regional environment.`,a:`<p><b>Intro.</b> 2021 saw eruptions on every kind of tectonic setting.</p><ul>
<li><b>Subduction arcs:</b> La Soufrière, St Vincent (Apr) — ash, water supply cut, evacuations; Semeru, Java (Dec) — pyroclastic flows, deaths; Taal, Philippines (Jul) — SO₂ smog.</li>
<li><b>Rift:</b> Nyiragongo, DR Congo (May) — lava flows into Goma, displacement.</li>
<li><b>Ridge/hotspot:</b> Fagradalsfjall, Iceland (Mar) — effusive, tourism; Cumbre Vieja/Tajogaite, La Palma (Sep–Dec) — buried ~3,000 buildings, farmland, new land.</li>
<li>Also Etna paroxysms; Hunga Tonga began Dec 2021.</li></ul>
<h5>Regional impact</h5><ul><li>Air quality (SO₂, vog), acid rain, aviation disruption, soil fertility in the long run, loss of forests and farmland, new coastal land.</li></ul>
<p><b>Conclusion.</b> Monitoring and hazard zoning reduce losses.</p>`},
{y:2021,n:8,m:0,g:'GS-III',q:`Discuss India’s vulnerability to earthquake-related hazards. Give examples, including salient features…`,a:`<p><b>Intro.</b> ~59% of India’s land is prone to moderate to severe quakes because the Indian plate is pushing into Eurasia at ~4–5 cm/yr.</p><ul>
<li><b>Zones (BIS):</b> Zone V — NE, J&K, Himachal, Uttarakhand, Kachchh, Andaman & Nicobar; Zone IV — Delhi, UP’s Terai and Himalayan-front districts, north Bihar; Zone III — much of UP and peninsula.</li>
<li><b>Examples:</b> Assam 1950 M8.6; Uttarkashi 1991; Latur 1993 (intraplate); Bhuj 2001 (intraplate, rift); Sikkim 2011; Nepal 2015 effects in Bihar–UP.</li>
<li><b>Vulnerability:</b> dense alluvium of the Indo-Gangetic plain amplifies shaking; non-engineered buildings; urban density.</li></ul>
<p><b>Conclusion.</b> NDMA guidelines, BIS codes, retrofitting and awareness are the answer.</p>`},
{y:2017,n:18,m:0,g:'GS-III',q:`On December 2004, the tsunami wreaked havoc on 14 countries, including India. Discuss the factors…`,a:`<p><b>Intro.</b> The 26 Dec 2004 M9.1 Sumatra–Andaman quake ruptured ~1,300 km of the Indian–Burma plate boundary.</p><ul>
<li><b>Factors:</b> no Indian Ocean warning system; low awareness; flat coasts; loss of mangroves and dunes; dense coastal settlement; holiday timing.</li>
<li><b>Lessons and response:</b> INCOIS warning centre (2007); NDMA tsunami guidelines; mangrove belts; coastal zoning (CRZ); drills.</li></ul>
<p><b>Conclusion.</b> Combine early warning with ecosystem buffers and community preparedness.</p>`},
{y:2015,n:16,m:0,g:'GS-III',q:`The frequency of earthquakes appears to have increased in the Indian subcontinent…`,a:`<p><b>Intro.</b> Increased reporting reflects better seismic networks and dense settlement as much as more quakes; the driving force is India–Eurasia convergence.</p><ul>
<li><b>Causes:</b> Himalayan thrusts (MBT, MCT, HFT) storing strain; seismic gaps (central Himalaya); intraplate faults (Kachchh, Koyna).</li>
<li><b>Preparedness:</b> NDMA guidelines, BIS 1893 codes, microzonation of cities, retrofitting lifeline buildings, early-warning pilots (Uttarakhand), drills.</li></ul>
<p><b>Conclusion.</b> Shift from relief to a culture of prevention.</p>`}
];
