const plot=$('plot'), canvas=plot.querySelector('canvas'), ctx=canvas.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let data,mode,root,tree,buttons,radius,cx,cy,base,rotation,strength;
let frame,shown,hover=-1,level=0,tipTimer,drag,blockedUntil=0;
let drawOrder=[], usePrint=false;
function imageNode(i){
 const n=data.nodes[i];
 return data===datasets[0]&&usePrint ? {...n,rect:printed[i]} : n;
}
function switchSource(checked){
 usePrint=checked;
 buttons.forEach((b,i)=>b.innerHTML=visual(imageNode(i)));
 paint();
 panel();
}
function selectDataset(d){
 data=d;
 toggleMenu(false);
 $('choose').innerHTML=icon(d.icon,19)+d.name+icon('down');
 $('menu').innerHTML=datasets.map(x=>`<button class="${x===d?'active':''}">${icon(x.icon)}${x.name}${x===d?icon('check'):''}</button>`).join('');
 [...$('menu').children].forEach((b,i)=>b.onclick=()=>{
   const d=datasets[i];
   const url=new URL(location.href);
   url.hash=d.slug||'';
   history.replaceState(null,'',url);
   selectDataset(d);
 });
 $('extraLabel').hidden=!d.extra;
 buttons=data.nodes.map((n,i)=>{
   const button=document.createElement('button');
   button.innerHTML=visual(imageNode(i));
   button.setAttribute('aria-label',n.name);
   button.dataset.id=i;
   button.className='node '+(n.status||'').toLowerCase()+(!n.match&&!n.rect&&!n.url?' blank':'');
   button.onclick=e=>{
     if(e.detail&&dragMoved) return;
     if(i===root){if(!$('preview').hidden) $('preview').click();return}
     navigate(i);
   };
   button.onfocus=()=>{if(button.matches(':focus-visible')&&performance.now()>=blockedUntil) highlight(i,tree.nodes[i].level)};
   button.onblur=()=>{if(hover===i)clearHover()};
   return button;
 });
 $('nodes').textContent=""; $("nodes").append(...buttons);
 shown=null;
 reset();
}
function sync(){
 for(const [id,value,unit] of [['strength',strength,'%'],['rotation',rotation,'°']]){
   const input=$(id);
   input.value=value;
   input.style.setProperty('--pct',100*(value-input.min)/(input.max-input.min)+'%');
   $(id+'Out').textContent=Math.round(value)+unit;
 }
}
function renderModes(){
 $('modes').innerHTML=data.modes.map(([name,,,glyph],i)=>`<button aria-pressed="${i===mode}" class="${mode===i?'active':''}">${icon(glyph)}${name}</button>`).join('');
 [...$('modes').children].forEach((b,i)=>b.onclick=()=>{if(mode!==i)navigate(root,i)});
}
function reset(){
 strength=data.initial;
 rotation=0;
 $('extra').checked=false;
 sync();
 navigate(0,0,true);
}
$('reset').onclick=reset;
function layout(){
 return radial(tree,radius,strength/100,level,base+rotation*turn/360);
}
function navigate(next,newMode=mode,resetting=false){
 const oldTree=tree;
 const prevParent=oldTree?.nodes[next]?.parent;
 const changeFocus=!resetting&&next!==root;
 level=0;hover=-1;hideTip();
 mode=newMode;root=next;
 tree=data.network?siteTree(data,root):spanningTree(data.nodes.length,[...data.modes[mode][1],...(data.extra||[])],root);
 base=0;
 const pts=layout().points;
 if(changeFocus){
   // Keep the old child-to-parent vector pointing in the same direction.
   const a=shown.points[next], b=shown.points[prevParent];
   base=Math.atan2(b.y-a.y,b.x-a.x)-pts[prevParent].angle;
 } else if(root===0){
   const bearing=data===datasets[0]?(mode?-.02:-.32):data===datasets[1]?-2.36:-.32;
   base=bearing-pts[tree.queue[1]].angle+rotation*turn/360;
 } else {
   const common=tree.queue[1];
   base=shown.points[common].angle-pts[common].angle;
 }
 renderModes();
 panel();
 const duration=shown&&!reduced.matches?650:0;
 blockedUntil=performance.now()+duration;
 animate(duration);
}
function animate(ms=220){
 cancelAnimationFrame(frame);
 const from=shown,to=layout();
 const start=performance.now();
 if(!from||reduced.matches)ms=0;
 for(const [i,p] of to.points.entries())p.scale=i===hover&&i!==root?Math.max(1.45,Math.min(3,32/p.size)):1;
 drawOrder=tree.queue.filter(i=>i!==hover&&i!==root);
 drawOrder.push(root);
 if(hover>=0&&hover!==root)drawOrder.push(hover);
 drawOrder.forEach((id,z)=>{
   const b=buttons[id];
   b.style.zIndex=z;
   b.classList.toggle('primary',id===root);
   b.classList.toggle('secondary',id===hover&&id!==root);
 });
 function step(now){
   const t=ms?Math.min(1,Math.max(0,(now-start)/ms)):1;
   const s=t*t*(3-2*t);
   const mix=(a,b)=>a+(b-a)*s;
   const blend=(a,b)=>({r:mix(a.r,b.r),size:mix(a.size,b.size)});
   shown=t===1?to:{
     levels:to.levels.map((b,i)=>blend(from.levels[i]||{r:radius,size:0},b)),
     points:to.points.map((b,i)=>{
       const a=from.points[i];
       const angle=a.r===0?b.angle:b.r===0?a.angle:a.angle+shortest(b.angle-a.angle)*s;
       return {...blend(a,b),angle,scale:mix(a.scale,b.scale)};
     })
   };
   paint();
   if(t<1) frame=requestAnimationFrame(step);
 }
 step(start);
}
function circle(r,color,width){
 ctx.beginPath();
 ctx.arc(0,0,Math.max(0,r),0,turn);
 if(width){ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()}
 else{ctx.fillStyle=color;ctx.fill()}
}
function paint(){
 const {points,levels}=shown;
 ctx.clearRect(-cx,-cy,plot.clientWidth,plot.clientHeight);
 for(let i=levels.length-1;i>=0;i--){
   const {r,size}=levels[i];
   circle(r+size,i===level&&i?'#282742':i%2?'#171c29':'#10141f');
   circle(r+size,i===level&&i?'#7766ae':'#2b3245',1);
   if(i){
     ctx.setLineDash([3,5]);
     circle(r,'#444d654f',1);
     ctx.setLineDash([]);
   }
 }
 for(const p of points){
   p.x=p.r*Math.cos(p.angle);
   p.y=p.r*Math.sin(p.angle);
 }
 function line(a,b){
   ctx.moveTo(points[a].x,points[a].y);ctx.lineTo(points[b].x,points[b].y);
 }
 if($('extra').checked){
   ctx.beginPath();
   for(const [a,b] of tree.chords)line(a,b);
   ctx.strokeStyle='#8a96b958';ctx.lineWidth=.65;ctx.stroke();
 }
 ctx.beginPath();
 for(const n of tree.nodes)if(n.parent!==null)line(n.id,n.parent);
 ctx.lineWidth=1.35;ctx.strokeStyle='#7784a6';ctx.stroke();
 if(hover>=0){
   ctx.beginPath();
   for(const j of tree.nodes[hover].neighbors)if(tree.nodes[j].parent===hover||tree.nodes[hover].parent===j)line(hover,j);
   ctx.strokeStyle='#bba9ff';ctx.lineWidth=2;ctx.stroke();
 }
 points.forEach((p,i)=>{
   const b=buttons[i],img=b.querySelector('img'),rect=imageNode(i).rect;
   const ratio=rect?rect[3]/rect[4]:img?.naturalWidth/img?.naturalHeight||1;
   const diag=2*p.size*p.scale;
   const h=diag/Math.hypot(1,ratio),w=h*ratio;
   b.style.width=w+'px'; b.style.height=h+'px';
   b.style.setProperty('--curve',Math.min(w*.15,h*.15,i===root?16:8)+'px');
   b.style.visibility=diag<1?'hidden':'visible';
   b.style.transform=`translate3d(${cx+p.x-w/2}px,${cy+p.y-h/2}px,0)`;
 });
}
function resize(){
 const w=plot.clientWidth,h=plot.clientHeight;
 const dpr=window.devicePixelRatio||1;
 canvas.width=w*dpr;canvas.height=h*dpr;
 canvas.style.width=w+'px';canvas.style.height=h+'px';
 cx=w/2;cy=h/2+8;
 radius=Math.max(20,Math.min(w/2-17,h/2-(w<600?60:52)));
 ctx.setTransform(dpr,0,0,dpr,cx*dpr,cy*dpr);
 if(tree)animate(0);
}
function hideTip(){clearTimeout(tipTimer);$('tooltip').hidden=true}
function clearHover(){highlight(-1,0)}
function highlight(id,l){
 if(hover===id&&level===l)return;
 hover=id;level=l;
 hideTip();
 animate(230);
 if(id<0)return;
 tipTimer=setTimeout(()=>{
   const n=data.nodes[id],p=shown.points[id],tip=$('tooltip');
   tip.innerHTML=`<b>${n.name}</b><small>${n.id} · Level ${tree.nodes[id].level}</small>${details(n,true)}`;
   tip.hidden=false;
   const w=tip.offsetWidth,h=tip.offsetHeight,dist=p.scale*p.size+9;
   const x=cx+p.x,y=cy+p.y;
   const right=x+dist, left=x-dist-w;
   const outside=x>=cx?right:left;
   const inside=x>=cx?left:right;
   const ideal=outside>=8&&outside+w<=plot.clientWidth-8?outside:inside;
   tip.style.left=Math.max(8,Math.min(plot.clientWidth-w-8,ideal))+'px';
   tip.style.top=Math.max(8,Math.min(plot.clientHeight-h-8,y-h/2))+'px';
 },550);
}
function position(e){
 const r=plot.getBoundingClientRect(),x=e.clientX-r.left-cx,y=e.clientY-r.top-cy;
 return {a:Math.atan2(y,x),r:Math.hypot(x,y)};
}
let dragMoved=false;
plot.onpointerdown=e=>{
 if(e.button!==0)return;
 dragMoved=false;
 drag={a:position(e).a,x:e.clientX,y:e.clientY,id:e.pointerId};
 hideTip();
};
plot.onpointermove=e=>{
 const pos=position(e);
 if(drag){
   if(!dragMoved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;
   if(!dragMoved){
     plot.setPointerCapture(e.pointerId);
     plot.classList.add('dragging');
     dragMoved=true; clearHover();
   }
   rotation=((rotation+shortest(pos.a-drag.a)*360/turn+540)%360)-180;
   drag.a=pos.a;
   sync();animate(0);return;
 }
 if(performance.now()<blockedUntil||e.pointerType==='touch'||dialog.open)return;
 const hit=e.target.closest('.node');
 const id=hit?Number(hit.dataset.id):-1;
 const l=hit?tree.nodes[id].level:shown.levels.findIndex(p=>pos.r<=p.r+p.size);
 highlight(id,Math.max(0,l));
};
function release(){
 if(dragMoved)blockedUntil=performance.now()+110;
 drag=null;
 plot.classList.remove('dragging');
}
window.addEventListener('pointerup',release);
window.addEventListener('pointercancel',release);
plot.onpointerleave=()=>{if(!drag)clearHover()};
$('strength').ondblclick=()=>{strength=25;sync();animate()};
$('strength').oninput=e=>{strength=Number(e.target.value);sync();animate(0)};
$('rotation').oninput=e=>{rotation=Number(e.target.value);sync();animate(0)};
$('extra').onchange=paint;
resize();
function selectFromHash(){
 const selected=datasets.find(d=>d.slug===location.hash.slice(1))||datasets[0];
 selectDataset(selected);
}
selectFromHash();
window.addEventListener('hashchange',selectFromHash);
new ResizeObserver(resize).observe(plot);
window.addEventListener('load',()=>animate(0));
$('nodes').addEventListener('load',()=>{if(shown)paint()},true);
