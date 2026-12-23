// Figure numbers index the original JPEGs embedded in the supplied paper.
// Each row holds a parent followed by its children, in figure order.
function branches(rows) {
  return rows.flatMap(([p, ...children]) => children.map(c => [p,c]));
}
const stellar = branches([
  [0,1,2,3,4,5,6,7,8,9,10],
  [10,11,18,19,20,21,22,23,24,25,29,30,31,32,36,37,42,44],
  [11,17,16,15,14,13,12], [25,26,27,28], [32,33,34,35],
  [37,38,39,40,41], [42,43]
]);
const mission = branches([
  [0,17,16,15,14,13,12,32,37,44],
  [17,10,29,20,18,25,1,3,5,19,28,11],
  [10,6,7,36,33,34,35,38,39,40,41,42,43],
  [29,30,31,26,27],[1,2],[3,4],[5,8,9],[19,21,22,23,24]
]);

// Figure 4c supplies larger page images for the outer level.
// Inner pages come from Figure 3. Page titles are illegible.
const webRects = [
  [5,113,108,192,195], [6,83,106,53,53],[6,161,56,54,54],
  [6,224,61,53,54],[6,277,96,52,50],[6,304,150,53,55],
  [6,303,211,53,53],[6,273,268,52,51],[6,119,283,52,53],
  ...[[194,274],[166,281],[137,282],[111,279],[85,268],[60,253],
    [40,234],[24,211],[14,184],[9,157],[9,128],[16,101],[27,74],
    [44,52],[66,34],[90,20],[117,11],[144,7],[172,10],[199,18],
    [224,32],[246,51],[263,74],[275,99]].map(([x,y])=>[9,x,y,24,24])
];
const webNodes = webRects.map((rect,i)=>({
  name:i?'Page '+String(i).padStart(2,'0'):'Research group home',
  rect, id:'WEB-'+String(i).padStart(2,'0')
}));
const webTree = branches([[0,1,2,3,4,5,6,7,8],[8,9,10,11,12,13,14,15,16,17,18,19],
  [1,20,21,22,23,24],[2,25,26,27,28,29],[3,30,31,32]]);
// Approximate cross-links traced from the visible fan of lines in Figures 1 and 4.
const webLinks = branches([[1,2,3,8],[2,3,4,6,8],[3,4,5,8],[4,5,6,8],
  [5,6,7,8],[6,7,8],[7,8],[9,10,11,12,13,14,15,16,17,18],
  [10,12,13,14,15,16],[11,12,13,14,15,16,17,18],[12,14,15,16,17,18],
  [13,15,16,17,18],[14,16,17,18],[15,17,18],[16,18],
  [20,8,2,3],[21,8,3],[22,8,2],[23,8,3],[24,8,2],[25,8,3],
  [26,8,1],[27,8,1],[28,8,1],[29,8,1],[30,8,2],[31,8,1],[32,8,4]]);

// Figure 7a. Only separate, legible configurations are represented.
// The connector is the paper's unillustrated common parent of the forest.
const configs = [
  [181,174,139,152], [359,168,58,72],[221,371,37,47],[183,369,37,39],
  [156,352,43,47],[126,343,31,26],[110,325,39,29],[91,285,47,37],
  [81,254,49,27],[91,180,48,32],[138,114,38,49], null,
  [40,223,24,29],[45,201,17,17],[52,184,17,14],[62,156,21,13],
  [65,137,20,13],[78,126,19,11],[90,113,22,12],
  [260,20,12,10],[350,46,12,10],[389,71,9,10],[427,112,11,10],
  [325,421,7,22],[275,435,24,22],[357,403,15,18],[371,391,14,17],
  [384,384,15,12],[390,370,23,14],[425,382,12,9],[455,330,9,8],
  [439,362,9,8],[469,244,10,9],[334,455,10,7],[350,445,10,8]
];
const proteins = configs.map((r,i)=>({
  name:r?'Configuration '+String(i+1).padStart(2,'0'):'Forest connector',
  rect:r && [18,...r],id:r?'CFG-'+String(i+1).padStart(2,'0'):'ROOT',
  status:[0,1,9,19,20,22,23].includes(i)?'Retired':i===12?'Waiting':null
}));
const proteinTree = branches([[0,1,2,3,4,5,6,7,8,9,10],[9,12,13,14,15,16,17,18],
 [1,11,23,24,25,26,27,28],[11,19,20,21,22,32,30,31,29],[23,33,34]]);
const datasets = [
  {name:'NASA Photojournal', icon:'orbit', figure:6, page:5, initial:46, nodes:photos,
   modes:[['Stellar hierarchy',stellar,14,'tree'],['Mission',mission,15,'satellite']],
   note:'Figure 6 reports 47 images. Each panel shows 45 distinguishable thumbnails. Both views use those 45 positions, with 40 NASA archive matches and five images from the printed figure. Matches are visual identifications. The paper gives no catalog IDs. Lines follow the published groupings, including the branches that connect missions. NASA catalog dates may differ from observation dates. Use the printed thumbnails to check matches against the original pixels. Catalog details remain visible.'},
  {name:'UC Davis website', icon:'globe', figure:4,page:4,initial:40,nodes:webNodes,
   modes:[['Reachability',webTree,9,'tree']],extra:webLinks,
   note:'Partial reconstruction of the UC Davis Visualization and Graphics Research Group website. The 33 page thumbnails come from Figures 3 and 4. Page numbers are local labels. Connections are estimates from the visible lines, treated as undirected for refocusing. The original crawl and link directions were unavailable.'},
  {name:'Protein optimizer',icon:'protein',figure:7,page:7,initial:43,nodes:proteins,
   modes:[['Configuration tree',proteinTree,18,'tree']],
   note:'Partial reconstruction of Figure 7. The tree includes 34 visible protein configurations and the blank connector. Fine branches overlap in print. Numbers are local labels and only clear status outlines are identified. The 284 original records, energies and status assignments were unavailable. Both published views are available for comparison.'}
];

// Alternate source for reviewing catalog matches. Coordinates are the visible
// thumbnail rectangles in Figure 6, using the larger of the two views.
const printed = [
 [14,174,172,161,161],[14,373,172,53,52],[14,383,229,52,53],
 [14,375,287,44,51],[14,324,341,80,44],[14,288,381,34,29],
 [14,231,385,52,45],[14,173,372,52,52],photos[8].rect,
 [14,88,293,51,52],[14,168,90,52,39],photos[11].rect,
 [15,76,209,53,25],[15,77,263,53,52],[15,109,324,51,51],
 [15,165,366,45,52],[15,231,381,47,52],[15,383,230,52,38],
 photos[18].rect,photos[19].rect,[15,457,205,17,26],
 [14,67,115,26,25],[14,87,92,25,25],[14,109,72,25,25],[14,134,55,25,25],
 [15,453,276,24,23],[15,477,163,12,12],[15,482,180,12,12],
 [15,342,432,16,24],[15,440,160,25,24],photos[30].rect,
 [14,260,32,26,15],[15,104,146,53,25],[14,294,10,11,9],
 [14,308,13,12,8],[14,323,16,12,11],[14,329,44,23,25],
 [15,156,89,52,52],[14,368,35,12,12],[14,381,44,12,9],
 [14,395,53,11,11],[14,406,62,11,11],[14,396,92,23,25],
 [14,424,78,11,11],[15,222,84,52,26]
];

// Store each hyperlink once per direction. The drawing uses one line per page pair.
function websiteDataset(network){
 const nodes=network.nodes.map((n,index)=>({...n,index,incoming:[],outgoing:[]}));
 const byId=new Map(nodes.map(n=>[n.id,n]));
 const edges=[];
 for(const {source,target} of network.links){
   const a=byId.get(source), b=byId.get(target);
   a.outgoing.push(b.index);
   b.incoming.push(a.index);
   if(!b.outgoing.includes(a.index))edges.push([a.index,b.index]);
 }
 const dataset={
   name:'Kwan-Liu Ma’s website',slug:'kwan-liu-ma',icon:'globe',figure:4,page:4,
   nodes,edges,network,initial:48,
   note:`This ${network.captured} snapshot of Kwan-Liu Ma’s UC Davis website uses the method in Figure 4. It contains ${nodes.length} pages and ${network.links.length} directed links. Reciprocal links share a line. The layout follows outgoing links first, using incoming links when needed to keep every page visible. Select the center image for both link lists. Turn on non-tree edges to see the remaining connections.`
 };
 const tree=siteTree(dataset,0);
 dataset.modes=[['Page links',tree.nodes.slice(1).map(n=>[n.parent,n.id]),null,'tree']];
 dataset.extra=tree.chords;
 return dataset;
}

function siteTree(dataset,root){
 // A page with no outgoing links is still a valid focus. Try forward BFS first,
 // then cross a real inbound link if the remaining pages are unreachable.
 const {nodes,edges}=dataset;
 const queue=[root], seen=new Set(queue), branches=[];
 function visit(a,b){
   if(seen.has(b))return;
   seen.add(b);
   queue.push(b);
   branches.push([a,b]);
 }
 let cursor=0;
 while(seen.size<nodes.length){
   while(cursor<queue.length){
     const a=queue[cursor++];
     for(const b of nodes[a].outgoing)visit(a,b);
   }
   if(seen.size===nodes.length)break;
   const a=queue.find(i=>nodes[i].incoming.some(j=>!seen.has(j)));
   if(a===undefined)throw Error('Disconnected website graph');
   for(const b of nodes[a].incoming)visit(a,b);
 }
 const tree=spanningTree(nodes.length,branches,root);
 tree.chords=edges.filter(([a,b])=>tree.nodes[a].parent!==b&&tree.nodes[b].parent!==a);
 return tree;
}
datasets.push(websiteDataset(maNetwork));
