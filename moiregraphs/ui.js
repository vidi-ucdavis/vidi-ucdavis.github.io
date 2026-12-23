const $=id=>document.getElementById(id);
const icons={
 orbit:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M5 11C-8 25 25 12 22 6Q21 4 16 6',
 tree:'M12 3v4m-8 6V10h16v3M12 7v6 M2 14h4v5H2zM10 14h4v5h-4zM18 14h4v5h-4z',
 satellite:'m10 6 8 8-4 4-8-8zM12 8l6-6 4 4-6 6M8 12l-6 6 4 4 6-6M14 6l4 4M6 14l4 4M3 3q0 5 5 5M3 8V3h5',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20',
 protein:'M4 2c0 13 16 7 16 20M20 2C20 15 4 9 4 22M5 5h14M5 19h14M7 8h10M7 16h10',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17h.01',
 expand:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6',
 shrink:'M3 9h6V3m6 0v6h6M9 21v-6H3m12 6v-6h6',
 reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
 down:'m6 9 6 6 6-6',right:'m9 5 7 7-7 7',check:'m4 12 5 5L20 6',
 focus:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 1v5m0 12v5M1 12h5m12 0h5M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 sliders:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7h.01',
 close:'M6 6l12 12M18 6 6 18',pointer:'M4 3l6 17 3-7 7-3zM13 13l7 7',
 rotate:'M4 9c-5 5 1 9 8 9s13-4 8-9M8 14l4 4-4 4M12 3v9',
 link:'M8 5H4v15h15v-4M14 3h7v7m0-7L10 14',
 enlarge:'M14 4h6v6m0-6-6 6M4 14v6h6m-6 0 6-6',
 nodes:'M11 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 11a3 3 0 1 1-6 0 3 3 0 1 1 6 0M11 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M11 7l4 3m0 3-4 4M8 9v6'
};
function icon(name,size=17){
 return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const figURL=n=>'assets/figures/'+String(n).padStart(3,'0')+'.jpg';
const dimensions={6:[416,410],5:[415,410],9:[315,314],14:[509,505],15:[509,505],18:[501,499]};
function visual(n,cover=false){
 if(n.url)return `<img draggable="false" src="assets/ma/${n.id}.jpg" alt="">`;
 if(n.rect){
   const [f,x,y,w,h]=n.rect,[W,H]=dimensions[f];
   return `<div class="sprite" style="aspect-ratio:${w}/${h};background-image:url(${figURL(f)});background-size:${100*W/w}% ${100*H/h}%;background-position:${100*x/(W-w)}% ${100*y/(H-h)}%"></div>`;
 }
 return n.match?`<img class="${cover?'cover':''}" draggable="false" src="assets/nasa/${n.id}.jpg" alt="">`:'';
}
const labels={likely:'Tentative match',figure:'Figure thumbnail',visual:'Visual match'};
function details(n,full=false) {
 const fields=n.url?[
   ['Incoming links',String(n.incoming.length)],['Outgoing links',String(n.outgoing.length)],
   ['Level',String(tree.nodes[n.index].level)],['Snapshot',data.network.captured]
 ]:n.match?[['Target',n.target||'Unknown'],['Orbits',n.orbits||'—'],['Mission',n.mission||'Unconfirmed'],['Catalog date',n.date?new Date(n.date+'T00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}):'Unknown']]:
   [['Source',data.name],['Figure',n.rect?n.rect[0]===18?'7a':n.rect[0]===9?'4c':n.rect[0]===3?'1':'3':'7a'],['Status',n.status||null],['Coverage','Partial reconstruction']];
 if(full) fields.push(['Credit',n.credit],['Identification',labels[n.match]]);
 return '<dl>'+fields.filter(([,v])=>v).map(([key,v])=>`<div><dt>${key}</dt><dd>${v}</dd></div>`).join('')+'</dl>';
}
function nasaLink(n){
 return `<a target="_blank" rel="noopener" href="https://images.nasa.gov/details/${n.id}">${n.id}${icon('link',14)}</a>`;
}
function panel(){
 const n=data.nodes[root];
 $('preview').hidden=!n.match&&!n.rect&&!n.url;
 $('preview').innerHTML=visual(imageNode(root),n.id==='PIA01598')+'<span>'+icon('enlarge',16)+'</span>';
 if(n.url){
   $('details').innerHTML=`<h3>${n.name}</h3><div class="identifier">${pageLink(n)}</div>${details(n)}`;
   $('stats').innerHTML=icon('nodes')+`<b>${data.nodes.length}</b> pages <i></i> <b>${data.network.links.length}</b> links <i></i> <b>${tree.depth}</b> levels`;
   return;
 }
 $('details').innerHTML=`<h3>${n.name}</h3><div class="identifier">${n.date?nasaLink(n):'<code>'+n.id+'</code>'} ${n.match?labels[n.match]:'Local ID'}</div>`+details(n);
 $('stats').innerHTML=icon('nodes')+`<b>${data.nodes.length}</b> nodes <i></i> <b>${tree.depth}</b> levels`+(data!==datasets[0]?' <i></i> Partial':'');
}
const dialog=document.querySelector('dialog');
function show(title,html,type=''){
 clearHover();
 $('dialogTitle').textContent=title;
 $('content').innerHTML=html;
 dialog.className=type;
 dialog.setAttribute('aria-labelledby','dialogTitle');
 dialog.showModal();
 dialog.scrollTop=0;
}
$('close').onclick=()=>dialog.close();
dialog.onclick=e=>{
 const r=dialog.getBoundingClientRect();
 if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
};
function pageLink(n){
 return `<a href="${n.url}" target="_blank" rel="noopener">Open page ${icon('link',14)}</a>`;
}
function pageList(label,ids){
 if(!ids.length)return '';
 const items=ids.map(i=>`<a href="${data.nodes[i].url}" target="_blank" rel="noopener">${data.nodes[i].name}</a>`).join('');
 return `<section class="pageLinks"><b>${label} (${ids.length})</b><div>${items}</div></section>`;
}
$('preview').onclick=()=>{
 const n=data.nodes[root];
 if(n.url){
   show(n.name,`<div class="visual">${visual(n)}</div>${pageLink(n)}
    ${pageList('Links to',n.outgoing)}${pageList('Linked from',n.incoming)}`,'large');
   return;
 }
 show(n.name,`<div class="visual">${visual(imageNode(root))}</div>${details(n,true)}<p>${n.title||'Thumbnail from the original paper.'}</p>${n.date?nasaLink(n):''}`,'large');
};
function sourceLink(){
 return `<a href="https://escholarship.org/uc/item/4137w20z" target="_blank" rel="noopener">Open paper at UC eScholarship ${icon('link',15)}</a>`;
}
$('about').onclick=()=>{
 if(data.network){
   const url=URL.createObjectURL(new Blob([JSON.stringify(data.network,null,2)+'\n'],{type:'application/json'}));
   dialog.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true});
   show(data.name,`<p>${data.note}</p><p>${data.network.scope}</p>
    <p><a href="${data.network.source}" target="_blank" rel="noopener">Visit Kwan-Liu Ma’s homepage ${icon('link',15)}</a></p>
    <p><a download="kwan-liu-ma.json" href="${url}">Download network (JSON)</a></p>`);
   return;
 }
 show(data.name,`<p>${data.note}</p><p>${sourceLink()}</p>`+(data===datasets[0]?'<label class="switch">Use only printed thumbnails<input type="checkbox" id="print" role="switch"></label><p><a target="_blank" rel="noopener" href="https://science.nasa.gov/photojournal/galleries/">NASA Photojournal galleries '+icon('link',15)+'</a></p>':''));
 if($('print')){
   $('print').checked=usePrint;
   $('print').onchange=e=>switchSource(e.target.checked);
 }
};
$('source').onclick=()=>{
 const figures=[
   [[14,'6a · Stellar hierarchy'],[15,'6b · Mission of origin']],
   [[6,'3 · Focus strength'],[9,'4c · Level 2 highlighted']],
   [[18,'7a · Configuration tree'],[19,'7b · Optimization status']]
 ][data.network?1:datasets.indexOf(data)];
 show('Original figures',`<p><b>MoireGraphs: Radial Focus+Context Visualization and Interaction for Graphs with Visual Nodes</b><br>T. J. Jankun-Kelly and Kwan-Liu Ma, IEEE InfoVis 2003, pp. 59–66.</p><div class="figures">${figures.map(([id,title])=>`<figure><img src="${figURL(id)}" alt="${title}"><figcaption>${title}</figcaption></figure>`).join('')}</div><p>${data.note}</p>${sourceLink()}`,'paper');
};
$('guide').onclick=()=>show('Exploring a MoireGraph',`
 <p><b>Change focus.</b> Click a thumbnail or press Enter on it. The new focus moves to the center. Click the central image to inspect its source and credits.</p>
 <p><b>Compare levels.</b> Hover over a ring to give it twice its normal weight. Hover over an image to enlarge it in place. Pause for its metadata. Move outside the circle to clear the highlight.</p>
 <p><b>Rotate and resize.</b> Drag around the center or use the rotation slider. Focus strength sets the fraction of the radius reserved for the center. Double-click the strength slider for the paper’s 25% default. Reset view returns to the figure’s approximate scale.</p>
 <p><b>Change grouping.</b> The NASA views keep the same focus while switching trees. Both website views can show non-tree links as finer lines. In Kwan-Liu Ma’s website, select the central screenshot to see incoming and outgoing links. Open Paper to compare the original figures.</p>`);
function toggleMenu(open){
 $('menu').hidden=!open;
 $('choose').setAttribute('aria-expanded',open);
}
$('choose').onclick=()=>toggleMenu($('menu').hidden);
document.addEventListener('click',e=>{if(!e.target.closest('.chooser'))toggleMenu(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!dialog.open){
   if(!$('menu').hidden) toggleMenu(false);
   else if(document.body.classList.contains('wide')) $('wide').click();
   else clearHover();
 }
});
$('wide').onclick=()=>{
 const wide=document.body.classList.toggle('wide');
 $('wide').innerHTML=icon(wide?'shrink':'expand');
 $('wide').title=wide?'Show sidebar':'Expand graph';
 $('wide').setAttribute('aria-label',$('wide').title);
};
