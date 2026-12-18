/* 一拍记账 · 头部天空：真实日出日落、每日霞光、云、星空星座流星、天上飞过的东西、光环太阳（亮芯）、月相月亮 */
const CONST=[
 {n:'北斗七星',s:[[11.06,61.75,1.8],[11.03,56.38,2.4],[11.90,53.69,2.4],[12.26,57.03,3.3],[12.90,55.96,1.8],[13.40,54.93,2.2],[13.79,49.31,1.9]],l:[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]]},
 {n:'猎户座',s:[[5.92,7.41,0.5,'255,196,150'],[5.42,6.35,1.6],[5.68,-1.94,1.8],[5.60,-1.20,1.7],[5.53,-0.30,2.2],[5.80,-9.67,2.1],[5.24,-8.20,0.1,'205,222,255']],l:[[0,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6]]},
 {n:'仙后座',s:[[0.15,59.15,2.3],[0.68,56.54,2.2],[0.95,60.72,2.5],[1.43,60.24,2.7],[1.91,63.67,3.4]],l:[[0,1],[1,2],[2,3],[3,4]]}];
const ZOD=[
 {n:'白羊座',m:[3,21,4,19],s:[[2.12,23.46,2.0,'255,214,170'],[1.91,20.81,2.6],[1.89,19.29,3.9],[2.83,27.26,3.6]],l:[[3,0],[0,1],[1,2]]},
 {n:'金牛座',m:[4,20,5,20],s:[[4.60,16.51,0.9,'255,190,140'],[5.44,28.61,1.7],[5.63,21.14,3.0],[4.33,15.63,3.7],[4.38,17.54,3.8],[4.48,19.18,3.5],[4.48,15.87,3.4],[4.01,12.49,3.5],[3.79,24.11,2.9]],l:[[0,2],[5,1],[3,4],[4,5],[3,6],[6,0],[3,7]]},
 {n:'双子座',m:[5,21,6,21],s:[[7.58,31.89,1.6],[7.76,28.03,1.1,'255,205,160'],[6.63,16.40,1.9],[6.73,25.13,3.0],[6.38,22.51,2.9],[7.34,21.98,3.5],[7.07,20.57,3.8]],l:[[0,3],[3,4],[1,5],[5,6],[6,2],[0,1]]},
 {n:'巨蟹座',m:[6,22,7,22],s:[[8.28,9.19,3.5],[8.74,18.15,3.9],[8.72,21.47,4.7],[8.97,11.86,4.3],[8.78,28.76,4.0]],l:[[0,1],[1,2],[2,4],[1,3]]},
 {n:'狮子座',m:[7,23,8,22],s:[[10.14,11.97,1.4,'215,228,255'],[10.12,16.76,3.5],[10.33,19.84,2.0,'255,214,170'],[10.28,23.42,3.4],[9.88,26.01,3.9],[9.76,23.77,3.0],[11.24,20.52,2.6],[11.24,15.43,3.3],[11.82,14.57,2.1]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[2,6],[6,8],[8,7],[7,0]]},
 {n:'室女座',m:[8,23,9,22],s:[[13.42,-11.16,1.0,'200,218,255'],[12.69,-1.45,2.7],[13.04,10.96,2.8],[12.93,3.40,3.4],[13.58,-0.60,3.4],[11.84,1.76,3.6],[12.33,-0.67,3.9]],l:[[0,1],[1,6],[6,5],[1,3],[3,2],[3,4],[4,0]]},
 {n:'天秤座',m:[9,23,10,23],s:[[14.85,-16.04,2.8],[15.28,-9.38,2.6],[15.07,-25.28,3.3],[15.59,-14.79,3.9],[15.62,-28.14,3.6]],l:[[0,1],[1,3],[0,2],[3,4]]},
 {n:'天蝎座',m:[10,24,11,22],s:[[16.49,-26.43,1.0,'255,160,120'],[16.09,-19.81,2.6],[16.01,-22.62,2.3],[15.98,-26.11,2.9],[16.35,-25.59,2.9],[16.60,-28.22,2.8],[16.84,-34.29,2.3],[16.86,-38.05,3.0],[16.91,-42.36,3.6],[17.20,-43.24,3.3],[17.62,-43.00,1.9],[17.79,-40.13,3.0],[17.71,-39.03,2.4],[17.56,-37.10,1.6]],l:[[1,2],[2,3],[2,4],[4,0],[0,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13]]},
 {n:'射手座',m:[11,23,12,21],s:[[18.40,-34.38,1.8],[18.92,-26.30,2.0],[19.04,-29.88,2.6],[18.35,-29.83,2.7],[18.47,-25.42,2.8],[18.10,-30.42,3.0],[18.76,-26.99,3.2],[19.12,-27.67,3.3]],l:[[5,3],[3,0],[0,5],[3,4],[4,6],[6,3],[6,1],[1,7],[7,2],[2,6],[2,0]]},
 {n:'摩羯座',m:[12,22,1,19],s:[[20.30,-12.54,3.6],[20.35,-14.78,3.1],[20.77,-25.27,4.1],[20.86,-26.92,4.1],[21.44,-22.41,3.7],[21.78,-16.13,2.9],[21.67,-16.66,3.7],[21.10,-17.23,4.1]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,1]]},
 {n:'宝瓶座',m:[1,20,2,18],s:[[21.53,-5.57,2.9],[22.10,-0.32,2.9],[22.91,-15.82,3.3],[22.36,-1.39,3.8],[22.48,-0.02,3.6],[22.59,-0.12,4.0],[22.88,-7.58,3.7],[20.79,-9.50,3.8],[22.83,-13.59,4.0]],l:[[7,0],[0,1],[1,3],[3,4],[4,5],[3,6],[6,8],[8,2]]},
 {n:'双鱼座',m:[2,19,3,20],s:[[2.03,2.76,3.8],[1.52,15.35,3.6],[1.76,9.16,4.3],[23.29,3.28,3.7],[23.99,6.86,4.0],[23.67,5.63,4.1],[23.47,6.38,4.3],[23.45,1.26,4.9],[23.70,1.78,4.5],[0.81,7.59,4.4],[1.05,7.89,4.3],[1.69,5.49,4.4]],l:[[3,6],[6,5],[5,8],[8,7],[7,3],[5,4],[4,9],[9,10],[10,11],[11,0],[0,2],[2,1]]}];
function sky(host,n,opt){opt=opt||{};let c=host.querySelector('canvas.sky');if(c&&c._stop)c._stop();if(!c){c=document.createElement('canvas');c.className='sky';c.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';host.prepend(c)}
 const ctx=c.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1);let W=0,H=0;
 const fit=()=>{W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};fit();
 const R=(a,b)=>a+Math.random()*(b-a);
 const temps=['255,255,255','255,250,240','240,245,255','255,236,214','220,232,255','255,244,228'];
 // milky-way band: a random line across the sky; tiny stars cluster near it
 const bandA=R(-.9,.9),bandY=R(.3,.7);
 const mk=(x,y,mag,col)=>({x,y,mag,r:Math.max(.35,1.9-mag*.32),base:Math.min(1,Math.max(.3,1.2-mag*.16)),c:col||temps[Math.floor(Math.random()*temps.length)],
  ph:R(0,100),sp:R(6,14),jit:mag<2.5?R(.08,.16):R(.02,.08),fl:0,flT:0});
 const stars=[];for(let i=0;i<n;i++){let x=Math.random(),y=Math.random();
  if(Math.random()<.45){const u=Math.random();x=u;y=bandY+(u-.5)*bandA+(Math.random()+Math.random()-1)*.12}
  const mag=6-4.6*Math.pow(Math.random(),3.5);stars.push(mk(x,y,mag))}
 // one real constellation, accurate relative positions
 let con=null,real=null;
 if(opt.real){const D=Math.PI/180;real={cons:[...ZOD,...CONST].map(C=>({n:C.n,l:C.l,s:C.s.map(q=>{const o=mk(0,0,q[2],q[3]);o.ra=q[0];o.de=q[1];return o})}))};
  real.P=(ra,de,W,H)=>{const [la,lo]=opt.real(),sl=Math.sin(la*D),cl=Math.cos(la*D),d=Date.now()/864e5-10957.5,L=((280.46061837+360.98564736629*d+lo)%360+360)%360;
   const h=(L-ra*15)*D,dd=de*D,sa=Math.sin(dd)*sl+Math.cos(dd)*cl*Math.cos(h),alt=Math.asin(sa)/D;if(alt<-1)return null;
   let az=Math.atan2(-Math.cos(dd)*Math.sin(h),Math.sin(dd)*cl-Math.cos(dd)*sl*Math.cos(h))/D;az=(az+360)%360;
   const sc=W/110,ys=Math.min(sc*1.1,H/85);return [W/2+(az-180)*sc*Math.cos(alt*D*.6),H-alt*ys,alt]}}
 else if(opt.con!==false){const C=CONST[Math.floor(Math.random()*CONST.length)];const d0=C.s.reduce((a,s)=>a+s[1],0)/C.s.length,cos=Math.cos(d0*Math.PI/180);
  let pts=C.s.map(s=>[-s[0]*15*cos,-s[1]]);const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),mnx=Math.min(...xs),mny=Math.min(...ys),sz=Math.max(Math.max(...xs)-mnx,Math.max(...ys)-mny);
  const scale=R(.32,.42),rot=R(-.5,.5),ox=R(.08,.55),oy=R(.1,.45);
  pts=pts.map(p=>{const u=(p[0]-mnx)/sz-.5,v=(p[1]-mny)/sz-.5;return [ox+scale*.5+scale*(u*Math.cos(rot)-v*Math.sin(rot))*(H/W||.5),oy+scale*.5+scale*(u*Math.sin(rot)+v*Math.cos(rot))]});
  const cs=pts.map((p,i)=>{const s=mk(p[0],p[1],C.s[i][2],C.s[i][3]);s.con=1;return s});stars.push(...cs);con={n:C.n,l:C.l,s:cs}}
 let shoot=null,nextShoot=performance.now()+R(3000,9000),t0=performance.now(),last=t0,raf;
 const px=s=>{const t=(last-t0)/1000;return [((s.x*W+t*1.5)%W+W)%W,s.y*H]};
 function dot(x,y,r,a,col){if(r>1.05){const g=ctx.createRadialGradient(x,y,0,x,y,r*3);g.addColorStop(0,`rgba(${col},${a*.35})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*3,0,6.283);ctx.fill()}
  ctx.fillStyle=`rgba(${col},${a})`;ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill()}
 function frame(now){if(c.clientWidth!==W||c.clientHeight!==H)fit();if(!W||!H){raf=requestAnimationFrame(frame);return}
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-t0)/1000;ctx.clearRect(0,0,W,H);
  // faint milky-way haze
  ctx.save();ctx.translate(W/2,bandY*H);ctx.rotate(Math.atan(bandA*H/W));const hz=ctx.createLinearGradient(0,-H*.16,0,H*.16);hz.addColorStop(0,'rgba(200,190,230,0)');hz.addColorStop(.5,'rgba(200,190,230,.045)');hz.addColorStop(1,'rgba(200,190,230,0)');ctx.fillStyle=hz;ctx.fillRect(-W,-H*.16,W*2,H*.32);ctx.restore();
  if(con){ctx.strokeStyle='rgba(230,220,200,.13)';ctx.lineWidth=.7;ctx.beginPath();for(const [a,b] of con.l){const p=px(con.s[a]),q=px(con.s[b]);if(Math.abs(p[0]-q[0])<W/2){ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1])}}ctx.stroke();
   const p=px(con.s[0]);ctx.fillStyle='rgba(230,220,200,.32)';ctx.font='10px -apple-system,PingFang SC,sans-serif';ctx.fillText(con.n,p[0]+8,p[1]-8)}
  if(real){const D=Math.PI/180;ctx.setLineDash([2,6]);ctx.strokeStyle='rgba(230,220,200,.09)';ctx.lineWidth=.7;ctx.beginPath();let f1=true;
   for(let g=0;g<=360;g+=3){const e=23.44*D,l=g*D,ra=((Math.atan2(Math.sin(l)*Math.cos(e),Math.cos(l))/D)+360)%360/15,de=Math.asin(Math.sin(e)*Math.sin(l))/D,p=real.P(ra,de,W,H);if(!p||p[0]<-30||p[0]>W+30){f1=true;continue}f1?ctx.moveTo(p[0],p[1]):ctx.lineTo(p[0],p[1]);f1=false}ctx.stroke();ctx.setLineDash([]);
   ctx.font='10px -apple-system,PingFang SC,sans-serif';
   for(const C of real.cons){const pts=C.s.map(q=>real.P(q.ra,q.de,W,H));if(pts.some(p=>!p))continue;const cx=pts.reduce((a,p)=>a+p[0],0)/pts.length;if(cx<-W*.3||cx>W*1.3)continue;
    ctx.strokeStyle='rgba(230,220,200,.13)';ctx.lineWidth=.7;ctx.beginPath();for(const [a,b] of C.l){ctx.moveTo(pts[a][0],pts[a][1]);ctx.lineTo(pts[b][0],pts[b][1])}ctx.stroke();
    C.s.forEach((q,j)=>{q.x=pts[j][0]/W;q.y=pts[j][1]/H;const n1=Math.sin(q.sp*t+q.ph)*Math.sin(q.sp*1.73*t+q.ph*2.1)+.5*Math.sin(q.sp*2.9*t+q.ph*.7);dot(pts[j][0],pts[j][1],q.r,Math.max(0,Math.min(1,q.base*(1+q.jit*n1)*Math.min(1,.4+pts[j][2]/20))),q.c)});
    const top=pts.reduce((a,p)=>p[1]<a[1]?p:a);ctx.fillStyle='rgba(230,220,200,.32)';ctx.fillText(C.n,top[0]+8,top[1]-8)}}
  for(const s of stars){
   // scintillation: fast, irregular flicker (sum of incommensurate fast waves)
   const n1=Math.sin(s.sp*t+s.ph)*Math.sin(s.sp*1.73*t+s.ph*2.1)+.5*Math.sin(s.sp*2.9*t+s.ph*.7);
   let a=s.base*(1+s.jit*n1),r=s.r;
   // occasional flare: point brightens, swells slightly, crackles, then settles
   if(s.fl<=0&&Math.random()<dt*(s.mag<3.5?.05:.012)){s.fl=R(.5,1.1);s.flT=s.fl}
   if(s.fl>0){s.fl-=dt;const k=1-s.fl/s.flT,env=Math.sin(Math.PI*k),cr=.75+.25*Math.sin(t*55+s.ph);a=Math.min(1,a+(1-a)*env*cr);r=r*(1+.9*env*cr)}
   const [x,y]=px(s);dot(x,y,r,Math.max(0,Math.min(1,a)),s.c)}
  if(!shoot&&now>nextShoot){const ang=R(.35,2.8),cx=R(.15,.85)*W,cy=R(.15,.85)*H,span=Math.hypot(W,H)*R(.25,.45);
   shoot={x:cx-Math.cos(ang)*span/2,y:cy-Math.sin(ang)*span/2,a:ang,v:span/R(.6,.9),life:0,dur:0,len:R(50,100)};shoot.dur=span/shoot.v;nextShoot=now+R(8000,18000)}
  if(shoot){shoot.life+=dt;const d=shoot.v*shoot.life,hx=shoot.x+Math.cos(shoot.a)*d,hy=shoot.y+Math.sin(shoot.a)*d,L=Math.min(shoot.len,d),tx=hx-Math.cos(shoot.a)*L,ty=hy-Math.sin(shoot.a)*L,al=Math.sin(Math.min(1,shoot.life/shoot.dur)*Math.PI);
   const g=ctx.createLinearGradient(hx,hy,tx,ty);g.addColorStop(0,`rgba(255,250,240,${.85*al})`);g.addColorStop(1,'rgba(255,250,240,0)');ctx.strokeStyle=g;ctx.lineWidth=1.3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(tx,ty);ctx.stroke();if(shoot.life>=shoot.dur)shoot=null}
  raf=requestAnimationFrame(frame)}
 raf=requestAnimationFrame(frame);c._stop=()=>cancelAnimationFrame(raf)}
// ---------- flat sun (matches the icon set): 3 styles; act = share of budget spent (0 → 1) ----------
const SUNC=[[246,196,69],[240,176,72],[236,112,58],[196,60,42]];
function sunCol(act){const x=Math.max(0,Math.min(.999,act))*3,i=Math.floor(x),k=x-i;return SUNC[i].map((v,j)=>Math.round(v+(SUNC[i+1][j]-v)*k))}
function flatSun(ctx,x,y,R,act,style,t,mark){mark=mark||0;act=Math.max(0,Math.min(1,act));const c=sunCol(act),cs=c.join(','),dk=c.map(v=>Math.round(v*.72)).join(','),lt=c.map(v=>Math.round(v+(255-v)*.45)).join(',');
 const hot=Math.max(0,Math.min(1,(act-.5)/.25))*(act<.75?1:Math.max(0,1-(act-.75)/.25)),dim=Math.max(0,(act-.75)/.25);
 // soft glow
 const gr=R*(2.6-act*.9),g=ctx.createRadialGradient(x,y,R*.8,x,y,gr);g.addColorStop(0,`rgba(${cs},${.42-.18*dim})`);g.addColorStop(1,`rgba(${cs},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,gr,0,6.283);ctx.fill();
 if(style===0){// 光芒: rounded rays that shorten as money goes, flicker when 赤乌, vanish at 坠乌
  const n=12,len=R*(.62-.5*act),rot=t*(.08+.5*hot);ctx.lineCap='round';ctx.strokeStyle=`rgba(${cs},${1-dim*.85})`;ctx.lineWidth=R*.17;
  for(let i=0;i<n;i++){const a=rot+i*6.283/n,l=Math.max(0,len*(1+.35*hot*Math.sin(t*9+i*2.1))*(i%2?.78:1));if(l<.5)continue;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*R*1.28,y+Math.sin(a)*R*1.28);ctx.lineTo(x+Math.cos(a)*(R*1.28+l),y+Math.sin(a)*(R*1.28+l));ctx.stroke()}}
 if(style===1){// 光环: rings breathe out; calm & wide when rich, fast and wavering when 赤乌, gone at 坠乌
  const nR=3;for(let j=0;j<nR;j++){const sp=.28+.7*hot,ph=((t*sp+j/nR)%1),rr=R*(1.15+ph*1.1),al=(1-ph)*(1-ph)*(.6-.55*act);if(al<=.005)continue;
   ctx.strokeStyle=`rgba(${cs},${al})`;ctx.lineWidth=R*(.13-.07*act);if(mark===2&&act>.05){const segs=3+Math.round(act*9),circ=6.283*rr,gap=circ/segs*Math.min(.75,act*.9);ctx.setLineDash([circ/segs-gap,gap]);ctx.lineDashOffset=t*R*(.3+hot)*(j%2?1:-1)}else ctx.setLineDash([]);ctx.beginPath();
   if(hot>0){for(let q=0;q<=48;q++){const an=q/48*6.283,w=1+.05*hot*Math.sin(an*6+t*7+j*2);q?ctx.lineTo(x+Math.cos(an)*rr*w,y+Math.sin(an)*rr*w):ctx.moveTo(x+Math.cos(an)*rr*w,y+Math.sin(an)*rr*w)}ctx.closePath()}
   else ctx.arc(x,y,rr,0,6.283);ctx.stroke()}ctx.setLineDash([])}
 // disc
 const Rd=R*(1-.08*dim);
 if(mark===1&&act>.05){// 火舌: flame tongues lick up from the rim; more, taller and faster as money goes
  const n=Math.round(3+act*9);for(let i=0;i<n;i++){const a=i/n*6.283+Math.sin(i*7.3)*.3+t*.05,fl=.55+.45*Math.sin(t*(2.2+hot*4+i*.3)+i*2.7),h=Rd*(.2+.6*act)*fl,w=Rd*.2;
   const px=x+Math.cos(a)*Rd*.92,py=y+Math.sin(a)*Rd*.92,tx=x+Math.cos(a)*(Rd+h),ty=y+Math.sin(a)*(Rd+h),nx=-Math.sin(a)*w,ny=Math.cos(a)*w;
   ctx.fillStyle=`rgba(${c.map(v=>Math.min(255,v+40)).join(',')},${.85-.4*dim})`;ctx.beginPath();ctx.moveTo(px+nx,py+ny);ctx.quadraticCurveTo(x+Math.cos(a)*(Rd+h*.55)+nx*.4,y+Math.sin(a)*(Rd+h*.55)+ny*.4,tx,ty);ctx.quadraticCurveTo(x+Math.cos(a)*(Rd+h*.55)-nx*.4,y+Math.sin(a)*(Rd+h*.55)-ny*.4,px-nx,py-ny);ctx.fill()}}
 ctx.fillStyle=`rgb(${cs})`;ctx.beginPath();
 if(mark===3&&act>.03){// 沸边: the rim starts to boil — wobble grows with spending
  for(let q=0;q<=72;q++){const an=q/72*6.283,w=1+act*.07*(Math.sin(an*5+t*(1.5+hot*4))+.6*Math.sin(an*9-t*(2.3+hot*5))+.4*Math.sin(an*13+t*3));const px=x+Math.cos(an)*Rd*w,py=y+Math.sin(an)*Rd*w;q?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.closePath()}
 else ctx.arc(x,y,Rd,0,6.283);ctx.fill();
 // bright core = what's left: big and warm-white when rich, shrinks to an ember as money goes (no spots)
 const left=mark===0?1-act:.75,cr=Rd*(.18+.62*left)*(1+.04*Math.sin(t*1.6)),cc=c.map(v=>Math.round(v+(255-v)*(.75*left+.25))).join(',');
 const cg=ctx.createRadialGradient(x-Rd*.08,y-Rd*.08,0,x-Rd*.08,y-Rd*.08,cr);cg.addColorStop(0,`rgba(${cc},${.95})`);cg.addColorStop(.7,`rgba(${cc},${.55})`);cg.addColorStop(1,`rgba(${cc},0)`);ctx.fillStyle=cg;ctx.beginPath();ctx.arc(x-Rd*.08,y-Rd*.08,cr,0,6.283);ctx.fill();
 if(dim>0){ctx.fillStyle=`rgba(40,14,10,${.28*dim})`;ctx.beginPath();ctx.arc(x,y,Rd,0,6.283);ctx.fill()}}
// ---------- realistic clouds: tileable fBm noise, thresholded + lit, two layers drifting at different speeds so shapes evolve ----------
function makeNoise(seed){const N=256,out=new Float32Array(N*N);let s=seed*9301+49297;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 let amp=1,tot=0;for(const cells of [4,8,16,32,64]){const g=new Float32Array(cells*cells);for(let i=0;i<g.length;i++)g[i]=rnd();const st=N/cells;
  for(let y=0;y<N;y++){const gy=y/st,y0=Math.floor(gy),fy=gy-y0,sy=fy*fy*(3-2*fy),y1=(y0+1)%cells;
   for(let x=0;x<N;x++){const gx=x/st,x0=Math.floor(gx),fx=gx-x0,sx=fx*fx*(3-2*fx),x1=(x0+1)%cells;
    const a=g[y0*cells+x0],b=g[y0*cells+x1],c=g[y1*cells+x0],d=g[y1*cells+x1];out[y*N+x]+=amp*((a+(b-a)*sx)+((c+(d-c)*sx)-(a+(b-a)*sx))*sy)}}
  tot+=amp;amp*=.52}
 for(let i=0;i<out.length;i++)out[i]/=tot;return out}
const NOISE_A=makeNoise(7),NOISE_B=makeNoise(23);
function sampleN(T,x,y){x=((x%256)+256)%256;y=((y%256)+256)%256;const x0=x|0,y0=y|0,fx=x-x0,fy=y-y0,x1=(x0+1)&255,y1=(y0+1)&255;
 const a=T[y0*256+x0],b=T[y0*256+x1],c=T[y1*256+x0],d=T[y1*256+x1];return a+(b-a)*fx+((c+(d-c)*fx)-(a+(b-a)*fx))*fy}
function Clouds(){const CW=200,CH=110,off=document.createElement('canvas');off.width=CW;off.height=CH;const oc=off.getContext('2d'),img=oc.createImageData(CW,CH),px=img.data;
 const sm=(a,b,v)=>{const k=Math.max(0,Math.min(1,(v-a)/(b-a)));return k*k*(3-2*k)};
 // cov: 0 none … 1 overcast. lit / shade: rgb arrays. alpha: overall opacity
 return {draw(ctx,W,H,t,cov,lit,shade,alpha){if(cov<=.01)return;const th=.74-cov*.52,soft=.16;
  const oxA=t*1.6,oxB=-t*0.9+40,oyB=t*.25;
  for(let y=0;y<CH;y++){const v=y/CH,persp=1+v*1.4,sy=v*70;// further clouds (lower) look smaller and flatter
   for(let x=0;x<CW;x++){const u=(x/CW-.5)*persp*110+128;
    const n=.62*sampleN(NOISE_A,u+oxA,sy*persp)+.38*sampleN(NOISE_B,u*1.7+oxB,sy*persp*1.7+oyB);
    const nU=.62*sampleN(NOISE_A,u+oxA,(sy-2.2)*persp)+.38*sampleN(NOISE_B,u*1.7+oxB,(sy-2.2)*persp*1.7+oyB);
    const d=sm(th,th+soft,n),i=(y*CW+x)*4;if(d<=0){px[i+3]=0;continue}
    let l=.92-.55*sm(th+.04,th+.38,n)+.9*Math.max(0,n-nU);// thick core greyer, sun-facing top edges brighter
    l=Math.max(0,Math.min(1,l-cov*.18));
    px[i]=shade[0]+(lit[0]-shade[0])*l;px[i+1]=shade[1]+(lit[1]-shade[1])*l;px[i+2]=shade[2]+(lit[2]-shade[2])*l;px[i+3]=255*d*alpha}}
  oc.putImageData(img,0,0);ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(off,0,0,W,H*.9);ctx.restore()}}}
// daytime weather layer (used behind the sun card and in section 四). lvl 0..3 = 晴空/薄云/多云/蔽日
// ---------- live header sky: real local time, sun by day (activity tier), moon by night (phase tier) ----------
function liveSky(host){const c=document.createElement('canvas');c.style.cssText='position:absolute;inset:0;width:100%;height:100%';host.prepend(c);
 const sd=document.createElement('div');sd.style.cssText='position:absolute;inset:0;transition:opacity .4s';host.prepend(sd);sky(sd,340,{real:()=>[LAT,LON]});// realistic starfield (constellation, twinkle, meteors)
 const c0=document.createElement('canvas');c0.style.cssText='position:absolute;inset:0;width:100%;height:100%';host.prepend(c0);const ctx0=c0.getContext('2d');
 const ctx=c.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1);let W=0,H=0;const fit=()=>{W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);c0.width=W*dpr;c0.height=H*dpr;ctx0.setTransform(dpr,0,0,dpr,0,0)};
 const R=(a,b)=>a+Math.random()*(b-a),CL=Clouds(),COV=[.22,.42,.66,.95];
 const S={min:null,fast:false,f:1,lvl:0,isDay:null};// f = budget left share
 // real sunrise / sunset for the phone's location and date (NOAA formula); falls back to Madrid if location is unavailable
 let LAT=40.42,LON=-3.70;try{navigator.geolocation&&navigator.geolocation.getCurrentPosition(p=>{LAT=p.coords.latitude;LON=p.coords.longitude;S.locName='当地';newDay(true)},()=>{},{maximumAge:864e5,timeout:8000})}catch(e){}
 function sunTimes(d){const n=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5),g=2*Math.PI/365*(n-1),
   eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),
   de=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),la=LAT*Math.PI/180,
   ha=Math.acos(Math.max(-1,Math.min(1,Math.cos(90.833*Math.PI/180)/(Math.cos(la)*Math.cos(de))-Math.tan(la)*Math.tan(de))))*180/Math.PI,tz=-d.getTimezoneOffset();
  return [720-4*(LON+ha)-eq+tz,720-4*(LON-ha)-eq+tz]}
 // every day gets its own dawn and dusk: palettes picked and blended by a seed from the date
 const DUSK=[['金橙','#3B4F8C','#E08A5C','#FFB347'],['粉紫','#3E3F86','#C9779E','#FFB08A'],['火烧云','#40306E','#E0503C','#FF8A2E'],['玫瑰','#4A3A7A','#D9607E','#FF9A76'],['薰衣草','#4B4A8E','#A58BC4','#F7B9A0'],['蜜桃','#5A6FA8','#F0A19A','#FFD0A0'],['赤霞','#2E2756','#B8324A','#FF6A3D'],['紫金','#33295E','#8E4F9A','#FFB45A'],['晚樱','#56589A','#E49AB4','#FFD1B8'],['熔金','#3A4A7E','#D98A3A','#FFD36A'],['绯红','#3A2C66','#C8445E','#FF7E5A'],['暮紫','#2C2A60','#7A4C8E','#E88A7A']];
 const DAWN=[['晨粉','#4A6AA0','#D9A2B4','#FFD1A8'],['金曦','#4C72AE','#E7B98A','#FFE0A0'],['蓝雾','#5A7EB2','#B9C4DA','#F6D7B8'],['霞紫','#45558F','#B98AB0','#FFC0A0'],['橘晨','#4E6CA6','#E8A27E','#FFC27A'],['珊瑚','#4A64A0','#E79A8E','#FFC9A2'],['杏光','#5276AE','#EBB49A','#FFDDB0'],['青白','#5C86BC','#C6D3E2','#FBE6C6']];
 const seeded=k=>{let x=k%2147483647||1;return()=>(x=x*16807%2147483647)/2147483647};
 const mixH=(a,b,k)=>'#'+lerp(hx(a),hx(b),k).map(v=>v.toString(16).padStart(2,'0')).join(''),dk=(h,k)=>mixH(h,'#0E0C14',k);
 let RISE=510,SET=1080,AM,PM;S.dayOff=0;
 function newDay(keepPal){const d=new Date();d.setDate(d.getDate()+S.dayOff);[RISE,SET]=sunTimes(d);S.rise=RISE;S.set=SET;S.date=d;
  if(keepPal&&AM)return;const r=seeded(d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()+7);
  const pick=(L)=>{const a=L[Math.floor(r()*L.length)],b=L[Math.floor(r()*L.length)],k=r()*.35;return {n:a[0],c:[1,2,3].map(j=>mixH(a[j],b[j],k))}};
  const du=pick(DUSK),da=pick(DAWN),glowK=.85+r()*.3;S.duskName=du.n;S.dawnName=da.n;S.glowK=glowK;S.duskHor=hx(du.c[2]);S.dawnHor=hx(da.c[2]);
  AM=[[-1,'#0E0C0B','#17130F','#24201D'],[-.22,'#10142A','#1E2038','#3A2E3C'],[-.08,dk(da.c[0],.45),dk(da.c[1],.4),dk(da.c[2],.2)],[0,da.c[0],da.c[1],da.c[2]],[.12,mixH(da.c[0],'#5C93CF',.5),mixH(da.c[1],'#A9C6E2',.3),mixH(da.c[2],'#FBDDB4',.2)],[.4,'#3F88D4','#7DB4E6','#D4E9F6'],[1,'#2C76CC','#5EA3E2','#C9E3F5']];
  PM=[[-1,'#0E0C0B','#17130F','#24201D'],[-.22,'#120F26','#2A1D36','#4A2A38'],[-.08,dk(du.c[0],.45),dk(du.c[1],.3),dk(du.c[2],.12)],[0,du.c[0],du.c[1],du.c[2]],[.12,mixH(du.c[0],'#4F7FC0',.5),mixH(du.c[1],'#86B8E4',.22),mixH(du.c[2],'#FFC786',.15)],[.4,'#3F88D4','#86B8E4','#E6E6D8'],[1,'#2C76CC','#5EA3E2','#C9E3F5']]}
 S.newDay=newDay;
 const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lerp=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k));
 function skyCols(alt,K){for(let i=1;i<K.length;i++)if(alt<=K[i][0]){const k=(alt-K[i-1][0])/(K[i][0]-K[i-1][0]);return [1,2,3].map(j=>lerp(hx(K[i-1][j]),hx(K[i][j]),k))}return [1,2,3].map(j=>hx(K[K.length-1][j]))}
 // things that cross the sky: by day birds, geese in a V (by season), planes with contrails, a rare balloon; by night only blinking planes
 const VIS=[];let nextVis=performance.now()+R(3000,7000);
 function spawn(kind){const dir=Math.random()<.5?1:-1,mo=(S.date||new Date()).getMonth();
  if(!kind){const day=S.min>=RISE&&S.min<=SET,mig=[1,2,3,8,9,10,11].includes(mo);
   if(!day)kind='nightplane';else{const w=[['bird',3],['flock',3],['geese',mig?3:.6],['plane',3],['balloon',.4]];let r=Math.random()*w.reduce((a,b)=>a+b[1],0);for(const [k,v] of w){if((r-=v)<0){kind=k;break}}}}
  const o={kind,dir,x:dir>0?-60:W+60,y:R(.12,.5)*H,ph:R(0,6),born:performance.now(),vy:0};
  if(kind==='bird'){o.v=R(30,48);o.s=R(1,1.3);o.vy=R(-6,6)}
  if(kind==='flock'){o.v=R(26,40);o.vy=R(-5,5);o.b=Array.from({length:3+Math.floor(Math.random()*5)},(_,i)=>({dx:-dir*(i*14+R(-4,4)),dy:R(-10,10),ph:R(0,6),s:R(.8,1.1)}))}
  if(kind==='geese'){o.dir=(mo>=8&&mo<=11)?-1:1;o.x=o.dir>0?-90:W+90;o.v=R(18,26);o.y=R(.15,.35)*H;const n=5+2*Math.floor(Math.random()*4);o.b=Array.from({length:n},(_,i)=>{const k=Math.ceil(i/2),side=i%2?1:-1;return{dx:-o.dir*k*13,dy:side*k*7,ph:i*.5,s:1}})}
  if(kind==='plane'||kind==='nightplane'){// any heading: enters from one edge, crosses diagonally, leaves by another
   const a=R(0,6.283),D=Math.hypot(W,H)*.62,cx=W*R(.25,.75),cy=H*R(.15,.5),v=R(22,34);o.x=cx-Math.cos(a)*D;o.y=cy-Math.sin(a)*D;o.vx=Math.cos(a)*v;o.vy=Math.sin(a)*v;o.a=a;o.trail=[];o.last=0;o.D=D;o.cx=cx;o.cy=cy}
  if(kind==='balloon'){o.v=R(2,5);o.vy=-R(4,7);o.x=W*R(.15,.85);o.y=H+30;o.col=['#D9603A','#E8B04A','#7A9BD0','#C9445E'][Math.floor(Math.random()*4)]}
  VIS.push(o);return o}
 S.spawn=k=>spawn(k);
 function wingV(x,y,w,f,ink,lw){ctx.strokeStyle=ink;ctx.lineWidth=lw;ctx.lineCap='round';const hh=f*w*.6;ctx.beginPath();ctx.moveTo(x-w,y-hh);ctx.quadraticCurveTo(x-w*.4,y-hh*.2-1,x,y);ctx.quadraticCurveTo(x+w*.4,y-hh*.2-1,x+w,y-hh);ctx.stroke()}
 function drawVis(now,t,dayK,alt){const ink=`rgba(${lerp([38,44,58],[58,30,32],Math.max(0,1-alt/.4)).join(',')},${.75*dayK})`;
  if(now>nextVis){if(dayK>.6||S.min<RISE-40||S.min>SET+40)spawn();nextVis=now+(dayK>.5?R(9000,18000):R(25000,45000))}
  for(let i=VIS.length-1;i>=0;i--){const o=VIS[i];o.x+=(o.vx??o.dir*o.v)/30;o.y+=o.vy/30;const gone=o.vx!==undefined?Math.hypot(o.x-o.cx,o.y-o.cy)>o.D+40&&Math.hypot(o.x-o.cx,o.y-o.cy)>Math.hypot(o.x-o.vx-o.cx,o.y-o.vy-o.cy):(o.x<-200||o.x>W+200||o.y<-80);
   const isDay=o.kind!=='nightplane';if(isDay&&dayK<.02&&!o.trail){VIS.splice(i,1);continue}
   if(o.kind==='bird'){const flap=(Math.sin(t*.6+o.ph)>.2)?Math.sin(t*10+o.ph):.15;wingV(o.x,o.y+Math.sin(t*.8+o.ph)*3,6*o.s,flap,ink,1.6)}
   if(o.kind==='flock')for(const q of o.b)wingV(o.x+q.dx,o.y+q.dy+Math.sin(t*1.3+q.ph)*2,4.5*q.s,Math.sin(t*9+q.ph),ink,1.3);
   if(o.kind==='geese')for(const q of o.b)wingV(o.x+q.dx,o.y+q.dy+Math.sin(t*.9+q.ph)*1.2,5.5,Math.sin(t*4+q.ph)*.8,ink,1.5);
   if(o.kind==='plane'||o.kind==='nightplane'){
    if(o.kind==='plane'){if(now-o.last>120){o.trail.push([o.x,o.y,now]);o.last=now}
     const tc=lerp([255,255,255],(S.min>13*60?S.duskHor:S.dawnHor)||[255,200,160],Math.max(0,1-alt/.3)).join(',');ctx.lineCap='round';
     for(let j=1;j<o.trail.length;j++){const [x0,y0,b0]=o.trail[j-1],[x1,y1]=o.trail[j],age=(now-b0)/1000,a=Math.max(0,1-age/45)*.55*dayK;if(a<=0)continue;ctx.strokeStyle=`rgba(${tc},${a})`;ctx.lineWidth=1+age*.12;ctx.beginPath();ctx.moveTo(x0,y0+age*.15);ctx.lineTo(x1,y1+age*.15);ctx.stroke()}
     while(o.trail.length&&now-o.trail[0][2]>45000)o.trail.shift();
     ctx.fillStyle=`rgba(235,238,245,${.9*dayK})`;ctx.beginPath();ctx.ellipse(o.x,o.y,2.6,1,o.a,0,6.283);ctx.fill();
     if(gone&&!o.trail.length){VIS.splice(i,1)}continue}
    else{const nk=1-dayK,strobe=(t*.9+o.ph)%1<.07,beacon=(t*.9+o.ph+.5)%1<.1;ctx.fillStyle=`rgba(255,250,240,${.45*nk})`;ctx.beginPath();ctx.arc(o.x,o.y,.9,0,6.283);ctx.fill();if(strobe){ctx.fillStyle=`rgba(255,255,255,${.95*nk})`;ctx.beginPath();ctx.arc(o.x,o.y,1.6,0,6.283);ctx.fill()}if(beacon){ctx.fillStyle=`rgba(255,110,90,${.7*nk})`;ctx.beginPath();ctx.arc(o.x,o.y,1.1,0,6.283);ctx.fill()}}}
   if(o.kind==='balloon'){const x=o.x,y=o.y+Math.sin(t*.4+o.ph)*3,a=dayK;ctx.globalAlpha=a;ctx.fillStyle=o.col;ctx.beginPath();ctx.moveTo(x-6,y+2);ctx.bezierCurveTo(x-9,y-12,x+9,y-12,x+6,y+2);ctx.quadraticCurveTo(x,y+8,x-6,y+2);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x-1.2,y-9,2.4,14);ctx.strokeStyle='rgba(60,40,30,.6)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(x-3,y+6);ctx.lineTo(x-1.5,y+10);ctx.moveTo(x+3,y+6);ctx.lineTo(x+1.5,y+10);ctx.stroke();ctx.fillStyle='#6B4A30';ctx.fillRect(x-1.8,y+10,3.6,2.6);ctx.globalAlpha=1}
   if(gone)VIS.splice(i,1)}}
 newDay();
 const rgb=a=>`rgb(${a.join(',')})`;
 let last=performance.now(),acc=0,flare=null,nextFlare=0;const t0=last;
 function frame(now){if(c.clientWidth!==W||c.clientHeight!==H)fit();const dt=Math.min(.05,(now-last)/1000),t=(now-t0)/1000;last=now;if(!W||!H){requestAnimationFrame(frame);return}
  if(!S.fast){const d=new Date();S.min=d.getHours()*60+d.getMinutes()+d.getSeconds()/60;if(S.date&&d.toDateString()!==S.date.toDateString())newDay()}
  const isDay=S.min>=RISE&&S.min<=SET;if(isDay!==S.isDay){S.isDay=isDay;S.onPhase&&S.onPhase(isDay)}
  if(S.fast){S.min=(S.min+dt*36)%1440;if(S.onTick)S.onTick()}
  acc+=dt;if(acc<1/30){requestAnimationFrame(frame);return}acc=0;
  const m=S.min,day=m>=RISE&&m<=SET,p=day?(m-RISE)/(SET-RISE):(((m-SET+1440)%1440)/(1440-(SET-RISE)));
  const alt=day?Math.sin(Math.PI*p):-Math.sin(Math.PI*p)*1;// sun altitude proxy
  // twilight: just after sunset / before sunrise the sky keeps some glow
  const tw=day?alt:Math.max(-1,-Math.min(1,Math.min(((m-SET+1440)%1440),((RISE-m+1440)%1440))/70));
  const pm=m>=13*60||m<4*60,[top,mid,bot]=skyCols(tw,pm?PM:AM);const g=ctx0.createLinearGradient(0,0,0,H);g.addColorStop(0,rgb(top));g.addColorStop(.58,rgb(mid));g.addColorStop(1,rgb(bot));ctx0.fillStyle=g;ctx0.fillRect(0,0,W,H);ctx.clearRect(0,0,W,H);
  const night=Math.max(0,Math.min(1,-tw*1.4));
  sd.style.opacity=night.toFixed(3);
  const hor=H*(S.hor||.62),arcH=H*(S.arc||.5),bx=W*.1+W*.8*p,by=hor-Math.sin(Math.PI*p)*arcH,Rb=Math.min(W,H)*(S.rb||.08);
  if(day||tw>-.25){// sun-side glow on the horizon at 朝阳 / 夕阳, big soft glare at 正午
   const low=Math.max(0,1-Math.max(0,tw)/.35),sx=day?bx:(m<RISE+1?W*.08:W*.92);
   if(low>0){const hg=ctx0.createRadialGradient(sx,hor,0,sx,hor,W*.75);const hc=(pm?S.duskHor:S.dawnHor).join(',');hg.addColorStop(0,`rgba(${hc},${.55*low*S.glowK})`);hg.addColorStop(.35,`rgba(${hc},${.22*low})`);hg.addColorStop(1,`rgba(${hc},0)`);ctx0.fillStyle=hg;ctx0.fillRect(0,0,W,H);
    // soft light shafts fanning from the low sun
    if(day){ctx0.save();ctx0.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.32+Math.sin(t*.07+i)*.05,L=H*1.4,w=.06+.03*Math.sin(t*.3+i*1.7);ctx0.fillStyle=`rgba(255,224,180,${.022*low*(1+.5*Math.sin(t*.4+i))})`;ctx0.beginPath();ctx0.moveTo(bx,by);ctx0.lineTo(bx+Math.cos(a-w)*L,by+Math.sin(a-w)*L);ctx0.lineTo(bx+Math.cos(a+w)*L,by+Math.sin(a+w)*L);ctx0.fill()}ctx0.restore()}}
   const noon=Math.max(0,(tw-.6)/.4);if(day&&noon>0){const ng=ctx0.createRadialGradient(bx,by,0,bx,by,W*.5);ng.addColorStop(0,`rgba(255,255,240,${.35*noon})`);ng.addColorStop(1,'rgba(255,255,240,0)');ctx0.fillStyle=ng;ctx0.fillRect(0,0,W,H)}}
  if(day){flatSun(ctx,bx,by,Rb*.85*(1+.18*Math.max(0,1-alt/.3)),1-S.f,S.style??1,t,S.mark||0)}
  else{// moon with phase = budget left
   const f=Math.max(0,Math.min(1,S.f)),gx=bx+Rb*(1-f)*.75,gr=Rb*(1.2+2.4*f),gl=ctx.createRadialGradient(gx,by,0,gx,by,gr);// glow sits on the lit part only; nothing drawn for the dark side
   gl.addColorStop(0,`rgba(240,200,120,${.10+.16*f})`);gl.addColorStop(1,'rgba(240,200,120,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(gx,by,gr,0,6.283);ctx.fill();
   if(f>.001){ctx.fillStyle='#F0C064';ctx.beginPath();if(f>=.999)ctx.arc(bx,by,Rb,0,6.283);else{ctx.arc(bx,by,Rb,-Math.PI/2,Math.PI/2,false);ctx.ellipse(bx,by,Rb*Math.abs(1-2*f),Rb,0,Math.PI/2,-Math.PI/2,f<=.5)}ctx.fill()}}
  // clouds, lit by the sun / dusk / moon
  const cov=COV[S.lvl],warm=day?Math.max(0,1-alt*2.5):0,dark=night;
  const lit=lerp(lerp([255,255,255],[255,196,150],warm),[70,64,62],dark),shade=lerp(lerp([150,160,178],[120,100,120],warm),[28,25,24],dark);
  const gc=Math.min(1,Math.max(0,(cov-.6)/.35));CL.draw(ctx,W,H,t,cov,lerp(lit,[lit[0]*.75,lit[1]*.75,lit[2]*.78],gc),lerp(shade,[shade[0]*.8,shade[1]*.8,shade[2]*.82],gc),.96);
  drawVis(now,t,Math.max(0,Math.min(1,(tw+.02)/.12)),Math.max(0,tw));
  // horizon line silhouette

  requestAnimationFrame(frame)}
 requestAnimationFrame(frame);return S}
