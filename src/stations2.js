/* =========================================================
   Stations 5–8
   ========================================================= */
const WR_COLS=[
 {k:'wr1',role:'A',l:'1 · Negative experiences for Native Americans in the past',ex:'put in boarding schools'},
 {k:'wr2',role:'A',l:'2 · Negative experiences with life on the reservation today',ex:'negative press'},
 {k:'wr3',role:'B',l:'3 · Positive aspects of life on the reservation today',ex:'don’t have to hide their culture anymore'},
 {k:'wr4',role:'B',l:'4 · Their hopes for the future',ex:'want to preserve identity for children and grandchildren'}];
const BLOG_OPINION_PHR=['In my opinion, …','I strongly believe that …','From my perspective, …','If you ask me, …','Personally, I …','As I see it, …','To some extent I agree that …','I used to think … but now …'];

const LAURA_MODEL=`<div class="ann">
<div class="small">Laura (15) · posted on the class pinboard</div>
<p><span class="antag t-h">Headline</span><span class="an an-h" style="font-family:Georgia,serif;font-size:22px;font-weight:700">Buffalo Bill: Time to stop cheering?</span></p>
<p><span class="antag t-f">First sentence</span><span class="an an-f">Last week I saw a huge statue of Buffalo Bill in Cody – and I wasn’t sure if I should take a selfie or feel bad about it.</span></p>
<p><span class="antag t-c">Other side</span><span class="an an-c">Don’t get me wrong: Buffalo Bill was an amazing showman. His “Wild West” shows travelled all over the world and made millions of people dream of the West. That’s why many people in Cody are proud of him – after all, he founded their town.</span></p>
<p><span class="antag t-a">Arguments</span><span class="an an-a">However, I think we have to look at the whole story. His shows presented Native Americans as wild enemies and turned real crimes into entertainment. In addition, he made a lot of money with stories that were simply not true. If you ask me, a hero should not get rich by telling lies about other people.</span></p>
<p><span class="antag t-l">Last sentence</span><span class="an an-l">So, should Cody pull down the statue? No – but let’s put a sign next to it that tells the whole story. History is more than a good show!</span></p>
</div>
<div class="card"><h4>👀 What makes Laura’s blog entry good?</h4><ul>
<li>📢 The <b>headline</b> is a question – it makes you curious.</li>
<li>💬 The <b>first sentence</b> is personal and shows her opinion right away (she isn’t sure Buffalo Bill is a hero).</li>
<li>🤔 She mentions <b>the other side</b> first …</li>
<li>💪 … and then gives her <b>arguments</b> with <b>examples</b>. Her strongest argument comes last.</li>
<li>🔗 <b>Linking words</b>: don’t get me wrong, that’s why, after all, however, in addition, if you ask me, so.</li>
<li>🙋 She <b>talks to her readers</b> (“should Cody …?”, “let’s …”).</li>
<li>🎯 The <b>last sentence</b> is short and memorable.</li></ul></div>`;

STATIONS.push(
/* ===================== 5 ===================== */
{id:'s5',n:5,e:'🏔️',t:'Wind River',sub:'Video & partner work',col:'#5f8a55',short:'Wind River',steps:[
 {type:'story',title:'On the road again',scene:{e:'🚙 🏔️',t:'Friday morning. A 90-minute drive through snowy hills.'},lines:[
  {who:'joe',t:'The Wind River Reservation is home to two nations: the <b>Eastern Shoshone</b> and the <b>Northern Arapaho</b>.'},
  {who:'nick',t:'How do people there feel about their situation today?'},
  {who:'laura',t:'There’s a short documentary in which people from the reservation talk about their lives. Let’s watch it – and listen carefully!'}],
  task:'Watch a video about the Wind River Reservation together with a partner. Each of you listens for different information. Then you share what you found out.'},
 {type:'match',title:'Words you will hear',intro:'Before you watch: match the words you will hear in the video with their meanings.',pairs:[
  ['to preserve','to keep something safe for the future'],['identity','who you are'],['to retain','to keep'],['oral history','stories that are told, not written down'],['to be punished','to get into trouble for something you did'],['educator','teacher'],['opportunity','a chance to do something']]},
 {type:'teacher',title:'Video: Wind River',video:'Wind River Reservation',roleKey:'s5',roleNames:{A:'the past & problems',B:'the good sides & hopes'},
  roles:{A:'<b>Listen for:</b><br>1 · negative experiences of Native Americans <b>in the past</b><br>2 · negative experiences with life on the reservation <b>today</b>',
         B:'<b>Listen for:</b><br>3 · <b>positive</b> aspects of life on the reservation today<br>4 · their <b>hopes</b> for the future'},
  tips:['Only listen for <b>your</b> two points. Your partner listens for the other two.','You can write keywords on paper while you watch.','Also think about this: How do the people feel about their situation today?']},
 {type:'rolenotes',title:'Your notes',roleKey:'s5',roleNames:{A:'the past & problems',B:'the good sides & hopes'},cols:WR_COLS,intro:'Write down keywords for <b>your</b> two columns. An example is given for each.'},
 {type:'partner',title:'Share with your partner',pid:'s5ex',h:'Tell each other what you found out',roleKey:'s5',roleNames:{A:'the past & problems',B:'the good sides & hopes'},
  roles:{A:'First <b>you</b> tell your partner about columns 1 and 2. Then listen and take notes on columns 3 and 4.',B:'First <b>listen</b> to your partner and take notes on columns 1 and 2. Then tell your partner about columns 3 and 4.'},
  steps:['Partner A starts and talks about the past and the problems today.','Partner B listens, asks questions and writes keywords below.','Then swap: Partner B talks about the good sides and the hopes.','Check together: Did you forget anything important?'],
  phr:[{h:'Telling',p:['In the past, many Native Americans …','They were punished for …','Today, a problem is that …','One speaker said that …','A positive thing is that …','They hope that …']},{h:'Asking',p:['What else did they say about …?','Can you say that again, please?','What do you mean by …?','How do you spell …?']}],
  notes:r=>WR_COLS.filter(c=>c.role!==(r||'A')).map(c=>({k:c.k,l:c.l+' <span class="small">(from your partner)</span>',ph:'e.g. '+c.ex}))},
 {type:'sort',title:'Check: sort the notes',intro:'Check your notes: sort the cards into the four columns. The examples are already there.',cats:[
  {id:'past',l:'1 · Negative in the past',col:'#c23b3b'},{id:'today',l:'2 · Negative today',col:'#c4532f'},{id:'pos',l:'3 · Positive today',col:'#2e8a49'},{id:'hope',l:'4 · Hopes for the future',col:'#3567a8'}],items:[
  {t:'put in boarding schools',c:'past',pre:true},{t:'negative press',c:'today',pre:true},{t:'don’t have to hide their culture anymore',c:'pos',pre:true},{t:'want to preserve identity for children and grandchildren',c:'hope',pre:true},
  {t:'punished for speaking their language',c:'past'},{t:'punished for talking about their history',c:'past'},{t:'had to be careful about showing their Native background',c:'past'},{t:'parents were afraid to teach their kids the language',c:'past'},
  {t:'the media focus on crime, drugs and gangs',c:'today'},{t:'people think it’s bad to live on a reservation',c:'today'},{t:'the good sides don’t get enough attention',c:'today'},{t:'they have to fight to keep what little was left',c:'today'},
  {t:'young people want to reconnect with their history',c:'pos'},{t:'children take part in ceremonies and learn the songs',c:'pos'},{t:'they use YouTube and social media to share their culture',c:'pos'},{t:'much better chances in education than before',c:'pos'},
  {t:'want to protect their land and resources',c:'hope'},{t:'hope the languages and the culture will grow again',c:'hope'},{t:'children can achieve whatever they want if they work hard',c:'hope'},{t:'kids can see role models, e.g. teachers, doctors or lawyers',c:'hope'}]},
 {type:'mc',title:'How do they feel?',intro:'Think about the whole video.',qs:[
  {q:'How do the people in the video feel about their situation today?',o:['They are optimistic that they can keep their traditions alive.','They are sad because there is no way to improve their situation.','They are angry about the way they are treated by white Americans.'],fb:'Yes – several speakers say they are optimistic and proud.'},
  {q:'Why are the media criticised in the video?',o:['They mostly show crime, drugs and gangs and ignore the good sides.','They don’t report about the reservation at all.','They only show the beautiful landscape.']},
  {q:'Who often keeps Native history and culture alive?',o:['family members like grandparents, aunts and uncles','the government','TV documentaries']}]},
 {type:'match',title:'Why languages matter',intro:'Why are their languages so important? Match the speakers’ words with what they mean.',pairs:[
  ['Wayne C’Hair: “… it is who we are: it is our identity.”','The language shows who the Arapaho people are.'],
  ['Roberta Engavo: “… it’s like a bridge …”','The language connects you with what you want to know in life.'],
  ['Marian Scott: “… a gift from the creator and it’s sacred.”','The language is something holy.']]},
 {type:'write',title:'Explain',key:'language',min:35,target:'40–80 words',rows:6,intro:'Explain why keeping their language and traditions alive is so important to the people in the video.',
  chips:[{h:'Explaining',p:['For the people in the video, their language is …','Keeping traditions alive is important because …','In the past, many of them were not allowed to …','That’s why …','Today, young people …','One speaker compares the language to …']},{h:'Useful words',p:['identity','pride / proud','ceremonies','pass on','grandparents','connection','sacred']}],
  checks:[{l:'You give at least one reason.',f:t=>/because|that’s why|that's why|so |as a consequence|since/i.test(t)},{l:'You mention the past or the boarding schools.',f:t=>/past|boarding|punish|not allowed|hide/i.test(t)}],miles:40},
 {type:'story',title:'Back in the car',lines:[
  {who:'laura',t:'I really liked how proud they are of their culture.'},
  {who:'nick',t:'Me too. I’ll definitely use that for my blog entry.'},
  {who:'jane',t:'Welcome back! Oh, {name} – your phone has been buzzing all afternoon!'}]}
]},
/* ===================== 6 ===================== */
{id:'s6',n:6,e:'✉️',t:'Email Home',sub:'Short email',col:'#1f7a80',short:'Email Home',steps:[
 {type:'story',title:'A message from home',lines:[
  {who:'phone',from:'📱 Lena (your best friend in Germany)',msgs:['Heyyy! How’s America?? 🇺🇸','You haven’t written for days!!! 😤','Send me an email and tell me EVERYTHING! 😍']},
  {who:'laura',t:'You should write back. A short email is enough – Lena will be happy!'}],
  task:'Write a short email to your best friend Lena in Germany. First find out what a good informal email looks like.'},
 {type:'order',title:'Parts of an email',intro:'Here is an email from another exchange student. Put the parts in the right order.',
  items:['Subject: Greetings from the Wild West! 🤠','Hi Lena,','How are you? Sorry I haven’t written for so long – it’s been a crazy week!','We had been travelling for almost ten hours when we finally arrived in Cody, Wyoming. Yesterday we visited the Wind River Reservation and learned a lot about Native American history.','Tomorrow is Thanksgiving – I can’t wait! Write back soon!','Love,\nSophie'],
  labels:['subject line','greeting','opening','main part','closing','sign-off'],after:'✓ Perfect! An informal email has a <b>subject line</b>, a <b>greeting</b>, an <b>opening</b> line, a <b>main part</b>, a <b>closing</b> line and a <b>sign-off</b>.'},
 {type:'sort',title:'Friendly or too formal?',intro:'Which phrases are good for an email to a friend? Which are too formal?',cats:[{id:'ok',l:'😊 Great for an email to a friend',col:'#2e8a49'},{id:'formal',l:'🎩 Too formal',col:'#7b5aa6'}],items:[
  {t:'Hi Lena,',c:'ok'},{t:'Dear Sir or Madam,',c:'formal'},{t:'How are you?',c:'ok'},{t:'I am writing to inform you that …',c:'formal'},{t:'Guess what?',c:'ok'},{t:'I look forward to hearing from you.',c:'formal'},
  {t:'Write back soon!',c:'ok'},{t:'Yours faithfully,',c:'formal'},{t:'Love,',c:'ok'},{t:'See you soon!',c:'ok'}]},
 {type:'write',title:'Write your email',key:'email',min:60,max:120,target:'60–100 words',rows:9,
  intro:'Write an email to Lena (60–100 words). Tell her: <b>where</b> you are, <b>what</b> you have done and <b>one thing</b> you have learned or that surprised you. Use the <b>past perfect progressive</b> at least once.',
  field:{l:'Subject',ph:'e.g. Greetings from Wyoming!',req:true},label:'Email to Lena',ph:'Hi Lena,\n\n…',
  chips:[{h:'Start & end',p:['Hi Lena,','How are you?','Sorry I haven’t written for so long.','Write back soon!','I miss you!','Love,','See you soon,']},{h:'Telling news',p:['Guess what?','We had been driving for hours when …','Yesterday we visited …','I learned that …','The most surprising thing was …','It was amazing!']}],
  checks:[{l:'Greeting (e.g. Hi Lena,)',f:t=>/^\s*(hi|hello|hey|dear)\b/i.test(t)},{l:'A question to Lena',f:t=>/\?/.test(t)},{l:'Sign-off (e.g. Love, / See you soon,)',f:t=>/(love|best wishes|see you|bye|cheers|take care|hugs|xoxo)[,!.\s]*\n?\s*\S*\s*$/i.test(t.trim())||/\n\s*(love|best wishes|see you|bye|cheers|take care|hugs)/i.test(t)},
   {l:'At least one past perfect progressive (had been …ing)',f:t=>/\b(had|'d|’d)\s+been\s+\w+ing\b/i.test(t)},{l:'60–100 words',f:(t,f,n)=>n>=60&&n<=105},
   {l:'Two past perfect progressives',f:t=>(t.match(/\b(had|'d|’d)\s+been\s+\w+ing\b/gi)||[]).length>=2,bonus:20,id:'ppp_email'}],
  dl:()=>({file:'Email-to-Lena_'+fileSafe(S.name)+'.txt',text:'EMAIL HOME\nWritten by: '+(S.name||'')+'\nDate: '+today()+'\n\nTo: Lena\nSubject: '+(S.texts.email_f||'')+'\n\n'+(S.texts.email||'')+'\n\n('+wc(S.texts.email)+' words)'}),
  doneLabel:'📨 Send email',miles:50},
 {type:'story',title:'Email sent',lines:[
  {who:'phone',from:'📱 Lena',msgs:['OMG, your email!!! 😍 Sounds amazing!','Happy Thanksgiving! 🦃']},
  {who:'nick',t:'Hey {name}, look at this – I found two blog entries about Thanksgiving. Two teenagers with very different opinions!'}]}
]},
/* ===================== 7 ===================== */
{id:'s7',n:7,e:'🦃',t:'Two Views on Thanksgiving',sub:'Reading & partner work',col:'#a2401f',short:'Two Views',steps:[
 {type:'story',title:'Thanksgiving Day',scene:{e:'🦃 🥧 🍂',t:'Thursday. The house smells of turkey and pumpkin pie.'},lines:[
  {who:'nick',t:'For my project I wanted to know how Native Americans feel about Thanksgiving. I found two blog entries.'},
  {who:'laura',t:'Let’s split them up: one of you reads the first one, the other one reads the second. Then you tell each other.'},
  {who:'nick',t:'Good idea. Tala is Lakota. Ethan is from Ohio. They have very different opinions.'}],
  task:'🤝 Work with a partner. <b>Partner A</b> reads Tala’s blog entry, <b>Partner B</b> reads Ethan’s. Find the arguments and tell each other.'},
 {type:'roleRead',title:'Read your blog entry',roleKey:'s7',roleNames:{A:'Tala',B:'Ethan'},intro:'Read your blog entry carefully. Tap the highlighted words if you need help.',note:'💡 Look for arguments <b>for</b> and <b>against</b> celebrating Thanksgiving.'},
 {type:'sort',title:'Your blogger’s arguments',intro:'Sort the arguments from <b>your</b> blog entry: for or against celebrating Thanksgiving?',cats:ARG_CATS,itemsFn:()=>{ const r=S.roles.s7||'A'; return ARGS.filter(a=>a.who===r).map(a=>({t:a.t,c:a.c})); }},
 {type:'partner',title:'Tell your partner',pid:'s7ex',h:'Tell your partner about your blogger',roleKey:'s7',roleNames:{A:'Tala',B:'Ethan'},
  roles:{A:'You read <b>Tala’s</b> blog entry. Tell your partner about it. Then listen to your partner and take notes on <b>Ethan’s</b> arguments.',B:'You read <b>Ethan’s</b> blog entry. Listen to your partner first and take notes on <b>Tala’s</b> arguments. Then tell your partner about Ethan.'},
  steps:['Partner A starts: Who is your blogger? What is his or her opinion? What are the arguments?','Partner B listens and writes keywords below.','Swap roles.','Compare: Do Tala and Ethan agree on anything?'],
  phr:[{h:'Telling',p:['My blogger is called … She / He is … years old.','She / He thinks that …','One argument for / against celebrating is …','She / He also says that …','In the end, she / he …']},{h:'Listening',p:['Sorry, could you repeat that?','What do you mean by …?','So you’re saying that …?','Interesting! Does she / he also …?']}],
  notes:r=>[{k:'s7notes',l:'Your partner’s blogger: '+((r||'A')==='A'?'Ethan':'Tala')+' – arguments',ph:'Keywords …',rows:4}],timer:6},
 {type:'roleRead',title:'Read the other text',roleKey:'s7',roleNames:{A:'Tala',B:'Ethan'},other:true,intro:'Now read your partner’s blog entry. Did your partner tell you everything?'},
 {type:'sort',title:'All arguments',intro:'Now sort the arguments from your <b>partner’s</b> blog entry.',cats:ARG_CATS,itemsFn:()=>{ const r=S.roles.s7||'A'; return ARGS.filter(a=>a.who!==r).map(a=>({t:a.t,c:a.c})); }},
 {type:'tapfind',title:'Phrase hunt',intro:'Collect phrases to express your opinion! Tap all <b>11</b> opinion phrases in the two blog entries. They go into your phrase bank for your own blog entry.',label:'Phrases',
  texts:[{title:'Tala: '+BLOGS.A.title,text:BLOGS.A.paras.join('\n\n')},{title:'Ethan: '+BLOGS.B.title,text:BLOGS.B.paras.join('\n\n')}],
  onFound:t=>{ if(!S.phrases.includes(t)){ S.phrases.push(t); save(); } },after:'🧰 All phrases are now in your phrase bank. You will need them for your blog entry!'},
 {type:'mc',title:'Compare',intro:'Compare the two blog entries.',qs:[
  {q:'Which statement is true for <b>both</b> bloggers?',o:['Both think that being grateful is important.','Both celebrate with turkey and football.','Both think the holiday should be cancelled.']},
  {q:'What does Tala’s family do on Thanksgiving?',o:['They go to a pow-wow.','They stay at home and watch football.','They visit Ethan’s family.']},
  {q:'What does Ethan think about the story of the “first Thanksgiving”?',o:['It’s often far too simple.','It’s completely true.','It isn’t important at all.']}]},
 {type:'story',title:'After dinner',lines:[
  {who:'jane',t:'More pie, anyone? 🥧'},
  {who:'nick',t:'No thanks, I’m full! But I think I know now what I want to say in my blog entry.'},
  {who:'laura',t:'Then let’s get to work, Nick. {name} is the best writer of us three – they’ll help you!'},
  {who:'you',t:'Sure! Let’s go to the blog workshop!'}]}
]},
/* ===================== 8 ===================== */
{id:'s8',n:8,e:'✍️',t:'The Blog Workshop',sub:'Writing a blog entry',col:'#c99a1c',short:'Blog Workshop',steps:[
 {type:'story',title:'The pinboard',lines:[
  {who:'nick',t:'Our history teacher has made a digital pinboard for National Native American Heritage Month. Every week, we post blog entries on a new topic.'},
  {who:'nick',t:'This week’s topic is: <b>“Celebrate Thanksgiving?”</b> 😬'},
  {who:'laura',t:'And you promised that {name} would help you!'},
  {who:'nick',t:'Honestly, I need help. I’ve never written a blog entry before.'}],
  task:'Learn step by step how a good blog entry works. Then write <b>Nick’s blog entry</b> for the class pinboard. Your goal: publish it! 📌'},
 {type:'match',title:'Word power',intro:'Words for your blog: match the words and the definitions. There is one definition too many.',pairs:[
  ['headdress','something made of feathers that you wear on your head'],['pow-wow','a large meeting for socialising, dancing and singing'],['ceremony','a formal event'],['reservation','a separate area of land for a group of people to live in'],['colony','an area or country that is controlled by another country'],['trail','a route that you follow to get somewhere'],['frontier','a border between two areas or countries']],extra:['a place to relax']},
 {type:'info',title:'What is a blog entry?',html:`<h3>📝 What is a blog entry?</h3>
<p>A blog entry is a text on a website. You share your <b>opinion</b> or your experiences with lots of readers – and you want them to <b>read to the end</b> and <b>agree with you</b>.</p>
<h4>A good blog entry has …</h4>
<ul><li>📢 a <b>catchy headline</b> – there are 28 students in your class: make sure they want to read <i>your</i> post first!</li>
<li>💬 a <b>first sentence</b> that expresses your opinion right away</li>
<li>💪 <b>arguments, arguments, arguments</b> – with examples – to convince your readers</li>
<li>🔗 <b>linking words</b> (in addition, however, after all, that’s why …)</li>
<li>🙋 a <b>personal, lively style</b>: talk to your readers (“Have you ever …?”, “Imagine …”)</li>
<li>🎯 a <b>last sentence</b>: a final statement your readers will remember</li></ul>
<h4>Email to a friend or blog entry?</h4>
<table class="gtable"><tr><td></td><td><b>✉️ Email to a friend</b></td><td><b>✍️ Blog entry</b></td></tr>
<tr><td>👥</td><td>one person you know</td><td>many readers</td></tr>
<tr><td>▶️</td><td>Hi Lena,</td><td>a catchy headline</td></tr>
<tr><td>🎯</td><td>tell news, keep in touch</td><td>give your opinion and convince your readers</td></tr>
<tr><td>⏹️</td><td>Love, …</td><td>a memorable final statement</td></tr></table>
<p>📏 Length: about <b>150–200 words</b>.</p>`},
 {type:'segtap',title:'Checklist detective',intro:'Read Ethan’s blog entry again. Find the parts of the checklist. Follow the instructions in the black box.',blog:BLOGS.B,
  segs:[{k:'head',t:'Let’s be thankful – and honest'},{p:1,k:'first',t:'I love Thanksgiving!'},{p:1,k:'arg',t:'Personally, it’s my favourite day of the year: the whole family comes together, we cook for hours, we laugh and we talk until late at night.'},
   {p:2,k:'counter',t:'To some extent I agree with people who say that the holiday abuses Native American history. The story of the “first Thanksgiving” is often far too simple.'},{p:2,k:'arg',t:'But as far as I know, most families don’t celebrate the settlers – they celebrate being together.'},
   {p:2,k:'body',t:'My little cousins aren’t even aware of the history yet. In my opinion, we should tell them the true story – and still enjoy the day.'},
   {p:3,k:'arg',t:'After all, the first harvest celebration was only possible because Native Americans showed the settlers how to grow food and survive. So before we eat, we say a short prayer and thank them, too.'},
   {p:3,k:'last',t:'We should be honest about the past, but I strongly believe that everyone can be grateful for something.'}],
  qs:[{q:'📢 Tap the headline.',ok:['head'],lab:'headline'},{q:'💬 Tap the first sentence. (Does Ethan give his opinion right away?)',ok:['first'],lab:'first sentence'},{q:'💪 Tap an argument FOR celebrating Thanksgiving.',ok:['arg'],lab:'argument'},
   {q:'🤔 Ethan also mentions the other side. Tap the part where he does this.',ok:['counter'],lab:'other side'},{q:'🎯 Tap the last sentence – his final statement.',ok:['last'],lab:'last sentence'}]},
 {type:'rate',title:'Good, OK or not so good?',intro:'Here are examples from Nick’s class. Are they good, OK or not so good? Decide – then read our view.',groups:[
  {title:'📢 Headlines',items:[
   {t:'My opinion',a:'bad',why:'boring – it doesn’t say what the topic is.'},
   {t:'Thanksgiving: Thank you for what, exactly?',a:'good',why:'a question that makes readers curious and shows the topic.'},
   {t:'You must read this',a:'bad',why:'it sounds like clickbait and doesn’t tell you the topic.'},
   {t:'Turkey, family – and a dark history',a:'good',why:'short, surprising and it shows both sides.'},
   {t:'Thanksgiving blog entry',a:'bad',why:'it only says what the text is – nobody gets curious.'},
   {t:'A holiday for everyone?',a:'ok',why:'a good question, but it could say more clearly what it’s about.'}]},
  {title:'💬 First sentences',items:[
   {t:'In this blog entry, I would like to express my opinion.',a:'bad',why:'boring – and you still don’t know the opinion.'},
   {t:'I used to love Thanksgiving – until I learned what really happened.',a:'good',why:'personal, shows the opinion and makes you want to read on.'},
   {t:'Our teacher has asked us to write a blog entry.',a:'bad',why:'readers don’t care about the homework – give your opinion!'},
   {t:'Should we celebrate Thanksgiving? I’m not so sure anymore.',a:'good',why:'a question plus an honest opinion right away.'},
   {t:'Thanksgiving is a holiday in November.',a:'ok',why:'correct, but everybody knows that – no opinion yet.'}]},
  {title:'🎯 Last sentences',items:[
   {t:'That was my blog entry.',a:'bad',why:'readers can see that – it’s not a final statement.'},
   {t:'So this year, before we eat, I’ll say thank you to the people who were here first.',a:'good',why:'personal and memorable – a strong ending.'},
   {t:'There are no more arguments I can think of.',a:'bad',why:'it sounds as if you have given up.'},
   {t:'Everyone must decide for themselves.',a:'ok',why:'OK, but a bit weak – what do YOU think?'},
   {t:'Let’s stop telling half the story – and start being thankful for the whole truth.',a:'good',why:'catchy and it sums up the opinion.'}]}]},
 {type:'partner',title:'Headline battle',pid:'s8head',h:'Headline battle! 🥊',text:'Nick needs a catchy headline for his blog entry.',
  steps:['Each of you thinks of <b>two</b> headlines for Nick’s blog entry. Write them down below.','Read your headlines to your partner. Explain why you like them.','Decide together: Which headline is the best? Mark it with a ⭐.'],
  phr:[{h:'Tips for headlines',p:['short (3–8 words)','makes readers curious','shows the topic','a question, a surprise or a play on words']},{h:'Discussing',p:['I like … because it makes me curious.','… is a bit boring because …','… is too long.','What about …?','Let’s take … – it’s really catchy!']}],
  notes:[{k:'headlines',l:'Our headlines (mark the best one with ⭐)',ph:'1. …\n2. …\n3. …\n4. …',rows:4}],timer:5},
 {type:'info',title:'A model blog entry',html:'<h3>📖 A model blog entry</h3><p>Laura has written a blog entry about a different topic. Look at how she does it – the colours show the parts of the checklist.</p>'+LAURA_MODEL},
 {type:'chips',title:'Linking words',intro:'Linking words make your blog entry easy to follow. Choose the best one.',items:[
  'Buffalo Bill was a great showman. ((However,*|Because|In addition,)) his shows told lies about Native Americans.',
  'Many people in Cody are proud of him. ((After all,*|However,|Instead,)) he founded their town.',
  'His shows were unfair. ((In addition,*|However,|Instead,)) he made a lot of money with them.',
  'Native Americans lost their land. ((As a consequence,*|In addition,|Personally,)) they had to move to reservations.',
  'Tala’s family doesn’t eat turkey on Thanksgiving. ((Instead,*|After all,|Because)) they go to a pow-wow.',
  'The holiday brings families together. ((That’s why*|Although|Instead)) many people love it.']},
 {type:'sort',title:'Nick: before & after',intro:'What did Nick probably think <b>before</b> the trip? What did he learn <b>during</b> the trip?',cats:[{id:'before',l:'💭 Nick BEFORE the trip',col:'#7b5aa6'},{id:'after',l:'💡 What Nick learned DURING the trip',col:'#1f7a80'}],items:[
  {t:'Thanksgiving is all about turkey and pumpkin pie.',c:'before'},{t:'The settlers and the Native Americans were best friends.',c:'before'},{t:'Thanksgiving is a happy holiday for everybody.',c:'before'},
  {t:'Native Americans lost most of their land.',c:'after'},{t:'For some Native Americans, Thanksgiving is a sad day.',c:'after'},{t:'Native Americans are proud of their culture and keep it alive.',c:'after'}]},
 {type:'multi',title:'Nick’s opinion',key:'nick',min:3,q1:'Which arguments would Nick probably use now? (Think about the trip and the two blog entries.)',
  opts:['The holiday reminds people of a painful history.','For some people, it stands for murder and slavery rather than friendship.','Schools should teach what really happened.','The holiday brings families together.','Being grateful is important.','Native Americans showed the settlers how to survive – we can thank them.','Most families celebrate being together, not the settlers.','We should learn about Native American culture today, not only about the past.','Native Americans are proud of their culture and keep their languages alive.'],
  q2:'What is Nick’s opinion now? Decide.',pos:['We shouldn’t celebrate Thanksgiving.','We can celebrate Thanksgiving – but we must tell the whole story.','I’m not sure yet – both sides have good points.'],
  fb:'💡 There’s no wrong answer here – just make sure that Nick’s arguments fit his opinion!'},
 {type:'planner',title:'Plan the blog entry',intro:'Plan Nick’s blog entry. Write keywords or short sentences.',fields:[
  {k:'head',l:'📢 Headline',ph:'Your best headline from the headline battle?',req:true},{k:'first',l:'💬 First sentence – Nick’s opinion right away',ph:'e.g. I used to …',req:true},
  {k:'a1',l:'💪 Argument 1',req:true},{k:'e1',l:'↳ Example / explanation for argument 1'},{k:'a2',l:'💪 Argument 2',req:true},{k:'e2',l:'↳ Example / explanation for argument 2'},
  {k:'a3',l:'🤔 Argument 3 or the other side (optional)'},{k:'last',l:'🎯 Last sentence – a final statement readers will remember',req:true}]},
 {type:'write',title:'Write the blog entry',key:'blog',min:120,max:220,target:'150–200 words',rows:10,intro:'Write Nick’s blog entry for the class pinboard. Use your plan, the phrases and the checklist.',
  show:()=>{ const T=S.texts; const f=[['📢','head'],['💬','first'],['💪','a1'],['↳','e1'],['💪','a2'],['↳','e2'],['🤔','a3'],['🎯','last']].filter(x=>T['plan_'+x[1]]);
    return f.length?'<h4>🗂️ Your plan</h4>'+f.map(x=>'<div>'+x[0]+' '+esc(T['plan_'+x[1]])+'</div>').join(''):''; },
  field:{l:'Headline',ph:'A catchy headline …',req:true},label:'Nick’s blog entry',ph:'Write Nick’s blog entry here …',
  chips:()=>[{h:'Your phrase bank (from the blog entries)',p:S.phrases.length?S.phrases.map(p=>p.charAt(0).toUpperCase()+p.slice(1)+' …'):BLOG_OPINION_PHR.slice(0,4)},{h:'Giving your opinion',p:BLOG_OPINION_PHR},
   {h:'Linking words',p:['First of all,','In addition,','However,','On the other hand,','As a consequence,','That’s why','After all,','To sum up,']},
   {h:'Talking to your readers',p:['Have you ever thought about …?','Imagine …','Let’s be honest:','What do you think?','So, should we …?']},{h:'The trip',p:['When I came to Wyoming, …','I had been looking forward to Thanksgiving for weeks, but …','At the Wind River Reservation, I learned that …','Uncle Joe’s maps showed me that …']}],
  checks:[{l:'Catchy headline',f:(t,f)=>f.trim().length>2},{l:'Your opinion (e.g. In my opinion, …)',f:t=>countHits(t,OPINION)>=1},{l:'At least 3 linking words',f:t=>countHits(t,LINKS)>=3},
   {l:'You talk to your readers (a question)',f:t=>/\?/.test(t)},{l:'150–200 words',f:(t,f,n)=>n>=150&&n<=210},
   {l:'Use the past perfect progressive once',f:t=>/\b(had|'d|’d)\s+been\s+\w+ing\b/i.test(t),bonus:20,id:'ppp_blog'}],
  dl:()=>({file:'Blog-entry_DRAFT_'+fileSafe(S.name)+'.txt',text:blogText()}),doneLabel:'Finish my draft ✓',miles:60},
 {type:'peer',title:'Peer feedback'},
 {type:'write',title:'Improve your text',key:'blog',flag:'w_blog_rev',min:120,max:220,target:'150–200 words',rows:10,intro:'Read your partner’s feedback. Then improve your blog entry – make it even better!',
  show:()=>{ const fb=S.texts.fb; if(!fb||!fb.done) return ''; return '<h4>💌 Your partner’s feedback</h4><div>⭐ '+esc(fb.s1||'')+'</div>'+(fb.s2?'<div>⭐ '+esc(fb.s2)+'</div>':'')+'<div>🌠 <b>Wish:</b> '+esc(fb.w||'')+'</div>'; },
  field:{l:'Headline',ph:'A catchy headline …',req:true},label:'Nick’s blog entry',
  chips:()=>[{h:'Linking words',p:['First of all,','In addition,','However,','On the other hand,','As a consequence,','That’s why','After all,','To sum up,']},{h:'Giving your opinion',p:BLOG_OPINION_PHR}],
  checks:[{l:'Catchy headline',f:(t,f)=>f.trim().length>2},{l:'Your opinion',f:t=>countHits(t,OPINION)>=1},{l:'At least 3 linking words',f:t=>countHits(t,LINKS)>=3},{l:'You talk to your readers (a question)',f:t=>/\?/.test(t)},{l:'150–200 words',f:(t,f,n)=>n>=150&&n<=210},
   {l:'I have worked on my partner’s wish',f:t=>t!==(S.texts.blog_draft||'')}],
  dl:()=>({file:'Blog-entry_'+fileSafe(S.name)+'.txt',text:blogText()}),doneLabel:'My blog entry is ready ✓',miles:40},
 {type:'publish',title:'Publish!',intro:'Publish Nick’s blog entry on the class pinboard – and download it to your iPad.'}
]}
);
