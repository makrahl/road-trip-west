/* =========================================================
   Road Trip West – data (characters, vocabulary, maps, timeline, games)
   ========================================================= */
const CH={
  you:{n:'You',e:'🧑',c:'#3567a8'},
  laura:{n:'Laura',e:'👧',c:'#c4532f'},
  nick:{n:'Nick',e:'👦',c:'#1f7a80'},
  jane:{n:'Aunt Jane',e:'👩',c:'#7b5aa6'},
  joe:{n:'Uncle Joe',e:'🧔',c:'#5f8a55'}
};

/* ---------- vocabulary (st = station number) ---------- */
const VOCAB=[
 {id:'located',st:1,en:'to be located',de:'sich befinden, gelegen sein',def:'to be in a particular place',gap:'Cody ___ in the northwest of Wyoming.',ans:'is located',o:['is founded','is known','is entered']},
 {id:'reservation',st:1,en:'reservation',de:'Reservat (Gebiet für amerikanische Ureinwohner/innen)',def:'an area of land that the government gave to a Native American nation',gap:'Many Native Americans live on a ___ today.',ans:'reservation',o:['territory','colony','frontier']},
 {id:'century',st:1,en:'century',de:'Jahrhundert',def:'a period of 100 years',gap:'In the 19th ___, many settlers travelled west.',ans:'century',o:['decade','region','colony']},
 {id:'enter',st:1,en:'to enter',de:'betreten, (herein)kommen',def:'to go or come into a place',gap:'John Colter was one of the first Europeans to ___ the region.',ans:'enter',o:['found','remain','seek']},
 {id:'region',st:1,en:'region',de:'Region, Gegend',def:'a part of a country or of the world',gap:'Yellowstone is a beautiful ___ with lots of geysers.',ans:'region',o:['century','trail','figure']},
 {id:'geyser',st:1,en:'geyser',de:'Geysir',def:'a hole in the ground that shoots hot water and steam into the air',gap:'The ___ shot hot water high into the air.',ans:'geyser',o:['plain','trail','harvest']},
 {id:'seek',st:1,en:'to seek (sought, sought)',de:'suchen',def:'to look for',gap:'Many settlers ___ a better life in the West.',ans:'sought',o:['founded','entered','remained']},
 {id:'glorious',st:1,en:'glorious',de:'prachtvoll, herrlich',def:'very beautiful or wonderful',gap:'Colter told ___ stories about the hot springs.',ans:'glorious',o:['critical','poor','known']},
 {id:'plains',st:1,en:'plain(s)',de:'Ebene, Flachland',def:'a large area of flat land',gap:'The settlers crossed the wide, flat ___ of Wyoming.',ans:'plains',o:['trails','geysers','regions']},
 {id:'trail',st:1,en:'trail',de:'Weg, Pfad, Spur',def:'a path or route that you follow to get somewhere',gap:'The settlers followed the Oregon ___ to the west.',ans:'Trail',o:['Plain','Frontier','Colony']},
 {id:'known',st:1,en:'known',de:'bekannt',def:'famous; many people know about it',gap:'This land is ___ as the Wind River Reservation.',ans:'known',o:['located','founded','reminded']},
 {id:'colonel',st:1,en:'colonel',de:'Oberst',def:'a high officer in the army',gap:'The town is named after ___ William F. Cody.',ans:'Colonel',o:['Hunter','Settler','Figure']},
 {id:'imagination',st:1,en:'imagination',de:'Fantasie, Vorstellungskraft',def:'the ability to create pictures and ideas in your mind',gap:'The shows presented the Wild West of people’s ___.',ans:'imagination',o:['entertainment','heritage','treatment']},
 {id:'hunter',st:1,en:'hunter',de:'Jäger/in',def:'a person who kills wild animals for food or sport',gap:'Buffalo Bill worked as a buffalo ___ before he became a showman.',ans:'hunter',o:['colonel','settler','farmer']},
 {id:'found',st:1,en:'to found',de:'gründen',def:'to start a town, a company or an organisation',gap:'Buffalo Bill ___ the town of Cody in 1896.',ans:'founded',o:['entered','sought','remained']},
 {id:'remain',st:1,en:'to remain',de:'(übrig) bleiben',def:'to stay; to continue to be',gap:'Buffalo Bill ___ a well-known figure today.',ans:'remains',o:['founds','enters','reminds']},
 {id:'figure',st:1,en:'figure',de:'Gestalt, Figur, Persönlichkeit',def:'an important or famous person',gap:'Buffalo Bill is a famous ___ in American history.',ans:'figure',o:['imagination','crime','region']},
 {id:'critical',st:1,en:'critical (of)',de:'kritisch',def:'saying what is bad or wrong about somebody or something',gap:'Today many people are ___ of Buffalo Bill’s shows.',ans:'critical',o:['glorious','known','poor']},
 {id:'turnin',st:1,en:'to turn into',de:'(ver)wandeln in',def:'to change into something different',gap:'His shows ___ real crimes into entertainment.',ans:'turned',o:['entered','sought','founded']},
 {id:'crime',st:1,en:'crime',de:'Verbrechen',def:'something that is against the law',gap:'Stealing a car is a ___.',ans:'crime',o:['disease','heritage','prayer']},
 {id:'commit',st:1,en:'to commit (a crime)',de:'(ein Verbrechen) begehen',def:'to do something bad or illegal',gap:'Many crimes were ___ against Native Americans.',ans:'committed',o:['established','reminded','influenced']},
 {id:'entertainment',st:1,en:'entertainment',de:'Unterhaltung',def:'films, shows, games etc. that people enjoy',gap:'The Wild West shows were popular ___.',ans:'entertainment',o:['treatment','violence','despair']},
 {id:'heritage',st:3,en:'heritage',de:'Erbe, Kulturerbe',def:'the history, traditions and culture of a group of people',gap:'November is National Native American ___ Month.',ans:'Heritage',o:['Territory','Treatment','Government']},
 {id:'territory',st:3,en:'territory',de:'Gebiet, Territorium',def:'an area of land that belongs to a group or a country',gap:'In 1850, Native American ___ was much smaller than before.',ans:'territory',o:['heritage','community','government']},
 {id:'by',st:4,en:'by (+ date)',de:'bis (spätestens)',def:'not later than',gap:'___ 1733, the English had established 13 colonies.',ans:'By',o:['Since','For','During']},
 {id:'influence',st:4,en:'to influence',de:'beeinflussen',def:'to have an effect on somebody or something',gap:'European settlers ___ the history of the US a lot.',ans:'influenced',o:['reminded','entered','sought']},
 {id:'disease',st:4,en:'disease',de:'Krankheit',def:'an illness',gap:'The settlers brought ___ like smallpox with them.',ans:'diseases',o:['crimes','prayers','harvests']},
 {id:'inaddition',st:4,en:'in addition (to)',de:'zusätzlich (zu), außerdem',def:'also; as an extra point',gap:'___, the settlers took more and more land.',ans:'In addition',o:['As far as','Rather than','Instead of']},
 {id:'community',st:4,en:'community',de:'Gemeinde, Gemeinschaft',def:'a group of people who live together or share something',gap:'The settlers took land away from Native American ___.',ans:'communities',o:['governments','colonies','centuries']},
 {id:'violence',st:4,en:'violence',de:'Gewalt',def:'using force to hurt people',gap:'They often took the land by ___.',ans:'violence',o:['treatment','entertainment','quality']},
 {id:'consequence',st:4,en:'as a consequence',de:'folglich, daher',def:'because of this; as a result',gap:'They lost their land. ___, they had to move.',ans:'As a consequence',o:['Rather than','As far as I know','Instead of']},
 {id:'force',st:4,en:'to force',de:'zwingen',def:'to make somebody do something they don’t want to do',gap:'The government ___ them to move west of the Mississippi.',ans:'forced',o:['reminded','influenced','established']},
 {id:'government',st:4,en:'government',de:'Regierung',def:'the group of people who make decisions for a country',gap:'The US ___ established the reservation system.',ans:'government',o:['community','colony','heritage']},
 {id:'leavebehind',st:4,en:'to leave sb/sth behind (left, left)',de:'jdn/etw zurücklassen',def:'to go away and not take somebody or something with you',gap:'The Cherokee had to ___ their homes.',ans:'leave behind',o:['turn into','seek','remind']},
 {id:'grow',st:4,en:'to grow (grew, grown)',de:'wachsen; anbauen',def:'to plant and take care of fruit or vegetables',gap:'Native Americans showed the settlers how to ___ corn.',ans:'grow',o:['found','force','list']},
 {id:'trailoftears',st:4,en:'Trail of Tears',de:'Pfad der Tränen',def:'the long, hard journey of Native Americans who were forced to move west in the 1830s',gap:'The long route to the west is known as the “___”.',ans:'Trail of Tears',o:['Oregon Trail','Wild West','Frontier']},
 {id:'establish',st:4,en:'to establish',de:'gründen, einführen, schaffen',def:'to start or create a system or an organisation',gap:'In the 19th century, the reservation system was ___.',ans:'established',o:['committed','reminded','influenced']},
 {id:'poor',st:4,en:'poor',de:'arm; hier: schlecht',def:'not good; of low quality',gap:'The land on the reservations was often of ___ quality.',ans:'poor',o:['glorious','critical','known']},
 {id:'quality',st:4,en:'quality',de:'Qualität',def:'how good or bad something is',gap:'The land was of poor ___, so it was hard to grow food.',ans:'quality',o:['treatment','heritage','imagination']},
 {id:'inorder',st:4,en:'in order to do sth',de:'um etw zu tun',def:'with the aim of doing something',gap:'Children were sent to boarding schools ___ make them fit into US culture.',ans:'in order to',o:['rather than','as far as','instead of']},
 {id:'treatment',st:4,en:'treatment',de:'Behandlung',def:'the way you behave towards somebody',gap:'Many children suffered from brutal ___.',ans:'treatment',o:['entertainment','heritage','imagination']},
 {id:'despair',st:4,en:'despair',de:'Verzweiflung',def:'the feeling that there is no hope',gap:'The families were filled with ___ when their children were taken away.',ans:'despair',o:['entertainment','heritage','harvest']},
 {id:'list',st:7,en:'to list',de:'auflisten',def:'to write things down one below the other',gap:'Can you ___ the arguments for and against?',ans:'list',o:['remind','abuse','force']},
 {id:'remind',st:7,en:'to remind sb of sth',de:'jdn an etw erinnern',def:'to make somebody remember something',gap:'For Tala, the holiday ___ her of a painful history.',ans:'reminds',o:['remembers','influences','lists']},
 {id:'murder',st:7,en:'murder',de:'Mord',def:'killing a person on purpose',gap:'For some people, the holiday stands for ___ and slavery.',ans:'murder',o:['harvest','prayer','entertainment']},
 {id:'slavery',st:7,en:'slavery',de:'Sklaverei',def:'when people are owned by others and forced to work for them',gap:'___ was made illegal in the US in 1865.',ans:'Slavery',o:['Murder','Despair','Harvest']},
 {id:'ratherthan',st:7,en:'rather than',de:'anstatt, (und) nicht',def:'instead of',gap:'For Tala, the holiday stands for murder ___ friendship.',ans:'rather than',o:['in addition to','as far as','in order to']},
 {id:'harvest',st:7,en:'harvest',de:'Ernte',def:'the time when fruit and vegetables are collected; the food that is collected',gap:'The first Thanksgiving was a ___ celebration.',ans:'harvest',o:['prayer','frontier','colony']},
 {id:'prayer',st:7,en:'prayer',de:'Gebet',def:'words that you say to God',gap:'Before dinner, the family says a short ___.',ans:'prayer',o:['harvest','murder','frontier']},
 {id:'powwow',st:7,en:'pow-wow',de:'Pow-wow (Treffen amerikanischer Ureinwohner/innen)',def:'a large Native American meeting with dancing and singing',gap:'On Thanksgiving, Tala’s family goes to a ___.',ans:'pow-wow',o:['colony','frontier','trail']},
 {id:'instead',st:7,en:'instead',de:'stattdessen',def:'in place of something else',gap:'We don’t eat turkey. We eat fish ___.',ans:'instead',o:['after all','as far as','rather than']},
 {id:'personally',st:7,en:'personally',de:'persönlich',def:'speaking for myself',gap:'___, I love this holiday.',ans:'Personally',o:['Instead','Rather than','As far as']},
 {id:'extent',st:7,en:'to some extent',de:'bis zu einem gewissen Grad',def:'partly; not completely',gap:'___, I agree that the holiday has a dark side.',ans:'To some extent',o:['After all','Rather than','In order to']},
 {id:'abuse',st:7,en:'to abuse',de:'missbrauchen',def:'to treat somebody badly or to use something in a wrong way',gap:'Some people say the holiday ___ Native American history.',ans:'abuses',o:['influences','lists','founds']},
 {id:'asfar',st:7,en:'as far as (I know)',de:'soweit (ich weiß)',def:'used to say that you only know a certain amount',gap:'___ I know, my cousins don’t know the history.',ans:'As far as',o:['In addition','As a consequence','Rather than']},
 {id:'aware',st:7,en:'to be aware of sth',de:'sich einer Sache bewusst sein',def:'to know about something',gap:'My little cousins are not ___ the history.',ans:'aware of',o:['known of','reminded of','located in']},
 {id:'afterall',st:7,en:'after all',de:'schließlich',def:'used to give a reason: don’t forget that …',gap:'We should thank them. ___, they showed the settlers how to survive.',ans:'After all',o:['Instead','Rather than','To some extent']},
 {id:'headdress',st:8,en:'headdress',de:'Kopfschmuck',def:'something made of feathers that is worn on the head',gap:'A feather ___ is a sacred object – not a costume.',ans:'headdress',o:['ceremony','prayer','harvest']},
 {id:'ceremony',st:8,en:'ceremony',de:'Zeremonie, Feier',def:'a formal event',gap:'The children take part in traditional ___.',ans:'ceremonies',o:['colonies','governments','territories']},
 {id:'colony',st:8,en:'colony',de:'Kolonie',def:'an area or country that is controlled by another country',gap:'Jamestown was the first English ___ in North America.',ans:'colony',o:['reservation','frontier','plain']},
 {id:'frontier',st:8,en:'frontier',de:'Grenze, Grenzgebiet',def:'a border between two areas or countries',gap:'In the 19th century, the ___ moved further and further west.',ans:'frontier',o:['colony','harvest','heritage']}
];
const VMAP={}; VOCAB.forEach(v=>VMAP[v.id]=v);

/* ---------- Grammar Rodeo (past perfect progressive vs simple past) ---------- */
const RODEO=[
 {s:'She was out of breath because she ___ .',a:'had been running',b:'ran'},
 {s:'We ___ for hours when we finally found the hotel.',a:'had been driving',b:'drove'},
 {s:'When the phone rang, I ___ it immediately.',a:'answered',b:'had been answering'},
 {s:'They ___ for two hours when the film finally started.',a:'had been waiting',b:'waited'},
 {s:'Yesterday Nick ___ a cool hat in Cody.',a:'bought',b:'had been buying'},
 {s:'The ground was wet because it ___ all night.',a:'had been raining',b:'rained'},
 {s:'In 1896, Buffalo Bill ___ the town of Cody.',a:'founded',b:'had been founding'},
 {s:'Laura’s eyes were red because she ___ .',a:'had been crying',b:'cried'},
 {s:'Columbus ___ in the Bahamas in 1492.',a:'landed',b:'had been landing'},
 {s:'The settlers ___ for months when they reached Oregon.',a:'had been travelling',b:'travelled'},
 {s:'When John Colter came, Native Americans ___ there for centuries.',a:'had been living',b:'lived'},
 {s:'After dinner, we ___ a walk.',a:'took',b:'had been taking'},
 {s:'Aunt Jane was tired because she ___ all morning.',a:'had been cooking',b:'cooked'},
 {s:'Nick’s hands were dirty because he ___ in the garden.',a:'had been working',b:'worked'},
 {s:'Last summer, we ___ to Yellowstone.',a:'went',b:'had been going'},
 {s:'The Cherokee ___ in the Southeast for a long time when they were forced to leave.',a:'had been living',b:'lived'},
 {s:'Suddenly, the car ___ .',a:'stopped',b:'had been stopping'},
 {s:'By the time the teacher came, we ___ for twenty minutes.',a:'had been talking',b:'talked'},
 {s:'In 1776, the colonies ___ independent.',a:'became',b:'had been becoming'},
 {s:'I was sweaty because I ___ basketball.',a:'had been playing',b:'played'},
 {s:'Uncle Joe ___ the turkey at five o’clock.',a:'carved',b:'had been carving'},
 {s:'The kids were bored because they ___ in the car since breakfast.',a:'had been sitting',b:'sat'},
 {s:'When we got to the pow-wow, the dancers ___ for an hour.',a:'had been dancing',b:'danced'},
 {s:'Laura ___ Karl a postcard on Friday.',a:'sent',b:'had been sending'},
 {s:'The road was closed because it ___ for days.',a:'had been snowing',b:'snowed'},
 {s:'Yesterday I ___ my keys.',a:'lost',b:'had been losing'},
 {s:'Nick’s phone battery was empty because he ___ videos all day.',a:'had been watching',b:'watched'},
 {s:'Many settlers ___ west in the 19th century.',a:'moved',b:'had been moving'},
 {s:'Her feet hurt because she ___ around the museum for hours.',a:'had been walking',b:'walked'},
 {s:'Then Uncle Joe ___ us his old maps.',a:'showed',b:'had been showing'}
];

/* ---------- maps (lon, lat) ---------- */
const US_OUT=[[-124.7,48.4],[-123.0,49.0],[-95.2,49.0],[-95.2,49.4],[-94.8,49.3],[-94.6,48.7],[-93.0,48.6],[-91.5,48.1],[-89.6,48.0],[-88.4,48.3],[-84.9,46.9],[-84.5,46.5],[-84.1,46.2],[-83.6,46.1],[-82.5,45.3],[-82.4,43.0],[-83.1,42.1],[-82.7,41.7],[-79.0,42.5],[-79.2,43.4],[-76.8,43.6],[-76.3,44.2],[-74.8,45.0],[-71.5,45.0],[-71.1,45.3],[-70.3,45.9],[-70.0,46.7],[-69.2,47.45],[-68.2,47.35],[-67.8,47.0],[-67.8,45.7],[-67.0,44.9],[-68.5,44.3],[-70.2,43.7],[-70.6,42.6],[-71.0,42.3],[-70.0,41.8],[-70.6,41.5],[-71.9,41.3],[-73.7,40.9],[-74.0,40.5],[-74.1,39.8],[-74.95,38.95],[-75.1,38.3],[-75.4,37.9],[-75.9,37.1],[-76.0,36.9],[-75.5,35.6],[-75.5,35.2],[-76.5,34.7],[-77.9,33.9],[-79.2,33.2],[-80.9,32.0],[-81.4,30.4],[-80.6,28.4],[-80.1,26.7],[-80.4,25.2],[-81.1,25.1],[-81.8,26.5],[-82.7,28.0],[-82.8,29.1],[-83.7,29.9],[-84.3,30.0],[-85.4,29.7],[-86.5,30.4],[-88.0,30.4],[-89.4,30.2],[-89.2,29.2],[-90.5,29.1],[-92.0,29.6],[-94.0,29.7],[-95.0,29.2],[-96.8,28.2],[-97.4,27.2],[-97.2,25.95],[-99.1,26.4],[-100.5,28.7],[-101.4,29.8],[-102.4,29.8],[-103.2,29.0],[-104.5,29.6],[-106.5,31.8],[-108.2,31.8],[-108.2,31.3],[-111.1,31.3],[-114.8,32.5],[-117.1,32.5],[-118.4,33.8],[-120.6,34.6],[-121.9,36.6],[-122.5,37.8],[-123.8,39.5],[-124.4,40.4],[-124.2,42.0],[-124.0,44.5],[-123.9,46.2],[-124.1,47.0]];
const LAKES=[
 [[-92.1,46.75],[-90.9,46.9],[-89.6,47.6],[-88.4,48.3],[-86.5,48.7],[-85.0,47.9],[-84.6,46.5],[-86.0,46.6],[-87.4,46.5],[-88.4,47.0],[-89.9,46.9]],
 [[-87.8,41.7],[-86.8,41.8],[-86.3,43.0],[-86.4,44.0],[-85.6,45.1],[-84.9,45.8],[-85.9,45.95],[-87.2,45.4],[-87.7,44.4],[-87.9,43.2]],
 [[-84.7,45.85],[-83.5,46.0],[-81.6,46.0],[-80.5,45.4],[-81.3,44.6],[-81.7,43.4],[-82.4,43.0],[-82.6,43.9],[-83.4,44.0],[-83.4,45.0]],
 [[-83.4,41.7],[-82.4,41.4],[-81.0,41.75],[-79.8,42.2],[-78.9,42.85],[-79.8,42.75],[-81.5,42.6],[-82.6,42.1]],
 [[-79.8,43.25],[-78.5,43.35],[-76.8,43.3],[-76.2,43.6],[-76.3,44.2],[-77.2,43.95],[-79.1,43.75]]
];
const M1850={
  orange:[[[-126,50],[-89.6,50],[-89.6,48.0],[-92.1,46.7],[-93.0,45.5],[-95.3,44.0],[-95.8,40.5],[-94.6,39.1],[-94.6,36.5],[-94.4,33.6],[-97.5,33.8],[-98.0,31.5],[-98.5,29.0],[-99.5,26.0],[-126,26]]],
  white:[
    [[-124.6,42.0],[-121.6,42.0],[-120.0,39.0],[-118.5,36.0],[-116.8,33.0],[-117.3,32.3],[-121.0,34.4],[-124.6,40.5]],
    [[-124.6,48.2],[-122.0,48.2],[-122.2,46.0],[-122.4,44.0],[-123.2,43.0],[-124.6,43.0]]
  ],
  spots:[[-81.0,27.2,0.9,0.7],[-83.3,35.4,0.35,0.22],[-76.2,42.9,0.4,0.2],[-89.0,45.6,0.9,0.5],[-68.6,45.6,0.5,0.4],[-85.5,46.0,0.6,0.3]]
};
const RES=[
 {id:'navajo',n:'Navajo Nation',lo:-110.0,la:36.3,rx:2.0,ry:0.9},
 {id:'windriver',n:'Wind River Reservation',lo:-108.8,la:43.1,rx:0.7,ry:0.45},
 {id:'pineridge',n:'Pine Ridge',lo:-102.2,la:43.3,rx:0.7,ry:0.35},
 {id:'rosebud',n:'Rosebud',lo:-100.8,la:43.3,rx:0.5,ry:0.25},
 {id:'cheyenneriver',n:'Cheyenne River',lo:-101.0,la:45.0,rx:0.9,ry:0.4},
 {id:'standingrock',n:'Standing Rock',lo:-101.0,la:46.0,rx:0.7,ry:0.3},
 {id:'blackfeet',n:'Blackfeet',lo:-113.0,la:48.6,rx:0.6,ry:0.3},
 {id:'fortpeck',n:'Fort Peck',lo:-105.5,la:48.3,rx:0.8,ry:0.3},
 {id:'crow',n:'Crow',lo:-107.7,la:45.3,rx:0.7,ry:0.35},
 {id:'uintah',n:'Uintah and Ouray',lo:-109.8,la:40.0,rx:0.9,ry:0.4},
 {id:'tohono',n:'Tohono O’odham Nation',lo:-112.3,la:32.2,rx:0.8,ry:0.5},
 {id:'sancarlos',n:'San Carlos Apache',lo:-110.3,la:33.6,rx:0.7,ry:0.45},
 {id:'yakama',n:'Yakama',lo:-120.8,la:46.3,rx:0.6,ry:0.3},
 {id:'colville',n:'Colville',lo:-118.8,la:48.3,rx:0.5,ry:0.35},
 {id:'forthall',n:'Fort Hall',lo:-112.4,la:43.1,rx:0.4,ry:0.25},
 {id:'duckvalley',n:'Duck Valley',lo:-116.1,la:42.0,rx:0.35,ry:0.2},
 {id:'pyramid',n:'Pyramid Lake',lo:-119.6,la:40.0,rx:0.35,ry:0.3},
 {id:'hoopa',n:'Hoopa Valley',lo:-123.6,la:41.1,rx:0.25,ry:0.18},
 {id:'redlake',n:'Red Lake',lo:-95.0,la:48.0,rx:0.45,ry:0.2},
 {id:'menominee',n:'Menominee',lo:-88.7,la:45.0,rx:0.3,ry:0.2},
 {id:'osage',n:'Osage Nation',lo:-96.4,la:36.6,rx:0.6,ry:0.25},
 {id:'oklahoma',n:'Cherokee Nation (Oklahoma)',lo:-95.0,la:35.8,rx:0.6,ry:0.4},
 {id:'cherokeenc',n:'Eastern Cherokee',lo:-83.3,la:35.5,rx:0.25,ry:0.15},
 {id:'seminole',n:'Seminole (Big Cypress)',lo:-81.0,la:26.3,rx:0.3,ry:0.2},
 {id:'mescalero',n:'Mescalero Apache',lo:-105.7,la:33.1,rx:0.4,ry:0.25},
 {id:'jicarilla',n:'Jicarilla Apache',lo:-107.0,la:36.5,rx:0.3,ry:0.3},
 {id:'seneca',n:'Seneca Nation',lo:-78.9,la:42.1,rx:0.2,ry:0.12}
];
const CITIES=[
 {id:'cody',n:'Cody',lo:-109.06,la:44.53,dx:8,dy:-4},
 {id:'nyc',n:'New York',lo:-74.0,la:40.7,dx:-10,dy:16},
 {id:'slc',n:'Salt Lake City',lo:-111.9,la:40.76,dx:-40,dy:-8},
 {id:'denver',n:'Denver',lo:-104.99,la:39.74},
 {id:'phoenix',n:'Phoenix',lo:-112.07,la:33.45,dx:-56,dy:4},
 {id:'sf',n:'San Francisco',lo:-122.42,la:37.77},
 {id:'nola',n:'New Orleans',lo:-90.07,la:29.95,dy:16,dx:-30}
];
const MAPS=[
 {short:'before colonisation',cap:'Native American territory – before colonisation (around 1500)'},
 {short:'1850',cap:'Native American territory – 1850'},
 {short:'today',cap:'Native American territory – today (reservations, simplified)'}
];

/* ---------- timeline ---------- */
const TL_M=[{id:'1000',l:'1000'},{id:'1492',l:'1492'},{id:'1600s',l:'1600s (17th c.)'},{id:'1607',l:'1607'},{id:'1733',l:'by 1733'},{id:'1776',l:'1776'},{id:'1800s',l:'1800s (19th c.)'},{id:'1830',l:'1830'},{id:'1870',l:'1870s – 1960s'}];
const TL_E=[
 {lane:'blue',t:'Vikings in North America (first Europeans)',ok:['1000'],pre:true},
 {lane:'blue',t:'Columbus lands on an island in the Bahamas',ok:['1492']},
 {lane:'blue',t:'First English colony founded in Jamestown, Virginia',ok:['1607']},
 {lane:'blue',t:'13 English colonies along the Atlantic coast',ok:['1733']},
 {lane:'blue',t:'The colonies become independent: the “United States of America”',ok:['1776']},
 {lane:'blue',t:'Settlers move west to start a new life – the frontier moves to the Pacific',ok:['1800s']},
 {lane:'green',t:'Many Native Americans die of new diseases from Europe',ok:['1600s']},
 {lane:'green',t:'Settlers take more and more land away – often by violence',ok:['1600s']},
 {lane:'green',t:'Native Americans are forced to leave their land in the Southeast (“Trail of Tears”)',ok:['1830']},
 {lane:'green',t:'The reservation system is established',ok:['1800s']},
 {lane:'green',t:'Children are taken from their families and sent to boarding schools',ok:['1870']}
];

/* ---------- speculation cards ---------- */
const PRED_CARDS=[
 {t:'European settlers took the land – often by force.',truth:true,ex:'Right: settlers took more and more land away from Native American communities, often by violence.'},
 {t:'Many Native Americans died of diseases that Europeans had brought.',truth:true,ex:'Right: Native Americans had never had these diseases before, so many of them died.'},
 {t:'Native Americans sold all their land for a lot of money.',truth:false,ex:'No: most land was taken, not sold. When there were treaties, Native Americans usually got very little – and many treaties were broken.'},
 {t:'The US government forced Native Americans to move to reservations.',truth:true,ex:'Right: in 1830 and later, the government forced many nations to leave their homes. Later, the reservation system was established.'},
 {t:'Native Americans moved to big cities because they wanted a modern life.',truth:false,ex:'No: this does not explain the big changes on the maps. The land was lost because of the settlers and the government.'},
 {t:'There were wars and fights between settlers and Native Americans.',truth:true,ex:'Right: many Native American nations fought to defend their land – but in the end, they lost most of it.'},
 {t:'The climate changed and the land became too dry to live on.',truth:false,ex:'No: the climate was not the reason. People lost their land because others took it.'}
];

/* ---------- blog entries (station 7) ---------- */
const BLOGS={
 A:{name:'Tala',age:15,col:'#7b5aa6',meta:'Rapid City, South Dakota · my family is Lakota',title:'Nothing to celebrate?',paras:[
  'When I was little, I loved Thanksgiving. We ate turkey, watched football and I never asked any questions. But my view has changed. {{From my perspective}}, the holiday [[reminds|remind]] us of a very painful history. {{For me}}, it stands for [[murder|murder]] and [[slavery|slavery]] [[rather than|ratherthan]] friendship. {{If you ask me}}, schools should teach kids what really happened [[instead|instead]] of the story of a happy dinner.',
  '{{Don’t get me wrong}}: being grateful is important. {{[[Personally|personally]]}}, I try to say thank you every day – I don’t need a special holiday for that. And yes, {{I think}} it’s nice that the day brings families together.',
  'So what does my family do on the fourth Thursday in November? We drive to a [[pow-wow|powwow]]. We dance, sing, meet our relatives and remember our ancestors. No turkey, no football – just family, our culture and a long weekend off school.']},
 B:{name:'Ethan',age:14,col:'#1f7a80',meta:'Columbus, Ohio',title:'Let’s be thankful – and honest',paras:[
  'I love Thanksgiving! {{Personally}}, it’s my favourite day of the year: the whole family comes together, we cook for hours, we laugh and we talk until late at night.',
  '{{[[To some extent|extent]] I agree}} with people who say that the holiday [[abuses|abuse]] Native American history. The story of the “first Thanksgiving” is often far too simple. But {{[[as far as|asfar]] I know}}, most families don’t celebrate the settlers – they celebrate being together. My little cousins aren’t even [[aware of|aware]] the history yet. {{In my opinion}}, we should tell them the true story – and still enjoy the day.',
  '[[After all|afterall]], the first [[harvest|harvest]] celebration was only possible because Native Americans showed the settlers how to grow food and survive. So before we eat, we say a short [[prayer|prayer]] and thank them, too. We should be honest about the past, but {{I strongly believe}} that everyone can be grateful for something.']}
};
const ARGS=[
 {t:'The holiday reminds people of a painful history.',c:'against',who:'A'},
 {t:'For some people, it stands for murder and slavery rather than friendship.',c:'against',who:'A'},
 {t:'Schools tell a happy story instead of what really happened.',c:'against',who:'A'},
 {t:'You can be grateful every day – you don’t need a special holiday for that.',c:'against',who:'A'},
 {t:'It’s nice that the day brings families together.',c:'for',who:'A'},
 {t:'It’s a great day to cook, laugh and talk with your family.',c:'for',who:'B'},
 {t:'Most families celebrate being together, not the settlers.',c:'for',who:'B'},
 {t:'You can thank Native Americans, who showed the settlers how to survive.',c:'for',who:'B'},
 {t:'Everyone can be grateful for something.',c:'for',who:'B'},
 {t:'The story of the “first Thanksgiving” is often far too simple.',c:'against',who:'B'}
];
const ARG_CATS=[{id:'for',l:'👍 FOR celebrating Thanksgiving',col:'#2e8a49'},{id:'against',l:'👎 AGAINST celebrating Thanksgiving',col:'#c23b3b'}];
const BOARD_PINS=[
 {by:'Tala (15)',t:'Nothing to celebrate?',x:'“From my perspective, the holiday reminds us of a very painful history …”',r:-2},
 {by:'Ethan (14)',t:'Let’s be thankful – and honest',x:'“I love Thanksgiving! Personally, it’s my favourite day …”',r:1.5},
 {by:'Laura (15)',t:'Buffalo Bill: Time to stop cheering?',x:'“Last week I saw a huge statue of Buffalo Bill …”',r:-1}
];
const OPINION=['i think','i believe','in my opinion','in my view','from my perspective','if you ask me','personally','as i see it','i strongly believe','for me','to some extent','i’m sure','i\'m sure','i agree','i disagree','i don’t think','i don\'t think','i feel'];
const LINKS=['first of all','firstly','secondly','finally','in addition','moreover','also','however','on the other hand','as a consequence','that’s why','that\'s why','after all','because','although','so','but','to sum up','all in all','for example','for instance','instead','what’s more','what\'s more'];
function countHits(text,list){ const t=' '+String(text||'').toLowerCase().replace(/[’]/g,"'")+' '; let n=0; list.forEach(p=>{ const q=p.replace(/[’]/g,"'"); const re=new RegExp('[^a-z]'+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[^a-z]','g'); const m=t.match(re); if(m) n+=m.length; }); return n; }

/* ---------- badges ---------- */
const PARTNER_IDS=['s3','s5ex','s7ex','s8head','s8peer'];
const BADGES=[
 {id:'first',e:'📍',n:'First Stop',d:'Complete your first station.',f:()=>doneCount()>=1},
 {id:'half',e:'🛣️',n:'Halfway There',d:'Complete four stations.',f:()=>doneCount()>=4},
 {id:'legend',e:'🏆',n:'Road Trip Legend',d:'Complete all eight stations.',f:()=>doneCount()>=8},
 {id:'catch20',e:'🧺',n:'Word Catcher',d:'Catch 20 words.',f:()=>caughtCount()>=20},
 {id:'catchall',e:'📚',n:'Word Hoarder',d:'Catch every single word.',f:()=>caughtCount()>=VOCAB.length},
 {id:'box5',e:'🧠',n:'Memory Master',d:'Get 15 words into box 5 of the Word Catcher.',f:()=>VOCAB.filter(v=>S.words[v.id]&&S.words[v.id].box>=5).length>=15},
 {id:'streak10',e:'🔥',n:'Hot Streak',d:'Answer 10 questions in a row correctly.',f:()=>S.best>=10},
 {id:'streak25',e:'⚡',n:'Unstoppable',d:'Answer 25 questions in a row correctly.',f:()=>S.best>=25},
 {id:'stars3',e:'⭐',n:'Perfectionist',d:'Get 3 stars in a station.',f:()=>STATIONS.some(s=>stS(s.id).stars===3)},
 {id:'allstars',e:'🌟',n:'Superstar',d:'Get 3 stars in every station.',f:()=>STATIONS.every(s=>stS(s.id).stars===3)},
 {id:'grammar',e:'🤠',n:'Grammar Cowboy',d:'Get 3 stars in Laura’s Diary.',f:()=>stS('s2').stars===3},
 {id:'rodeo',e:'🐂',n:'Rodeo Champion',d:'Score 15 or more in the Grammar Rodeo.',f:()=>S.hs.rodeo>=15},
 {id:'runner',e:'🏃',n:'Trail Runner',d:'Score 15 or more in the Trail Run.',f:()=>S.hs.trail>=15},
 {id:'team',e:'🤝',n:'Team Player',d:'Complete all five partner stops.',f:()=>PARTNER_IDS.every(k=>S.partner[k])},
 {id:'prophet',e:'🔮',n:'Good Guesser',d:'Guess at least 5 of 7 reasons right in the map room.',f:()=>S.predScore>=5},
 {id:'time',e:'⏳',n:'Time Traveller',d:'Finish the History Wall.',f:()=>stS('s4').done},
 {id:'post',e:'✉️',n:'Postcard Writer',d:'Write your email home.',f:()=>!!S.texts.email_done},
 {id:'blog',e:'✍️',n:'Blogger',d:'Publish your blog entry on the pinboard.',f:()=>!!S.texts.published}
];
