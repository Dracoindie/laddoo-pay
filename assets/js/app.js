(function(){
/* ================= icons ================= */
const C=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const P={
  home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  clock:C(12,12,9)+'M12 7v5l3.5 2',
  scan:'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16',
  users:'M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1'+C(9,7,4)+'M22 20v-1a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  user:'M20 21v-1a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v1'+C(12,7,4),
  send:'M7 17 17 7M8 7h9v9',
  req:'M17 7 7 17M16 17H7V8',
  split:'M12 3v6M12 9 5 21M12 9l7 12M8 15h8',
  bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a2 2 0 0 0 3.4 0',
  shield:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  shieldok:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM8.5 12l2.5 2.5 4.5-5',
  check:'M20 6 9 17l-5-5',
  x:'M18 6 6 18M6 6l12 12',
  back:'M15 18l-6-6 6-6',
  chev:'M9 18l6-6-6-6',
  search:C(11,11,7)+'M21 21l-4.3-4.3',
  eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z'+C(12,12,3),
  eyeoff:'M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2',
  bank:'M3 21h18M5 21V10M19 21V10M9.5 21V10M14.5 21V10M2 10l10-6 10 6z',
  alert:'M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  plus:'M12 5v14M5 12h14',
  del:'M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM18 9l-6 6M12 9l6 6',
  image:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM21 15l-5-5L5 21'+C(8.5,8.5,1.5),
  flash:'M13 2 3 14h9l-1 8 10-12h-9l1-8z',
  qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM18 18h3v3h-3zM14 20h1M20 14h1',
  copy:'M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
  globe:C(12,12,9)+'M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
  moon:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
  info:C(12,12,9)+'M12 16v-4M12 8h.01',
  flame:'M12 22c4.4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 2.6 7 7 7z',
  star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  phone:'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2',
  tv:'M3 7h18v12H3zM8 3l4 4 4-4',
  drop:'M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z',
  car:'M5 17h14v-5l-2-5H7l-2 5zM5 12h14M7.5 17v2M16.5 17v2'+C(8,14.5,.8)+C(16,14.5,.8),
  bowl:'M3 11h18a9 9 0 0 1-18 0zM8 7q1.2-2 0-4M12 7q1.2-2 0-4M16 7q1.2-2 0-4',
  cart:'M3 4h2l2.4 11h10.8L21 7H6'+C(9,19,1.4)+C(17,19,1.4),
  bag:'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',
  coins:C(9,9,6)+'M15.5 9.5a6 6 0 1 1-6 6.4M8 7h2v4',
  jar:'M9 3h6M8.5 6c-3 1.5-5 4.4-5 8 0 4.4 3.8 7 8.5 7s8.5-2.6 8.5-7c0-3.6-2-6.5-5-8zM10 9h4',
  pulse:'M3 12h4l2-6 4 12 2-6h6',
  logout:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
  bellring:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9',
  share:C(18,5,3)+C(6,12,3)+C(18,19,3)+'M8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
  mic:'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
  gift:'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C10 4 6 4 6 6.5S12 8 12 8zM12 8c2-4 6-4 6-1.5S12 8 12 8z',
  envelope:'M3 6h18v13H3zM3 6l9 7 9-7',
  gold:'M3 19l2.5-7h13L21 19zM7.5 12l2-5h5l2 5',
  wallet:'M4 7h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v3M16 13.5h.01',
  ticket:'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v10',
  repeat:'M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3',
};
const ic=(n,s=22,w=2)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const hydrate=root=>root.querySelectorAll('[data-i]').forEach(el=>{el.innerHTML=ic(el.dataset.i,+el.dataset.s||22)});

/* ================= helpers ================= */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Number(n).toLocaleString('en-IN',{minimumFractionDigits:(Math.round(n*100)%100)?2:0,maximumFractionDigits:2});
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const initials=n=>n.split(/[\s.@_]+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('');
const avatar=(p,cls='')=>{const h=hash(p.name)%360;return `<span class="av ${p.merchant?'m':''} ${cls}" style="--h:${h}">${esc(initials(p.name))}</span>`};
const dayStart=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x.getTime()};
const dayLabel=ts=>{const diff=Math.round((dayStart(Date.now())-dayStart(ts))/864e5);if(diff===0)return'Today';if(diff===1)return'Yesterday';return new Date(ts).toLocaleDateString('en-IN',{day:'numeric',month:'short'})};
const timeLabel=ts=>new Date(ts).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'});
const refNo=id=>'LDO'+String(hash('ref'+id)).padStart(10,'0').slice(0,10)+String(hash(id)%100).padStart(2,'0');
let toastT;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2400)};

/* ================= sample data ================= */
const ME={id:'me',name:'Riya Mehta',handle:'riya.m@laddoo'};
const contacts=[
  {id:'kabir',name:'Kabir Anand',handle:'kabir.a@laddoo'},
  {id:'meera',name:'Meera Iyer',handle:'meera.iyer@laddoo'},
  {id:'dev',name:'Dev Malhotra',handle:'devm@laddoo'},
  {id:'sana',name:'Sana Qureshi',handle:'sana.q@laddoo'},
  {id:'arjun',name:'Arjun Rao',handle:'arjunrao@laddoo'},
  {id:'tapri',name:'Tapri No. 9',handle:'tapri9@laddoo',merchant:true,verified:true},
  {id:'greenleaf',name:'Greenleaf Grocers',handle:'greenleaf@laddoo',merchant:true,verified:true},
  {id:'citypower',name:'City Power Co.',handle:'citypower@laddoo',merchant:true,verified:true},
  {id:'lumen',name:'Lumen Studio Payroll',handle:'payroll.lumen@laddoo',merchant:true,verified:true},
  {id:'zomato',name:'Zomato',handle:'zomato@laddoo',merchant:true,verified:true},{id:'swiggy',name:'Swiggy',handle:'swiggy@laddoo',merchant:true,verified:true},
  {id:'blinkit',name:'Blinkit',handle:'blinkit@laddoo',merchant:true,verified:true},{id:'zepto',name:'Zepto',handle:'zepto@laddoo',merchant:true,verified:true},
  {id:'flipkart',name:'Flipkart',handle:'flipkart@laddoo',merchant:true,verified:true},{id:'amazon',name:'Amazon',handle:'amazon@laddoo',merchant:true,verified:true},
];
const byId=id=>id==='me'?ME:contacts.find(c=>c.id===id);
const S={
  balance:24580.5, gullak:1284, goal:{name:'Goa trip fund',target:5000}, roundTo:10, kavach:true, revealed:false,
  txns:[], requests:[
    {id:'r2',risk:'high',name:'Prize Desk',handle:'prize.desk@laddoo',amount:99,note:'Processing fee to release your ₹5,000 reward',reports:37},
    {id:'r1',from:'kabir',amount:450,note:'Pizza Friday, your share'},
  ],
  tolis:[
    {id:'flat',name:'Flat 302',sub:'Rent, bills and groceries',members:['me','kabir','meera','dev'],entries:[
      {by:'meera',amt:2400,desc:'Wi-Fi + electricity',split:['me','kabir','meera','dev'],d:2},
      {by:'me',amt:1180,desc:'Groceries',split:['me','kabir','meera','dev'],d:4},
      {by:'kabir',amt:640,desc:'Cooking gas refill',split:['me','kabir','meera','dev'],d:6},
      {by:'dev',amt:360,desc:'Cleaning supplies',split:['me','kabir','meera','dev'],d:9},
    ]},
    {id:'goa',name:'Goa, 19–23 Dec',sub:'Trip with college gang',members:['me','sana','arjun','kabir','meera'],entries:[
      {by:'sana',amt:12500,desc:'Villa deposit',split:['me','sana','arjun','kabir','meera'],d:3},
      {by:'me',amt:4200,desc:'Train tickets',split:['me','sana','arjun','kabir','meera'],d:5},
    ]},
    {id:'office',name:'Lunch crew',sub:'Office lunches',members:['me','dev','arjun'],entries:[
      {by:'arjun',amt:780,desc:'Thali Thursday',split:['me','dev','arjun'],d:1},
      {by:'me',amt:780,desc:'Biryani day',split:['me','dev','arjun'],d:8},
      {settle:true,from:'dev',to:'me',amt:260,d:7},{settle:true,from:'me',to:'arjun',amt:260,d:1}
    ]},
  ],
  notifs:[
    {i:'shield',t:'Kavach flagged a request',s:'prize.desk@laddoo asked for ₹99. It has been reported 37 times this week.',when:'12 min ago',tone:'danger'},
    {i:'jar',t:'Gullak crossed ₹1,250',s:'You are 26% of the way to your Goa trip fund.',when:'Yesterday',tone:'ok'},
    {i:'users',t:'Meera added a bill in Flat 302',s:'Wi-Fi + electricity, ₹2,400. Your share is ₹600.',when:'2 days ago',tone:'ok'},
  ]
};
S.badges=new Set(['saver','split','early','streak']);S.newBadge=null;
const STICKERS=[
  {k:'saver',n:'Coin collector',i:'jar',c:'#FFC933',d:'Saved your first ₹1,000 in the Gullak.'},
  {k:'split',n:'Fair splitter',i:'users',c:'#9A7BFF',d:'Split 5 bills with a toli.'},
  {k:'early',n:'Early bird',i:'star',c:'#33D19B',d:'Paid a friend back the same day.'},
  {k:'streak',n:'On fire',i:'flame',c:'#FF8C69',d:'Saved spare change 5 days in a row.'},
  {k:'scam',n:'Scam spotter',i:'shield',c:'#FF77B0',d:'Reported a scam request. Thanks for keeping others safe!'},
  {k:'goal',n:'Goal getter',i:'check',c:'#3D7BFF',d:'Fill your Gullak goal.'},
  {k:'scan',n:'Quick scanner',i:'scan',c:'#4DB5FF',d:'Pay a shop by scanning its QR code.'},
  {k:'kind',n:'Big heart',i:'send',c:'#F0482F',d:'Send money with a thank-you note.'},
];
function award(k){if(S.badges.has(k)||!isPlay())return;S.badges.add(k);S.newBadge=k;const st=STICKERS.find(x=>x.k===k);setTimeout(()=>{confetti();toast('New sticker unlocked: '+st.n+'!')},400)}
const ru=a=>{if(!S.roundTo)return 0;const r=Math.ceil(a/S.roundTo)*S.roundTo-a;return Math.round(r*100)/100};
(function seed(){
  const now=Date.now(), mk=(d,h)=>{const x=new Date(now-d*864e5);x.setHours(Math.floor(h),Math.round((h%1)*60),0,0);return x.getTime()};
  const rows=[
    ['out','tapri',40,'Cutting chai ×2','Food',0,9.2],
    ['in','meera',1200,'Concert ticket','',0,8.1],
    ['out','greenleaf',836,'Weekly groceries','Groceries',1,19.4],
    ['out','dev',250,'Auto share','Travel',1,10.1],
    ['out','sana',1500,'Villa deposit, part 1','Trips',2,21],
    ['out','tapri',120,'Chai + bun maska','Food',3,17.6],
    ['in','arjun',2000,'Returned, thanks!','',4,13],
    ['out','greenleaf',412,'Fruits and milk','Groceries',4,18.2],
    ['out','kabir',300,'Movie night','Fun',5,22.3],
    ['out','tapri',60,'Cutting chai ×3','Food',6,16],
    ['out','citypower',1643,'Electricity bill, Nov','Bills',8,11],
    ['in','lumen',62000,'Salary, November','',9,10],
    ['out','zomato',412,'Biryani + raita','Food',1,21.5],['out','zomato',286,'Pizza night','Food',4,22.7],['out','zomato',198,'Momos','Food',7,23.2],['out','zomato',540,'Family dinner','Food',12,20.1],['out','zomato',230,'Paneer rolls','Food',18,22.9],
    ['out','swiggy',349,'Lunch thali','Food',2,13.2],['out','swiggy',189,'Masala dosa','Food',6,9.1],['out','swiggy',455,'Chinese combo','Food',9,22.4],['out','swiggy',260,'Burger meal','Food',15,23.5],
    ['out','blinkit',1180,'Weekly veggies + fruits','Grocery',3,19],['out','blinkit',245,'Chips and cold drinks','Grocery',8,22],['out','blinkit',389,'Detergent, soap','Grocery',14,11],['out','blinkit',96,'Milk + bread','Grocery',0,7.6],
    ['out','zepto',520,'Atta, dal, rice','Grocery',5,10.5],['out','zepto',176,'Ice cream','Grocery',10,23],['out','zepto',298,'Fruits','Grocery',16,18],
    ['out','flipkart',1499,'Running shoes','Shopping',6,16],['out','flipkart',799,'Phone cover + cable','Shopping',19,14],
    ['out','amazon',2299,'Headphones','Shopping',11,21],['out','amazon',449,'Two paperbacks','Shopping',13,12],['out','amazon',349,'Kitchen jar set','Shopping',22,17],
  ];
  rows.forEach((r,i)=>{const [type,who,amount,note,cat,d,h]=r;S.txns.push({id:'t'+i,type,who,amount,note,cat,ts:mk(d,h),roundup:type==='out'?ru(amount):0})});
  S.tolis.forEach(t=>t.entries.forEach(e=>e.ts=now-e.d*864e5));
})();

/* ================= tabs ================= */
let tab='home';
function go(t){
  tab=t;
  document.querySelectorAll('.nav button').forEach(b=>{if(b.dataset.tab===t)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  document.querySelectorAll('.screen').forEach(s=>s.hidden=s.id!=='s-'+t);
  render(); $('#screens').scrollTop=0;
}
document.querySelectorAll('.nav button').forEach(b=>b.onclick=()=>go(b.dataset.tab));
function render(){({home:renderHome,history:renderHistory,scan:renderScan,tolis:renderTolis,me:renderMe})[tab]();hydrate(document)}

/* ================= pot illustration ================= */
const isPlay=()=>document.documentElement.hasAttribute('data-play');
function mascot(mood='happy',size=64){
  const eyes=mood==='sleepy'?'<path d="M32 50q6 5 12 0M56 50q6 5 12 0" stroke="#2A1A00" stroke-width="4" fill="none" stroke-linecap="round"/><text x="76" y="26" font-size="16" font-weight="800" fill="#6878A0">z</text><text x="86" y="14" font-size="11" font-weight="800" fill="#6878A0">z</text>':mood==='love'?'<path d="M38 54l-6-6a3.5 3.5 0 0 1 6-4 3.5 3.5 0 0 1 6 4zM62 54l-6-6a3.5 3.5 0 0 1 6-4 3.5 3.5 0 0 1 6 4z" fill="#F0482F"/>':mood==='party'?'<path d="M32 49q6-8 12 0M56 49q6-8 12 0" stroke="#2A1A00" stroke-width="4" fill="none" stroke-linecap="round"/>'
    :'<ellipse cx="38" cy="48" rx="4.8" ry="6.4" fill="#2A1A00"/><ellipse cx="62" cy="48" rx="4.8" ry="6.4" fill="#2A1A00"/><circle cx="39.6" cy="45.6" r="1.7" fill="#fff"/><circle cx="63.6" cy="45.6" r="1.7" fill="#fff"/>';
  const mouth=mood==='worried'?'<path d="M40 68q5-5 10 0t10 0" stroke="#2A1A00" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M29 36l11-4M71 36l-11-4" stroke="#2A1A00" stroke-width="3.5" stroke-linecap="round"/><path d="M78 30q3 6 0 9q-3-3 0-9z" fill="#6EC6FF"/>'
    :mood==='party'?'<path d="M38 60q12 16 24 0z" fill="#2A1A00"/><path d="M44 63q6 5 12 0" fill="#FF77B0"/>'
    :'<path d="M40 61q10 10 20 0" stroke="#2A1A00" stroke-width="3.8" fill="none" stroke-linecap="round"/>';
  const extra=mood==='party'?'<path d="M12 18l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#FF77B0"/><path d="M88 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#33D19B"/><circle cx="90" cy="40" r="3" fill="#9A7BFF"/>':'';
  return `<svg class="mascot" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">${extra}
    <ellipse cx="50" cy="95" rx="26" ry="4" fill="#000" opacity=".12"/>
    <g fill="#F59A2A" stroke="#D97706" stroke-width="2.5"><circle cx="88.0" cy="52.0" r="6.5"/><circle cx="86.5" cy="62.7" r="6.5"/><circle cx="82.0" cy="72.5" r="6.5"/><circle cx="74.9" cy="80.7" r="6.5"/><circle cx="65.8" cy="86.6" r="6.5"/><circle cx="55.4" cy="89.6" r="6.5"/><circle cx="44.6" cy="89.6" r="6.5"/><circle cx="34.2" cy="86.6" r="6.5"/><circle cx="25.1" cy="80.7" r="6.5"/><circle cx="18.0" cy="72.5" r="6.5"/><circle cx="13.5" cy="62.7" r="6.5"/><circle cx="12.0" cy="52.0" r="6.5"/><circle cx="13.5" cy="41.3" r="6.5"/><circle cx="18.0" cy="31.5" r="6.5"/><circle cx="25.1" cy="23.3" r="6.5"/><circle cx="34.2" cy="17.4" r="6.5"/><circle cx="44.6" cy="14.4" r="6.5"/><circle cx="55.4" cy="14.4" r="6.5"/><circle cx="65.8" cy="17.4" r="6.5"/><circle cx="74.9" cy="23.3" r="6.5"/><circle cx="82.0" cy="31.5" r="6.5"/><circle cx="86.5" cy="41.3" r="6.5"/></g><circle cx="50" cy="52" r="38" fill="#F7A73A"/><g fill="#FFCB73" opacity=".6"><circle cx="62.0" cy="68.6" r="4"/><circle cx="53.4" cy="44.9" r="3.2"/><circle cx="70.3" cy="59.8" r="4"/><circle cx="64.3" cy="60.6" r="3.6"/><circle cx="58.0" cy="57.1" r="3.6"/><circle cx="42.0" cy="48.5" r="3.2"/><circle cx="25.2" cy="37.8" r="3.2"/><circle cx="28.2" cy="68.5" r="3.2"/><circle cx="54.9" cy="46.0" r="3.6"/><circle cx="27.5" cy="46.1" r="4"/><circle cx="58.1" cy="33.7" r="3.2"/><circle cx="39.6" cy="47.0" r="3.2"/><circle cx="29.0" cy="45.5" r="3.2"/><circle cx="30.2" cy="33.6" r="3.6"/><circle cx="23.3" cy="65.1" r="3.6"/><circle cx="71.8" cy="40.6" r="3.6"/><circle cx="55.4" cy="33.1" r="4"/><circle cx="77.7" cy="67.6" r="3.6"/><circle cx="68.5" cy="33.6" r="4"/><circle cx="31.3" cy="36.8" r="3.2"/><circle cx="39.2" cy="58.1" r="3.6"/><circle cx="36.0" cy="53.0" r="3.2"/><circle cx="81.2" cy="68.5" r="4"/><circle cx="69.3" cy="32.8" r="3.6"/><circle cx="37.6" cy="69.0" r="3.6"/><circle cx="23.6" cy="59.5" r="3.2"/><circle cx="15.5" cy="57.7" r="4"/><circle cx="48.9" cy="42.9" r="3.6"/><circle cx="78.9" cy="50.7" r="3.6"/><circle cx="35.5" cy="64.6" r="4"/><circle cx="69.7" cy="44.3" r="3.6"/><circle cx="60.9" cy="61.9" r="3.2"/><circle cx="46.1" cy="68.4" r="4"/><circle cx="36.1" cy="63.3" r="3.6"/><circle cx="40.3" cy="55.2" r="4"/><circle cx="62.4" cy="66.4" r="3.6"/><circle cx="44.1" cy="84.9" r="3.6"/><circle cx="35.3" cy="19.4" r="3.6"/><circle cx="70.5" cy="80.6" r="3.2"/><circle cx="42.4" cy="40.2" r="3.2"/><circle cx="28.8" cy="38.7" r="3.6"/><circle cx="61.7" cy="67.2" r="4"/><circle cx="30.0" cy="43.1" r="3.2"/><circle cx="20.2" cy="49.1" r="4"/><circle cx="48.1" cy="22.9" r="3.6"/><circle cx="56.4" cy="18.5" r="4"/><circle cx="24.9" cy="72.1" r="3.6"/><circle cx="27.6" cy="54.6" r="3.6"/><circle cx="58.2" cy="55.7" r="3.2"/><circle cx="68.4" cy="67.2" r="4"/><circle cx="58.3" cy="52.0" r="3.2"/><circle cx="75.0" cy="43.7" r="4"/><circle cx="54.0" cy="47.9" r="4"/><circle cx="35.3" cy="35.5" r="3.6"/><circle cx="22.4" cy="56.5" r="3.2"/><circle cx="83.1" cy="50.6" r="3.6"/><circle cx="40.5" cy="75.1" r="3.2"/><circle cx="43.7" cy="61.6" r="3.6"/><circle cx="41.1" cy="28.7" r="4"/><circle cx="55.2" cy="50.3" r="4"/><circle cx="42.0" cy="31.9" r="3.2"/><circle cx="40.7" cy="81.9" r="4"/><circle cx="38.9" cy="20.4" r="3.6"/><circle cx="71.7" cy="37.9" r="3.6"/><circle cx="19.0" cy="45.6" r="4"/><circle cx="53.5" cy="72.4" r="3.2"/><circle cx="63.5" cy="22.6" r="4"/><circle cx="60.0" cy="82.7" r="3.6"/><circle cx="71.1" cy="55.9" r="3.2"/><circle cx="18.5" cy="57.6" r="3.2"/></g>
    <path d="M44 20l5-3 2 4z" fill="#7BC96F"/><path d="M53 19l5-1-1 4z" fill="#7BC96F"/>
    <path d="M24 38q6-14 20-18" stroke="#fff" stroke-opacity=".55" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eyes}<circle cx="29" cy="60" r="5.5" fill="#FF77B0" opacity=".65"/><circle cx="71" cy="60" r="5.5" fill="#FF77B0" opacity=".65"/>${mouth}</svg>`;
}
function confetti(){
  const box=document.createElement('div');box.className='confetti';
  const cols=['#FF77B0','#33D19B','#FFC933','#9A7BFF','#3D7BFF','#FF8C69'];
  for(let i=0;i<46;i++){const c=document.createElement('i');c.style.left=Math.random()*100+'%';c.style.background=cols[i%cols.length];
    c.style.setProperty('--x',(Math.random()*160-80)+'px');c.style.setProperty('--r',(Math.random()*720-360)+'deg');c.style.setProperty('--d',(1.2+Math.random()*1.1)+'s');c.style.animationDelay=(Math.random()*.25)+'s';
    if(i%3===0)c.style.borderRadius='50%';box.appendChild(c)}
  $('#app').appendChild(box);setTimeout(()=>box.remove(),2800);
}
let tipI=0;
function buddyTips(){
  const ru=S.txns.filter(t=>t.roundup&&dayStart(t.ts)===dayStart(Date.now())).reduce((a,t)=>a+t.roundup,0);
  const pct=Math.round(S.gullak/S.goal.target*100);
  const r=S.requests.find(x=>x.from);
  return [
    ru?[`I dropped ${inr(ru)} into your Gullak today!`,'Tap me for another tip']:[`Your Gullak is ${pct}% full. Goa, here we come!`,'Tap me for another tip'],
    S.requests.some(x=>x.risk==='high')?['Careful! Someone is asking you for money to "unlock a prize".','I flagged it in red below']:['No scary requests today. Nice!','Kavach is watching your back'],
    r?[`${byId(r.from).name.split(' ')[0]} is waiting on ${inr(r.amount)}.`,'Pay or decline below']:['Scan any shop QR to pay in a flash.','The big yellow button at the bottom'],
    [`You're ${pct}% of the way to ${S.goal.name}.`,'Every payment adds a little'],
  ];
}
/* ================= v3 features ================= */
S.sound=true;
let actx=null;
function clink(big){if(!S.sound)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime;
  [[2093,0],[2637,.07],big?[3136,.14]:null].filter(Boolean).forEach(([f,d])=>{const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.18,t+d+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d+.45);o.connect(g).connect(actx.destination);o.start(t+d);o.stop(t+d+.5)})}catch(e){}}
function moodNow(){const h=new Date().getHours();if(h>=23||h<5)return['sleepy','Sleepy'];if(S.balance<2000)return['worried','Worried about your balance'];if(S.gullak>=S.goal.target)return['party','Over the moon'];return['happy','Happy']}
const STK=['🍕','🙏','🎉','❤️','☕','🎬','🚕','🎁'];
const BILLS=[
  {k:'mobile',n:'Mobile',i:'phone',c:'#3D7BFF'},{k:'power',n:'Electricity',i:'flash',c:'#FFB300'},{k:'dth',n:'DTH',i:'tv',c:'#9A7BFF'},
  {k:'water',n:'Water',i:'drop',c:'#4DB5FF'},{k:'gas',n:'Gas',i:'flame',c:'#FF8C69'},{k:'fastag',n:'FASTag',i:'car',c:'#33D19B'}];
const BILLERS={
  power:{id:'citypower',acct:'CA 2210 4471 09',due:1240,dueOn:'5 Dec',per:'Nov 2026 · 182 units'},
  dth:{id:'skydish',name:'SkyDish TV',handle:'skydish@laddoo',acct:'Box 30 1188 7720',due:349,dueOn:'8 Dec',per:'Family pack, 1 month'},
  water:{id:'jalboard',name:'Jal Board',handle:'jalboard@laddoo',acct:'K-No 6630 1029',due:286,dueOn:'12 Dec',per:'Oct–Nov 2026'},
  gas:{id:'pipegas',name:'PipeGas Co.',handle:'pipegas@laddoo',acct:'BP 7710 2203',due:612,dueOn:'9 Dec',per:'Nov 2026 · 14 SCM'},
  fastag:{id:'tollway',name:'Tollway FASTag',handle:'tollway@laddoo',acct:'MH 12 AB 4821',due:500,dueOn:'Balance low: ₹82',per:'Suggested top-up'},
};
function biller(b){let c=byId(b.id);if(!c){c={id:b.id,name:b.name,handle:b.handle,merchant:true,verified:true};contacts.push(c)}return c}
function billSheet(k){
  if(k==='mobile')return rechargeSheet();
  const b=BILLERS[k],c=biller(b),meta=BILLS.find(x=>x.k===k);
  openSheet(`${head(meta.n+' bill')}
    <div class="success" style="padding:0"><span class="bi" style="width:64px;height:64px;border-radius:22px;background:${meta.c};color:#fff;display:grid;place-items:center">${ic(meta.i,30)}</span><b style="font-size:18px">${esc(c.name)}</b><span class="small muted mono">${esc(b.acct)}</span></div>
    <div class="chit"><dl><dt>Amount due</dt><dd class="num" style="font-size:20px;font-weight:800">${inr(b.due)}</dd><dt>Due</dt><dd>${esc(b.dueOn)}</dd><dt>Bill for</dt><dd>${esc(b.per)}</dd><dt>Status</dt><dd><span class="pill warn">${ic('clock',12)} Unpaid</span></dd></dl></div>
    <div class="list" style="padding:0 16px"><div><span class="ico">${ic('bellring',18)}</span><div class="grow"><div class="t">Autopay next bills</div><div class="s">Laddoo pays it on the due date, up to ₹2,000</div></div><button class="switch" role="switch" aria-checked="false" aria-label="Autopay" onclick="this.setAttribute('aria-checked',this.getAttribute('aria-checked')!=='true')"></button></div></div>
    <button class="btn" data-sa="paybill" data-k="${k}">Pay ${inr(b.due)}</button>`);
}
const PLANS=[{p:199,v:'28 days',d:'1.5 GB/day · Unlimited calls'},{p:299,v:'28 days',d:'2 GB/day · Unlimited calls · 100 SMS/day',tag:'Most picked'},{p:719,v:'84 days',d:'2 GB/day · Unlimited calls'},{p:2999,v:'365 days',d:'2.5 GB/day · Unlimited calls',tag:'Best value'}];
function rechargeSheet(){
  const c=biller({id:'airwave',name:'Airwave Mobile',handle:'airwave@laddoo'});
  openSheet(`${head('Mobile recharge')}
    <label class="field">${ic('phone',18)}<input id="mnum" inputmode="tel" value="98765 43210" maxlength="11"></label>
    <div class="row small muted" style="margin-top:-6px">${avatar(c,'sm')}<span>Airwave Mobile · Maharashtra · current plan ends in 3 days</span></div>
    <div class="sec-h"><h2>Pick a plan</h2></div>
    <div class="plans">${PLANS.map(x=>`<button class="plan" data-sa="plan" data-p="${x.p}"><span class="pr num">₹${x.p}</span><span><b>${x.v}</b> ${x.tag?`<span class="tag2">${x.tag}</span>`:''}<div class="small muted">${x.d}</div></span>${ic('chev',18)}</button>`).join('')}</div>`);
}
function reportSheet(){
  const rows=[['Saving',5,`${S.txns.filter(t=>t.roundup).length} round-ups this month`],['Splitting fairly',4,'You settled 2 of 3 tolis'],['Scam safety',5,'Kavach blocked 1 risky request'],['Spending',3,'Chai is your top spend this week']];
  openSheet(`${head('Your week with Laddoo')}
    <div class="success" style="padding:0">${mascot('party',96)}<div class="grade">A</div><div class="muted">Great week, ${esc(ME.name.split(' ')[0])}! Here's your report card.</div></div>
    <div class="card" style="padding:4px 16px">${rows.map(([n,s,d])=>`<div class="rrow"><div><b>${n}</b><div class="small muted">${d}</div></div><span class="stars">${'★'.repeat(s)}<span style="color:var(--line)">${'★'.repeat(5-s)}</span></span></div>`).join('')}</div>
    <div class="card small"><b>Laddoo's tip for next week:</b> skip two chai runs and your Gullak gets ₹80 closer to Goa.</div>
    <button class="btn" data-sa="close">Thanks, Laddoo!</button>`);
  setTimeout(confetti,300);clink(true);
}
let introI=0;
const INTRO=[
  ()=>[mascot('happy',170),'Hi, I\'m Laddoo!','Your money buddy. I help you pay, split and save, and I cheer you on.'],
  ()=>[pot(.55,170),'Save without trying','Every payment rounds up, and the spare change drops into your Gullak.'],
  ()=>[`<div class="stack" style="transform:scale(2.2)">${['kabir','meera','dev'].map(m=>avatar(byId(m))).join('')}</div>`,'Split with your people','Make a toli for your flat or trip. Laddoo keeps track of who owes whom.'],
  ()=>[mascot('worried',170),'I watch out for scams','If something looks risky, I stop you and explain why before any money moves.'],
];
function showIntro(){introI=0;let el=$('#intro');if(!el){el=document.createElement('div');el.id='intro';el.className='intro';$('#app').appendChild(el);
  el.addEventListener('click',e=>{const b=e.target.closest('[data-in]');if(!b)return;if(b.dataset.in==='skip'||introI>=INTRO.length-1){el.remove();try{localStorage.setItem('laddoo-intro','1')}catch(_){}toast('Welcome to Laddoo Pay!');return}introI++;drawIntro()})}
  drawIntro()}
function drawIntro(){const [art,t,d]=INTRO[introI]();$('#intro').innerHTML=`<button class="skip" data-in="skip">Skip</button><div class="art slide-in">${art}</div><div class="slide-in"><h2>${t}</h2><p>${d}</p></div><div class="dots">${INTRO.map((_,i)=>`<i class="${i===introI?'on':''}"></i>`).join('')}</div><button class="btn" data-in="next">${introI===INTRO.length-1?'Let\'s go':'Next'}</button>`}
function feedPot(v,potEl){
  if(v>S.balance)return toast('Not enough balance to feed the Gullak');
  const before=S.gullak;S.balance=Math.round((S.balance-v)*100)/100;S.gullak+=v;clink();
  S.txns.push({id:'t'+Date.now(),type:'out',who:'me',name:'Gullak top-up',handle:'',amount:v,note:'Fed the Gullak',ts:Date.now(),roundup:0,self:true});
  render();
  const hit=before<S.goal.target&&S.gullak>=S.goal.target;
  gullakSheet(false,hit?'party':'love');
  const z=$('#potzone');if(z){z.classList.add('gulp')}
  setTimeout(checkChallenges,1200);
  if(hit){setTimeout(()=>{confetti();setTimeout(confetti,500);clink(true);toast(`Goal reached! ${S.goal.name} is fully saved`)},300);award('goal')}
  else toast(`Yum! +${inr(v)} in your Gullak`);
}
function wireFeed(){
  const zone=$('#potzone');if(!zone)return;
  $('#sheetBody').querySelectorAll('.fcoin').forEach(cn=>{
    cn.onpointerdown=e=>{e.preventDefault();const app=$('#app').getBoundingClientRect();const g=cn.cloneNode(true);g.classList.add('ghostcoin');$('#app').appendChild(g);
      let moved=false;const mv=ev=>{moved=true;g.style.left=(ev.clientX-app.left)+'px';g.style.top=(ev.clientY-app.top)+'px';const r=zone.getBoundingClientRect();zone.classList.toggle('hot',ev.clientX>r.left&&ev.clientX<r.right&&ev.clientY>r.top&&ev.clientY<r.bottom)};mv(e);moved=false;
      const up=ev=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);g.remove();const over=zone.classList.contains('hot');zone.classList.remove('hot');if(over||!moved)feedPot(+cn.dataset.v)};
      document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up)};
  });
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-demo]');if(!b)return;const d=b.dataset.demo;closeSheet();
  setTimeout(()=>({...V5,tour:startTour,kavach:TOUR[2].go,holdpay:TOUR[3].go,login:showAuth,challenges:()=>{go('home');setTimeout(()=>{const el=$('#chalsec'),sc=$('#screens');if(el)sc.scrollTo({top:el.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-16,behavior:'smooth'})},50)},family:familySheet,tapgo:()=>{S.tapgo=true;render();startFlow('pay',{to:byId('tapri'),amount:40,note:'Cutting chai',locked:true});toast('Tap & Go is on: this ₹40 chai skips the PIN')},intro:showIntro,online:()=>{tolisMode='online';go('tolis')},bills:()=>{go('home');setTimeout(()=>{const el=$('#billsec'),sc=$('#screens');if(el)sc.scrollTo({top:el.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-16,behavior:'smooth'})},50)},recharge:rechargeSheet,feed:()=>gullakSheet(),report:reportSheet,
    sticker:()=>startFlow('pay',{to:byId('kabir'),amount:120,note:'Chai on me'}),sound:()=>{S.sound=true;clink(true);toast('Clink! That plays on every payment')},mood:()=>{go('home');toast('Laddoo\'s face changes with your balance, savings and the time of day')}})[d]?.(),closeSheet?320:0)});
/* ================= Online spend groups ================= */
const ONLINE=[
  {k:'food',sn:'Food',tip:'Maybe cook tonight?',n:'Food delivery',i:'bowl',c:'#FF7A59',apps:['zomato','swiggy'],budget:3000},
  {k:'grocery',sn:'Grocery',tip:'One big weekly order could save delivery fees.',n:'Quick grocery',i:'cart',c:'#33D19B',apps:['blinkit','zepto'],budget:4000},
  {k:'shopping',sn:'Shopping',tip:'Try a wishlist and wait a week before buying.',n:'Online shopping',i:'bag',c:'#9A7BFF',apps:['flipkart','amazon'],budget:5000},
];
let tolisMode='friends';
const appGroup=id=>ONLINE.find(g=>g.apps.includes(id));
const monthStart=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),1).getTime()};
const last30=()=>Date.now()-30*864e5;
function groupTx(g){return S.txns.filter(t=>t.type==='out'&&g.apps.includes(t.who)&&t.ts>=last30()).sort((a,b)=>b.ts-a.ts)}
function groupStats(g){const tx=groupTx(g),total=tx.reduce((a,t)=>a+t.amount,0);
  const by=g.apps.map(a=>{const x=tx.filter(t=>t.who===a);return{a,n:x.length,sum:x.reduce((s,t)=>s+t.amount,0)}});
  const late=tx.filter(t=>new Date(t.ts).getHours()>=22).length;
  return{tx,total,by,late,avg:tx.length?Math.round(total/tx.length):0,pct:total/g.budget}}
function insights(g,st){const out=[];const top=st.by.slice().sort((a,b)=>b.sum-a.sum)[0];
  if(top&&st.total)out.push(['star',`${byId(top.a).name} is ${Math.round(top.sum/st.total*100)}% of your ${g.n.toLowerCase()} spend.`]);
  if(g.k==='food'&&st.late)out.push(['moon',`${st.late} of ${st.tx.length} orders were after 10 PM. Late-night cravings cost you ${inr(st.tx.filter(t=>new Date(t.ts).getHours()>=22).reduce((a,t)=>a+t.amount,0))}.`]);
  if(g.k==='grocery'){const small=st.tx.filter(t=>t.amount<300).length;if(small)out.push(['cart',`${small} small orders under ₹300. Combining them could save on delivery fees.`])}
  if(g.k==='shopping'){const big=st.tx.slice().sort((a,b)=>b.amount-a.amount)[0];if(big)out.push(['bag',`Biggest buy: ${big.note} for ${inr(big.amount)}.`])}
  out.push(st.pct>=1?['alert',`You're over your ${inr(g.budget)} budget by ${inr(st.total-g.budget)}.`]:st.pct>=.8?['alert',`Careful: ${Math.round(st.pct*100)}% of your budget is used.`]:['check',`${inr(g.budget-st.total)} left in your budget. Nice going!`]);
  return out}
function budgetPill(st){return st.pct>=1?`<span class="pill danger">${ic('alert',12)} Over budget</span>`:st.pct>=.8?`<span class="pill warn">${ic('alert',12)} ${Math.round(st.pct*100)}% used</span>`:`<span class="pill ok">${ic('check',12)} On track</span>`}
function renderOnline(){
  const stats=ONLINE.map(g=>[g,groupStats(g)]), total=stats.reduce((a,[,s])=>a+s.total,0);
  const worst=stats.slice().sort((a,b)=>b[1].pct-a[1].pct)[0];
  return `
  <div><div class="small muted">Spent online in the last 30 days</div><div class="num" style="font-size:34px;font-weight:700;font-family:var(--f-display)">${inr(total)}</div>
    <div class="ostack">${stats.map(([g,s])=>`<i style="width:${total?s.total/total*100:0}%;background:${g.c}" title="${g.n} ${inr(s.total)}"></i>`).join('')}</div>
    <div class="olegend">${stats.map(([g,s])=>`<span><i style="background:${g.c}"></i>${g.sn} ${Math.round(total?s.total/total*100:0)}%</span>`).join('')}</div></div>
  <div class="buddy" style="display:flex"><span class="mas">${mascot(worst[1].pct>=.8?'worried':'happy',54)}</span><span class="bubble"><span style="color:var(--primary);font-family:var(--f-display)">Laddoo says </span>${worst[1].pct>=.8?`${worst[0].n} is at ${Math.round(worst[1].pct*100)}% of its budget. ${worst[0].tip}`:'All your online spends are within budget. Proud of you!'}<small>I group your app orders automatically</small></span></div>
  ${stats.map(([g,s])=>`<button class="card ogroup" data-act="ogroup" data-k="${g.k}">
    <div class="row"><span class="bi" style="background:${g.c}">${ic(g.i,22)}</span><div style="flex:1;min-width:0"><h3 style="font-size:17px">${g.n}</h3><div class="small muted">${g.apps.map(a=>byId(a).name).join(' · ')}</div></div><div style="text-align:right"><div class="num" style="font-family:var(--f-display);font-weight:700;font-size:18px">${inr(s.total)}</div><div class="small muted">${s.tx.length} orders</div></div></div>
    <div class="bar"><i style="width:${Math.min(100,s.pct*100)}%;background:${s.pct>=1?'var(--danger)':g.c}"></i></div>
    <div class="row between small"><span class="muted num">Budget ${inr(g.budget)} · avg ${inr(s.avg)} per order</span>${budgetPill(s)}</div></button>`).join('')}
  <p class="small muted" style="text-align:center;margin:0">Payments to these apps are grouped automatically. Sample data.</p>`;
}
function onlineSheet(k){
  const g=ONLINE.find(x=>x.k===k),s=groupStats(g),mx=Math.max(...s.by.map(b=>b.sum),1);
  openSheet(`${head(g.n)}
    <div class="success" style="padding:0"><span class="bi" style="width:60px;height:60px;border-radius:20px;background:${g.c}">${ic(g.i,28)}</span><h2 class="num" style="font-size:38px">${inr(s.total)}</h2><div class="muted">${s.tx.length} orders in the last 30 days</div></div>
    <div class="card" style="display:grid;gap:10px"><div class="row between"><b>Monthly budget</b>${budgetPill(s)}</div>
      <div class="bar"><i style="width:${Math.min(100,s.pct*100)}%;background:${s.pct>=1?'var(--danger)':g.c}"></i></div>
      <div class="row between small muted num"><span>${inr(s.total)} spent</span><span>${inr(g.budget)} budget</span></div>
      <div class="chips">${[2000,3000,4000,5000,8000].map(v=>`<button class="chip" data-sa="obudget" data-k="${k}" data-v="${v}" aria-pressed="${g.budget===v}">₹${v.toLocaleString('en-IN')}</button>`).join('')}</div></div>
    <div class="sec-h"><h2>App vs app</h2></div>
    <div class="card" style="display:grid;gap:12px">${s.by.map(b=>{const c=byId(b.a);return `<div style="display:grid;gap:6px"><div class="row between"><span class="row" style="gap:10px">${avatar(c,'sm')}<b>${esc(c.name)}</b></span><span class="num"><b>${inr(b.sum)}</b> <span class="small muted">· ${b.n} orders</span></span></div><div class="bar"><i style="width:${b.sum/mx*100}%;background:${g.c}"></i></div></div>`}).join('')}</div>
    <div class="sec-h"><h2>Laddoo noticed</h2></div>
    <div class="checks">${insights(g,s).map(([i,t])=>`<div class="check ${i==='alert'?'warn':'ok'}"><span class="ci">${ic(i,16)}</span><div><b style="font-weight:600">${esc(t)}</b></div></div>`).join('')}</div>
    <div class="sec-h"><h2>Recent orders</h2></div>
    <div class="txns plain">${s.tx.slice(0,6).map(txnRow).join('')}</div>
    <button class="btn ghost" data-sa="osplit" data-k="${k}">${ic('split',18)} Split an order with a toli</button>`);
}
/* ================= v4 ================= */
function emptyState(mood,title,text){return `<div class="empty2">${mascot(mood,86)}<b>${title}</b><span>${text}</span></div>`}
/* ---- auth ---- */
let AU={step:'phone',num:'',isNew:false,bank:null,name:''};
function showAuth(){AU={step:'phone',num:'',isNew:false,bank:null,name:''};let el=$('#auth');if(!el){el=document.createElement('div');el.id='auth';el.className='auth';$('#app').appendChild(el);
  el.addEventListener('click',authClick);el.addEventListener('input',authInput)}drawAuth()}
function authDone(msg){const el=$('#auth');el&&el.remove();try{localStorage.setItem('laddoo-auth','1')}catch(_){}toast(msg);
  let seen=false;try{seen=!!localStorage.getItem('laddoo-intro')}catch(e){}if(!seen&&isPlay())showIntro()}
const BANKS=[['Northbank','#3D7BFF'],['Lotus Bank','#FF77B0'],['Peacock Co-op','#33D19B'],['Ganga Savings','#FFB300']];
function drawAuth(){
  const el=$('#auth');let h='';
  if(AU.step==='phone')h=`<div class="top">${mascot('happy',110)}<h2>Welcome to Laddoo Pay</h2><p>Pay a little, smile a lot.</p></div>
    <div class="grow"></div><label class="small muted" for="aphone" style="font-weight:700">Your mobile number</label>
    <div class="phonefield"><span class="muted">+91</span><input id="aphone" inputmode="numeric" maxlength="10" placeholder="98765 43210" value="${esc(AU.num)}" autocomplete="tel"></div>
    <div class="err" id="aerr2"></div>
    <button class="btn" data-au="send">Send OTP</button>
    <p class="consent">Try 98765 43210 to log in as Riya, or any other number to sign up. By continuing you agree to the Terms and Privacy Policy.</p>`;
  else if(AU.step==='otp')h=`<div class="top">${mascot('happy',90)}<h2>Enter the code</h2><p>Sent by SMS to +91 ${esc(AU.num.slice(0,5))} ${esc(AU.num.slice(5))}</p></div>
    <div class="otp">${[0,1,2,3,4,5].map(i=>`<input inputmode="numeric" maxlength="1" data-o="${i}" aria-label="Digit ${i+1}">`).join('')}</div>
    <p class="small muted" style="text-align:center" id="otpmsg">Reading the SMS for you…</p>
    <div class="grow"></div><button class="btn ghost" data-au="back">Change number</button>`;
  else if(AU.step==='name')h=`<div class="top">${mascot('party',90)}<h2>Nice to meet you!</h2><p>What should Laddoo call you?</p></div>
    <label class="field"><input id="aname" placeholder="Your first name" maxlength="20" value="${esc(AU.name)}"></label>
    <div class="small muted" style="font-weight:700">Pick your bank to link</div>
    <div class="banks">${BANKS.map(([n,c])=>`<button data-au="bank" data-b="${n}" aria-pressed="${AU.bank===n}"><span class="av sm" style="background:${c}!important;color:#fff!important">${ic('bank',16)}</span>${n}</button>`).join('')}</div>
    <p class="small muted" style="margin:0">Laddoo finds accounts linked to +91 ${esc(AU.num.slice(0,5))} ${esc(AU.num.slice(5))}. No card details needed.</p>
    <div class="err" id="aerr3"></div><div class="grow"></div><button class="btn" data-au="finish">Link bank and start</button>`;
  el.innerHTML=h;
  if(AU.step==='otp'){const ins=el.querySelectorAll('[data-o]');ins[0].focus();const code='482913';
    setTimeout(()=>{if(AU.step!=='otp')return;ins.forEach((x,i)=>x.value=code[i]);$('#otpmsg').textContent='Code filled in automatically';setTimeout(otpOk,600)},1400)}
}
function otpOk(){if(AU.step!=='otp')return;if(AU.isNew){AU.step='name';drawAuth()}else authDone(`Welcome back, ${ME.name.split(' ')[0]}!`)}
function authInput(e){if(e.target.id==='aphone')AU.num=e.target.value.replace(/\D/g,'');if(e.target.id==='aname')AU.name=e.target.value;
  if(e.target.dataset.o!=null){e.target.value=e.target.value.replace(/\D/g,'');const ins=[...$('#auth').querySelectorAll('[data-o]')];const i=+e.target.dataset.o;if(e.target.value&&ins[i+1])ins[i+1].focus();if(ins.every(x=>x.value))otpOk()}}
function authClick(e){const b=e.target.closest('[data-au]');if(!b)return;const a=b.dataset.au;
  if(a==='send'){if(AU.num.length!==10)return $('#aerr2').textContent='Enter a 10-digit mobile number.';AU.isNew=AU.num!=='9876543210';AU.step='otp';drawAuth()}
  if(a==='back'){AU.step='phone';drawAuth()}
  if(a==='bank'){AU.bank=b.dataset.b;$('#auth').querySelectorAll('[data-au=bank]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.b===AU.bank))}
  if(a==='finish'){if(!AU.name.trim())return $('#aerr3').textContent='Tell Laddoo your name first.';if(!AU.bank)return $('#aerr3').textContent='Pick a bank to link.';
    {const nm=AU.name.trim().replace(/\s+/g,' ');ME.name=nm;if(AU.num.length===10)ME.phone=AU.num;ME.handle=(nm.toLowerCase().replace(/[^a-z ]/g,'').trim().split(' ').slice(0,2).join('.')||'me')+'@laddoo';MYBANKS.forEach(b=>b.primary=false);const pb=MYBANKS.find(b=>b.n===AU.bank);if(pb)pb.primary=true;else MYBANKS.unshift({n:AU.bank,a:AU.num.slice(-4)||'0000',c:(BANKS.find(x=>x[0]===AU.bank)||[,'#3D7BFF'])[1],primary:true});render();saveNow();authDone(`Welcome, ${nm.split(' ')[0]}! ${AU.bank} is linked.`)}}
}
/* ---- challenges ---- */
const weekDays=()=>[...Array(7)].map((_,i)=>dayStart(Date.now()-(6-i)*864e5));
const CHALS=[
  {k:'notakeout',n:'No-takeout week',d:'Skip Zomato and Swiggy for 7 days. Cook, and Laddoo cheers.',c:'#FF7A59',i:'bowl',joined:true,reward:'Home chef',
    prog(){const food=ONLINE[0].apps;const ds=weekDays().map(d=>!S.txns.some(t=>food.includes(t.who)&&dayStart(t.ts)===d));return{v:ds.filter(Boolean).length,of:7,days:ds,label:`${ds.filter(Boolean).length} of 7 takeout-free days`}}},
  {k:'save500',n:'Save ₹500 this month',d:'Round-ups and coins you feed the Gullak all count.',c:'#FFB300',i:'jar',joined:true,reward:'Super saver',
    prog(){const v=Math.round(S.txns.filter(t=>t.ts>=monthStart()).reduce((a,t)=>a+(t.roundup||0)+(t.self?t.amount:0),0)+(S.extraSaved||0));return{v:Math.min(v,500),of:500,label:`${inr(Math.min(v,500))} of ₹500 saved`,money:true}}},
  {k:'onecart',n:'One grocery cart a week',d:'At most 2 quick-grocery orders this week. Plan ahead, save fees.',c:'#33D19B',i:'cart',joined:true,reward:'Smart shopper',
    prog(){const n=S.txns.filter(t=>ONLINE[1].apps.includes(t.who)&&t.ts>=Date.now()-7*864e5).length;return{v:Math.max(0,2-Math.max(0,n-2)),of:2,label:n<=2?`${n} of 2 orders used`:`${n} orders, ${n-2} over the limit`,fail:n>2}}},
  {k:'chai',n:'Chai under ₹300',d:'Keep this week\'s tapri spend under ₹300.',c:'#9A7BFF',i:'flame',joined:false,reward:'Chai champ',
    prog(){const v=S.txns.filter(t=>t.who==='tapri'&&t.ts>=Date.now()-7*864e5).reduce((a,t)=>a+t.amount,0);return{v:Math.max(0,300-v),of:300,label:`${inr(v)} of ₹300 spent`,money:true}}},
  {k:'cartfreeze',n:'10-day shopping freeze',d:'No Flipkart or Amazon orders for 10 days. Wishlist instead.',c:'#4DB5FF',i:'bag',joined:false,reward:'Cool head',
    prog(){return{v:0,of:10,label:'Starts the day you join'}}},
];
function chalCard(c){const p=c.prog(),pc=Math.round(p.v/p.of*100);return `<button class="chal" data-act="chal" data-k="${c.k}"><div class="row between"><span class="ring" style="--p:${c.joined?pc:0};--rc:${c.c}"><span>${c.joined?pc+'%':ic('plus',16)}</span></span>${c.joined?(p.fail?`<span class="pill danger">Missed</span>`:pc>=100?`<span class="pill ok">Done!</span>`:`<span class="pill ok">${ic('flame',12)} Live</span>`):`<span class="pill warn">Join</span>`}</div><b>${c.n}</b><span class="small muted">${c.joined?p.label:c.d}</span></button>`}
function chalSheet(k){const c=CHALS.find(x=>x.k===k),p=c.prog(),pc=Math.round(p.v/p.of*100);
  openSheet(`${head('Challenge')}
    <div class="success" style="padding:0"><span class="ring" style="--p:${c.joined?pc:0};--rc:${c.c};width:110px;height:110px"><span style="width:88px;height:88px;font-size:24px">${c.joined?pc+'%':ic(c.i,34)}</span></span><h2 style="font-size:26px;margin-top:6px">${c.n}</h2><div class="muted">${c.d}</div></div>
    ${c.joined&&p.days?`<div class="card"><div class="days">${p.days.map((ok,i)=>`<div><i class="${ok?'ok':'bad'}">${ok?ic('check',16):ic('bowl',16)}</i>${new Date(weekDays()[i]).toLocaleDateString('en-IN',{weekday:'narrow'})}</div>`).join('')}</div><p class="small muted" style="margin:10px 0 0">Red days had a takeout order. Laddoo still believes in you!</p></div>`:''}
    ${c.joined?`<div class="card"><div class="row between"><b>${p.label}</b><span class="num">${pc}%</span></div><div class="bar" style="margin-top:8px"><i style="width:${pc}%;background:${c.c}"></i></div></div>`:''}
    <div class="card row" style="gap:14px"><span class="sticker"><span class="bd" style="background:${c.c};width:54px;height:54px">${ic(c.i,22)}</span></span><div><b>Reward: "${c.reward}" sticker</b><div class="small muted">Plus a confetti party from Laddoo</div></div></div>
    ${c.k==='save500'&&c.joined?`<button class="btn coin" data-sa="gullak">${ic('jar',18)} Feed the Gullak to go faster</button>`:''}
    ${c.joined?`<button class="btn ghost" data-sa="chalinvite" data-k="${k}">${ic('users',18)} Challenge a friend</button><button class="link" style="text-align:center" data-sa="chalquit" data-k="${k}">Leave this challenge</button>`:`<button class="btn" data-sa="chaljoin" data-k="${k}">Join challenge</button>`}`);
}
function checkChallenges(){CHALS.forEach(c=>{if(!c.joined||c.doneShown)return;const p=c.prog();if(!p.fail&&p.v>=p.of&&c.k!=='chai'&&c.k!=='cartfreeze'){c.doneShown=true;if(!STICKERS.some(x=>x.k==='ch-'+c.k))STICKERS.push({k:'ch-'+c.k,n:c.reward,i:c.i,c:c.c,d:'Completed '+c.n+'.'});award('ch-'+c.k)}})}
/* ---- family ---- */
const KID={name:'Aarav',age:12,bal:340,weekly:500,daily:200,online:false,goal:{n:'New cycle',t:4000,s:1650},
  chores:[{n:'Water the plants',r:20,done:true},{n:'Make your bed all week',r:50,done:false},{n:'Help with groceries',r:30,done:false},{n:'Finish homework before 7',r:40,done:true}],
  asks:[{id:'k1',amt:150,why:'Cricket ball for Sunday match'}],
  spends:[['School canteen',45,0],['Stationery shop',120,1],['Ice cream',60,2]]};
function familySheet(){
  const kAv={name:KID.name};
  openSheet(`${head('Family')}
    <div class="kid"><div class="row">${avatar(kAv)}<div><b style="font-family:var(--f-display);font-size:18px">${KID.name}'s Laddoo Jr</b><div class="small">Age ${KID.age} · gets ${inr(KID.weekly)} every Monday</div></div></div>
      <div class="kbal num">${inr(KID.bal)}</div><div class="small">Spending money left this week</div><span class="peek2">${mascot('happy',70)}</span></div>
    ${KID.asks.map(a=>`<div class="req"><div class="row">${avatar(kAv)}<div style="flex:1"><b style="font-weight:600">${KID.name} asks for ${inr(a.amt)}</b><div class="small muted">${esc(a.why)}</div></div></div><div class="btns"><button class="btn ghost" data-sa="kidno" data-id="${a.id}">Not now</button><button class="btn" data-sa="kidyes" data-id="${a.id}">Send ${inr(a.amt)}</button></div></div>`).join('')}
    <div class="sec-h"><h2>Chores</h2><span class="small muted">Tick to pay the reward</span></div>
    <div class="chores">${KID.chores.map((c,i)=>`<button class="chore ${c.done?'done':''}" data-sa="chore" data-ci="${i}"><span class="cb">${c.done?ic('check',16,3):''}</span><span class="ct">${esc(c.n)}</span><b class="num">+${inr(c.r)}</b></button>`).join('')}</div>
    <div class="sec-h"><h2>${KID.name}'s goal</h2></div>
    <div class="card"><div class="row between"><b>${esc(KID.goal.n)}</b><span class="num small muted">${inr(KID.goal.s)} of ${inr(KID.goal.t)}</span></div><div class="bar" style="margin-top:8px"><i style="width:${KID.goal.s/KID.goal.t*100}%"></i></div><button class="btn coin sm" style="margin-top:12px" data-sa="kidgoal">Add ₹100 to the goal</button></div>
    <div class="sec-h"><h2>Limits</h2></div>
    <div class="card" style="padding:4px 16px">
      <div class="lim"><div><b>Daily limit</b><div class="small muted">Laddoo Jr blocks anything above this</div></div><div class="seg" style="width:150px">${[100,200,500].map(v=>`<button data-sa="kidlim" data-v="${v}" aria-pressed="${KID.daily===v}">₹${v}</button>`).join('')}</div></div>
      <div class="lim"><div><b>Online shopping</b><div class="small muted">Shopping and food apps</div></div><button class="switch" role="switch" aria-label="Allow online shopping" aria-checked="${KID.online}" data-sa="kidonline"></button></div>
      <div class="lim"><div><b>Scam shield</b><div class="small muted">Always on for kids</div></div><span class="pill ok">${ic('shieldok',12)} Locked on</span></div></div>
    <div class="sec-h"><h2>Recent spends</h2></div>
    <div class="txns plain">${KID.spends.map(([n,a,d])=>`<div class="txn" style="cursor:default">${avatar({name:n,merchant:true})}<div style="min-width:0"><div class="who">${esc(n)}</div><div class="sub">${dayLabel(Date.now()-d*864e5)}</div></div><div class="amt num">−${inr(a)}</div></div>`).join('')}</div>`);
}
function kidPay(amt,msg){if(amt>S.balance)return toast('Not enough balance');S.balance-=amt;KID.bal+=amt;S.txns.push({id:'t'+Date.now(),type:'out',who:'kid',name:KID.name+' (Laddoo Jr)',handle:'aarav.jr@laddoo',amount:amt,note:msg,ts:Date.now(),roundup:0});clink();render();familySheet();toast(msg+' · '+inr(amt)+' sent to '+KID.name)}

/* ================= v5: big-wallet features ================= */
contacts.push({id:'mummy',name:'Sunita Mehta',nick:'Mummy',handle:'sunita.mehta@laddoo'},{id:'papa',name:'Rajesh Mehta',nick:'Papa',handle:'rajesh.mehta@laddoo'});
const nick=p=>p.nick||p.name.split(' ')[0];
S.lite={on:true,bal:320,auto:true};
const GOLD_P=7842, GOLD_H=[...Array(30)].map((_,i)=>i===29?GOLD_P:Math.round(GOLD_P-240+i*7+Math.sin(i*1.3)*70+Math.cos(i*.55)*45));
S.gold={g:0.8421,ru:false};
S.points=1240;
const PRIZES=[{k:'cash',v:25},{k:'cash',v:11},{k:'gold',v:0.01},{k:'vouch',v:'Free chai at Tapri No. 9'},{k:'cash',v:51},{k:'luck'}];
let cardN=5;const newCard=()=>({id:'c'+(cardN++),p:PRIZES[Math.floor(Math.random()*PRIZES.length)]});
S.cards=[{id:'c1',p:{k:'cash',v:25}},{id:'c2',p:{k:'gold',v:0.01}},{id:'c3',p:{k:'vouch',v:'₹20 off a recharge'},done:true},{id:'c4',p:{k:'luck'},done:true}];
const prizeTxt=p=>p.k==='cash'?`₹${p.v} cashback`:p.k==='gold'?`${p.v} g of gold`:p.k==='vouch'?p.v:'Better luck next time';
const prizeIc=p=>({cash:['coins','#1EA97C'],gold:['gold','#C98A00'],vouch:['ticket','#E8448F'],luck:['star','#9A7BFF']})[p.k];
const OFFERS=[{k:'chai',n:'Free cutting chai at Tapri No. 9',c:200},{k:'rech',n:'₹20 off your next recharge',c:400},{k:'gold',n:'0.01 g of Laddoo Gold',c:900},{k:'tree',n:'Plant a tree in your name',c:1500}];
S.mandates=[
  {id:'m1',n:'StreamBox Premium',i:'tv',c:'#E8448F',amt:649,every:'Monthly',next:'5 Dec',on:true},
  {id:'m2',n:'Index fund SIP',i:'pulse',c:'#1EA97C',amt:2000,every:'Monthly',next:'10 Dec',on:true},
  {id:'m3',n:'City Power Co.',i:'flash',c:'#FFB020',amt:2000,max:true,every:'When billed',next:'18 Dec',on:true},
  {id:'m4',n:'Airwave Mobile',i:'phone',c:'#3D7BFF',amt:299,every:'Every 28 days',next:'3 Dec',on:true},
  {id:'m5',n:'FitLab Gym',i:'flame',c:'#7A5CF0',amt:1200,every:'Monthly',next:'12 Dec',on:false},
];
const MYBANKS=[{n:'Northbank',a:'4821',c:'#3D7BFF',primary:true},{n:'Riverstone Bank',a:'1907',c:'#1EA97C',bal:8240.75},{n:'Sunrise Co-op Bank',a:'0553',c:'#FF8A3D',bal:52310}];
const keep=fn=>{const b=$('#sheetBody'),st=b.scrollTop;fn();b.scrollTop=st};
const sw=(on,sa,label)=>`<button class="switch" role="switch" aria-checked="${on}" aria-label="${label}" data-sa="${sa}"></button>`;
const useLite=a=>F.mode==='pay'&&S.lite.on&&a<=500&&S.lite.bal>=a&&!(F.to.isNew||F.to.reports);

/* --- Laddoo Lite --- */
function liteSheet(){
  const L=S.lite, lt=S.txns.filter(t=>t.src==='lite').sort((a,b)=>b.ts-a.ts).slice(0,3);
  openSheet(`${head('Laddoo Lite')}
    <div class="litecard"><span class="small" style="font-weight:700">Lite balance · no PIN needed</span><div class="big num">${inr(L.bal)}</div><div class="bar"><i style="width:${Math.min(100,L.bal/2000*100)}%"></i></div><span class="small">Holds up to ₹2,000 · pays up to ₹500 in one tap</span><span class="peek2">${mascot('happy',72)}</span></div>
    <div class="sec-h"><h2>Top up from Northbank</h2></div>
    <div class="row" style="gap:8px">${[200,500,1000].map(v=>`<button class="chip" style="flex:1" data-sa="litetop" data-v="${v}">+ ₹${v.toLocaleString('en-IN')}</button>`).join('')}</div>
    <div class="card" style="padding:0 16px">
      <div class="sw-row"><span class="grow"><b>Pay small amounts from Lite</b><div class="small muted">Payments up to ₹500 skip the PIN</div></span>${sw(L.on,'liteon','Use Lite')}</div>
      <div class="sw-row"><span class="grow"><b>Auto top-up</b><div class="small muted">When Lite drops below ₹100, add ₹500</div></span>${sw(L.auto,'liteauto','Auto top-up')}</div>
    </div>
    ${lt.length?`<div class="sec-h"><h2>Paid from Lite</h2></div><div class="txns">${lt.map(txnRow).join('')}</div>`:`<div class="card small"><b>Try it:</b> pay Tapri No. 9 ₹40 for chai. It goes from Lite in one tap, no PIN.</div>`}
    <p class="small muted" style="text-align:center;margin:0">Lite payments go through even when your bank is busy, and keep tiny spends off your bank statement.</p>`);
}
function liteTop(v){
  if(S.lite.bal+v>2000)return toast('Lite holds up to ₹2,000. You can add '+inr(2000-S.lite.bal)+' more.');
  pinSheet({title:'Top up Lite',sub:`Adding <b>${inr(v)}</b> from Northbank •• 4821`,back:'lite',onOk:()=>{S.balance-=v;S.lite.bal+=v;render();liteSheet();clink();toast(inr(v)+' added to Laddoo Lite')}});
}

/* --- Rewards & scratch cards --- */
function rewardsSheet(){
  const fresh=S.cards.filter(c=>!c.done).length;
  openSheet(`${head('Rewards')}
    <div class="rwhero">${mascot('party',72)}<div><span class="small muted">Laddoos earned</span><div class="big num">${S.points.toLocaleString('en-IN')}</div><span class="small muted">1 laddoo for every ₹10 you pay</span></div></div>
    <div class="sec-h"><h2>Scratch cards</h2><span class="small muted">${fresh?fresh+' to scratch':'All scratched'}</span></div>
    <div class="scards">${S.cards.map(c=>{if(!c.done)return `<button class="scard foil" data-sa="scratch" data-id="${c.id}">${mascot('happy',58)}<b>Scratch me!</b></button>`;const [i,col]=prizeIc(c.p);return `<div class="scard"><span class="pz" style="background:${col}">${ic(i,24)}</span><b>${esc(prizeTxt(c.p))}</b><span class="small muted">${c.p.k==='luck'?'Keep paying!':c.p.k==='vouch'?'Saved in your offers':'Added to you'}</span></div>`}).join('')}</div>
    <div class="sec-h"><h2>Spend your laddoos</h2></div>
    <div class="card" style="padding:0 16px">${OFFERS.map(o=>`<div class="sw-row"><span class="grow"><b>${esc(o.n)}</b><div class="small muted num">${o.c.toLocaleString('en-IN')} laddoos</div></span><button class="btn sm${S.points<o.c?' ghost':''}" data-sa="redeem" data-k="${o.k}">${S.points<o.c?'Need '+(o.c-S.points):'Get it'}</button></div>`).join('')}</div>
    <p class="small muted" style="text-align:center;margin:0">Win a scratch card on every payment of ₹100 or more.</p>`);
}
let scrDone=null;
function scratchSheet(id){
  const c=S.cards.find(x=>x.id===id),[i,col]=prizeIc(c.p);
  openSheet(`${head('Scratch card','rewards')}
    <div class="scratch" id="scr"><div class="prize"><span class="pz" style="width:60px;height:60px;border-radius:20px;display:grid;place-items:center;color:#fff;background:${col}">${ic(i,30)}</span><b>${esc(prizeTxt(c.p))}</b><span class="small muted">${c.p.k==='luck'?'Laddoo still loves you':'Yours!'}</span></div><canvas width="480" height="480" aria-label="Scratch area"></canvas></div>
    <p class="small muted" style="text-align:center;margin:0">Rub the card with your finger or mouse</p>
    <button class="btn ghost" data-sa="reveal" id="revb">Reveal it for me</button>`);
  const cv=$('#scr canvas'),x=cv.getContext('2d'),g=x.createLinearGradient(0,0,480,480);
  g.addColorStop(0,'#FFD66B');g.addColorStop(.55,'#FFB347');g.addColorStop(1,'#FF8A3D');x.fillStyle=g;x.fillRect(0,0,480,480);
  x.fillStyle='rgba(255,255,255,.28)';for(let k=0;k<40;k++){x.beginPath();x.arc((k*97)%480,(k*53+k*k*7)%480,6+(k%4)*4,0,7);x.fill()}
  x.fillStyle='#5A2E00';x.font='700 52px Fredoka, Nunito, sans-serif';x.textAlign='center';x.fillText('Scratch me!',240,232);x.font='600 28px Fredoka, Nunito, sans-serif';x.fillText('a surprise is hiding here',240,282);
  x.globalCompositeOperation='destination-out';
  let down=false,n=0,fin=false;
  const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*480/r.width,(e.clientY-r.top)*480/r.height]};
  const cleared=()=>{const d=x.getImageData(0,0,480,480).data;let z=0,t=0;for(let k=3;k<d.length;k+=256){t++;if(d[k]===0)z++}return z/t};
  const done=()=>{if(fin)return;fin=true;cv.style.transition='opacity .45s';cv.style.opacity=0;setTimeout(()=>cv.remove(),460);claimCard(c)};
  const rub=e=>{const[a,b]=at(e);x.beginPath();x.arc(a,b,38,0,7);x.fill();if(++n%6===0&&cleared()>.45)done()};
  cv.onpointerdown=e=>{down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}rub(e)};
  cv.onpointermove=e=>{if(down)rub(e)};cv.onpointerup=cv.onpointercancel=()=>down=false;
  scrDone=done;
}
function claimCard(c){
  c.done=true;const p=c.p;
  if(p.k==='cash')S.balance+=p.v;if(p.k==='gold')S.gold.g+=p.v;
  render();
  if(p.k!=='luck'){confetti();clink(true)}
  toast(p.k==='luck'?'No prize this time. Next payment, new card!':p.k==='cash'?`₹${p.v} cashback added to Northbank`:p.k==='gold'?`${p.v} g gold added to Laddoo Gold`:'Voucher saved: '+p.v);
  const b=$('#revb');if(b){b.dataset.sa='rewards';b.textContent='Back to rewards'}
}

/* --- Laddoo Gold --- */
let goldMode='buy';
function goldSheet(){
  const G=S.gold,val=Math.round(G.g*GOLD_P*100)/100,ch=(GOLD_P-GOLD_H[0])/GOLD_H[0]*100;
  const mn=Math.min(...GOLD_H),mx=Math.max(...GOLD_H),pts=GOLD_H.map((v,i)=>`${(i/29*300).toFixed(1)},${(74-(v-mn)/(mx-mn)*64).toFixed(1)}`).join(' ');
  const amts=goldMode==='buy'?[100,500,1000,5000]:[100,500,1000,Math.floor(val)];
  openSheet(`${head('Laddoo Gold')}
    <div class="goldcard"><span class="small" style="font-weight:700">Your gold · 24K, 99.9% pure</span>
      <div class="big num">${G.g.toFixed(4)} g</div><span class="num">Worth ${inr(val)}</span>
      <svg class="spark" viewBox="0 0 300 80" preserveAspectRatio="none" role="img" aria-label="Gold price over 30 days, up ${ch.toFixed(1)} percent"><defs><linearGradient id="ggf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD66B" stop-opacity=".4"/><stop offset="1" stop-color="#FFD66B" stop-opacity="0"/></linearGradient></defs><polygon points="0,80 ${pts} 300,80" fill="url(#ggf)"/><polyline points="${pts}" fill="none" stroke="#FFD66B" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>
      <div class="row between small"><span class="num">Today ${inr(GOLD_P)} per gram</span><span class="num">${ch>=0?'▲':'▼'} ${Math.abs(ch).toFixed(1)}% in 30 days</span></div></div>
    <div class="seg"><button data-sa="gmode" data-m="buy" aria-pressed="${goldMode==='buy'}">Buy</button><button data-sa="gmode" data-m="sell" aria-pressed="${goldMode==='sell'}">Sell</button></div>
    <div class="row" style="gap:8px">${amts.map(v=>`<button class="chip" style="flex:1;padding:0 6px" data-sa="gtrade" data-v="${v}">${goldMode==='sell'&&v===amts[3]?'All':'₹'+v.toLocaleString('en-IN')}</button>`).join('')}</div>
    <p class="small muted" style="margin:-4px 0 0;text-align:center">${goldMode==='buy'?`₹1,000 buys about ${(1000/1.03/GOLD_P).toFixed(4)} g. Start from ₹10.`:`Money lands in Northbank within minutes.`}</p>
    <div class="card" style="padding:0 16px"><div class="sw-row"><span class="grow"><b>Turn round-ups into gold</b><div class="small muted">Spare change from payments buys gold instead of filling the Gullak</div></span>${sw(G.ru,'gru','Round-ups to gold')}</div></div>
    <p class="small muted" style="text-align:center;margin:0">Sample prices for this demo. Prices include 3% GST.</p>`);
}
function goldTrade(v){
  const G=S.gold,val=G.g*GOLD_P;
  if(goldMode==='buy'){const g=v/1.03/GOLD_P;if(v>S.balance)return toast('Not enough in Northbank');
    pinSheet({title:'Buy gold',sub:`<b>${inr(v)}</b> for ${g.toFixed(4)} g of 24K gold`,back:'gold',onOk:()=>{S.balance-=v;G.g+=g;render();goldSheet();if(isPlay())confetti();clink(true);toast(`${g.toFixed(4)} g added. Shiny!`)}});}
  else{if(v>val+0.01||v<=0)return toast('You have '+inr(Math.floor(val))+' of gold to sell');const g=Math.min(G.g,v/GOLD_P);
    pinSheet({title:'Sell gold',sub:`${g.toFixed(4)} g for <b>${inr(v)}</b>`,back:'gold',onOk:()=>{G.g=Math.max(0,G.g-g);S.balance+=v;render();goldSheet();clink();toast(inr(v)+' sent to Northbank')}});}
}

/* --- Voice pay --- */
const VOICE=['Laddoo, Mummy ko 500 bhejo','Pay Kabir 120 for chai','Meera se 300 maango','Papa ko 2000 bhejo','Mera balance batao','Recharge my phone'];
let vI=0,vRes=null,vT=[];
function voiceSheet(){
  vT.forEach(clearTimeout);vT=[];
  openSheet(`${head('Talk to Laddoo')}
    <button class="mic" id="micb" aria-label="Start listening">${ic('mic',40)}</button>
    <div class="wave" id="wave" style="visibility:hidden">${'<i></i>'.repeat(9)}</div>
    <div class="transcript" id="vt"><span class="muted" style="font-size:16px">Tap the mic and say it in Hindi or English</span></div>
    <div class="vchips">${VOICE.map(v=>`<button class="chip" data-sa="say" data-v="${esc(v)}">"${esc(v)}"</button>`).join('')}</div>
    <form class="vform" id="vf"><label class="field">${ic('mic',18)}<input id="vin" placeholder="Or type: Sana ko 250 bhejo" autocomplete="off" aria-label="Type a voice command"></label><button class="send" aria-label="Send">${ic('send',20)}</button></form>
    <p class="small muted" style="text-align:center;margin:0">Demo: listening is simulated. Laddoo always asks before any money moves.</p>`);
  $('#micb').onclick=()=>say(VOICE[vI++%VOICE.length]);
  $('#vf').onsubmit=e=>{e.preventDefault();const v=$('#vin').value.trim();if(v)say(v)};
}
function say(text){
  vT.forEach(clearTimeout);vT=[];
  const m=$('#micb'),w=$('#wave'),t=$('#vt');if(!m)return;
  m.classList.add('on');w.style.visibility='visible';t.textContent='';
  [...text].forEach((ch,i)=>vT.push(setTimeout(()=>{if(t.isConnected)t.textContent+=ch},300+i*38)));
  vT.push(setTimeout(()=>{if(!m.isConnected)return;m.classList.remove('on');w.style.visibility='hidden';voiceResult(parseVoice(text),text)},300+text.length*38+500));
}
function parseVoice(s){
  const t=s.toLowerCase().replace(/^\s*(hey\s+|ok\s+)?laddoo[,!.\s]*/,'');
  if(/balance|batao|kitna paisa|how much/.test(t))return{kind:'balance'};
  if(/recharge/.test(t))return{kind:'recharge'};
  if(/shagun/.test(t))return{kind:'shagun'};
  const m=t.match(/(\d[\d,]*(?:\.\d+)?)\s*(k|hazaar|hazar|thousand)?/);let amt=m?parseFloat(m[1].replace(/,/g,'')):null;if(m&&m[2])amt*=1000;
  const AL={mummy:'mummy',mumma:'mummy',mom:'mummy',maa:'mummy',mother:'mummy',papa:'papa',dad:'papa',father:'papa'};
  let who=null;for(const w of t.split(/[^a-z]+/)){if(!w)continue;if(AL[w]){who=byId(AL[w]);break}const c=contacts.find(c=>!c.merchant&&c.name.toLowerCase().split(' ')[0]===w);if(c){who=c;break}}
  const n=t.match(/\bfor ([a-z ]+)$/)||t.match(/([a-z ]+?) ke liye/);
  return who?{kind:/maango|mango|mangao|maangna|request|ask/.test(t)?'request':'pay',who,amt,note:n?n[1].trim().replace(/^./,c=>c.toUpperCase()):''}:{kind:'none'};
}
function voiceResult(r,text){
  vRes=r;
  if(r.kind==='balance')return banksSheet();
  if(r.kind==='recharge')return rechargeSheet();
  if(r.kind==='shagun')return shagunSheet();
  if(r.kind==='none')return openSheet(`${head('Talk to Laddoo')}${emptyState('worried','Hmm, who should I pay?',`I heard "${esc(text)}" but couldn't find that person. Try "Kabir ko 200 bhejo".`)}<button class="btn" data-sa="voice">Try again</button>`);
  const pay=r.kind==='pay';
  openSheet(`${head('Laddoo heard you','voice')}
    <div class="vheard">${mascot('happy',64)}<div><span class="small muted">You said</span><br><b>"${esc(text)}"</b></div></div>
    <div class="success" style="padding:0">${avatar(r.who,'lg')}<h2 class="num">${r.amt?inr(r.amt):'₹ ?'}</h2><div class="muted">${pay?'to':'from'} <b style="color:var(--ink)">${esc(nick(r.who))}</b> · <span class="mono">${esc(r.who.handle)}</span></div></div>
    ${r.amt?'':`<p class="small muted" style="text-align:center;margin:0">I didn't catch the amount. You can type it next.</p>`}
    <button class="btn" data-sa="vgo">${pay?'Yes, pay':'Yes, request'} ${r.amt?inr(r.amt):''}</button>
    <button class="btn ghost" data-sa="voice">Say it again</button>`);
}
function voiceGo(){const r=vRes;if(!r)return;const pre={to:r.who,note:r.note||(r.kind==='pay'?'Sent by voice':'Requested by voice'),locked:true};if(r.amt)pre.amount=r.amt;startFlow(r.kind==='pay'?'pay':'request',pre)}

/* --- Shagun envelopes --- */
const OCC=[{k:'diwali',n:'Diwali',m:'Happy Diwali! May your year shine bright.'},{k:'wedding',n:'Wedding',m:'A lifetime of laddoos and laughter to you both.'},{k:'bday',n:'Birthday',m:'Happy birthday! Treat yourself to something sweet.'},{k:'eid',n:'Eid',m:'Eid Mubarak! Here is your Eidi.'},{k:'rakhi',n:'Rakhi',m:'Happy Raksha Bandhan! Love you always.'},{k:'baby',n:'New baby',m:'Blessings for the little one.'}];
const ENVS=[{k:'marigold',n:'Marigold',a:'#FF8A3D',b:'#D9601A'},{k:'rani',n:'Rani pink',a:'#E8448F',b:'#B02A6C'},{k:'peacock',n:'Peacock',a:'#1C9AA0',b:'#11686D'},{k:'royal',n:'Royal',a:'#6C4BD8',b:'#4A2FB0'}];
const SG={occ:'diwali',env:'marigold',amt:501,to:'mummy',msg:null};
function shagunSheet(){
  const o=OCC.find(x=>x.k===SG.occ),e=ENVS.find(x=>x.k===SG.env),p=byId(SG.to),msg=SG.msg??o.m;
  openSheet(`${head('Shagun envelope')}
    <div class="env" style="--e1:${e.a};--e2:${e.b}"><span class="seal">${mascot('love',50)}</span><div class="eb"><div><span class="small">For ${esc(nick(p))} · ${o.n}</span><div class="ea num">${inr(SG.amt)}</div></div><span class="emsg">${esc(msg)}</span></div></div>
    <div class="sec-h"><h2>Occasion</h2></div>
    <div class="chips" style="flex-wrap:wrap">${OCC.map(x=>`<button class="chip" data-sa="sgocc" data-k="${x.k}" aria-pressed="${x.k===SG.occ}">${x.n}</button>`).join('')}</div>
    <div class="sec-h"><h2>Envelope</h2><span class="small muted">${e.n}</span></div>
    <div class="envpick">${ENVS.map(x=>`<button style="--e1:${x.a};--e2:${x.b}" data-sa="sgenv" data-k="${x.k}" aria-pressed="${x.k===SG.env}" aria-label="${x.n}"></button>`).join('')}</div>
    <div class="sec-h"><h2>Amount</h2><span class="small muted">The extra ₹1 is for blessings</span></div>
    <div class="row" style="gap:8px">${[101,501,1101,2101].map(v=>`<button class="chip" style="flex:1;padding:0 6px" data-sa="sgamt" data-v="${v}" aria-pressed="${v===SG.amt}">₹${v.toLocaleString('en-IN')}</button>`).join('')}</div>
    <div class="sec-h"><h2>To</h2></div>
    <div class="chips">${['mummy','papa','kabir','meera','sana','arjun','dev'].map(id=>`<button class="chip" data-sa="sgto" data-k="${id}" aria-pressed="${id===SG.to}">${esc(nick(byId(id)))}</button>`).join('')}</div>
    <label class="field">${ic('envelope',18)}<input id="sgmsg" maxlength="70" value="${esc(msg)}" aria-label="Message on the envelope"></label>
    <button class="btn" data-sa="sgsend">Send shagun ${inr(SG.amt)}</button>`);
  $('#sgmsg').oninput=ev=>{SG.msg=ev.target.value;$('#sheetBody .emsg').textContent=ev.target.value};
}
function shagunSend(){const o=OCC.find(x=>x.k===SG.occ),e=ENVS.find(x=>x.k===SG.env);startFlow('pay',{to:byId(SG.to),amount:SG.amt,note:SG.msg??o.m,locked:true,shagun:`${o.n} · ${e.n}`})}

/* --- All banks --- */
function banksSheet(){
  pinSheet({title:'Check all balances',sub:'One PIN to see every linked bank',onOk:()=>{
    openSheet(`<div class="spinner"></div><p style="text-align:center" class="muted">Asking your 3 banks…</p>`);
    setTimeout(()=>{const tot=S.balance+MYBANKS.reduce((a,b)=>a+(b.bal||0),0);
      openSheet(`${head('All your banks')}
        <div class="success" style="padding:0">${mascot('love',72)}<span class="small muted">Total across 3 banks</span><h2 class="num">${inr(Math.round(tot*100)/100)}</h2></div>
        <div class="card" style="padding:0 16px">${MYBANKS.map(b=>`<div class="sw-row bankrow"><span class="bi" style="background:${b.c}">${ic('bank',18)}</span><span class="grow"><b>${b.n}</b><div class="small muted">•• ${b.a} · ${b.primary?'Primary':'Savings'} · just now</div></span><b class="num">${inr(b.primary?S.balance:b.bal)}</b></div>`).join('')}
        <div class="sw-row bankrow"><span class="bi" style="background:#FF9F1C">${ic('wallet',18)}</span><span class="grow"><b>Laddoo Lite</b><div class="small muted">No-PIN wallet</div></span><b class="num">${inr(S.lite.bal)}</b></div></div>
        <button class="btn ghost" data-sa="addbank">${ic('plus',18)} Link another bank</button>
        <button class="btn" data-sa="close">Done</button>`)},1000)}});
}

/* --- AutoPay manager --- */
function autopaySheet(){
  const act=S.mandates.filter(m=>m.on),mo=act.reduce((a,m)=>a+m.amt,0);
  openSheet(`${head('AutoPay')}
    <div class="rwhero">${mascot(act.length>4?'worried':'happy',60)}<div><b style="font-family:var(--f-display);font-size:17px">${act.length} active · up to ${inr(mo)} a month</b><div class="small muted">Laddoo pings you a day before each one. Nothing above its limit goes through.</div></div></div>
    ${S.mandates.length?`<div class="mands">${S.mandates.map(m=>`<div class="mand${m.on?'':' off'}"><span class="bi" style="background:${m.c}">${ic(m.i,20)}</span><div class="grow"><b>${esc(m.n)}</b><div class="small muted">${m.max?'Up to ':''}${inr(m.amt)} · ${m.every}</div><div class="small ${m.on?'':'muted'}" style="${m.on?'color:var(--ok)':''}">${m.on?'Next on '+m.next:'Paused'}</div></div><div class="mb"><button class="btn sm${m.on?' ghost':''}" data-sa="mtog" data-id="${m.id}">${m.on?'Pause':'Resume'}</button><button class="link small" style="color:var(--danger)" data-sa="mdel" data-id="${m.id}">${m.ask?'Sure? Tap again':'Cancel'}</button></div></div>`).join('')}</div>`:emptyState('sleepy','No AutoPays','Bills and subscriptions you set to pay themselves show up here.')}
    <p class="small muted" style="text-align:center;margin:0">Pausing skips the next payment. Cancelling stops it for good.</p>`);
}

const V5={lite:liteSheet,rewards:rewardsSheet,gold:goldSheet,voice:voiceSheet,shagun:shagunSheet,autopay:autopaySheet,banks:banksSheet};
const SA5=b=>({
  ...V5,
  litetop:()=>liteTop(+b.dataset.v),
  liteon:()=>{S.lite.on=!S.lite.on;render();keep(liteSheet);toast(S.lite.on?'Lite is on for payments up to ₹500':'Lite is off. Every payment asks for your PIN')},
  liteauto:()=>{S.lite.auto=!S.lite.auto;keep(liteSheet);toast(S.lite.auto?'Auto top-up on':'Auto top-up off')},
  scratch:()=>scratchSheet(b.dataset.id), reveal:()=>scrDone&&scrDone(),
  redeem:()=>{const o=OFFERS.find(x=>x.k===b.dataset.k);if(S.points<o.c)return toast(`Collect ${o.c-S.points} more laddoos for this`);S.points-=o.c;if(o.k==='gold')S.gold.g+=0.01;keep(rewardsSheet);confetti();clink();toast('Done! '+o.n)},
  gmode:()=>{goldMode=b.dataset.m;keep(goldSheet)}, gtrade:()=>goldTrade(+b.dataset.v),
  gru:()=>{S.gold.ru=!S.gold.ru;keep(goldSheet);toast(S.gold.ru?'Round-ups now buy gold':'Round-ups go back to the Gullak')},
  say:()=>say(b.dataset.v), vgo:voiceGo,
  sgocc:()=>{SG.occ=b.dataset.k;SG.msg=null;keep(shagunSheet)}, sgenv:()=>{SG.env=b.dataset.k;keep(shagunSheet)},
  sgamt:()=>{SG.amt=+b.dataset.v;keep(shagunSheet)}, sgto:()=>{SG.to=b.dataset.k;keep(shagunSheet)}, sgsend:shagunSend,
  mtog:()=>{const m=S.mandates.find(x=>x.id===b.dataset.id);m.on=!m.on;keep(autopaySheet);toast(m.on?m.n+' resumed. Next on '+m.next:m.n+' paused. Nothing will be charged')},
  mdel:()=>{const m=S.mandates.find(x=>x.id===b.dataset.id);if(!m.ask){S.mandates.forEach(x=>x.ask=false);m.ask=true;return keep(autopaySheet)}S.mandates=S.mandates.filter(x=>x!==m);render();keep(autopaySheet);toast(m.n+' AutoPay cancelled')},
  addbank:()=>toast('Pick your bank and verify with an SMS (demo)'),
});

/* ================= Judge tour ================= */
const homeTo=sel=>()=>{closeSheet();if(tab!=='home')go('home');const el=$(sel),sc=$('#screens');if(el)sc.scrollTop=Math.max(0,el.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-150)};
const TOUR=[
  {m:'happy',t:'Meet Laddoo',d:'The logo is also the character. Its face changes with your money: happy, worried, sleepy or celebrating. Tap it any time for a tip.',go:homeTo('#s-home .buddy'),el:'#s-home .buddy'},
  {m:'worried',t:'Kavach spots a scam',d:'A stranger is asking for a ₹99 "processing fee". Kavach flags it before you even open it.',go:homeTo('#s-home .req.risk'),el:'#s-home .req.risk'},
  {m:'worried',t:'The mood changes on purpose',d:'Laddoo looks worried, the screen turns calm and red, and "Pay anyway" stays locked for a few seconds. That pause is what stops people being rushed.',go:()=>{if(!S.requests.some(r=>r.id==='r2'))S.requests.unshift({id:'r2',risk:'high',name:'Prize Desk',handle:'prize.desk@laddoo',amount:99,note:'Processing fee to release your ₹5,000 reward',reports:37});payRequest('r2');stepKavach()},el:'#sheetBody .shield-hero',wait:420},
  {m:'love',t:'Hold to pay',d:'Friendly payments still take care. You hold the button until it fills, so money never goes by accident.',go:()=>{closeSheet();startFlow('pay',{to:byId('kabir'),amount:450,note:'Pizza Friday, your share',locked:true})},el:'#go',wait:420},
  {m:'happy',t:'Spare change, saved',d:'Each payment rounds up to the next ₹10, and the change drops into the Gullak, a clay pot saving toward a goal you name.',go:homeTo('#s-home .gullak'),el:'#s-home .gullak',wait:300},
  {m:'party',t:'Talk to Laddoo in Hinglish',d:'"Laddoo, Mummy ko 500 bhejo." Laddoo understands how people really talk, and always confirms before any money moves.',go:()=>{voiceSheet();setTimeout(()=>say(VOICE[0]),500)},el:'#sheetBody .transcript',wait:420},
  {m:'love',t:'Shagun, not a transfer',d:'Pick the occasion, an envelope and an amount ending in 1, for blessings. Sending money feels like giving a gift again.',go:()=>{vT.forEach(clearTimeout);SG.occ='wedding';SG.msg=null;SG.amt=1101;shagunSheet()},el:'#sheetBody .env',wait:420},
  {m:'happy',t:'Your apps, in budgets',d:'Food, grocery and shopping orders group themselves, each with a budget, right next to the groups you share with friends.',go:()=>{closeSheet();tolisMode='online';go('tolis');$('#screens').scrollTop=0},el:'#s-tolis .ogroup',wait:300},
  {m:'party',t:'Pay a little, smile a lot',d:'That is Laddoo Pay. Everything is clickable, so have a go yourself. Any 4-digit PIN works.',go:()=>{closeSheet();tolisMode='friends';go('home');$('#screens').scrollTop=0;setTimeout(confetti,350)},el:null},
];
let tI=0,tTick=null;
function tourPlace(){
  const T=$('#tour');if(!T)return;const st=TOUR[tI],A=$('#app').getBoundingClientRect(),H=A.height,spot=$('#tspot'),card=$('#tcard');
  const el=st.el&&$(st.el);let x=A.width/2,y=H/2,w=0,h=0;
  if(el){const r=el.getBoundingClientRect(),p=6;x=Math.max(4,r.left-A.left-p);y=Math.max(4,r.top-A.top-p);w=Math.min(A.width-8,r.right-A.left+p)-x;h=Math.min(H-4,r.bottom-A.top+p)-y}
  Object.assign(spot.style,{left:x+'px',top:y+'px',width:Math.max(0,w)+'px',height:Math.max(0,h)+'px'});
  const ch=card.offsetHeight,below=H-(y+h)-14,above=y-14;
  card.style.top=card.style.bottom='';
  if(!el)card.style.top=(H-ch)/2+'px';
  else if(below>=ch+10)card.style.top=(y+h+12)+'px';
  else if(above>=ch+10)card.style.top=(y-ch-12)+'px';
  else card.style.top='44px';
}
function tourShow(){
  const st=TOUR[tI],last=tI===TOUR.length-1;
  $('#tcard').innerHTML=`<div class="th">${mascot(st.m,48)}<div><small>Step ${tI+1} of ${TOUR.length}</small><b>${esc(st.t)}</b></div></div><p>${esc(st.d)}</p>
    <div class="tb">${last?'<span style="margin-right:auto"></span>':'<button class="link" data-tour="end">Skip tour</button>'}<div class="tdots" aria-hidden="true">${TOUR.map((_,i)=>`<i class="${i===tI?'on':''}"></i>`).join('')}</div>${tI?`<button class="btn sm ghost" data-tour="back">Back</button>`:''}<button class="btn sm" data-tour="next" autofocus>${last?'Try it yourself':'Next'}</button></div>`;
  $('#tspot').style.opacity=0;
  st.go&&st.go();
  setTimeout(()=>{if(!$('#tour'))return;$('#tspot').style.opacity=1;tourPlace();$('#tcard [data-tour=next]')?.focus()},st.wait||120);
}
function startTour(){
  if($('#tour'))return;closeSheet();$('#auth')?.remove();$('#intro')?.remove();
  const d=document.createElement('div');d.className='tour';d.id='tour';d.innerHTML='<div class="tspot" id="tspot"></div><div class="tcard" id="tcard" role="dialog" aria-label="Guided tour"></div>';
  $('#app').appendChild(d);tI=0;tourShow();clearInterval(tTick);tTick=setInterval(tourPlace,250);
  d.addEventListener('click',e=>{const b=e.target.closest('[data-tour]');if(!b)return;const a=b.dataset.tour;
    if(a==='next'){if(tI===TOUR.length-1)return endTour();tI++;tourShow()}else if(a==='back'){tI=Math.max(0,tI-1);tourShow()}else endTour()});
}
function endTour(){clearInterval(tTick);$('#tour')?.remove();vT.forEach(clearTimeout);if(tI<TOUR.length-1){closeSheet();tolisMode='friends';go('home')}}
document.addEventListener('keydown',e=>{if(!$('#tour'))return;if(e.key==='Escape'){e.stopImmediatePropagation();endTour()}else if(e.key==='ArrowRight'){$('#tcard [data-tour=next]')?.click()}else if(e.key==='ArrowLeft'){$('#tcard [data-tour=back]')?.click()}},true);

function pot(fill,size=96,id='p'+Math.random().toString(36).slice(2,7)){
  const f=Math.max(0,Math.min(1,fill)), top=112-f*82;
  return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
    <defs><clipPath id="${id}"><path d="M60 16c-9 0-13 4-13 8 0 3 2 4 2 5-20 6-34 24-34 45 0 26 20 40 45 40s45-14 45-40c0-21-14-39-34-45 0-1 2-2 2-5 0-4-4-8-13-8z"/></clipPath></defs>
    <path d="M60 16c-9 0-13 4-13 8 0 3 2 4 2 5-20 6-34 24-34 45 0 26 20 40 45 40s45-14 45-40c0-21-14-39-34-45 0-1 2-2 2-5 0-4-4-8-13-8z" fill="var(--clay)"/>
    <g clip-path="url(#${id})"><rect x="0" y="${top}" width="120" height="120" fill="var(--coin)"/>
      <path d="M0 ${top} q15 -5 30 0 t30 0 t30 0 t30 0" fill="none" stroke="var(--coin-ink)" stroke-opacity=".25" stroke-width="2"/>
      <rect x="0" y="0" width="120" height="${top}" fill="var(--clay)"/></g>
    <path d="M28 60c6-10 16-17 28-19" stroke="#fff" stroke-opacity=".3" stroke-width="5" stroke-linecap="round" fill="none"/>
    <rect x="48" y="38" width="24" height="5" rx="2.5" fill="var(--clay-2)"/>
    ${isPlay()&&size>=40?'<circle cx="47" cy="60" r="4.2" fill="#3A1E0E"/><circle cx="73" cy="60" r="4.2" fill="#3A1E0E"/><circle cx="48.2" cy="58.6" r="1.4" fill="#fff"/><circle cx="74.2" cy="58.6" r="1.4" fill="#fff"/><path d="M53 68q7 6 14 0" stroke="#3A1E0E" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="39" cy="67" r="4.5" fill="#FF77B0" opacity=".55"/><circle cx="81" cy="67" r="4.5" fill="#FF77B0" opacity=".55"/>':''}
    <path d="M22 80h76" stroke="var(--clay-2)" stroke-opacity=".5" stroke-width="2" stroke-dasharray="2 5"/>
  </svg>`;
}

/* ================= HOME ================= */
function renderHome(){
  const reqs=S.requests.map(r=>{
    if(r.risk==='high') return `<div class="req risk">
      <div class="row"><div style="flex:1;min-width:0"><b style="font-weight:600">${esc(r.name)} wants ${inr(r.amount)}</b><div class="small muted">${esc(r.note)}</div></div></div>
      <div class="shieldnote">${ic('shield',16)}<span>Likely a scam. You never pay to receive money.</span></div>
      <div class="btns"><button class="btn danger" data-act="decline" data-id="${r.id}">Report scam</button><button class="btn ghost" data-act="payreq" data-id="${r.id}">Review</button></div></div>`;
    const p=byId(r.from);
    return `<div class="req"><div class="row">${avatar(p)}<div style="flex:1;min-width:0"><b style="font-weight:600">${esc(p.name.split(' ')[0])} wants ${inr(r.amount)}</b><div class="small muted">${esc(r.note)}</div></div></div>
      <div class="btns"><button class="btn ghost" data-act="decline" data-id="${r.id}">Decline</button><button class="btn" data-act="payreq" data-id="${r.id}">Pay ${inr(r.amount)}</button></div></div>`;
  }).join('');
  const days=[...Array(7)].map((_,i)=>{const d=dayStart(Date.now()-(6-i)*864e5);const sum=S.txns.filter(t=>t.type==='out'&&dayStart(t.ts)===d).reduce((a,t)=>a+t.amount,0);return{d,sum}});
  const max=Math.max(...days.map(x=>x.sum),1), week=days.reduce((a,x)=>a+x.sum,0), last=4870, delta=Math.round((1-week/last)*100);
  const recent=S.txns.slice().sort((a,b)=>b.ts-a.ts).slice(0,4);
  const h=new Date().getHours(), greet=h<12?'Good morning':h<17?'Good afternoon':'Good evening';
  const [ri,rd]=inr(S.balance).slice(1).split('.');
  $('#s-home').innerHTML=`
  <div class="row between">
    <div class="hello"><span>${isPlay()?'Hi there,':greet}</span><b>${esc(ME.name.split(' ')[0])}</b></div>
    <div class="row" style="gap:6px"><span class="streak play-only" title="Days in a row you saved spare change">${ic('flame',16,2.4)}<b>6</b> day streak</span><button class="iconbtn" data-act="x5" data-k="voice" aria-label="Pay by voice">${ic('mic',21)}</button><button class="iconbtn" data-act="notifs" aria-label="Notifications">${ic('bell',21)}<span class="pip"></span></button><button data-act="tab" data-t="me" aria-label="Profile">${avatar(ME,'sm')}</button></div>
  </div>
  <section class="balance"><span class="peek">${mascot('happy',78)}</span>
    <div class="lbl">Northbank •• 4821 · <button class="allbanks" data-act="x5" data-k="banks">All banks</button></div>
    ${S.revealed
      ?`<button class="amt num" data-act="hidebal" aria-label="Hide balance"><span><span class="r">₹</span>${ri}${rd?`<span class="r">.${rd}</span>`:''}</span></button>`
      :`<button class="amt hid" data-act="checkbal"><span><span class="r">₹</span><span class="dots"><i></i><i></i><i></i><i></i><i></i></span></span><span class="tap">Show</span></button>`}
    <div class="meta"><span class="num">${inr(week)} spent this week <span class="${delta>=0?'up':''}">${delta>=0?'↓'+delta:'↑'+(-delta)}%</span></span></div>
  </section>
  ${(()=>{const t=buddyTips()[tipI%4];return `<button class="buddy" data-act="tip" aria-label="Next tip"><span class="mas">${mascot(tipI%4===1&&S.requests.some(x=>x.risk==='high')?'worried':moodNow()[0],58)}<div class="mood">${moodNow()[1].split(' ')[0]}</div></span><span class="bubble"><span style="color:var(--primary);font-family:var(--f-display)">Laddoo says </span>${esc(t[0])}<small>${esc(t[1])}</small></span></button>`})()}
  <div class="actions">
    <button data-act="pay"><span class="disc">${ic('send',24)}</span>Pay</button>
    <button data-act="scan"><span class="disc">${ic('scan',24)}</span>Scan</button>
    <button data-act="request"><span class="disc">${ic('req',24)}</span>Request</button>
    <button data-act="split"><span class="disc">${ic('split',24)}</span>Split</button>
  </div>
  ${(()=>{const fr=S.cards.filter(c=>!c.done).length;return `<div style="display:grid;gap:14px" id="extrasec"><div class="sec-h"><h2>Laddoo extras</h2><span class="small muted">New</span></div>
  <div class="bills extras">${[['lite','wallet','#FF9F1C','Lite',inr(S.lite.bal)],['rewards','gift','#E8448F','Rewards',fr?fr+' to scratch':S.points.toLocaleString('en-IN')+' laddoos'],['gold','gold','#C98A00','Gold',S.gold.g.toFixed(2)+' g'],['shagun','envelope','#FF6B3D','Shagun','Send blessings'],['voice','mic','#7A5CF0','Voice pay','Hindi or English'],['autopay','repeat','#1EA97C','AutoPay',S.mandates.filter(m=>m.on).length+' active']].map(([k,i,c,n,sub])=>`<button data-act="x5" data-k="${k}"><span class="bi" style="background:${c}">${ic(i,22)}${k==='rewards'&&fr?`<span class="dot">${fr}</span>`:''}</span>${n}<small>${sub}</small></button>`).join('')}</div></div>`})()}
  ${S.requests.length?`<div style="display:grid;gap:10px"><div class="sec-h"><h2>Waiting on you</h2></div>${reqs}</div>`:`<div class="buddy" style="display:${isPlay()?'flex':'none'}"><span class="mas">${mascot('party',50)}</span><span class="bubble">All caught up! No money requests waiting on you.<small>Laddoo will tell you when someone asks</small></span></div>`}
  <div style="display:grid;gap:12px" id="chalsec"><div class="sec-h"><h2>Laddoo Challenges</h2><span class="small muted">${CHALS.filter(c=>c.joined).length} live</span></div>
  <div class="chals">${CHALS.map(chalCard).join('')}</div></div>
  <button class="report" data-act="report">${mascot('party',54)}<div style="flex:1"><b>Your weekly report card is ready</b><span>You scored an A this week. Tap to see your stars.</span></div>${ic('chev',18)}</button>
  <div style="display:grid;gap:14px" id="billsec"><div class="sec-h"><h2>Bills &amp; recharge</h2><span class="small muted">4 due this week</span></div>
  <div class="bills">${BILLS.map(b=>`<button data-act="bill" data-k="${b.k}"><span class="bi" style="background:${b.c}">${ic(b.i,22)}</span>${b.n}</button>`).join('')}</div></div>
  <div style="display:grid;gap:14px"><div class="sec-h"><h2>People</h2></div>
  <div class="people">
    <button class="new" data-act="pay"><span class="av">${ic('plus',20)}</span>New</button>
    ${contacts.filter(c=>!c.merchant).map(c=>`<button data-act="payto" data-id="${c.id}">${avatar(c)}${esc(nick(c))}</button>`).join('')}
  </div></div>
  <button class="gullak" data-act="gullak">
    ${pot(S.gullak/S.goal.target,44)}
    <div style="min-width:0"><div class="g-amt num">${inr(S.gullak)} <span class="muted" style="font-weight:400">in Gullak</span></div>
      <div class="bar" style="margin-top:7px"><i style="width:${Math.min(100,S.gullak/S.goal.target*100)}%"></i></div>
      <div class="small muted" style="margin-top:5px">${esc(S.goal.name)} · ${Math.round(S.gullak/S.goal.target*100)}% of ${inr(S.goal.target)}</div></div>
    <span class="muted">${ic('chev',18)}</span>
  </button>
  <div style="display:grid;gap:4px"><div class="sec-h"><h2>Recent</h2><button class="link" data-act="tab" data-t="history">See all</button></div>
  <div class="txns">${recent.map(txnRow).join('')}</div></div>
  <div style="display:grid;gap:12px"><div class="sec-h"><h2>Last 7 days</h2><span class="small num">${inr(week)}</span></div>
  <div class="pulse">${days.map((x,i)=>`<div class="${i===6?'today':''}" title="${inr(x.sum)}"><i style="height:${Math.max(3,x.sum/max*40)}px"></i><span>${new Date(x.d).toLocaleDateString('en-IN',{weekday:'narrow'})}</span></div>`).join('')}</div></div>`;
}

function partyOf(t){return byId(t.who)||{name:t.name||t.who,handle:t.handle||'',merchant:false}}
function txnRow(t){
  const p=partyOf(t), inn=t.type==='in';
  return `<button class="txn" data-act="txn" data-id="${t.id}">${avatar(p)}
    <div style="min-width:0"><div class="who">${esc(p.name)}${t.sticker?`<span class="tstk">${t.sticker}</span>`:''}</div><div class="sub">${appGroup(t.who)?appGroup(t.who).sn+' · ':''}${esc(t.note||(inn?'Received':'Paid'))} · ${timeLabel(t.ts)}</div></div>
    <div><div class="amt num ${inn?'in':''}">${inn?'+':'−'}${inr(t.amount)}</div>${t.roundup?`<div class="ru num">+${inr(t.roundup)} Gullak</div>`:''}</div></button>`;
}

/* ================= HISTORY ================= */
let hFilter='all', hQuery='';
function renderHistory(){
  const s=$('#s-history');
  if(!s.dataset.built){
    s.innerHTML=`<h1 style="font-size:28px">History</h1>
      <label class="field">${ic('search',18)}<input id="hq" placeholder="Search people, notes, amounts" autocomplete="off"></label>
      <div class="chips" id="hchips">${[['all','All'],['out','Paid'],['in','Received'],['online','Online apps'],['merchant','Shops & bills'],['ru','With round-up']].map(([k,l])=>`<button class="chip" data-f="${k}" aria-pressed="${k===hFilter}">${l}</button>`).join('')}</div>
      <div id="hsum" class="row" style="gap:10px"></div><div id="hlist" class="txns"></div>`;
    s.dataset.built=1;
    $('#hq').oninput=e=>{hQuery=e.target.value.trim().toLowerCase();drawHistory()};
    $('#hchips').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;hFilter=b.dataset.f;s.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));drawHistory()};
  }
  drawHistory();
}
function drawHistory(){
  let list=S.txns.slice().sort((a,b)=>b.ts-a.ts).filter(t=>{
    const p=partyOf(t);
    if(hFilter==='out'&&t.type!=='out')return false;
    if(hFilter==='in'&&t.type!=='in')return false;
    if(hFilter==='merchant'&&!p.merchant)return false;
    if(hFilter==='ru'&&!t.roundup)return false;
    if(hFilter==='online'&&!appGroup(t.who))return false;
    if(hQuery&&!(p.name+' '+(t.note||'')+' '+t.amount+' '+(p.handle||'')).toLowerCase().includes(hQuery))return false;
    return true});
  const out=list.filter(t=>t.type==='out').reduce((a,t)=>a+t.amount,0), inn=list.filter(t=>t.type==='in').reduce((a,t)=>a+t.amount,0);
  $('#hsum').innerHTML=`<div class="card" style="flex:1;padding:12px 14px"><div class="small muted">Paid</div><b class="num" style="font-family:var(--f-display);font-size:18px">${inr(out)}</b></div><div class="card" style="flex:1;padding:12px 14px"><div class="small muted">Received</div><b class="num" style="font-family:var(--f-display);font-size:18px;color:var(--ok)">${inr(inn)}</b></div>`;
  if(!list.length){$('#hlist').innerHTML=`<div class="empty">${isPlay()?mascot('worried',72)+'<br>':''}Nothing matches "${esc(hQuery||hFilter)}".<br>Try a name, a note like "chai", or an amount.</div>`;return}
  let html='',cur='';
  list.forEach(t=>{const l=dayLabel(t.ts);if(l!==cur){cur=l;html+=`<div class="day">${l}</div>`}html+=txnRow(t)});
  $('#hlist').innerHTML=html;
}

/* ================= SCAN ================= */
let scanMode='scan';
const demoCodes=[
  {id:'tapri'},{id:'greenleaf'},
  {id:'qc',name:'QuickCash Help',handle:'quickcash.help@laddoo',isNew:true,reports:12,note:'Sticker found on a parking meter'}
];
function renderScan(){
  const s=$('#s-scan');
  s.innerHTML=`<div class="seg" role="group" aria-label="Scan or show code"><button data-act="scanmode" data-m="scan" aria-pressed="${scanMode==='scan'}">Scan a code</button><button data-act="scanmode" data-m="mine" aria-pressed="${scanMode==='mine'}">My code</button></div>`+
  (scanMode==='scan'?`
    <div class="viewfinder"><div class="tools"><button aria-label="Flash" data-act="toast" data-m="Flash is simulated in this prototype">${ic('flash',18)}</button><button aria-label="Pick from photos" data-act="toast" data-m="Upload from photos comes in v2">${ic('image',18)}</button></div>
      <div class="frame"><b></b><b></b><b></b><b></b></div><div class="line"></div><div class="hint">Camera preview is simulated. Pick a demo code below.</div></div>
    <div class="sec-h"><h2>Demo codes</h2><span class="small muted">tap to "scan"</span></div>
    <div class="demo-codes">${demoCodes.map(d=>{const p=d.name?d:byId(d.id);return `<button data-act="scanpick" data-id="${d.id}">${avatar(p)}<div style="min-width:0"><b>${esc(p.name)}</b><div class="small muted mono">${esc(p.handle)}</div></div>${d.reports?`<span class="pill danger">${ic('alert',12)} Risky</span>`:`<span class="pill ok">${ic('check',12)} Verified</span>`}</button>`}).join('')}</div>`
  :`<div class="qrcard"><div class="row">${avatar(ME,'sm')}<b>${esc(ME.name)}</b></div><canvas id="myqr" width="232" height="232" aria-label="Your payment code"></canvas><span class="h">${esc(ME.handle)}</span><span class="small" style="color:#5B6E66">Anyone can scan this to pay you</span></div>
    <div class="row"><button class="btn ghost" data-act="copyid">${ic('copy',18)} Copy ID</button><button class="btn" data-act="request">${ic('req',18)} Request</button></div>`);
  if(scanMode==='mine')drawQR($('#myqr'),ME.handle);
}
function drawQR(cv,text){
  const ctx=cv.getContext('2d'),N=29,m=8,sz=(cv.width-2*m)/N;let seed=hash(text);
  const rnd=()=>{seed=(Math.imul(seed^seed>>>15,2246822507)+0x9e3779b9)>>>0;return seed/4294967296};
  ctx.fillStyle='#fff';ctx.fillRect(0,0,cv.width,cv.height);ctx.fillStyle='#10261F';
  const finder=(x,y)=>{ctx.fillRect(m+x*sz,m+y*sz,7*sz,7*sz);ctx.fillStyle='#fff';ctx.fillRect(m+(x+1)*sz,m+(y+1)*sz,5*sz,5*sz);ctx.fillStyle='#10261F';ctx.fillRect(m+(x+2)*sz,m+(y+2)*sz,3*sz,3*sz)};
  const inF=(x,y)=>(x<8&&y<8)||(x>N-9&&y<8)||(x<8&&y>N-9);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(inF(x,y))continue;if(x>11&&x<17&&y>11&&y<17)continue;if(rnd()<.48)ctx.fillRect(m+x*sz,m+y*sz,sz+.3,sz+.3)}
  finder(0,0);finder(N-7,0);finder(0,N-7);
  const c=cv.width/2;ctx.fillStyle='#F2A516';ctx.beginPath();ctx.arc(c,c,sz*2.4,0,7);ctx.fill();ctx.fillStyle='#3A2600';ctx.font=`800 ${sz*2.6}px "Bricolage Grotesque",sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('c',c,c+1);
}

/* ================= TOLIS ================= */
function pairNets(t){ // positive => they owe me
  const net={};t.members.forEach(m=>{if(m!=='me')net[m]=0});
  t.entries.forEach(e=>{
    if(e.settle){if(e.from==='me'&&net[e.to]!=null)net[e.to]+=e.amt;else if(e.to==='me'&&net[e.from]!=null)net[e.from]-=e.amt;return}
    const share=e.amt/e.split.length;
    if(e.by==='me')e.split.forEach(m=>{if(m!=='me')net[m]+=share});
    else if(e.split.includes('me'))net[e.by]-=share;
  });
  Object.keys(net).forEach(k=>net[k]=Math.round(net[k]*100)/100);return net;
}
const myNet=t=>Object.values(pairNets(t)).reduce((a,b)=>a+b,0);
function netLabel(n){if(Math.abs(n)<1)return `<span class="net">All settled</span>`;return n>0?`<span class="net pos num">You get ${inr(n)}</span>`:`<span class="net neg num">You owe ${inr(-n)}</span>`}
function renderTolis(){
  const total=S.tolis.reduce((a,t)=>a+myNet(t),0);
  const seg=`<div class="seg" role="group" aria-label="Group type"><button data-act="tmode" data-m="friends" aria-pressed="${tolisMode==='friends'}">With friends</button><button data-act="tmode" data-m="online" aria-pressed="${tolisMode==='online'}">Online spends</button></div>`;
  if(tolisMode==='online'){$('#s-tolis').innerHTML=`<div><h1 style="font-size:28px">Groups</h1><div class="small muted">Your app orders, grouped for you</div></div>${seg}${renderOnline()}`;return}
  $('#s-tolis').innerHTML=`
  <div class="row between"><div><h1 style="font-size:28px">Groups</h1><div class="small muted">Tolis you share money with</div></div><button class="btn sm" data-act="newtoli">${ic('plus',16)} New toli</button></div>
  ${seg}
  <div><div class="small muted">Across all tolis</div><div style="font-size:30px;font-weight:300;letter-spacing:-.03em">${netLabel(total)}</div></div>
  ${S.tolis.map(t=>{const n=myNet(t), spent=t.entries.filter(e=>!e.settle).reduce((a,e)=>a+e.amt,0);return `<button class="card toli" data-act="toli" data-id="${t.id}">
    <div class="row between"><div style="min-width:0"><h3 style="font-size:16px">${esc(t.name)}</h3><div class="small muted">${esc(t.sub)}</div></div><span class="muted">${ic('chev',18)}</span></div>
    <div class="row between"><div class="stack">${t.members.map(m=>avatar(byId(m))).join('')}</div>${netLabel(n)}</div>
    <div class="small muted num">${t.entries.filter(e=>!e.settle).length} bills · ${inr(spent)} spent together</div></button>`}).join('')}`;
}

/* ================= ME ================= */
function renderMe(){
  const th=document.documentElement.dataset.theme||'auto';
  $('#s-me').innerHTML=`
  <div class="card row" style="gap:14px">${avatar(ME,'lg')}<div style="flex:1;min-width:0"><h2 style="font-size:22px">${esc(ME.name)}</h2><div class="mono muted">${esc(ME.handle)}</div><div class="small muted">+91 ${ME.phone?ME.phone.slice(0,2)+'•••• ••'+ME.phone.slice(-3):'98•••• ••210'}</div></div><button class="iconbtn" data-act="mycode" aria-label="Show my code">${ic('qr',20)}</button></div>
  <div class="play-only" style="display:grid;gap:14px"><div class="sec-h"><h2>My stickers</h2><span class="small muted">${STICKERS.filter(x=>S.badges.has(x.k)).length} of ${STICKERS.length}</span></div>
    <div class="stickers">${STICKERS.map((x,i)=>{const got=S.badges.has(x.k);return `<button class="sticker ${got?'':'locked'} ${S.newBadge===x.k?'new':''}" data-act="sticker" data-k="${x.k}"><span class="bd" style="background:${x.c};--rot:${[-6,4,-3,7,-5,3,-8,5][i]}deg">${ic(x.i,26)}</span>${x.n}</button>`}).join('')}</div></div>
  <button class="kid" data-act="family" style="text-align:left;width:100%"><div class="row">${avatar({name:KID.name})}<div style="flex:1"><b style="font-family:var(--f-display);font-size:17px">Family · ${KID.name}'s Laddoo Jr</b><div class="small">${inr(KID.bal)} left this week · ${KID.asks.length?KID.asks.length+' request waiting':'no requests'}</div></div>${ic('chev',18)}</div></button>
  <div class="list">
    <div><span class="ico">${ic('bank',18)}</span><div class="grow"><div class="t">Northbank Savings •• 4821</div><div class="s">Primary account · linked 14 Mar 2025</div></div><span class="pill ok">Primary</span></div>
    <button data-act="toast" data-m="Adding banks comes in v2"><span class="ico">${ic('plus',18)}</span><div class="grow"><div class="t">Add another bank</div><div class="s">Receive into any account you own</div></div>${ic('chev',18)}</button>
  </div>
  <div class="list">
    <div><span class="ico">${ic('shield',18)}</span><div class="grow"><div class="t">Kavach scam shield</div><div class="s">Checks new payees and requests before you pay</div></div><button class="switch" role="switch" aria-label="Kavach scam shield" aria-checked="${S.kavach}" data-act="kavach"></button></div>
    <div class="stackrow"><div class="row"><span class="ico">${ic('jar',18)}</span><div class="grow"><div class="t">Gullak round-up</div><div class="s">Spare change from each payment goes to ${esc(S.goal.name)}</div></div></div>
      <div class="seg" style="margin-top:10px">${[0,10,50,100].map(v=>`<button data-act="roundto" data-v="${v}" aria-pressed="${S.roundTo===v}">${v?'₹'+v:'Off'}</button>`).join('')}</div></div>
    <div class="stackrow"><div class="row"><span class="ico">${ic('moon',18)}</span><div class="grow"><div class="t">Appearance</div></div></div>
      <div class="seg" style="margin-top:10px">${[['auto','Auto'],['light','Light'],['dark','Dark']].map(([k,l])=>`<button data-act="theme" data-v="${k}" aria-pressed="${th===k}">${l}</button>`).join('')}</div></div>
    <div class="stackrow"><div class="row"><span class="ico">${ic('globe',18)}</span><div class="grow"><div class="t">Language</div></div></div>
      <div class="seg" style="margin-top:10px"><button aria-pressed="true">English</button><button data-act="toast" data-m="हिन्दी, தமிழ் and বাংলা come in v2">हिन्दी</button><button data-act="toast" data-m="हिन्दी, தமிழ் and বাংলা come in v2">தமிழ்</button></div></div>
  </div>
  <div class="list">
    <div><span class="ico">${ic('flash',18)}</span><div class="grow"><div class="t">Tap &amp; Go</div><div class="s">Pay under ₹200 without a PIN, up to ₹1,000 a day</div></div><button class="switch" role="switch" aria-label="Tap and Go" aria-checked="${!!S.tapgo}" data-act="tapgo"></button></div>
    <div><span class="ico">${ic('bellring',18)}</span><div class="grow"><div class="t">Sounds</div><div class="s">A coin clink when money moves</div></div><button class="switch" role="switch" aria-label="Sounds" aria-checked="${S.sound}" data-act="sound"></button></div>
    <button data-act="tour"><span class="ico">${ic('flash',18)}</span><div class="grow"><div class="t">Take the guided tour</div><div class="s">What makes Laddoo different, in 9 steps</div></div>${ic('chev',18)}</button>
    <button data-act="intro"><span class="ico">${ic('star',18)}</span><div class="grow"><div class="t">Replay the intro</div><div class="s">Meet Laddoo again</div></div>${ic('chev',18)}</button>
    <button data-act="about"><span class="ico">${ic('info',18)}</span><div class="grow"><div class="t">About this concept</div><div class="s">Meet Laddoo and what's in v2</div></div>${ic('chev',18)}</button>
    <button data-act="signout"><span class="ico">${ic('logout',18)}</span><div class="grow"><div class="t">Sign out</div></div></button>
    <button data-act="resetdata"><span class="ico">${ic('repeat',18)}</span><div class="grow"><div class="t">Reset app data</div><div class="s">Start fresh with the sample data</div></div></button>
  </div>
  <p class="small muted" style="text-align:center;margin:0">Laddoo Pay prototype v2 · sample data · no real money moves</p>`;
}

/* ================= sheet ================= */
let onClose=null;
function openSheet(html){const b=$('#sheetBody');b.innerHTML=html;hydrate(b);b.scrollTop=0;$('#sheet').classList.add('on');$('#scrim').classList.add('on');setTimeout(()=>{const f=b.querySelector('[autofocus]');f&&f.focus()},320)}
function closeSheet(){$('#sheet').classList.remove('on');$('#scrim').classList.remove('on');stopTimers();keyHandler=null;const cb=onClose;onClose=null;cb&&cb()}
$('#scrim').onclick=closeSheet;
const head=(title,back)=>`<div class="sh-head">${back?`<button class="iconbtn" data-sa="${back}" aria-label="Back">${ic('back',20)}</button>`:''}<h2>${title}</h2><button class="iconbtn" data-sa="close" aria-label="Close">${ic('x',20)}</button></div>`;
let timers=[];const stopTimers=()=>{timers.forEach(clearInterval);timers=[]};
let keyHandler=null;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sheet').classList.contains('on')){closeSheet();return}if(keyHandler&&!(e.target.tagName==='INPUT'))keyHandler(e)});
const keypad=()=>`<div class="keypad">${['1','2','3','4','5','6','7','8','9','.','0','del'].map(k=>`<button data-key="${k}" aria-label="${k==='del'?'Delete':k}">${k==='del'?ic('del',24):k}</button>`).join('')}</div>`;

/* ================= pay / request flow ================= */
let F=null;
function startFlow(mode,preset={}){F={mode,amount:'',note:'',...preset};if(preset.amount!=null)F.amount=String(preset.amount);F.to?stepAmount():stepPeople()}
function stepPeople(q=''){
  const verb=F.mode==='pay'?'Pay':'Request from';
  openSheet(`${head(F.mode==='pay'?'Pay someone':'Request money')}
    <label class="field">${ic('search',18)}<input id="pq" placeholder="Name, phone or UPI ID (try scam.offer@laddoo)" autocomplete="off" value="${esc(q)}" autofocus></label>
    <div id="plist" class="txns"></div>`);
  const draw=()=>{
    const v=$('#pq').value.trim(), l=v.toLowerCase();
    const list=contacts.filter(c=>!l||(c.name+' '+c.handle).toLowerCase().includes(l)).filter(c=>F.mode==='pay'||!c.merchant);
    let html='';
    if(/^[\w.\-]{2,}@[\w]{2,}$/.test(v)&&!contacts.some(c=>c.handle===l))html+=`<button class="txn" data-pick="new">${avatar({name:v})}<div style="min-width:0"><div class="who">${verb} ${esc(v)}</div><div class="sub">New UPI ID · Kavach will check it</div></div>${ic('chev',18)}</button>`;
    html+=list.map(c=>`<button class="txn" data-pick="${c.id}">${avatar(c)}<div style="min-width:0"><div class="who">${esc(c.name)}</div><div class="sub mono">${esc(c.handle)}</div></div>${c.verified?`<span class="pill ok">${ic('check',12)} Shop</span>`:''}</button>`).join('');
    if(!html)html=`<div class="empty">No one called "${esc(v)}".<br>Type a full UPI ID like name@bank to pay someone new.</div>`;
    $('#plist').innerHTML=html;
  };
  $('#pq').oninput=draw;draw();
  $('#plist').onclick=e=>{const b=e.target.closest('[data-pick]');if(!b)return;
    if(b.dataset.pick==='new'){const h=$('#pq').value.trim().toLowerCase();F.to={id:'new:'+h,name:h.split('@')[0].replace(/[._]/g,' ').replace(/\b\w/g,c=>c.toUpperCase()),handle:h,isNew:true,reports:/scam|prize|lottery|reward|kyc|cash/.test(h)?(hash(h)%40)+8:0}}
    else F.to=byId(b.dataset.pick);
    stepAmount()};
}
function amtOk(){const a=parseFloat(F.amount||'0');return a>0}
function stepAmount(){
  const p=F.to, pay=F.mode==='pay';
  openSheet(`${head(pay?'Pay':'Request', F.locked?null:'people')}
    <div class="payee">${avatar(p,'lg')}<div class="grow"><b>${esc(p.name)}</b><div class="h">${esc(p.handle)}</div>${p.isNew?`<span class="pill warn">${ic('alert',12)} New to you</span>`:p.verified?`<span class="pill ok">${ic('check',12)} Verified shop</span>`:''}</div></div>
    <div class="amount-display num" id="amtd"></div>
    <div id="rnote" class="rnote" style="min-height:20px"></div>
    <label class="field"><input id="note" placeholder="Add a note (optional)" maxlength="40" value="${esc(F.note)}"></label>
    <div class="chips">${(pay?['Rent','Chai','Groceries','Auto','Dinner']:['Dinner split','Tickets','Rent share','Borrowed']).map(c=>`<button class="chip" data-note="${c}">${c}</button>`).join('')}</div>
    ${pay?`<div class="stk-row"><span class="lbl">Add a sticker</span>${STK.map(x=>`<button class="stk" data-stk="${x}" aria-pressed="${F.sticker===x}">${x}</button>`).join('')}</div>`:''}
    ${keypad()}
    <div class="err" id="aerr"></div>
    <button class="btn ${pay?'':'coin'}" id="go" disabled></button>`);
  const upd=()=>{
    const a=parseFloat(F.amount||'0');
    $('#amtd').innerHTML=`<span class="cur">₹</span>${F.amount?Number(F.amount.split('.')[0]).toLocaleString('en-IN')+(F.amount.includes('.')?'.'+F.amount.split('.')[1]:''):'0'}`;
    $('#amtd').classList.toggle('zero',!a);
    const r=pay&&a?ru(a):0;
    $('#rnote').innerHTML=r&&a+r<=S.balance?`${pot(.5,20)} ${inr(r)} drops into your Gullak`:(pay&&a&&S.roundTo&&!r?'Round number. No change for the Gullak this time.':'');
    let err='';if(pay&&a>S.balance)err=`That's more than your balance of ${inr(S.balance)}.`;else if(a>100000)err='Daily limit is ₹1,00,000.';
    $('#aerr').textContent=err;
    $('#go').disabled=!a||!!err;
    $('#go').textContent=a?`${pay?(isPlay()?'Hold to pay':'Pay'):'Request'} ${inr(a)}`:'Enter an amount';
  };
  const press=k=>{let v=F.amount;
    if(k==='del')v=v.slice(0,-1);
    else if(k==='.'){if(!v.includes('.'))v=(v||'0')+'.'}
    else{if(v.includes('.')&&v.split('.')[1].length>=2)return;if(!v.includes('.')&&v.replace('.','').length>=6)return;v=(v==='0'?'':v)+k}
    F.amount=v;upd()};
  $('#sheetBody').querySelector('.keypad').onclick=e=>{const b=e.target.closest('[data-key]');b&&press(b.dataset.key)};
  keyHandler=e=>{if(/^[0-9.]$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('del');else if(e.key==='Enter'&&!$('#go').disabled)$('#go').click()};
  $('#note').oninput=e=>F.note=e.target.value;
  const sr=$('#sheetBody').querySelector('.stk-row');if(sr)sr.onclick=e=>{const b=e.target.closest('[data-stk]');if(!b)return;F.sticker=F.sticker===b.dataset.stk?null:b.dataset.stk;sr.querySelectorAll('[data-stk]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.stk===F.sticker))};
  $('#sheetBody').querySelector('.chips').onclick=e=>{const b=e.target.closest('[data-note]');if(b){F.note=b.dataset.note;$('#note').value=F.note}};
  const proceed=()=>{
    if(!pay)return finishRequest();
    if(S.kavach&&(p.isNew||p.reports||F.risk==='high'))stepKavach();else stepPin();
  };
  const g=$('#go');
  if(pay&&isPlay()){
    g.classList.add('hold');let raf=0;
    const stop=()=>{cancelAnimationFrame(raf);raf=0;g.style.setProperty('--fill','0%')};
    g.onpointerdown=e=>{if(g.disabled)return;e.preventDefault();const t0=performance.now();
      const step=now=>{const k=Math.min(1,(now-t0)/650);g.style.setProperty('--fill',(k*100)+'%');if(k<1)raf=requestAnimationFrame(step);else{stop();if(navigator.vibrate)try{navigator.vibrate(30)}catch(_){};proceed()}};raf=requestAnimationFrame(step)};
    g.onpointerup=g.onpointerleave=g.onpointercancel=()=>{if(raf){stop();toast('Keep holding until the button fills up')}};
    g.onclick=e=>{if(e.detail===0)proceed()};
  } else g.onclick=proceed;
  upd();
}
function stepKavach(){
  const p=F.to, a=parseFloat(F.amount), hi=(p.reports||0)>0||F.risk==='high', age=(hash(p.handle)%20)+2;
  let secs=hi?8:(a>=2000?5:3);
  const checks=hi?[
    ['danger','alert',`Reported ${p.reports||37} times this week`,'Other Laddoo users flagged this ID for asking people to pay.'],
    ['danger','alert','Asks you to pay to receive money',F.risk==='high'?'Prize and refund requests that need a fee are the most common scam.':'Codes that redirect "help" or "cash" money are a known trick.'],
    ['warn','clock',`ID created ${age} days ago`,'Brand new IDs are higher risk.'],
  ]:[
    ['warn','user','First payment to this ID','Nobody in your contacts has paid them yet.'],
    ['warn','clock',`ID created ${age} days ago`,'Check this is who you think it is.'],
    ['ok','bank',`Bank name: ${p.name}`,'This is the name on their bank account. Does it match?'],
  ];
  openSheet(`${head('Kavach check','amount')}
    <div class="shield-hero ${hi?'danger':'warn'}"><span class="plain-ic">${ic('shield',40,1.8)}</span><span class="mascot-hero">${mascot('worried',72)}</span><div><b>${hi?'This looks like a scam':'Check before you pay'}</b><span>${inr(a)} to ${esc(p.handle)}</span></div></div>
    <div class="checks">${checks.map(([t,i,b,s])=>`<div class="check ${t}"><span class="ci">${ic(i,16)}</span><div><b>${esc(b)}</b><span>${esc(s)}</span></div></div>`).join('')}</div>
    ${hi?`<button class="btn danger" data-sa="block">Don't pay, block and report</button>`:`<button class="btn" data-sa="close">Cancel payment</button>`}
    <button class="btn ghost" id="kgo" disabled></button>
    <p class="small muted" style="text-align:center;margin:0">Kavach adds a short pause on risky payments. You can turn it off in Me.</p>`);
  const b=$('#kgo');const tick=()=>{b.textContent=secs>0?`Pay anyway in ${secs}s`:'I trust them, pay anyway';b.disabled=secs>0;secs--};tick();
  timers.push(setInterval(()=>{tick();if(secs<-1)stopTimers()},1000));
  b.onclick=stepPin;
}
function pinSheet({title,sub,back,onOk}){
  let pin='';
  openSheet(`${head(title,back)}
    <p class="muted" style="text-align:center;margin:6px 0 0">${sub}</p>
    <div class="pin-dots" id="dots">${'<i></i>'.repeat(4)}</div>
    <p class="small muted" style="text-align:center;margin:0">Demo: any 4 digits work</p>
    <p class="trust">${ic('shieldok',14)} Bank-grade encryption · Your PIN never leaves this phone</p>
    ${keypad().replace('data-key="."','data-key="" disabled style="visibility:hidden"')}`);
  const draw=()=>$('#dots').querySelectorAll('i').forEach((d,i)=>d.classList.toggle('f',i<pin.length));
  const press=k=>{if(k==='del')pin=pin.slice(0,-1);else if(/\d/.test(k)&&pin.length<4)pin+=k;draw();if(pin.length===4){keyHandler=null;setTimeout(()=>onOk(),180)}};
  $('#sheetBody').querySelector('.keypad').onclick=e=>{const b=e.target.closest('[data-key]');b&&b.dataset.key&&press(b.dataset.key)};
  keyHandler=e=>{if(/^\d$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('del')};
}
function stepPin(){
  const a=parseFloat(F.amount);
  if(useLite(a)){F.src='lite';openSheet(`<div class="spinner"></div><p style="text-align:center" class="muted">Paying ${inr(a)} from Laddoo Lite. No PIN needed…</p>`);return setTimeout(finishPay,700)}
  if(S.tapgo&&a<200&&!(F.to.isNew||F.to.reports)){openSheet(`<div class="spinner"></div><p style="text-align:center" class="muted">Tap &amp; Go: sending ${inr(a)} to ${esc(F.to.name)}…</p>`);return setTimeout(finishPay,700)}
  pinSheet({title:'Enter PIN',sub:`Paying <b>${inr(a)}</b> to ${esc(F.to.name)}`,back:'amount',onOk:()=>{
    openSheet(`<div class="spinner"></div><p style="text-align:center" class="muted">Sending ${inr(a)} to ${esc(F.to.name)}…</p>`);
    setTimeout(finishPay,1100);
  }});
}
function finishPay(){
  const a=parseFloat(F.amount), p=F.to; let r=ru(a); if(a+r>S.balance)r=0;
  if(F.src==='lite'){S.lite.bal=Math.round((S.lite.bal-a)*100)/100;S.balance=Math.round((S.balance-r)*100)/100}else S.balance=Math.round((S.balance-a-r)*100)/100;
  if(S.gold.ru&&r){S.gold.g+=r/GOLD_P;F.rugold=true}else S.gullak=Math.round((S.gullak+r)*100)/100;
  const t={id:'t'+Date.now(),type:'out',who:p.id,name:p.name,handle:p.handle,amount:a,note:F.note,ts:Date.now(),roundup:r,sticker:F.sticker,src:F.src,shagun:F.shagun,rugold:F.rugold};
  let won=false;if(a>=100){S.cards.unshift(newCard());won=true}S.points+=Math.floor(a/10);
  if(F.src==='lite'&&S.lite.auto&&S.lite.bal<100){S.lite.bal+=500;S.balance-=500;setTimeout(()=>toast('Lite was low, so Laddoo topped it up with ₹500'),2600)}
  if(p.isNew&&!byId(p.id))contacts.push({id:p.id,name:p.name,handle:p.handle});
  S.txns.push(t);
  if(F.requestId)S.requests=S.requests.filter(x=>x.id!==F.requestId);
  if(F.toli){const tl=S.tolis.find(x=>x.id===F.toli);tl.entries.push({settle:true,from:'me',to:p.id,amt:a,ts:Date.now()})}
  render();
  openSheet(`<div class="success">${isPlay()?`<span class="mascot-hero">${mascot('party',96)}</span>`:`<div class="tick">${ic('check',44,3)}</div>`}<h2 class="num">${inr(a)}</h2><div class="muted">${isPlay()?'Woohoo! Sent to':'paid to'} <b style="color:var(--ink)">${esc(p.name)}</b></div></div>
    ${F.rugold?`<div class="card small row" style="gap:10px">${ic('gold',20)}<span><b class="num">+${inr(r)} turned into gold</b> · ${(r/GOLD_P).toFixed(5)} g</span></div>`:''}
    ${F.shagun?`<div class="card small row" style="gap:10px">${ic('envelope',20)}<span>Your <b>${esc(F.shagun.split(' · ')[0])}</b> envelope is on its way. ${esc(nick(p))} gets to tap it open.</span></div>`:''}
    ${won?`<button class="card small row" style="gap:10px;width:100%;text-align:left" data-sa="rewards">${ic('gift',20)}<span style="flex:1"><b>You won a scratch card!</b> Tap to scratch it.</span>${ic('chev',16)}</button>`:''}
    ${r&&!F.rugold?`<button class="dropzone" data-sa="gullak"><span style="position:relative;display:inline-block"><svg class="coin-drop" width="18" height="18" viewBox="0 0 20 20" style="position:absolute;left:21px;top:-6px"><circle cx="10" cy="10" r="8" fill="var(--coin)" stroke="var(--coin-ink)" stroke-opacity=".3"/></svg>${pot(S.gullak/S.goal.target,60)}</span><div style="flex:1"><b class="num">+${inr(r)} in your Gullak</b><div class="small muted num">${inr(S.gullak)} saved for ${esc(S.goal.name)}</div></div>${ic('chev',18)}</button>`:''}
    ${chit(t)}
    <div class="row"><button class="btn ghost" data-sa="share">${ic('share',18)} Share</button><button class="btn" data-sa="close">Done</button></div>`);
  if(isPlay())confetti();
  clink();
  setTimeout(checkChallenges,1800);
  if(F.scanned)setTimeout(()=>award('scan'),1600);
  if(/thank/i.test(F.note||''))setTimeout(()=>award('kind'),1600);
  if(F.toli)toast('Toli updated. You are square with '+p.name.split(' ')[0]+'.');
}
function finishRequest(){
  const a=parseFloat(F.amount),p=F.to;
  openSheet(`<div class="success"><div class="tick" style="background:var(--coin);color:var(--coin-ink)">${ic('req',40,2.6)}</div><h2 class="num">${inr(a)}</h2><div class="muted">requested from <b style="color:var(--ink)">${esc(p.name)}</b></div></div>
    <div class="card small">${esc(p.name.split(' ')[0])} gets a notification with your note${F.note?` "<b>${esc(F.note)}</b>"`:''}. We'll send one gentle reminder in 3 days if it's still open.</div>
    <button class="btn" data-sa="close">Done</button>`);
}
function chit(t){
  const p=partyOf(t), inn=t.type==='in';
  return `<div class="chit"><dl>
    <dt>Status</dt><dd><span class="pill ok">${ic('check',12)} Successful</span></dd>
    <dt>${inn?'From':'To'}</dt><dd>${esc(p.name)}<div class="mono muted">${esc(p.handle||'')}</div></dd>
    <dt>${inn?'To':'From'}</dt><dd>${t.src==='lite'?'Laddoo Lite <span class="small muted">· no PIN</span>':'Northbank •• 4821'}</dd>
    ${t.shagun?`<dt>Shagun</dt><dd>${esc(t.shagun)} envelope</dd>`:''}
    <dt>Amount</dt><dd class="num">${inr(t.amount)}</dd>
    ${t.roundup?`<dt>${t.rugold?'Gold round-up':'Gullak round-up'}</dt><dd class="num" style="color:var(--clay)">${inr(t.roundup)}</dd>`:''}
    ${t.note?`<dt>Note</dt><dd>${esc(t.note)}</dd>`:''}
    ${t.sticker?`<dt>Sticker</dt><dd style="font-size:28px;line-height:1">${t.sticker}</dd>`:''}
    <dt>When</dt><dd>${dayLabel(t.ts)}, ${timeLabel(t.ts)}</dd>
    <dt>Ref no.</dt><dd class="mono">${refNo(t.id)}</dd></dl></div>`;
}

/* ================= other sheets ================= */
function txnSheet(id){
  const t=S.txns.find(x=>x.id===id), p=partyOf(t), inn=t.type==='in';
  openSheet(`${head(inn?'Money received':'Payment')}
    <div class="success" style="padding:0">${avatar(p,'lg')}<h2 class="num" style="font-size:36px;${inn?'color:var(--ok)':''}">${inn?'+':''}${inr(t.amount)}</h2></div>
    ${chit(t)}
    <div class="row">${inn?`<button class="btn ghost" data-sa="payback" data-id="${t.id}">Pay back</button>`:`<button class="btn ghost" data-sa="splitthis" data-id="${t.id}">${ic('split',18)} Split this</button>`}<button class="btn" data-sa="again" data-id="${t.id}">${inn?'Say thanks':'Pay again'}</button></div>
    <button class="link" style="text-align:center" data-sa="problem">Report a problem with this payment</button>`);
}
var _gs;function gullakSheet(confirm=false,mood){
  const f=S.gullak/S.goal.target, rus=S.txns.filter(t=>t.roundup).sort((a,b)=>b.ts-a.ts).slice(0,5);
  openSheet(`${head('Gullak')}
    <div class="success" style="padding:0"><span class="potzone" id="potzone">${pot(f,150)}</span>${mood?`<div style="margin-top:-40px;margin-left:120px">${mascot(mood,48)}</div>`:''}<h2 class="num" style="font-size:40px">${inr(S.gullak)}</h2><div class="muted num">saved for <b style="color:var(--ink)">${esc(S.goal.name)}</b> · goal ${inr(S.goal.target)}</div></div>
    <div class="bar"><i style="width:${Math.min(100,f*100)}%"></i></div>
    <div class="row" style="gap:10px"><div class="card" style="flex:1;padding:12px"><div class="small muted">Round-up</div><b>${S.roundTo?'Next ₹'+S.roundTo:'Off'}</b></div><div class="card" style="flex:1;padding:12px"><div class="small muted">To goal</div><b class="num">${inr(Math.max(0,S.goal.target-S.gullak))}</b></div></div>
    <div class="feed"><div class="row between"><b style="font-family:var(--f-display);font-size:17px">Feed your Gullak</b><span class="small muted">Drag a coin into the pot</span></div>
      <div class="coins">${[10,50,100].map(v=>`<button class="fcoin" data-v="${v}" aria-label="Add ₹${v} to Gullak">₹${v}</button>`).join('')}</div></div>
    <div class="sec-h"><h2>Latest drops</h2></div>
    <div class="txns">${rus.map(t=>{const p=partyOf(t);return `<div class="txn" style="cursor:default">${avatar(p)}<div style="min-width:0"><div class="who">${esc(p.name)}</div><div class="sub num">Paid ${inr(t.amount)} · ${dayLabel(t.ts)}</div></div><div class="amt num" style="color:var(--clay)">+${inr(t.roundup)}</div></div>`}).join('')||emptyState('happy','No drops yet','Make a payment and the spare change lands here.')}</div>
    ${confirm?`<div class="confirm"><b>Break the Gullak?</b><span class="small">${inr(S.gullak)} moves back to Northbank •• 4821. Your goal stays, the pot starts again from ₹0.</span><div class="row"><button class="btn ghost sm" style="flex:1" data-sa="gullak">Keep saving</button><button class="btn sm" style="flex:1" data-sa="breakit">Break it</button></div></div>`
      :`<div class="row"><button class="btn ghost" data-sa="breakask" ${S.gullak?'':'disabled'}>Break Gullak</button><button class="btn coin" data-sa="goal">Change goal</button></div>`}`);
}
_gs=gullakSheet;gullakSheet=function(c,m){_gs(c,m);wireFeed()};
function goalSheet(){
  openSheet(`${head('Gullak goal','gullak')}
    <label class="small muted" for="gname">What are you saving for?</label><label class="field"><input id="gname" value="${esc(S.goal.name)}" maxlength="28"></label>
    <label class="small muted" for="gamt">Target amount (₹)</label><label class="field"><input id="gamt" inputmode="numeric" value="${S.goal.target}"></label>
    <div class="chips">${['New phone','Diwali gifts','Emergency fund','Goa trip fund'].map(g=>`<button class="chip" data-g="${g}">${g}</button>`).join('')}</div>
    <div class="err" id="gerr"></div><button class="btn" data-sa="savegoal">Save goal</button>`);
  $('#sheetBody').querySelector('.chips').onclick=e=>{const b=e.target.closest('[data-g]');if(b)$('#gname').value=b.dataset.g};
}
function toliSheet(id){
  const t=S.tolis.find(x=>x.id===id), nets=pairNets(t);
  const ents=t.entries.slice().sort((a,b)=>b.ts-a.ts);
  openSheet(`${head(esc(t.name))}
    <div class="card row between"><div><div class="small muted">Your position</div>${netLabel(myNet(t))}</div><div class="stack">${t.members.map(m=>avatar(byId(m))).join('')}</div></div>
    <div class="sec-h"><h2>Balances</h2></div>
    <div class="pairs">${Object.entries(nets).map(([m,n])=>{const p=byId(m);return `<div class="pair">${avatar(p,'sm')}<div><b>${esc(p.name.split(' ')[0])}</b><div class="small ${n>0?'':'muted'}" style="${n>0?'color:var(--ok)':n<0?'color:var(--coral)':''}">${Math.abs(n)<1?'Settled up':n>0?'owes you '+inr(n):'you owe '+inr(-n)}</div></div>${Math.abs(n)<1?'':n<0?`<button class="btn sm" data-sa="settle" data-toli="${t.id}" data-m="${m}" data-a="${-n}">Settle</button>`:`<button class="btn ghost sm" data-sa="nudge" data-m="${m}">Nudge</button>`}</div>`}).join('')}</div>
    <div class="sec-h"><h2>Bills</h2><button class="btn sm" data-sa="addexp" data-toli="${t.id}">${ic('plus',16)} Add bill</button></div>
    ${ents.length?'':emptyState('happy','No bills yet','Add the first bill and Laddoo keeps track of who owes whom.')}
    <div class="txns">${ents.map(e=>{
      if(e.settle){const a=byId(e.from),b=byId(e.to);return `<div class="txn" style="cursor:default"><span class="av" style="background:var(--ok-bg);color:var(--ok)">${ic('check',18)}</span><div style="min-width:0"><div class="who">${e.from==='me'?'You':esc(a.name.split(' ')[0])} paid ${e.to==='me'?'you':esc(b.name.split(' ')[0])}</div><div class="sub">Settle-up · ${dayLabel(e.ts)}</div></div><div class="amt num">${inr(e.amt)}</div></div>`}
      const by=byId(e.by),share=e.amt/e.split.length;return `<div class="txn" style="cursor:default">${avatar(by)}<div style="min-width:0"><div class="who">${esc(e.desc)}</div><div class="sub">${e.by==='me'?'You':esc(by.name.split(' ')[0])} paid · ${dayLabel(e.ts)}</div></div><div><div class="amt num">${inr(e.amt)}</div><div class="ru num" style="color:var(--muted)">${inr(Math.round(share))} each</div></div></div>`}).join('')}</div>`);
}
function expenseSheet(id,preset={}){
  const t=S.tolis.find(x=>x.id===id); const sel=new Set(t.members);
  openSheet(`${head('Add a bill',preset.fromTxn?null:'toli:'+id)}
    <div class="small muted">In ${esc(t.name)} · paid by you</div>
    <label class="field"><input id="edesc" placeholder="What was it for?" maxlength="32" value="${esc(preset.desc||'')}" autofocus></label>
    <label class="field"><span class="muted" style="font-weight:700">₹</span><input id="eamt" inputmode="decimal" placeholder="0" value="${preset.amt||''}"></label>
    <div class="small muted">Split equally between</div>
    <div class="split-members" id="emem">${t.members.map(m=>`<button class="chip" data-m="${m}" aria-pressed="true">${m==='me'?'You':esc(byId(m).name.split(' ')[0])}</button>`).join('')}</div>
    <div class="card row between" id="eprev"></div>
    <div class="err" id="eerr"></div>
    <button class="btn" id="esave">Add bill</button>`);
  const prev=()=>{const a=parseFloat($('#eamt').value)||0;const n=sel.size;$('#eprev').innerHTML=`<span class="muted small">Each person pays</span><b class="num" style="font-family:var(--f-display);font-size:20px">${n?inr(Math.round(a/n*100)/100):'—'}</b>`};
  $('#eamt').oninput=prev;
  $('#emem').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m;sel.has(m)?sel.delete(m):sel.add(m);b.setAttribute('aria-pressed',sel.has(m));prev()};
  $('#esave').onclick=()=>{const a=parseFloat($('#eamt').value),d=$('#edesc').value.trim();
    if(!d)return $('#eerr').textContent='Add a short description, like "Dinner".';
    if(!(a>0))return $('#eerr').textContent='Enter the bill amount.';
    if(sel.size<2)return $('#eerr').textContent='Pick at least two people to split with.';
    t.entries.push({by:'me',amt:a,desc:d,split:[...sel],ts:Date.now()});render();toliSheet(id);toast(`Bill added. ${sel.size-(sel.has('me')?1:0)} people notified.`)};
  prev();
}
function pickToliForSplit(preset){
  openSheet(`${head('Split a bill')}<p class="muted" style="margin:0">Which toli is this for?</p>
    <div class="txns">${S.tolis.map(t=>`<button class="txn" data-sa="splitin" data-toli="${t.id}"><span class="stack" style="width:44px"><span class="av sm" style="background:var(--coin);color:var(--coin-ink)">${esc(initials(t.name))}</span></span><div style="min-width:0"><div class="who">${esc(t.name)}</div><div class="sub">${t.members.length} people</div></div>${ic('chev',18)}</button>`).join('')}</div>`);
  splitPreset=preset||{};
}
let splitPreset={};
function newToliSheet(){
  const sel=new Set();
  openSheet(`${head('New toli')}
    <label class="field"><input id="tname" placeholder="Name it, e.g. Badminton Sundays" maxlength="28" autofocus></label>
    <div class="small muted">Who's in?</div>
    <div class="split-members" id="tmem">${contacts.filter(c=>!c.merchant&&!c.isNew).map(c=>`<button class="chip" data-m="${c.id}" aria-pressed="false">${esc(c.name.split(' ')[0])}</button>`).join('')}</div>
    <div class="err" id="terr"></div><button class="btn" id="tsave">Create toli</button>`);
  $('#tmem').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m;sel.has(m)?sel.delete(m):sel.add(m);b.setAttribute('aria-pressed',sel.has(m))};
  $('#tsave').onclick=()=>{const n=$('#tname').value.trim();if(!n)return $('#terr').textContent='Give your toli a name.';if(!sel.size)return $('#terr').textContent='Add at least one person.';
    const id='t'+Date.now();S.tolis.unshift({id,name:n,sub:`${sel.size+1} people`,members:['me',...sel],entries:[]});render();toliSheet(id);toast('Toli created')};
}
function notifSheet(){
  if(!S.notifs.length)return openSheet(`${head('Notifications')}${emptyState('sleepy','All quiet','No new notifications. Laddoo is taking a nap.')}`);
  openSheet(`${head('Notifications')}<div class="list">${S.notifs.map(n=>`<div><span class="ico" style="${n.tone==='danger'?'background:var(--danger-bg);color:var(--danger)':''}">${ic(n.i,18)}</span><div class="grow"><div class="t">${esc(n.t)}</div><div class="s">${esc(n.s)}</div><div class="s" style="margin-top:2px">${n.when}</div></div></div>`).join('')}</div>`);
}
function aboutSheet(){
  openSheet(`${head('About Laddoo Pay')}
    <div style="text-align:center">${mascot('happy',96)}</div><h2 style="font-size:30px">Your money buddy.</h2>
    <p class="muted" style="margin:0">Most payments are small: chai, autos, groceries, splitting dinner. Laddoo is built around those moments instead of around offers and ads.</p>
    <div class="list">
      <div><span class="ico">${ic('jar',18)}</span><div class="grow"><div class="t">Gullak</div><div class="s">Round-ups saved toward a goal you name.</div></div></div>
      <div><span class="ico">${ic('users',18)}</span><div class="grow"><div class="t">Tolis</div><div class="s">Standing groups that keep a running tab.</div></div></div>
      <div><span class="ico">${ic('shield',18)}</span><div class="grow"><div class="t">Kavach</div><div class="s">Checks new payees and requests, with a cooling-off pause on risky ones.</div></div></div>
      <div><span class="ico">${ic('pulse',18)}</span><div class="grow"><div class="t">Spend pulse</div><div class="s">Your week of spending at a glance.</div></div></div>
    </div>
    <p class="small muted" style="margin:0">Prototype v1 with sample data. No real money moves and nothing is saved.</p>`);
}

/* ================= actions ================= */
function revealBalance(){pinSheet({title:'Check balance',sub:'Enter your PIN to see your balance',onOk:()=>{S.revealed=true;closeSheet();render();setTimeout(()=>{S.revealed=false;if(tab==='home')render()},30000)}})}
function payRequest(id){
  const r=S.requests.find(x=>x.id===id);
  if(r.risk==='high')startFlow('pay',{to:{id:'new:'+r.handle,name:r.name,handle:r.handle,isNew:true,reports:r.reports},amount:r.amount,note:'Prize fee',requestId:id,risk:'high',locked:true});
  else startFlow('pay',{to:byId(r.from),amount:r.amount,note:r.note,requestId:id,locked:true});
}

const STYLES=[
  {k:'quiet',n:'Quiet',d:'Minimal. White space, thin numbers, almost no boxes.',sw:'#121211'},
  {k:'soft',n:'Soft',d:'Friendly. Rounded cards, big buttons, floating tab bar.',sw:'#2F62E8'},
  {k:'bold',n:'Bold',d:'Dark and confident. Big balance card in saffron.',sw:'#FFB21E'},
  {k:'chunky',n:'Chunky',d:'Playful. Thick outlines, bright colour-coded actions.',sw:'#FF8A65'},
];
const curStyle=()=>document.documentElement.dataset.style||'quiet';
function drawPicker(){const el=$('#stylepick');if(!el)return;el.innerHTML=STYLES.map(x=>`<button data-style-pick="${x.k}" aria-pressed="${curStyle()===x.k}"><b><span class="sw" style="background:${x.sw}"></span>${x.n}</b><span>${x.d}</span></button>`).join('')}
function setStyle(v,fromHash){if(v!=='play'&&!STYLES.some(x=>x.k===v))v='play';if(v==='play'){document.documentElement.dataset.style='soft';document.documentElement.setAttribute('data-play','')}else{document.documentElement.dataset.style=v;document.documentElement.removeAttribute('data-play')}
  try{localStorage.setItem('laddoo-style',v)}catch(e){}
  
  drawPicker();render();}
document.addEventListener('click',e=>{const m=e.target.closest('svg.mascot');if(m){m.classList.remove('wiggle');void m.getBoundingClientRect();m.classList.add('wiggle')}const b=e.target.closest('[data-style-pick]');if(b)setStyle(b.dataset.stylePick)});
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(STYLES.some(x=>x.k===h)||h==='play')setStyle(h,true)});
function setTheme(v){if(v==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=v;try{localStorage.setItem('laddoo-theme',v)}catch(e){}render()}
try{const t=localStorage.getItem('laddoo-theme');if(t&&t!=='auto')document.documentElement.dataset.theme=t}catch(e){}

$('#screens').addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
  ({
    pay:()=>startFlow('pay'), request:()=>startFlow('request'), scan:()=>go('scan'), split:()=>pickToliForSplit(),
    payto:()=>startFlow('pay',{to:byId(id)}), tab:()=>go(b.dataset.t), txn:()=>txnSheet(id),
    checkbal:revealBalance, hidebal:()=>{S.revealed=false;render()}, gullak:()=>gullakSheet(), notifs:notifSheet,
    decline:()=>{const r=S.requests.find(x=>x.id===id);if(r.risk==='high')award('scam');S.requests=S.requests.filter(x=>x.id!==id);render();toast(r.risk==='high'?'Declined and reported. Thanks for keeping others safe.':'Request declined. '+byId(r.from).name.split(' ')[0]+' will be told politely.')},
    payreq:()=>payRequest(id),
    scanmode:()=>{scanMode=b.dataset.m;render()},
    scanpick:()=>{const d=demoCodes.find(x=>x.id===id);const p=d.name?{id:'new:'+d.handle,name:d.name,handle:d.handle,isNew:true,reports:d.reports}:byId(d.id);
      toast('Code read: '+p.handle);setTimeout(()=>startFlow('pay',{to:p,locked:true,scanned:!p.isNew}),350)},
    copyid:()=>{navigator.clipboard?.writeText(ME.handle).then(()=>toast('UPI ID copied')).catch(()=>toast(ME.handle))},
    toli:()=>toliSheet(id), newtoli:newToliSheet, tmode:()=>{tolisMode=b.dataset.m;render()}, ogroup:()=>onlineSheet(b.dataset.k),
    kavach:()=>{S.kavach=!S.kavach;render();toast(S.kavach?'Kavach is on':'Kavach is off. New payees won\'t be checked.')},
    roundto:()=>{S.roundTo=+b.dataset.v;render();toast(S.roundTo?`Rounding up to the next ₹${S.roundTo}`:'Round-ups off')},
    x5:()=>V5[b.dataset.k](), tour:startTour, theme:()=>setTheme(b.dataset.v), chal:()=>chalSheet(b.dataset.k), family:familySheet, signout:()=>{try{localStorage.removeItem('laddoo-auth')}catch(e){}closeSheet();go('home');showAuth()},resetdata:resetSheet, tapgo:()=>{S.tapgo=!S.tapgo;render();toast(S.tapgo?'Tap & Go on: payments under ₹200 skip the PIN':'Tap & Go off')}, bill:()=>billSheet(b.dataset.k), report:reportSheet, sound:()=>{S.sound=!S.sound;render();if(S.sound)clink();toast(S.sound?'Sounds on':'Sounds off')}, intro:showIntro, sticker:()=>{const x=STICKERS.find(y=>y.k===b.dataset.k);toast((S.badges.has(x.k)?'':'Locked: ')+x.d)}, tip:()=>{tipI++;render()}, style:()=>setStyle(b.dataset.v), about:aboutSheet, mycode:()=>{scanMode='mine';go('scan')},
    toast:()=>toast(b.dataset.m)
  })[a]?.();
});
$('#sheetBody').addEventListener('click',e=>{
  const b=e.target.closest('[data-sa]');if(!b)return;const a=b.dataset.sa;
  if(a.startsWith('toli:'))return toliSheet(a.slice(5));
  ({
    close:closeSheet, ...SA5(b),
    chaljoin:()=>{const c=CHALS.find(x=>x.k===b.dataset.k);c.joined=true;render();chalSheet(c.k);confetti();clink();toast('You joined '+c.n+'! Laddoo is rooting for you')},
    chalquit:()=>{const c=CHALS.find(x=>x.k===b.dataset.k);c.joined=false;render();closeSheet();toast('Left '+c.n+'. Come back anytime')},
    chalinvite:()=>toast('Invite sent to Flat 302. Whoever saves more wins a sticker'),
    kidyes:()=>{const a=KID.asks.find(x=>x.id===b.dataset.id);KID.asks=KID.asks.filter(x=>x!==a);kidPay(a.amt,'Approved: '+a.why)},
    kidno:()=>{KID.asks=KID.asks.filter(x=>x.id!==b.dataset.id);render();familySheet();toast(KID.name+' will see a kind "not now" from you')},
    chore:()=>{const c=KID.chores[+b.dataset.ci];if(c.done)return toast('Already paid for this chore');c.done=true;kidPay(c.r,'Chore done: '+c.n)},
    kidgoal:()=>{KID.goal.s=Math.min(KID.goal.t,KID.goal.s+100);S.balance-=100;clink();familySheet();toast('₹100 added to '+KID.name+'\'s cycle goal')},
    kidlim:()=>{KID.daily=+b.dataset.v;familySheet();toast('Daily limit set to ₹'+KID.daily)},
    kidonline:()=>{KID.online=!KID.online;familySheet();toast(KID.online?'Online shopping allowed for '+KID.name:'Online shopping blocked for '+KID.name)},
    obudget:()=>{const g=ONLINE.find(x=>x.k===b.dataset.k);g.budget=+b.dataset.v;render();onlineSheet(g.k);toast('Budget set to '+inr(g.budget))},
    osplit:()=>{const t=groupTx(ONLINE.find(x=>x.k===b.dataset.k))[0];pickToliForSplit({desc:byId(t.who).name+': '+t.note,amt:t.amount,fromTxn:true})},
    paybill:()=>{const bb=BILLERS[b.dataset.k];startFlow('pay',{to:biller(bb),amount:bb.due,note:BILLS.find(x=>x.k===b.dataset.k).n+' bill · '+bb.per,locked:true})},
    plan:()=>{const n=($('#mnum')?.value||'').replace(/\D/g,'');if(n.length!==10)return toast('Enter a 10-digit mobile number');startFlow('pay',{to:biller({id:'airwave'}),amount:+b.dataset.p,note:`Recharge ${n.slice(0,5)} ${n.slice(5)} · ₹${b.dataset.p} plan`,locked:true})}, people:()=>stepPeople(), amount:()=>{stopTimers();stepAmount()}, gullak:()=>gullakSheet(),
    block:()=>{award('scam');if(F.requestId)S.requests=S.requests.filter(x=>x.id!==F.requestId);closeSheet();render();toast('Blocked and reported. No money moved.')},
    share:()=>toast('Receipt image ready to share (demo)'),
    breakask:()=>gullakSheet(true),
    breakit:()=>{const g=S.gullak;S.balance+=g;S.gullak=0;render();gullakSheet();toast(`${inr(g)} moved to your bank`)},
    goal:goalSheet,
    savegoal:()=>{const n=$('#gname').value.trim(),t=parseFloat($('#gamt').value);if(!n||!(t>0))return $('#gerr').textContent='Add a name and a target above ₹0.';S.goal={name:n,target:t};render();gullakSheet();toast('Goal saved')},
    settle:()=>{const p=byId(b.dataset.m);startFlow('pay',{to:p,amount:Math.round(+b.dataset.a*100)/100,note:'Settle up',toli:b.dataset.toli,locked:true})},
    nudge:()=>toast(`Friendly reminder sent to ${byId(b.dataset.m).name.split(' ')[0]}`),
    addexp:()=>expenseSheet(b.dataset.toli),
    splitin:()=>expenseSheet(b.dataset.toli,splitPreset),
    splitthis:()=>{const t=S.txns.find(x=>x.id===b.dataset.id);pickToliForSplit({desc:t.note||partyOf(t).name,amt:t.amount,fromTxn:true})},
    again:()=>{const t=S.txns.find(x=>x.id===b.dataset.id),p=partyOf(t);const c=byId(t.who)||{id:t.who,name:p.name,handle:p.handle};startFlow('pay',{to:c,amount:t.type==='in'?'':t.amount,note:t.type==='in'?'Thank you!':t.note})},
    payback:()=>{const t=S.txns.find(x=>x.id===b.dataset.id);startFlow('pay',{to:byId(t.who),amount:t.amount,note:'Paying back'})},
    problem:()=>toast('Support ticket opened (demo). We reply within 24 hours.')
  })[a]?.();
});

/* ================= persistence (this device only) ================= */
const SAVE_KEY='laddoo-data-v1';
function snapshot(){return{v:1,at:Date.now(),
  S:{...S,badges:[...S.badges],newBadge:null,revealed:false},
  KID,ME,contacts,MYBANKS,SG,
  chals:CHALS.map(c=>({k:c.k,joined:!!c.joined,doneShown:!!c.doneShown}))}}
let saveT=null,resetting=false;
function saveNow(){clearTimeout(saveT);if(resetting)return;try{localStorage.setItem(SAVE_KEY,JSON.stringify(snapshot()))}catch(e){}}
function saveSoon(){clearTimeout(saveT);saveT=setTimeout(saveNow,250)}
function restore(){let d=null;try{d=JSON.parse(localStorage.getItem(SAVE_KEY))}catch(e){}
  if(!d||d.v!==1||!d.S)return false;
  try{
    const {badges,...rest}=d.S;Object.assign(S,rest);S.badges=new Set(badges||[]);S.newBadge=null;
    if(d.KID)Object.assign(KID,d.KID);if(d.ME)Object.assign(ME,d.ME);if(d.SG)Object.assign(SG,d.SG);
    if(Array.isArray(d.contacts)){contacts.length=0;contacts.push(...d.contacts)}
    if(Array.isArray(d.MYBANKS)){MYBANKS.length=0;MYBANKS.push(...d.MYBANKS)}
    (d.chals||[]).forEach(x=>{const c=CHALS.find(y=>y.k===x.k);if(c){c.joined=x.joined;c.doneShown=x.doneShown}});
    return true}catch(e){return false}}
function resetSheet(){openSheet(`${head('Reset app data')}<div style="display:grid;gap:14px;text-align:center;justify-items:center">${mascot('worried',90)}
  <p class="muted" style="margin:0">This clears your payments, savings and groups on this device and brings back the sample data. You will need to sign in again.</p>
  <button class="btn" data-act="resetyes" style="width:100%">Yes, reset everything</button><button class="btn ghost" data-act="close" style="width:100%">Keep my data</button></div>`)}
document.addEventListener('click',e=>{if(e.target.closest('[data-act="resetyes"]')){resetting=true;try{['laddoo-data-v1','laddoo-auth','laddoo-intro'].forEach(k=>localStorage.removeItem(k))}catch(_){}location.reload()}});
{const r0=render;render=function(){r0();saveSoon()}}
document.addEventListener('click',saveSoon);document.addEventListener('input',saveSoon);
addEventListener('pagehide',saveNow);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});
restore();

{let h=location.hash.slice(1);setStyle(STYLES.some(x=>x.k===h)?h:'play',true)}
hydrate(document);
render();
{const bm=$('#brandMascot');if(bm)bm.innerHTML=mascot('happy',92)}
{let au=false;try{au=!!localStorage.getItem('laddoo-auth')}catch(e){}const wantTour=location.hash==='#tour';if(wantTour)setTimeout(startTour,700);else if(!navigator.webdriver){if(!au)showAuth();else{let seen=false;try{seen=!!localStorage.getItem('laddoo-intro')}catch(e){}if(!seen&&isPlay())showIntro()}}}
})();
