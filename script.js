{
const T={
en:{hi:'Hello, beautiful',wait:'Robiya, something is waiting for you by the tree.',enter:'Light the tree',ttl:'A tree for Robiya',
 hint:'Tap a red bauble. There is a wish inside each one.',more:n=>`${n} of 6 opened. Tap the next red bauble.`,hang:'Hang it by the tree',back:'Back to the tree',
 fin:'Happy\u00a0New\u00a0Year, Robiya!',end:'May all six wishes come true in 2027.',again:'Start again',orn:n=>`Bauble ${n}, open the wish`,seen:'Open again: ',snd:'Sound',doc:'New Year tree for Robiya',alt:'Photo of Robiya'},
ru:{hi:'Привет, красавица',wait:'Робия, у ёлки тебя кое-что ждёт.',enter:'Зажечь ёлку',ttl:'Ёлка для Робии',
 hint:'Нажми на красный шар: в каждом спрятано пожелание.',more:n=>`Открыто ${n} из 6. Нажми на следующий красный шар.`,hang:'Повесить у ёлки',back:'Вернуться к ёлке',
 fin:'С\u00a0Новым\u00a0годом, Робия!',end:'Пусть в 2027 году сбудутся все шесть пожеланий.',again:'Начать сначала',orn:n=>`Шар ${n}, открыть пожелание`,seen:'Открыть снова: ',snd:'Звук',doc:'Новогодняя ёлка для Робии',alt:'Фото Робии'}};
const IMG={dress:'images/photo-2.jpg',jacket:'images/photo-1.jpg',knit:'images/photo-3.jpg',pout:'images/photo-5.jpg',glitter:'images/photo-6.jpg'};
IMG.cafe=document.getElementById('p4').src;
// t: height on the tree (0 top, 1 bottom), u: side (-1 left, 1 right)
const WISH=[
{img:'dress',t:.30,u:.18,en:['Warm evenings','May 2027 be full of evenings like this one: soft lights, a favourite dress and nowhere to hurry.'],ru:['Уютных вечеров','Пусть в 2027-м будет много таких вечеров: мягкий свет, любимое платье и никакой спешки.']},
{img:'jacket',t:.45,u:-.40,en:['Confidence','May you walk into every new day as calmly and surely as you look here.'],ru:['Уверенности','Пусть каждый новый день ты встречаешь так же спокойно и уверенно, как на этом фото.']},
{img:'knit',t:.55,u:.42,en:['Warmth','May people be gentle with you, and may home always feel as warm as a soft white sweater.'],ru:['Тепла','Пусть люди будут к тебе бережны, а дома всегда будет тепло, как в мягком белом свитере.']},
{img:'pout',t:.67,u:-.20,en:['Lightness','May even the busiest days leave room for jokes and silly selfies.'],ru:['Лёгкости','Пусть даже в самые занятые дни остаётся время на шутки и смешные селфи.']},
{img:'glitter',t:.79,u:.34,en:['Laughter','May there be plenty of sunshine, loud laughter and a little glitter on ordinary days.'],ru:['Смеха','Пусть будет много солнца, громкого смеха и немного блёсток в самые обычные дни.']},
{img:'cafe',t:.87,u:-.38,en:['Small joys','May there always be time for hot coffee, something sweet and people you love being with.'],ru:['Маленьких радостей','Пусть всегда находится время на горячий кофе, что-нибудь сладкое и людей, с которыми хорошо.']}];

const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=Math.PI*2;
const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const clamp=(a,v,b)=>Math.max(a,Math.min(v,b));
let lang='en',view='hello',open=[],cur=-1,busy=false,done=false,G={};
try{lang=localStorage.getItem('tree-lang')==='ru'?'ru':'en'}catch(e){}

/* ---------- ornament sprites, drawn once ---------- */
function sprite(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c}
function ball(stops,o={}){return sprite(200,260,c=>{const x=100,y=150,r=90,R=rng(7);
  c.strokeStyle='#c79a57';c.lineWidth=5;c.beginPath();c.arc(x,34,13,0,TAU);c.stroke();
  let g=c.createLinearGradient(78,0,122,0);g.addColorStop(0,'#9c6b34');g.addColorStop(.35,'#ffe9bb');g.addColorStop(1,'#a87437');c.fillStyle=g;c.beginPath();c.roundRect(78,44,44,24,5);c.fill();
  c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();
  g=c.createRadialGradient(x-34,y-40,4,x,y,r*1.02);stops.forEach(([p,k])=>g.addColorStop(p,k));c.fillStyle=g;c.fillRect(0,50,200,210);
  if(o.speck)for(let i=0;i<520;i++){c.fillStyle=o.speck[i%o.speck.length];c.globalAlpha=.25+R()*.6;const a=R()*TAU,d=Math.sqrt(R())*r;c.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d,1.4+R()*2.4,1.4+R()*2.4)}
  c.globalAlpha=1;g=c.createRadialGradient(x-8,y-12,r*.72,x,y,r);g.addColorStop(0,'#0000');g.addColorStop(.8,o.rim||'#ffc9b455');g.addColorStop(1,'#0000');c.fillStyle=g;c.beginPath();c.arc(x,y,r,-.5,2.2);c.arc(x,y,r*.6,2.2,-.5,true);c.fill();
  c.translate(x-38,y-34);c.rotate(-.55);c.fillStyle='#ffffffc4';c.beginPath();c.moveTo(-13,20);c.lineTo(-13,-6);c.arc(0,-6,13,Math.PI,0);c.lineTo(13,20);c.closePath();c.fill();c.fillStyle='#ffffff50';c.fillRect(-13,25,26,8);
  c.restore()})}
const SP={
 red:ball([[0,'#f59aa0'],[.2,'#c92c48'],[.58,'#8f1730'],[.88,'#4b0d1a'],[1,'#6b1a2a']],{speck:['#ffb9a8','#e9bf82','#5c0c1c','#d8405a']}),
 lit:ball([[0,'#ffffff'],[.3,'#fff0c4'],[.62,'#ffcf7d'],[.9,'#d98f45'],[1,'#c27a3d']],{speck:['#ffffff','#fff3cf'],rim:'#ffffff77'}),
 pearl:ball([[0,'#ffffff'],[.4,'#fbeee6'],[.75,'#dcb9ae'],[1,'#a97c76']],{rim:'#ffffff88'}),
 frost:ball([[0,'#ffffff'],[.35,'#f1dcd4'],[.8,'#bf958d'],[1,'#8d625f']],{speck:['#ffffff','#fff4ea','#b98a80'],rim:'#ffffff66'}),
 ice:sprite(200,260,c=>{c.strokeStyle='#c79a57';c.lineWidth=3;c.beginPath();c.arc(100,24,7,0,TAU);c.stroke();
  const p=new Path2D('M100 30C120 60 128 86 122 112C116 160 106 210 100 254C94 210 84 160 78 112C72 86 80 60 100 30Z');let g=c.createLinearGradient(72,0,128,0);g.addColorStop(0,'#b88d85');g.addColorStop(.35,'#ffffff');g.addColorStop(.7,'#ecd3ca');g.addColorStop(1,'#a87c76');c.fillStyle=g;c.fill(p);c.save();c.clip(p);c.strokeStyle='#a3767080';c.lineWidth=5;for(let i=0;i<13;i++){c.beginPath();c.moveTo(66,40+i*19);c.quadraticCurveTo(100,34+i*19,134,14+i*19);c.stroke()}c.restore()}),
 star:lit=>sprite(200,200,c=>{const P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?42:96;P.push([100+Math.cos(a)*r,104+Math.sin(a)*r])}
  P.forEach((p,i)=>{const q=P[(i+1)%10];c.fillStyle=lit?(i%2?'#ffc766':'#fffbe6'):(i%2?'#b98f6d':'#f6e3cd');c.strokeStyle=c.fillStyle;c.beginPath();c.moveTo(100,104);c.lineTo(...p);c.lineTo(...q);c.closePath();c.fill();c.stroke()});
  c.globalCompositeOperation='source-atop';const R=rng(3);for(let i=0;i<500;i++){c.fillStyle=i%2?'#ffffffb0':'#8f5a2a50';c.fillRect(R()*200,R()*200,2,2)}}),
 glow:(a,b)=>sprite(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.12,a);g.addColorStop(.34,b+'66');g.addColorStop(1,b+'00');c.fillStyle=g;c.fillRect(0,0,64,64)})};
const URL_={};for(const k of ['red','lit','pearl','frost','ice'])URL_[k]=`url(${SP[k].toDataURL()})`;
document.querySelector('#star .off').style.backgroundImage=`url(${SP.star(0).toDataURL()})`;
document.querySelector('#star .lit').style.backgroundImage=`url(${SP.star(1).toDataURL()})`;
const GL=[SP.glow('#fff1c9','#ffb552'),SP.glow('#ffe6e0','#ff8f86'),SP.glow('#ffffff','#ffe7d2')];
$('wish').style.backgroundImage=`url(${sprite(180,180,c=>{const R=rng(11);c.fillStyle='#7d1229';c.fillRect(0,0,180,180);
  for(let y=0;y<180;y+=6)for(let x=0;x<180;x+=6){c.fillStyle=R()<.5?'#8f1a33':'#6b0e22';c.fillRect(x+(y/6%2)*3,y,3.4,5)}
  for(let i=0;i<70;i++){c.fillStyle=['#f3b7a2','#e8c186','#ff8d94','#3b0711'][i%4];c.globalAlpha=.35+R()*.5;c.fillRect(R()*180,R()*180,2,2)}}).toDataURL()})`;

/* ---------- fir branches ---------- */
function bough(c,x0,y0,x1,y1,sag,tw,nl,cols,R){
  const mx=(x0+x1)/2,my=(y0+y1)/2-sag,L=Math.hypot(x1-x0,y1-y0),n=Math.max(4,Math.round(L/(tw*.24))),A=new Path2D,B=new Path2D,S=new Path2D;
  S.moveTo(x0,y0);S.quadraticCurveTo(mx,my,x1,y1);
  const need=(px,py,ex,ey,m)=>{const a=Math.atan2(ey-py,ex-px);S.moveTo(px,py);S.lineTo(ex,ey);
    for(let k=0;k<=m;k++){const q=k/m,x=px+(ex-px)*q,y=py+(ey-py)*q,l=nl*(1.05-.35*q)*(.8+R()*.4);
      for(const s of[-1,1]){const b=a+s*(.72-.3*q)+(R()-.5)*.25,X=Math.cos(b),Y=Math.sin(b),P=-.6*X-.8*Y>-.34?B:A;P.moveTo(x,y);P.lineTo(x+X*l,y+Y*l)}}};
  for(let i=1;i<=n;i++){const s=.08+.9*i/n,q=1-s,x=q*q*x0+2*q*s*mx+s*s*x1,y=q*q*y0+2*q*s*my+s*s*y1,a=Math.atan2(q*(my-y0)+s*(y1-my),q*(mx-x0)+s*(x1-mx));
    for(const d of[-1,1]){const b=a+d*(.98-.4*s)+(R()-.5)*.3,l=tw*(1.05-.62*s)*(.75+R()*.5);need(x,y,x+Math.cos(b)*l,y+Math.sin(b)*l+l*.12,Math.max(3,Math.round(l/nl*1.5)))}}
  need(q3(x0,mx,x1,.8),q3(y0,my,y1,.8),x1,y1,4);
  c.lineWidth=Math.max(.8,nl*.1);c.strokeStyle='#3d2a1e';c.stroke(S);c.lineWidth=Math.max(.7,nl*.13);c.strokeStyle=cols[0];c.stroke(A);c.strokeStyle=cols[1];c.stroke(B)}
const q3=(a,b,c,s)=>(1-s)*(1-s)*a+2*(1-s)*s*b+s*s*c;
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const cv=(id,w,h,x=0,y=0)=>{const e=$(id),d=Math.min(devicePixelRatio||1,2);e.width=Math.round(w*d);e.height=Math.round(h*d);e.style.cssText+=`;width:${w}px;height:${h}px;left:${x}px;top:${y}px`;const c=e.getContext('2d');c.setTransform(d,0,0,d,0,0);return c};
const stamp=(c,s,x,y,w)=>c.drawImage(s,x-w/2,y-w*.75,w,w*1.3);

/* ---------- hello screen ---------- */
let gl=[],glc;
function hello(){
  const W=innerWidth,H=innerHeight,a=$('arch'),w=a.offsetWidth,h=a.offsetHeight,P=clamp(30,w*.16,64),c=cv('gar',w+P*2,h+P*2,-P,-P);glc=cv('garL',w+P*2,h+P*2,-P,-P);
  const r=w/2,side=h-r,len=side*2+Math.PI*r,R=rng(21),at=s=>{const d=s*len;if(d<side)return[P,P+h-d,-Math.PI/2];if(d>len-side)return[P+w,P+r+(d-len+side),Math.PI/2];const b=Math.PI+(d-side)/r;return[P+r+Math.cos(b)*r,P+r+Math.sin(b)*r,b+Math.PI/2]};
  const N=Math.round(len/(P*.34));gl=[];
  for(const dir of[0,1])for(let i=0;i<N/2;i++){const s=dir?1-i/N:i/N,[x,y,t]=at(s),b=t+(dir?Math.PI:0)+(R()-.5)*.9,l=P*(.62+R()*.35);
    bough(c,x-Math.cos(b)*l*.35,y-Math.sin(b)*l*.35,x+Math.cos(b)*l*.75,y+Math.sin(b)*l*.75,0,P*.34,P*.13,[mix('#17352a','#2a5a40',R()),mix('#356b4b','#6f9d73',R()*.8)],R)}
  const K=['pearl','red','frost','red','pearl'],M=Math.round(len/(P*1.5));
  for(let i=1;i<M;i++){const s=i/M,[x,y]=at(s);stamp(c,SP[K[i%5]],x+(R()-.5)*P*.3,y+P*.1,P*(.3+R()*.14))}
  for(let i=0;i<len/9;i++){const s=(i+.5)/(len/9),[x,y]=at(s);gl.push([x+(R()-.5)*P*.8,y+(R()-.5)*P*.8,Math.abs(s-.5)*2,R()*9,5+R()*5])}
  // hanging baubles that frame the greeting
  const hr=document.createRange();hr.selectNodeContents($('hi'));const hx=hr.getBoundingClientRect().width/2,n=W<620?6:W<1000?9:13,K2=['red','pearl','ice','frost','red','ice','pearl'],R2=rng(5);
  $('hangs').innerHTML=Array.from({length:n},(_,i)=>{const f=(i+.5)/n,e=Math.abs(f-.5)*2,k=K2[i%7],s=(W<620?24:34)+R2()*(W<620?14:30)+e*10,edge=W<620?(i===0||i===n-1):Math.abs(f-.5)*W>Math.max(w/2+P*.6,hx+46);
    const l=edge?H*(.12+R2()*.34+e*.16):(W<620?14+R2()*20:H*.02+R2()*18);
    if(H<520&&!edge)return '';
    return `<div class="hang" style="left:${W<620?(edge?(i?W-20:20):f*W):f*W}px;--l:${l}px;--s:${s}px;--t:${3.5+R2()*3}s;--a:${1+R2()*1.6}deg;animation-delay:-${R2()*5}s"><i></i><b style="background-image:${URL_[k]}"></b></div>`}).join('')}

/* ---------- the room ---------- */
const hw=t=>G.TW/2*(.05+.95*Math.pow(clamp(0,t,1),.86));
const archPath=(p,x,y,w,b)=>{const r=w/2;p.moveTo(x,b);p.lineTo(x,y+r);p.arc(x+r,y+r,r,Math.PI,0);p.lineTo(x+w,b);p.closePath()};
function gift(c,x,y,w,h,k,rb,R){ // y is the base line
  const d=h*.2+5;c.fillStyle='#2b081055';c.beginPath();c.ellipse(x+w/2+6,y+2,w*.62,h*.16,0,0,TAU);c.fill();
  let g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,mix(k,'#ffffff',.12));g.addColorStop(1,mix(k,'#000000',.3));c.fillStyle=g;c.fillRect(x,y-h,w,h);
  c.fillStyle=mix(k,'#ffffff',.2);c.beginPath();c.moveTo(x,y-h);c.lineTo(x+d*.7,y-h-d);c.lineTo(x+w-d*.7,y-h-d);c.lineTo(x+w,y-h);c.fill();
  const m=x+w/2,b=w*.13;g=c.createLinearGradient(m-b/2,0,m+b/2,0);g.addColorStop(0,mix(rb,'#5a3a34',.25));g.addColorStop(.4,rb);g.addColorStop(1,mix(rb,'#5a3a34',.35));c.fillStyle=g;c.fillRect(m-b/2,y-h,b,h);c.fillRect(m-b/2.6,y-h-d,b/1.3,d);
  c.lineWidth=1;c.strokeStyle=mix(rb,'#5a3a34',.5);for(const s of[-1,1]){c.fillStyle=mix(rb,'#5a3a34',s>0?.16:0);c.beginPath();c.moveTo(m,y-h-d*.5);c.bezierCurveTo(m+s*w*.12,y-h-d*2.6,m+s*w*.46,y-h-d*2.1,m+s*w*.34,y-h-d*.7);c.bezierCurveTo(m+s*w*.25,y-h-d*.2,m+s*w*.1,y-h-d*.3,m,y-h-d*.5);c.fill();c.stroke()}
  c.fillStyle=mix(rb,'#5a3a34',.1);c.beginPath();c.ellipse(m,y-h-d*.6,b*.6,b*.5,0,0,TAU);c.fill();c.stroke()}
let L=[],Lc,Wc,snow=[],rock=[];
function room(){
  const W=innerWidth,H=innerHeight,wide=W>=760,low=H<520,row=low||W>=1040,hd=low?58:row?clamp(76,H*.125,112):W>=620?136:138,ft=low?62:clamp(130,H*.172,150);
  G={W,H,cx:W/2,wide};$('head').style.cssText=`top:${row?0:62}px;height:${row?hd:hd-62}px`;$('foot').style.height=ft+'px';$('foot').classList.toggle('low',low);
  const floor=H-ft-(low?8:H*.045);G.top=hd+(low?16:clamp(26,H*.045,44));G.TH=floor+H*.012-G.top;G.TW=Math.min(G.TH*.76,W*.84);
  const aw=Math.min(W*.95,Math.max(G.TW*2.7,W*.6),(floor-hd)*2.3),ay=hd+4,ax=G.cx-aw/2;G.a={x:ax,y:ay,w:aw,b:floor};
  // wide arches flatten so the crown keeps under the heading
  const ry=Math.min(aw/2,(floor-ay)*.62),AP=(o=0)=>{const p=new Path2D;p.moveTo(ax-o,floor);p.lineTo(ax-o,ay+ry);p.ellipse(G.cx,ay+ry,aw/2+o,ry+o,0,Math.PI,TAU);p.lineTo(ax+aw+o,floor);p.closePath();return p};
  G.archY=x=>{const d=(x-G.cx)/(aw/2);return Math.abs(d)>=1?ay+ry:ay+ry-ry*Math.sqrt(1-d*d)};G.AP=AP;
  const c=cv('bg',W,H),R=rng(4);
  let g=c.createRadialGradient(G.cx,H*.4,H*.1,G.cx,H*.45,Math.max(W,H)*.75);g.addColorStop(0,'#f3cfc0');g.addColorStop(.6,'#e4b6a7');g.addColorStop(1,'#bd7f74');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let i=0;i<W*H/1500;i++){c.fillStyle=R()<.5?'#ffffff0e':'#7a303009';c.beginPath();c.ellipse(R()*W,R()*floor,6+R()*30,2+R()*7,R()*3,0,TAU);c.fill()}
  // window
  c.fillStyle='#f7ded1';c.fill(AP(wide?20:9));c.fillStyle='#b0736a';c.fill(AP(wide?7:3));
  c.save();c.clip(AP());g=c.createLinearGradient(0,ay,0,floor);g.addColorStop(0,'#43142c');g.addColorStop(.36,'#8b3448');g.addColorStop(.66,'#dd8676');g.addColorStop(.86,'#f7c6a4');c.fillStyle=g;c.fillRect(ax,ay,aw,floor-ay);
  for(let i=0;i<90;i++){c.globalAlpha=.3+R()*.7;c.fillStyle='#fff0e4';c.beginPath();c.arc(ax+R()*aw,ay+R()*(floor-ay)*.45,.5+R()*1.1,0,TAU);c.fill()}c.globalAlpha=1;
  const ah=floor-ay,ridge=(base,amp,k,col,snowc,st)=>{const r=rng(st),pts=[];let x=ax-20;while(x<ax+aw+60){pts.push([x,floor-ah*(base+(pts.length%2?amp:-amp*.35)*(.5+r()*.7))]);x+=aw*k*(.6+r()*.7)}
    c.fillStyle=col;c.beginPath();c.moveTo(ax-20,floor);pts.forEach(p=>c.lineTo(...p));c.lineTo(ax+aw+60,floor);c.fill();
    pts.forEach((p,i)=>{if(!(i%2)||!pts[i+1])return;const a=pts[i-1],b=pts[i+1],q=.55;c.fillStyle=snowc;c.beginPath();c.moveTo(...p);const rx=p[0]+(b[0]-p[0])*q,ry=p[1]+(b[1]-p[1])*q,lx=p[0]+(a[0]-p[0])*.4,ly=p[1]+(a[1]-p[1])*.4;c.lineTo(rx,ry);c.lineTo(p[0]+(rx-p[0])*.55,ry-(ry-p[1])*.18);c.lineTo(p[0]+(rx-p[0])*.2,ry);c.lineTo(p[0]-(p[0]-lx)*.35,ly-(ly-p[1])*.1);c.lineTo(lx,ly);c.fill()})};
  ridge(.34,.17,.13,'#b9636a','#f5c2ae',2);ridge(.2,.12,.11,'#934559','#eeb3a6',9);
  g=c.createLinearGradient(0,floor-ah*.2,0,floor);g.addColorStop(0,'#fbe3d6');g.addColorStop(1,'#d79c96');c.fillStyle=g;c.beginPath();c.moveTo(ax,floor);c.lineTo(ax,floor-ah*.13);c.bezierCurveTo(ax+aw*.3,floor-ah*.24,ax+aw*.55,floor-ah*.05,ax+aw,floor-ah*.18);c.lineTo(ax+aw,floor);c.fill();
  for(let i=0;i<(wide?26:14);i++){const x=ax+R()*aw,h=ah*(.05+R()*.09),y=floor-ah*(.05+R()*.1);c.fillStyle=mix('#5b2c40','#8b4a55',R());for(let k=0;k<4;k++){c.beginPath();c.moveTo(x,y-h+k*h*.17);c.lineTo(x-h*(.12+k*.06),y-h+(k+1.7)*h*.2);c.lineTo(x+h*(.12+k*.06),y-h+(k+1.7)*h*.2);c.fill()}}
  c.restore();
  g=c.createLinearGradient(ax,0,ax+aw,0);c.save();c.clip(AP());c.strokeStyle='#2b081040';c.lineWidth=wide?16:8;c.stroke(AP());c.restore();
  // floor, rug
  g=c.createLinearGradient(0,floor,0,H);g.addColorStop(0,'#a87262');g.addColorStop(1,'#7c4a40');c.fillStyle=g;c.fillRect(0,floor,W,H-floor);c.strokeStyle='#5c2f2a55';c.lineWidth=1;
  for(let i=1;i<6;i++){const y=floor+(H-floor)*(i/6)**1.4;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();for(let k=0;k<W/220+1;k++){const x=((k+R())*220);c.beginPath();c.moveTo(x,y);c.lineTo(x,floor+(H-floor)*((i+1)/6)**1.4);c.stroke()}}
  c.fillStyle='#f3d2c4';c.fillRect(0,floor-3,ax-(wide?20:9),9);c.fillRect(ax+aw+(wide?20:9),floor-3,W,9);
  const rx=Math.max(W*.44,Math.min(W*.8,340)),rc=floor+(H-floor)*.62,rr=(H-floor)*.56,rug=new Path2D;rug.ellipse(G.cx,rc,rx,rr,0,0,TAU);
  c.fillStyle='#3d15183d';c.beginPath();c.ellipse(G.cx+4,rc+7,rx+3,rr+2,0,0,TAU);c.fill();g=c.createRadialGradient(G.cx,rc-rr*.6,10,G.cx,rc,rx);g.addColorStop(0,'#ffeadb');g.addColorStop(1,'#eec8b9');c.fillStyle=g;c.fill(rug);
  c.save();c.clip(rug);c.strokeStyle='#d9a99a70';c.lineWidth=2;for(let i=0;i<22;i++){const x=G.cx-rx+R()*rx*2,a=(R()-.5)*3;c.beginPath();c.moveTo(x-a*90,rc-rr);c.lineTo(x+a*90,rc+rr);c.stroke()}c.strokeStyle='#fff6ee';c.lineWidth=5;c.stroke(rug);c.restore();

  // tree
  const t=cv('tree',W,H),{cx,top,TH,TW}=G,bot=top+TH,Q=rng(77);
  t.fillStyle='#3a0d1a50';t.beginPath();t.ellipse(cx,bot+4,TW*.46,TH*.03,0,0,TAU);t.fill();
  g=t.createLinearGradient(cx-TW*.04,0,cx+TW*.04,0);g.addColorStop(0,'#6d4735');g.addColorStop(1,'#2e1a14');t.fillStyle=g;t.fillRect(cx-TW*.035,bot-TH*.1,TW*.07,TH*.115);
  t.fillStyle='#0f241a';t.beginPath();t.moveTo(cx,top+TH*.02);for(let i=1;i<=24;i++){const s=i/24;t.lineTo(cx+hw(s)*(i%2?.86:.7),top+TH*(s*.93+(i%2?.02:0)))}for(let i=24;i>0;i--){const s=i/24;t.lineTo(cx-hw(s)*(i%2?.86:.7),top+TH*(s*.93+(i%2?.02:0)))}t.fill();
  const tiers=25,nl=clamp(5,TH*.0135,9);
  for(let i=tiers-1;i>=0;i--){const s=i/(tiers-1),len=hw(s)*1.0,y0=top+TH*(.025+.745*s),n=Math.round(7+s*11),bs=[];
    for(let k=0;k<n;k++){const a=-1.78+3.56*(k+.5+(Q()-.5)*.7)/n;bs.push([a,Math.cos(a)])}bs.sort((a,b)=>a[1]-b[1]);
    for(const[a,z]of bs){const l=len*(.86+Q()*.26),f=(z+.2)/1.2,ex=cx+Math.sin(a)*l,ey=y0+l*(.24+.02*Q())+z*l*.33+TH*.012;
      const br=clamp(0,f*.8+(Q()-.5)*.3-(Math.sin(a)>.2?.12:0),1);
      bough(t,cx+Math.sin(a)*l*.12,y0,ex,ey,l*.07,TH*(.022+.034*Math.sqrt(s+.05)),nl,[mix('#0e241a','#234a35',br),mix('#1d402e','#5d9069',br)],Q)}}
  bough(t,cx,top+TH*.07,cx,top-TH*.012,0,TH*.016,nl,['#234a35','#4d7f5b'],Q);
  t.globalCompositeOperation='source-atop';g=t.createRadialGradient(cx-TW*.18,top+TH*.5,TW*.05,cx,top+TH*.55,TW*.62);g.addColorStop(0,'#ffcf8424');g.addColorStop(.6,'#0000');g.addColorStop(1,'#2a08183d');t.fillStyle=g;t.fillRect(0,top-20,W,TH*1.02);t.globalCompositeOperation='source-over';
  // gifts, like the black boxes with silver ribbon in her own photo
  const u=clamp(.62,TW/420,1.05);[[-.50,.012,78,44,'#241a1c','#e9dcd6'],[.20,.0,92,54,'#241a1c','#e9dcd6'],[-.30,.034,62,56,'#8f1730','#f3d9a4'],[.05,.045,58,34,'#f3dfd3','#8f1730'],[.42,.03,48,42,'#8f1730','#f3d9a4']].forEach(([a,b,w,h,k,rb])=>gift(t,cx+TW*a,bot+H*b*.6,w*u,h*u,k,rb));

  // baubles on the tree
  const at=(q,v)=>[cx+v*hw(q),top+TH*q],D=[],DR=rng(31),rs=clamp(38,TW*.125,54);
  WISH.forEach(w=>{const[x,y]=at(w.t,w.u);D.push([x,y,rs*.62])});
  let html='',guard=0;const want=wide?34:24;G.dec=[];while(G.dec.length<want&&guard++<900){const q=.12+Math.pow(DR(),.75)*.73,v=(DR()*2-1)*.84,[x,y]=at(q,v),k=['pearl','ice','frost','pearl','ice'][G.dec.length%5],s=rs*(k==='ice'?.95:.42+DR()*.2);if(D.some(d=>Math.hypot(d[0]-x,d[1]-y)<d[2]+s*.62))continue;D.push([x,y,s*.5]);G.dec.push([x,y+s*.4]);
    html+=`<div class="dec" style="left:${x}px;top:${y}px;--s:${s}px;background-image:${URL_[k]}"></div>`}
  $('decs').innerHTML=html;
  const S=clamp(44,TW*.17,72);$('star').style.cssText=`left:${cx}px;top:${top-S*.22}px;--s:${S}px`;const ry2=TW*1.15;$('rays').style.cssText=`left:${cx-ry2/2}px;top:${top-S*.22-ry2/2}px;width:${ry2}px;height:${ry2}px`;
  document.querySelectorAll('.orn').forEach((o,i)=>{const[x,y]=at(WISH[i].t,WISH[i].u);o.style.left=x+'px';o.style.top=y+'px';o.style.setProperty('--s',rs+'px')});
  // photos: zigzag around the tree, each on its own thread from the arch
  const fw=clamp(low?44:76,Math.min(W*(wide?.16:.225),H*.2,TH*(wide?.3:.195)),164),fh=fw*4/3,far=Math.min(TW*.62+fw*.95,aw/2-fw*.5-(wide?26:4)),near=q=>Math.min(hw(q)+fw*.62,aw/2-fw*.5-4);
  [[1,.15,0],[-1,.15,0],[1,.47,1],[-1,.47,1],[1,.80,0],[-1,.80,0]].forEach(([sd,q,nr],i)=>{const f=$('frs').children[i],x=cx+sd*(nr?near(q):wide?far:Math.min(Math.max(near(q),W*.31),far)),y=top+TH*q*(wide?.92:.88)+fh*(wide?.18:.1);
    f.style.left=x+'px';f.style.top=y+'px';f.style.setProperty('--fw',fw+'px');f.style.setProperty('--fh',fh+'px');f.style.setProperty('--l',Math.max(10,y-fh/2-G.archY(x))+'px')});
  // lights
  Lc=cv('lights',W,H);const LR=rng(13);L=[];const n=wide?330:250;
  for(let i=0;i<n;i++){const q=Math.pow((i+.5)/n,.62),an=q*52,z=Math.cos(an);if(z<-.25||q>.93)continue;const x=cx+Math.sin(an)*hw(q)*.93+(LR()-.5)*10,y=top+TH*(q*.9+.03)+z*hw(q)*.16+(LR()-.5)*12;
    if(D.slice(0,6).some(d=>Math.hypot(d[0]-x,d[1]-y)<rs*.5))continue;L.push([x,y,(1-q)*.8+LR()*.2,LR()*9,9+LR()*8,LR()<.8?0:LR()<.5?1:2,0])}
  // window canvas
  Wc=cv('win',W,H);const SR=rng(8);snow=Array.from({length:wide?110:60},()=>[ax+SR()*aw,ay+SR()*ah,.8+SR()*1.9,SR()*9])}

/* ---------- particles over everything ---------- */
let fx,P=[];
function sizeFx(){fx=cv('fx',innerWidth,innerHeight)}
function burst(x,y,n,v,s=1){if(calm)return;for(let i=0;i<n;i++){const a=Math.random()*TAU,k=v*(.25+Math.random()*.9);P.push({x,y,vx:Math.cos(a)*k,vy:Math.sin(a)*k-v*.25,l:1,d:.008+Math.random()*.014,s:(6+Math.random()*16)*s,g:.06,k:i%5===0?1:i%3===0?2:0})}}
function confetti(){if(calm)return;const W=innerWidth;for(let i=0;i<150;i++)P.push({x:Math.random()*W,y:-20-Math.random()*innerHeight*.9,vx:(Math.random()-.5)*1.2,vy:1.6+Math.random()*2,l:1,d:.0014,s:5+Math.random()*7,g:.004,c:['#fdf3ec','#8f1730','#e8c186','#f59aa0'][i%4],r:Math.random()*6,w:.05+Math.random()*.12})}

let litT=0,lit=0,arrive=0,next=0;
const goal=()=>arrive?.42+.58*open.length/6:0;
function frame(now){
  requestAnimationFrame(frame);const s=now/1000,W=innerWidth,H=innerHeight;
  if(view==='hello'&&glc){const c=glc,e=$('garL');c.clearRect(0,0,e.width,e.height);c.globalCompositeOperation='lighter';const k=calm?9:(s-t0)*.75-.25;for(const p of gl){const on=clamp(0,(k-(1-p[2])*.9)*4,1);if(!on)continue;c.globalAlpha=on*(.62+.38*Math.sin(s*2.2+p[3]));const z=p[4]*2.6;c.drawImage(GL[0],p[0]-z/2,p[1]-z/2,z,z)}c.globalAlpha=1;c.globalCompositeOperation='source-over'}
  if(view==='room'&&cur<0&&Lc){
    lit+=(goal()-lit)*(calm?1:.025);const c=Lc;c.clearRect(0,0,W,H);c.globalCompositeOperation='lighter';
    for(const p of L){const on=clamp(0,(lit-p[2])*9,1);c.globalAlpha=on?on*(.6+.4*Math.sin(s*(1.3+p[3]*.12)+p[3]*7)):.16;const z=on?p[4]*(2.1+(lit-p[2]<.08?1.4:0)):7;c.drawImage(GL[p[5]],p[0]-z/2,p[1]-z/2,z,z)}
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
    const w=Wc,a=G.a;w.clearRect(0,0,W,H);w.save();w.clip(G.CL||(G.CL=G.AP()));w.fillStyle='#fff6f0';
    for(const p of snow){if(!calm){p[1]+=p[2]*.42;p[0]+=Math.sin(s+p[3])*.28}if(p[1]>a.b){p[1]=a.y;p[0]=a.x+Math.random()*a.w}w.globalAlpha=.35+p[2]*.2;w.beginPath();w.arc(p[0],p[1],p[2],0,TAU);w.fill()}w.globalAlpha=1;
    if(done&&!calm&&now>next){next=now+650+Math.random()*900;const x=a.x+a.w*(Math.random()<.5?.08+Math.random()*.26:.66+Math.random()*.26),y=Math.max(G.archY(x)+30,a.y+(a.b-a.y)*(.16+Math.random()*.3)),k=Math.floor(Math.random()*3);for(let i=0;i<64;i++){const b=TAU*i/64,v=(i%2?2.6:1.5)*(.9+Math.random()*.2)*(G.wide?1.25:.85);rock.push([x,y,Math.cos(b)*v,Math.sin(b)*v,1,k])}}
    if(rock.length){w.globalCompositeOperation='lighter';for(const p of rock){p[0]+=p[2];p[1]+=p[3];p[2]*=.972;p[3]=p[3]*.972+.022;p[4]-=.012;const z=(G.wide?26:20)*Math.max(0,p[4]);w.globalAlpha=Math.max(0,p[4]);w.drawImage(GL[p[5]],p[0]-z/2,p[1]-z/2,z,z)}rock=rock.filter(p=>p[4]>0)}
    w.restore();w.globalAlpha=1;w.globalCompositeOperation='source-over'}
  if(P.length||fx.dirty){fx.clearRect(0,0,W,H);fx.dirty=P.length>0;for(const p of P){p.vy+=p.g;p.vx*=.985;if(!p.c)p.vy*=.985;p.x+=p.vx;p.y+=p.vy;p.l-=p.d;fx.globalAlpha=clamp(0,p.l*1.6,1);
      if(p.c){fx.save();fx.translate(p.x+Math.sin(s*2+p.r)*8,p.y);fx.rotate(p.r+=p.w);fx.scale(1,Math.abs(Math.sin(p.r*1.7))*.8+.2);fx.fillStyle=p.c;fx.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);fx.restore()}
      else{const z=p.s*(.4+p.l);fx.drawImage(GL[p.k],p.x-z/2,p.y-z/2,z,z)}}
    P=P.filter(p=>p.l>0&&p.y<H+40);fx.globalAlpha=1}}

/* ---------- sound: small bells, a quiet music box ---------- */
let AC,bus,sound=true,step=0;
function wake(){if(!AC){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;AC=new A;bus=AC.createGain();bus.gain.value=.55;const d=AC.createDelay(),f=AC.createGain();d.delayTime.value=.31;f.gain.value=.32;bus.connect(AC.destination);bus.connect(d);d.connect(f);f.connect(d);f.connect(AC.destination)}if(AC.state==='suspended')AC.resume().catch(()=>{})}
function bell(m,g=.16,w=0,len=1.7){if(!AC||!sound)return;const t=AC.currentTime+w,f=440*2**((m-69)/12);for(const[k,a,d]of[[1,1,1],[2.76,.28,.45],[5.4,.1,.2]]){const o=AC.createOscillator(),v=AC.createGain();o.frequency.value=f*k;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g*a,t+.006);v.gain.exponentialRampToValueAtTime(.0001,t+len*d);o.connect(v);v.connect(bus);o.start(t);o.stop(t+len*d+.05)}}
const CH=[[65,69,72,77],[64,67,72,76],[62,65,69,74],[58,65,70,74]],AR=[0,2,1,3,2,1,3,2];
setInterval(()=>{if(!AC||!sound||document.hidden||view!=='room')return;const c=CH[(step>>3)%4],n=c[AR[step%8]]+12;if(step%8===0)bell(c[0],.05,0,2.4);if(step%8!==5||step%3)bell(n,.032,0,1.5);step++},340);
const SCALE=[77,79,81,84,86,89];

/* ---------- text ---------- */
function letters(el,txt){let i=0;el.setAttribute('aria-label',txt);el.innerHTML=txt.split(' ').map(w=>`<span class="w" aria-hidden="true">${[...w].map(c=>`<span class="ltr" style="--i:${i++}">${c}</span>`).join('')}</span>`).join(' ')}
const words=(el,txt)=>{el.innerHTML=txt.split(' ').map((w,i)=>`<span class="w" style="--i:${i}">${w}</span>`).join(' ')};
function titles(){const t=T[lang];letters($('ttl'),done?t.fin:t.ttl);foot()}
function foot(){const t=T[lang];$('hint').textContent=done?t.end:open.length?t.more(open.length):t.hint;$('again').hidden=!done}
function wishText(){if(cur<0)return;const w=WISH[cur][lang];letters($('wt'),w[0]);words($('wp'),w[1]);$('shut').textContent=T[lang][open.includes(cur)?'back':'hang']}
function setLang(l){lang=l;try{localStorage.setItem('tree-lang',l)}catch(e){}const t=T[l];document.documentElement.lang=l;document.title=t.doc;
  for(const b of['en','ru'])$(b).setAttribute('aria-pressed',b===l);document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);$('snd').setAttribute('aria-label',t.snd);
  letters($('hi'),t.hi);titles();wishText();names();$('p4').alt=$('wi').alt=t.alt}
function names(){document.querySelectorAll('.orn').forEach((o,i)=>o.setAttribute('aria-label',T[lang].orn(i+1)));[...$('frs').children].forEach((f,k)=>{if(open[k]!==undefined)f.setAttribute('aria-label',T[lang].seen+WISH[open[k]][lang][0])})}

/* ---------- moves ---------- */
const orns=$('orns');orns.innerHTML=WISH.map((_,i)=>`<button class="orn" id="orn${i}"><i style="background-image:${URL_.red}"></i></button>`).join('');
$('frs').innerHTML=WISH.map((_,i)=>`<button class="fr${i<2?' top':i<4?' near':''}" id="fr${i}" tabindex="-1"><s></s><u><img alt=""></u></button>`).join('');
const O=[...orns.children],F=[...$('frs').children];
function mark(){const n=WISH.findIndex((_,i)=>!open.includes(i));O.forEach((o,i)=>{o.classList.toggle('next',i===n);o.firstChild.style.backgroundImage=URL_[open.includes(i)?'lit':'red']})}
function drop(){O.forEach((o,i)=>setTimeout(()=>{o.classList.add('up');bell(SCALE[i],.07);const r=o.getBoundingClientRect();burst(r.x+r.width/2,r.y+r.height*.6,8,2.4,.7)},calm?0:1100+i*190));setTimeout(mark,calm?0:2500)}
$('enter').onclick=()=>{if(view==='room')return;wake();[72,77,81,84].forEach((m,i)=>bell(m,.12,i*.09));const r=$('arch').getBoundingClientRect();burst(r.x+r.width/2,r.y+r.height*.45,70,9);
  view='room';$('hello').classList.add('leave');$('room').classList.add('in');$('room').inert=false;$('room').removeAttribute('aria-hidden');arrive=1;lit=calm?goal():0;titles();drop();setTimeout(()=>{$('hello').hidden=true;$('hello').classList.remove('leave');O[0].focus({preventScroll:true})},calm?0:1250)};
let from;
function show(i,el){if(busy||cur>=0)return;busy=true;cur=i;from=el;wake();const w=$('wish'),r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height*(el.classList.contains('orn')?.58:.5),W=innerWidth,H=innerHeight;
  $('wi').src=IMG[WISH[i].img];$('wi').alt=T[lang].alt;wishText();const m=SCALE[i];bell(m,.2);bell(m+4,.13,.12);bell(m+7,.13,.24);bell(m+12,.1,.38);
  w.scrollTop=0;w.classList.add('on');$('room').inert=true;const R=Math.hypot(Math.max(x,W-x),Math.max(y,H-y))+10,r0=r.width*.44;
  w._o=[x,y,r0,R];const a=w.animate([{clipPath:`circle(${r0}px at ${x}px ${y}px)`},{clipPath:`circle(${r0*1.35}px at ${x}px ${y}px)`,offset:.18},{clipPath:`circle(${R}px at ${x}px ${y}px)`}],{duration:calm?1:850,easing:'cubic-bezier(.5,0,.2,1)'});burst(x,y,46,7);
  setTimeout(()=>{const q=$('ph').getBoundingClientRect();if(cur===i)burst(q.x+q.width/2,q.y+q.height*.5,60,10)},620);
  a.onfinish=()=>{busy=false;$('shut').focus({preventScroll:true})}}
function hide(){if(busy||cur<0)return;busy=true;const w=$('wish'),i=cur,fresh=!open.includes(i),ph=$('ph'),q=ph.getBoundingClientRect();if(fresh)open.push(i);
  const f=F[open.indexOf(i)],im=f.querySelector('img');im.src=IMG[WISH[i].img];im.alt=T[lang].alt;
  const[,,,R]=w._o,fl=parseFloat(f.style.left),ft=parseFloat(f.style.top),fw=f.offsetWidth,fh=f.offsetHeight,X=fl,Y=ft;
  const g=ph.cloneNode(true);g.removeAttribute('id');g.classList.add('ghost');g.style.cssText=`left:${q.x}px;top:${q.y}px;width:${q.width}px;height:${q.height}px`;document.body.append(g);ph.style.visibility='hidden';if(!fresh)f.classList.remove('on','land');
  $('room').inert=false;const k=fw/q.width,D=calm?1:900;
  const sh=w.animate([{clipPath:`circle(${R}px at ${X}px ${Y}px)`},{clipPath:`circle(0px at ${X}px ${Y}px)`}],{duration:D*.8,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'});
  const dx=fl-fw/2-q.x,dy=ft-fh/2-q.y;g.animate([{transform:'none'},{transform:`translate(${dx*.45+(q.width*(1-k))*.1}px,${dy*.45-60}px) scale(${1-(1-k)*.5}) rotate(${dx>0?6:-6}deg)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(${k})`}],{duration:D,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards'}).onfinish=()=>{
    g.remove();ph.style.visibility='';w.classList.remove('on');sh.cancel();cur=-1;busy=false;f.classList.add('on');f.classList.remove('land');void f.offsetWidth;f.classList.add('land');f.tabIndex=0;bell(SCALE[i]-12,.12);burst(X,Y-fh*.5,16,4);names();mark();
    if(fresh&&open.length===6)finale();else{foot();(fresh?O.find((_,n)=>!open.includes(n)):from)?.focus({preventScroll:true})}}}
O.forEach((o,i)=>o.onclick=()=>show(i,o));F.forEach((f,k)=>f.onclick=()=>show(open[k],f));$('shut').onclick=hide;
$('wish').onclick=e=>{if(e.target.classList.contains('in'))hide()};addEventListener('keydown',e=>{if(e.key==='Escape')hide();if(e.key==='Tab'&&cur>=0){e.preventDefault();$('shut').focus()}});
function finale(){foot();setTimeout(()=>{done=true;titles();$('star').classList.add('on');$('rays').classList.add('on');const y=parseFloat($('star').style.top);burst(G.cx,y,130,11,1.2);confetti();[65,72,77,81,84,89].forEach((m,i)=>bell(m,.14,i*.11,2.6));$('again').focus({preventScroll:true})},calm?0:1500)}
$('again').onclick=()=>{open=[];done=false;rock=[];F.forEach(f=>{f.classList.remove('on','land');f.tabIndex=-1});$('star').classList.remove('on');$('rays').classList.remove('on');mark();titles();O[0].focus({preventScroll:true})};
$('L2').addEventListener('pointerdown',e=>{if(view!=='room'||e.target.closest('button'))return;let b=-1,m=34;G.dec.forEach((d,i)=>{const h=Math.hypot(d[0]-e.clientX,d[1]-e.clientY);if(h<m){m=h;b=i}});if(b>=0){const d=$('decs').children[b];d.classList.remove('sw');void d.offsetWidth;d.classList.add('sw');wake();bell(84+[0,2,5,7,9][b%5],.07,0,1);burst(e.clientX,e.clientY,7,2,.6)}});
if(!calm&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{if(view!=='room'||cur>=0)return;const x=e.clientX/innerWidth-.5;$('L1').style.transform=`translateX(${-x*10}px) scale(1.012)`;$('L2').style.transform=`translateX(${x*8}px)`});
$('en').onclick=()=>setLang('en');$('ru').onclick=()=>setLang('ru');
$('snd').onclick=()=>{sound=!sound;$('snd').setAttribute('aria-pressed',sound);if(sound){wake();bell(84,.1)}};

const t0=performance.now()/1000;let sz=[innerWidth,innerHeight],rt;
sizeFx();setLang(lang);hello();
const archRO=new ResizeObserver(()=>{if(view==='hello')hello()});archRO.observe($('arch'));archRO.observe($('hi'));
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(sz[0]===innerWidth&&sz[1]===innerHeight)return;sz=[innerWidth,innerHeight];sizeFx();if(view==='hello')hello();room();foot()},160)});
requestAnimationFrame(frame);setTimeout(room,60);
document.fonts?.ready.then(()=>{if(view==='hello')hello()});
}
