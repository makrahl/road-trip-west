/* =========================================================
   Stations 1–4
   ========================================================= */
const GRAMMAR_HTML=`<div class="gcard">
<h3>📌 Grammar card: past perfect progressive</h3>
<h4>1 · Bildung</h4>
<div class="formula">had been + Verb-ing</div>
<p>Die Form ist für <b>alle Personen gleich</b>: I / you / he / she / it / we / they <b>had been waiting</b>.</p>
<table class="gtable">
<tr><td>✔</td><td>We <span class="hl">had been driving</span> for hours.</td></tr>
<tr><td>✘</td><td>Nick <span class="hl">hadn’t (had not) been sleeping</span> well.</td></tr>
<tr><td>?</td><td><span class="hl">Had</span> you <span class="hl">been waiting</span> long? – Yes, I had. / No, I hadn’t.</td></tr>
</table>
<p>Kurzform: I<b>’d been</b> … / she<b>’d been</b> … / they<b>’d been</b> …<br>
Schreibung der -ing-Form: make → mak<b>ing</b> · sit → si<b>tting</b> · travel → trave<b>lling</b> (BE)</p>
<h4>2 · Gebrauch</h4>
<p>Mit dem <b>past perfect progressive</b> drückst du aus, dass eine Handlung in der Vergangenheit <b>schon eine Zeit lang andauerte</b>, als oder bevor etwas anderes passierte. Die andere Handlung steht im <b>simple past</b>. Wichtig ist die <b>Dauer</b> der Handlung.</p>
<div class="gtl"><div class="gtl-line"></div><div class="gtl-bar">had been travelling (10 hours)</div><div class="gtl-pt"><i></i>arrived</div><div class="gtl-past">past</div><div class="gtl-now">now</div></div>
<p>We <span class="hl">had been travelling</span> for ten hours when we <span class="hl2">arrived</span> in Cody.</p>
<p>Oft erklärt das past perfect progressive auch einen <b>Grund</b> für eine Situation in der Vergangenheit:<br>Nick was tired because he <span class="hl">had been playing</span> games on his phone for hours.</p>
<h4>3 · Simple past oder past perfect progressive?</h4>
<div class="cmp"><div class="c1"><b>simple past</b><br>Abgeschlossene Handlungen in der Vergangenheit, oft eine nach der anderen; ein bestimmter Zeitpunkt.<br><i>We <span class="hl2">rented</span> a car and <span class="hl2">drove</span> to Cody.</i></div>
<div class="c2"><b>past perfect progressive</b><br>Was <b>davor</b> schon eine Weile lief (Hintergrund, Dauer).<br><i>Aunt Jane <span class="hl">had been cooking</span> all day when we <span class="hl2">arrived</span>.</i></div></div>
<h4>4 · Signalwörter</h4>
<p><b>for</b> + Zeitraum (for hours, for two days) · <b>since</b> + Zeitpunkt (since breakfast, since 1807) · all day / all afternoon · how long …? · when · before · by the time · because</p>
</div>`;

const STATIONS=[
/* ===================== 1 ===================== */
{id:'s1',n:1,e:'🏞️',t:'Welcome to Cody',sub:'Reading',col:'#c4532f',short:'Cody',steps:[
 {type:'story',title:'Arrival',scene:{e:'✈️ 🚙',t:'<b>Wednesday, November 23.</b> Tomorrow is Thanksgiving.'},lines:[
  {who:'nar',t:'You are spending a few months in New York as an exchange student from Germany. Your friends Nick and Laura have invited you to celebrate Thanksgiving with their Aunt Jane and Uncle Joe in Wyoming.'},
  {who:'laura',t:'We’re finally here! Look – that sign says <b>Welcome to Cody</b>!'},
  {who:'nick',t:'Cody? Like … Buffalo Bill Cody? The guy from the old Wild West shows?'},
  {who:'laura',t:'Exactly! I found a website about the town. Let’s read it before we get to Aunt Jane’s.'},
  {who:'you',t:'Good idea. I don’t know anything about Wyoming yet.'},
  {who:'nick',t:'And I need information for my school project. It’s <b>National Native American Heritage Month</b>, and our history teacher wants us to write a blog entry.'}],
  task:'Read the website about Cody. Tap the <b style="color:var(--teal-d)">highlighted words</b> to find out what they mean – and catch them for your Word Catcher 🧺 (+5 miles each).'},
 {type:'read',title:'Read the website',site:'cody-then-and-now · Town history',banner:'⛰️ ♨️ 🦬 🤠',h:'Cody, Wyoming – a small town with a big story',
  tip:'💡 Read the whole text first. Don’t worry about every word – you can tap the highlighted ones.',paras:[
  'Cody is a small town in the northwest of Wyoming. It [[is located|located]] about 50 miles east of Yellowstone National Park, which is famous for its hot springs and [[geysers|geyser]]. But the [[region|region]] has a much older story than the town.',
  'Long before any Europeans came, different Native American groups had been living in this area for [[centuries|century]]. They had been hunting buffalo on the wide [[plains|plains]] and fishing in the rivers. In 1807, a fur trapper called John Colter [[entered|enter]] the region as one of the first Europeans. Back home, he told [[glorious|glorious]] stories about hot water that shot out of the ground. Many people thought that he had been dreaming!',
  'In the 19th century, thousands of settlers [[sought|seek]] a better life in the West. Some hoped to find gold in California, others wanted land for farms in Oregon. Their wagons crossed Wyoming on a famous route: the Oregon [[Trail|trail]]. The Shoshone and Arapaho had been defending their land for many years, but in the end they could only keep a small part of it. Today, this land is [[known|known]] as the Wind River [[Reservation|reservation]].',
  'The town got its name from [[Colonel|colonel]] William F. Cody, better known as “Buffalo Bill”. He had been working as a buffalo [[hunter|hunter]] and army scout before he became a showman. His “Wild West” shows travelled across America and Europe and showed the West of people’s [[imagination|imagination]]: cowboys, wild horses and Native American performers. After he had been touring with his shows for many years, Buffalo Bill came back to the region in 1896 and [[founded|found]] the town of Cody.',
  'Buffalo Bill [[remains|remain]] a well-known [[figure|figure]] today. However, many people are [[critical|critical]] of his shows. They [[turned|turnin]] real [[crimes|crime]] that had been [[committed|commit]] against Native Americans [[into|turnin]] exciting [[entertainment|entertainment]] – and Buffalo Bill made a lot of money with them.']},
 {type:'mc',title:'The main idea',intro:'Which sentence sums up the text best?',qs:[
  {q:'The website is mainly about …',o:['how Cody’s history is closely linked to a famous showman.','how Cody is located inside a reservation and a national park.','why Cody was the place where most settlers started a new life.'],fb:'Right! Cody is <i>near</i> Yellowstone (not in it), and most settlers only crossed Wyoming on their way west.'}]},
 {type:'match',title:'Sentence halves',intro:'Match the sentence halves. All of them are about the text.',pairs:[
  ['When John Colter entered the region,','Native Americans had been living there for centuries.'],
  ['The Shoshone and Arapaho lost most of their land','although they had been defending it for years.'],
  ['Buffalo Bill had been working as a hunter and scout','before he became a famous showman.'],
  ['Buffalo Bill founded Cody','after he had been touring with his shows for many years.'],
  ['Many people believed','that Colter had been dreaming.']]},
 {type:'tf',title:'True or false?',intro:'True or false? Check the text if you are not sure.',items:[
  {s:'Cody is about 50 miles from Yellowstone National Park.',a:true},
  {s:'John Colter was the first person who ever lived in the region.',a:false,fb:'False – Native Americans had been living there for centuries before he came.'},
  {s:'Some settlers went west because they hoped to find gold.',a:true,fb:'Yes – some hoped to find gold in California.'},
  {s:'The Oregon Trail went through Wyoming.',a:true,fb:'Yes – the settlers’ wagons crossed Wyoming on the Oregon Trail.'},
  {s:'Buffalo Bill’s shows only travelled across America.',a:false,fb:'False – they travelled across America <b>and Europe</b>.'},
  {s:'Today, everybody thinks that Buffalo Bill’s shows were great.',a:false,fb:'False – many people are critical of his shows.'}]},
 {type:'gaps',title:'Word detective',intro:'🔍 Find words in the text that mean the same. Write them in the form that is used in the text.',text:
  '1. looked for (paragraph 3) → {sought}\n2. very beautiful, wonderful (paragraph 2) → {glorious}\n3. started (a town) (paragraph 4) → {founded}\n4. large areas of flat land (paragraph 2) → {plains}\n5. stays, continues to be (paragraph 5) → {remains}\n6. bad things that are against the law (paragraph 5) → {crimes}'},
 {type:'story',title:'At Aunt Jane’s',lines:[
  {who:'laura',t:'Wow – Cody has a pretty wild history.'},
  {who:'nick',t:'And not only a happy one …'},
  {who:'joe',t:'Welcome, you three! Come in, come in!'},
  {who:'jane',t:'Hello, {name}! It’s so nice to meet you. I hope you’re hungry – I’ve been cooking all day!'},
  {who:'nar',t:'Later that evening, Laura sits down with her diary …'}]}
]},
/* ===================== 2 ===================== */
{id:'s2',n:2,e:'📔',t:'Laura’s Diary',sub:'Grammar',col:'#7b5aa6',short:'Laura’s Diary',unlockNote:'🎮 <b>Bonus:</b> The <b>Grammar Rodeo</b> is now open in the Games section!',steps:[
 {type:'story',title:'Dear Diary',lines:[
  {who:'laura',t:'I always keep a diary when I travel. Do you want to read today’s entry, {name}?'},
  {who:'you',t:'Sure! If you don’t mind …'},
  {who:'laura',t:'Of course not. But I warn you – I used a lot of <b>past perfect progressive</b>. Our English teacher would be proud of me! 😄'},
  {who:'nick',t:'Past perfect <i>what</i>?'}],
  task:'Discover a new tense: the <b>past perfect progressive</b>. Find out how to form it and when to use it – then practise it.'},
 {type:'tapfind',title:'Spot the tense',intro:'Read Laura’s diary. Tap all <b>6</b> verb forms with <b>had been + -ing</b>.',label:'Found',texts:[{title:'Wednesday, November 23',text:
  'What a day! We {{had been travelling}} for almost ten hours when we finally arrived in Cody. Nick was grumpy because he {{had been sitting}} next to a crying baby on the plane.\n\nAt the airport we rented a car and drove to Aunt Jane and Uncle Joe’s place. Aunt Jane {{had been cooking}} all afternoon, so the whole house smelled of pumpkin pie. Uncle Joe told us that it {{had been snowing}} for two days before we came.\n\nNick wasn’t in the mood to talk after he {{had been playing}} games on his phone for hours. But at dinner he smiled – he {{had been looking}} forward to Thanksgiving for weeks!'}],
  after:'All found! Look at the forms: they all have <b>had been</b> + a verb with <b>-ing</b>.'},
 {type:'chips',title:'Build your grammar card',intro:'Build your grammar card. Tap the correct words.',items:[
  'Form: You form the past perfect progressive with ((had been*|has been|was)) + the ((-ing form*|past participle)) of the verb.',
  'The form is ((the same for all persons*|different for he, she and it)): I had been waiting, she had been waiting, they had been waiting.',
  'Use: It shows that an action ((had been going on for some time*|happened at one moment)) before something else happened in the past.',
  'The other action is usually in the ((simple past*|present perfect)).',
  'Negative: Nick ((hadn’t been*|didn’t been)) sleeping well.',
  'Question: ((Had you been*|Did you been)) waiting long?']},
 {type:'info',title:'Your grammar card',cls:'',html:GRAMMAR_HTML+'<div class="tip">📒 Your grammar card is saved in your <b>Travel Journal</b>. You can look at it any time.</div>'},
 {type:'gaps',title:'Form training',intro:'Write the <b>past perfect progressive</b>.',text:
  '1. we / drive → We {had been driving} for hours.\n2. Laura / sleep → Laura {had been sleeping} when the phone rang.\n3. Aunt Jane / make → Aunt Jane {had been making} pies all morning.\n4. the settlers / travel → The settlers {had been travelling|had been traveling} for months.\n5. it / rain → It {had been raining} all night.\n6. I / sit → I {had been sitting} in the car since breakfast.\n7. Nick / not sleep → Nick {hadn’t been sleeping|had not been sleeping} well.\n8. you / wait (question) → {Had you been waiting} long?'},
 {type:'gaps',title:'Thanksgiving diary',intro:'Complete Laura’s next diary entry. Use the <b>simple past</b> or the <b>past perfect progressive</b>.<br>💡 Ask yourself: Was the action already <i>going on for some time</i> before something else happened?',text:
  '**Thursday, November 24 – Thanksgiving!**\n\nWhen I (wake) {woke} up this morning, Aunt Jane (cook) {had been cooking} for hours already – the whole house smelled of turkey. Nick (come) {came} downstairs at ten. He looked tired because he (text) {had been texting} his friend Karl half the night. After breakfast, Uncle Joe (show) {showed} us his old maps. He (collect) {had been collecting} them for over twenty years! In the afternoon, we (go) {went} for a walk. When we (return) {returned}, it (snow) {had been snowing} for an hour and everything was white. Dinner was amazing – Nick (look) {had been looking} forward to it for weeks!'},
 {type:'chips',title:'On the Oregon Trail',intro:'Martha Hill (11) travelled west on the Oregon Trail in 1852. Read parts of her diary <i>(made up, but based on real diaries)</i>. Tap the correct form.',items:[
  'We ((had been walking*|walked)) for weeks when we finally ((saw*|had been seeing)) the Rocky Mountains.',
  'Our oxen were exhausted because they ((had been pulling*|pulled)) the heavy wagon all day.',
  'When we ((reached*|had been reaching)) the river, it ((had been raining*|rained)) for three days.',
  'We ((had been eating*|ate)) only beans and bread for weeks, so we ((cheered*|had been cheering)) when Father caught some fish.',
  'Little Sam ((cried*|had been crying)) when his dog ran away – he ((had been playing*|played)) with it every day since we left home.',
  'By the time we ((arrived*|had been arriving)) in Oregon, we ((had been travelling*|travelled)) for almost six months.']},
 {type:'build',title:'Why?',intro:'Why? Build sentences with <b>because</b> + past perfect progressive. Tap the words in the right order.',items:[
  {p:'Nick was tired. <i>(He played games on his phone for hours.)</i>',a:'Nick was tired because he had been playing games on his phone for hours.'},
  {p:'Laura was hungry. <i>(She waited for dinner all afternoon.)</i>',a:'Laura was hungry because she had been waiting for dinner all afternoon.'},
  {p:'The oxen were exhausted. <i>(They pulled the wagon all day.)</i>',a:'The oxen were exhausted because they had been pulling the wagon all day.'},
  {p:'Aunt Jane’s kitchen was a mess. <i>(She baked pies since six o’clock.)</i>',a:'Aunt Jane’s kitchen was a mess because she had been baking pies since six o’clock.'}]},
 {type:'mc',title:'Error detective',intro:'🔍 Error detective: Find the correct version. Careful – one sentence is already correct!',qs:[
  {q:'“When we arrived, Laura has been waiting for an hour.”',o:['… Laura had been waiting for an hour.','… Laura was been waiting for an hour.','The sentence is correct.'],fb:'The waiting went on <i>before</i> another past action → <b>had been waiting</b>.'},
  {q:'“We had been drive for hours when we saw the first buffalo.”',o:['We had been driving for hours …','We have been driving for hours …','The sentence is correct.'],fb:'had been + <b>-ing</b> form: driving.'},
  {q:'“Nick had been played on his phone all day.”',o:['Nick had been playing on his phone all day.','Nick has been played on his phone all day.','The sentence is correct.'],fb:'Not the past participle – the <b>-ing form</b>: had been playing.'},
  {q:'“We had been waiting for two hours when the bus finally arrived.”',o:['The sentence is correct.','… when the bus had been finally arriving.','We were been waiting for two hours …'],fb:'Correct! Long action → past perfect progressive, short action → simple past.'},
  {q:'“The settlers had been travelling for months when they had been reaching Oregon.”',o:['… when they reached Oregon.','… when they have reached Oregon.','The sentence is correct.'],fb:'Reaching Oregon happened at one moment → <b>simple past</b>.'}]},
 {type:'story',title:'Good night',lines:[
  {who:'nick',t:'OK, I get it now. “I had been sleeping for ten hours when Laura woke me up.” 😴'},
  {who:'laura',t:'Ha ha. Very funny. By the way – Uncle Joe has a whole room full of old maps!'},
  {who:'joe',t:'That’s right. Tomorrow I’ll show you my map room, Nick. It might help you with your project.'}]}
]},
/* ===================== 3 ===================== */
{id:'s3',n:3,e:'🗺️',t:'Uncle Joe’s Map Room',sub:'Maps & speaking',col:'#e3a338',short:'Map Room',steps:[
 {type:'story',title:'The map room',lines:[
  {who:'joe',t:'So, Nick, you’re working on a project for <b>National Native American [[Heritage|heritage]] Month</b>? Then have a look at these three maps.'},
  {who:'nick',t:'They all show Native American [[territory|territory]] – but at different times.'},
  {who:'joe',t:'Exactly. Compare them carefully. What has changed?'},
  {who:'laura',t:'Wow. The orange areas get smaller and smaller …'}],
  task:'Explore Uncle Joe’s three maps. Describe what has changed – and think about <b>why</b> it has changed.'},
 {type:'maps',title:'Explore the maps',intro:'Look at all three maps (tap the buttons above the map). Then answer the questions.',tasks:[
  {q:'Look at map 1. What does it show?',o:['Native American nations lived all across the land that is the USA today.','Native Americans only lived in the West.','Europeans had already settled on the East Coast.']},
  {q:'Compare map 1 and map 2. What do you notice?',o:['In 1850, there was almost no Native American territory left in the east.','In 1850, Native American territory was bigger than before.','In 1850, Native American territory could only be found in the south.']},
  {q:'In 1850, where could you find most Native American territory?',o:['in the west','in the east','along the Atlantic coast']},
  {q:'Compare map 2 and map 3. What do you notice?',o:['Today, Native American land is split into many small areas: reservations.','Today, the orange areas are bigger than in 1850.','Today, there are no reservations left in the west.']},
  {q:'Map 3: Tap the town of <b>Cody</b> ★ (where Aunt Jane and Uncle Joe live).',tap:'cody',map:3,fb:'Yes – that’s Cody in Wyoming!'},
  {q:'Map 3: Now tap the <b>Wind River Reservation</b>. It’s about 90 minutes from Cody.',tap:'windriver',map:3,fb:'Right – the Wind River Reservation, home of the Eastern Shoshone and the Northern Arapaho.'},
  {q:'Map 3: Tap the <b>biggest</b> reservation in the US today.',tap:'navajo',map:3,fb:'Correct – the Navajo Nation in Arizona, New Mexico and Utah is the biggest.'}]},
 {type:'write',title:'Describe the changes',key:'mapdesc',min:35,target:'40–80 words',mapView:true,rows:6,intro:'Describe the changes you can see on the three maps. Use the phrases.',
  chips:[{h:'Describing maps',p:['On map 1, you can see …','Map 1 shows what … looked like around 1500.','On map 1, all areas are orange.','In 1850, Native American territories …','When you compare map 1 and map 2, you notice …','The biggest difference is that …','Today, the areas that … can be found in the west.','The Native American territory has become …']},{h:'Useful words',p:['much smaller','almost disappeared','only in the west','small areas','scattered all over the country','reservations','whereas','However,']}],
  checks:[{l:'You talk about at least two maps.',f:t=>/map|1850|today/i.test(t)&&(t.match(/map|1850|today/gi)||[]).length>=2},{l:'You describe the change (smaller, disappeared, …).',f:t=>/smaller|disappear|lost|less|shrunk|split|tiny|fewer|small/i.test(t)}],miles:40},
 {type:'predict',title:'Why? Speculate!',phr:[{h:'Speculating',p:['One reason for this could be …','It might be the case that …','The European settlers probably …','Maybe / Perhaps the Native Americans …']},{h:'Reacting',p:['I agree. / That’s a good point.','I’m not so sure. I think …','Why do you think so?','Hmm, that’s possible, but …']}]},
 {type:'story',title:'Let’s find out',lines:[
  {who:'joe',t:'Interesting ideas! Let’s see if you were right. Tomorrow I’ll show you my <b>history wall</b>.'},
  {who:'laura',t:'And Nick’s teacher sent a video about the first Europeans in America. Let’s watch it!'}]}
]},
/* ===================== 4 ===================== */
{id:'s4',n:4,e:'⏳',t:'The History Wall',sub:'Video, reading & timeline',col:'#3567a8',short:'History Wall',steps:[
 {type:'story',title:'The history wall',lines:[
  {who:'nick',t:'Uncle Joe, your hallway looks like a museum!'},
  {who:'joe',t:'That’s my history wall. But the event cards fell down when I was cleaning. Can you put them back in the right places?'},
  {who:'laura',t:'We need more information first. Let’s watch the video about the European settlers.'}],
  task:'Watch the video. Put the <b style="color:#1f467b">blue cards</b> (European settlers) on the timeline. Then read a text and add the <b style="color:#1d5e31">green cards</b> (Native Americans).'},
 {type:'teacher',title:'Video: European settlers',video:'The European settlers in US history',tips:['Listen for these dates: <b>1000 · 1492 · 1607 · by 1733 · 1776 · 19th century</b>','What happened at each date? You can take notes on paper.','Also listen for: the name of Columbus’s ship, the name of the first English colony and why settlers went to Oregon and California.']},
 {type:'timeline',title:'Timeline: settlers',lane:'blue',intro:'Put the <b style="color:#1f467b">blue event cards</b> from the video on the timeline. The first one is done for you.'},
 {type:'mc',title:'Video details',intro:'🎬 Did you listen carefully? Answer the questions about the video.',qs:[
  {q:'Who were the first Europeans in North America?',o:['the Vikings','the Spanish','the English']},
  {q:'What was the name of Columbus’s ship?',o:['the Santa Maria','the Mayflower','the Virginia']},
  {q:'Jamestown was named after …',o:['King James I of England.','the first settler, James Town.','a Native American leader.']},
  {q:'How many Europeans lived in the 13 colonies by 1733?',o:['almost 2 million','about 200,000','almost 20 million']},
  {q:'Why did many settlers go to Oregon?',o:['They hoped to find good land for farming.','They wanted to find gold.','They wanted to see the Pacific Ocean.']},
  {q:'When is Independence Day celebrated in the US?',o:['on the 4th of July','on the 1st of May','on Thanksgiving Day']}]},
 {type:'read',title:'History explained',site:'history-for-teens · Native Americans',banner:'🏹 🌽 🪶 🏞️',h:'Native Americans – a history of loss and survival',
  tip:'💡 Now read about the experience of Native Americans. Look out for dates and events for the <b>green</b> cards.',paras:[
  'When the first Europeans arrived, millions of Native Americans had been living in North America for thousands of years. European settlers [[influenced|influence]] their lives enormously. In the 17th century, the settlers brought [[diseases|disease]] like smallpox with them. Native Americans had never had these diseases before, and many thousands of them died. [[In addition|inaddition]], the settlers took more and more land away from Native American [[communities|community]] – often by [[violence|violence]]. [[As a consequence|consequence]], many groups had to move to other areas, where they sometimes got into conflict with other groups who had been living there before.',
  'In 1830, the US [[government|government]] passed a law that [[forced|force]] Native American nations in the Southeast to move to land west of the Mississippi River. The Cherokee and the Chickasaw, for example, had to [[leave behind|leavebehind]] their homes, their farms and their ways of life, such as their methods of [[growing|grow]] food. Most of them had to walk more than 1,000 miles. Thousands died on the way – of cold, hunger and disease. Today, this terrible journey is known as the “[[Trail of Tears|trailoftears]]”.',
  'Later in the 19th century, the government [[established|establish]] the reservation system. Native Americans were forced to live on land that the government gave them. This land was often of [[poor|poor]] [[quality|quality]] and far away from their homelands.',
  'From the 1870s to the 1960s, many Native American children were taken away from their families and sent to boarding schools [[in order to|inorder]] make them fit into mainstream American culture. The children were not allowed to speak their own languages or practise their traditions. Many of them suffered from brutal [[treatment|treatment]] and [[despair|despair]], and many died.']},
 {type:'mc',title:'Check your understanding',intro:'Answer the questions about the text.',qs:[
  {q:'Why did so many Native Americans die in the 17th century?',o:['They got new diseases from Europe that they had never had before.','They had been fighting with each other for centuries.','There was not enough food because of a long winter.']},
  {q:'What happened in 1830?',o:['A law forced Native nations in the Southeast to move west of the Mississippi.','Native Americans in the Southeast sold their land and moved to the cities.','The first reservation was founded in Wyoming.']},
  {q:'Why does the text call the reservation land “poor”?',o:['It was of bad quality and far away from people’s homelands.','The people who lived there had no money.','The government had not paid for it.']},
  {q:'What was the aim of the boarding schools?',o:['to make Native American children fit into mainstream American culture','to teach children their own Native languages','to give children from poor families a free holiday']}]},
 {type:'timeline',title:'Timeline: Native Americans',lane:'green',show:['blue'],intro:'Now put the <b style="color:#1d5e31">green event cards</b> on the timeline.'},
 {type:'predictCheck',title:'Were you right?'},
 {type:'write',title:'Explain the changes',key:'mapexpl',min:40,target:'50–90 words',mapView:true,rows:7,intro:'Explain the changes on Uncle Joe’s maps. Use what you have learned from the video, the text and your timeline.',
  chips:[{h:'Explaining',p:['Between map 1 and map 2, …','One reason is that …','Another reason is that …','In 1830, …','Later, the government …','That’s why today …']},{h:'Linking words',p:['In addition,','As a consequence,','because','so','However,','After that,']}],
  checks:[{l:'You give at least two reasons (diseases, land, force, reservations …).',f:t=>(t.match(/disease|land|violen|forc|reservation|government|war|fight|took|taken|trail/gi)||[]).length>=2},{l:'You use at least two linking words.',f:t=>countHits(t,['in addition','as a consequence','because','so','however','that’s why','after that','also','later','one reason','another reason'])>=2}],miles:40},
 {type:'story',title:'A sad story',lines:[
  {who:'laura',t:'Now the maps make sense. That’s a really sad story.'},
  {who:'joe',t:'It is. But it’s not the end of the story. Native American communities are still here – and they are proud of their culture.'},
  {who:'joe',t:'The Wind River Reservation is only a 90-minute drive from here. Tomorrow I’ll take you there.'},
  {who:'nick',t:'Cool! Can I ask people questions for my project?'}]}
]}
];
