// Sections 3 and 4 of Jankun-Kelly & Ma (2003). Positions are polar, in CSS pixels.
const turn = 2*Math.PI;
const shortest = a => Math.atan2(Math.sin(a), Math.cos(a));
function spanningTree(count, edges, root) {
  const nodes = Array.from({length:count},(_,id)=>({id, neighbors:[], children:[],parent:null,level:-1}));
  for (const [a,b] of edges) {
    nodes[a].neighbors.push(b);
    nodes[b].neighbors.push(a);
  }
  const queue=[root];
  nodes[root].level=0;
  for(const id of queue) {
    const node=nodes[id];
    for(const j of node.neighbors) {
      if(nodes[j].level>=0) continue;
      nodes[j].parent=id;
      nodes[j].level=node.level+1;
      node.children.push(j);
      queue.push(j);
    }
  }
  if(queue.length!==count) throw Error('Disconnected graph');
  const chords=edges.filter(([a,b])=>nodes[a].parent!==b&&nodes[b].parent!==a);
  return {root,nodes,queue,chords,depth:nodes[queue[queue.length-1]].level};
}
function rings(depth, radius, f, highlight) {
  // The focus uses a radius. Every surrounding level uses a diameter.
  // Normalise the finite geometric series to consume the remaining space.
  const levels=[{r:0,size:radius*f}];
  const weights=Array.from({length:depth},(_,i)=>2**(-1-i)*(highlight===i+1?2:1));
  let left=radius*(1-f), total=weights.reduce((a,b)=>a+b,0);
  const min=Math.min(6,left/depth);
  const widths=[];
  for(let i=depth-1;i>=0;i--) {
    if(left*weights[i]/total<min) {
      widths[i]=min;
      left-=min;
      total-=weights[i];
    }
  }
  weights.forEach((w,i)=>{
    const size=(widths[i]??(left*w/total))/2;
    levels.push({size,r:levels[i].r+levels[i].size+size});
  });
  return levels;
}
function radial(tree,radius,strength,highlight,rotation) {
  const {queue,nodes,depth,root}=tree;
  const levels=rings(depth,radius,strength,highlight);
  const points=nodes.map(n=>({...levels[n.level]}));
  for(let i=queue.length-1;i>=0;i--) {
    const id=queue[i], p=points[id];
    p.childSpread=nodes[id].children.reduce((s,c)=>s+points[c].spread,0);
    p.spread=Math.max(2*Math.atan2(p.size,p.r),p.childSpread);
  }
  points[root].sector=turn;
  points[root].angle=rotation;
  for(const id of queue) {
    const p=points[id];
    let start=id===root?rotation:p.angle-p.sector/2;
    for(const j of nodes[id].children) {
      const c=points[j];
      c.sector=p.childSpread?p.sector*c.spread/p.childSpread:p.sector/nodes[id].children.length;
      c.angle=start+c.sector/2;
      start+=c.sector;
    }
  }
  return {levels,points};
}
