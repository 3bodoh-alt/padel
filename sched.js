function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const pk=(a,b)=>a<b?a+'|'+b:b+'|'+a;
function genSchedule(ids,courts,R,tries){
  const n=ids.length,k=courts*4;tries=tries||(n<=8?600:250);
  let best=null;
  for(let t=0;t<tries;t++){
    const rc={},part={},opp={};ids.forEach(i=>rc[i]=0);
    let last=new Set(),rounds=[],cost=0;
    for(let r=0;r<R;r++){
      const ord=shuffle(ids.slice()).map(i=>[i,rc[i]*10+(last.has(i)?5:0)+Math.random()]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
      const rest=ord.slice(0,n-k),play=ord.slice(n-k);
      rest.forEach(i=>{rc[i]++;if(last.has(i))cost+=50});
      let bR=null;
      for(let s=0;s<(k<=8?80:150);s++){
        const pool=shuffle(play.slice()),pairs=[];
        while(pool.length){const a=pool.shift();let bi=0,bv=1e9;pool.forEach((b,j)=>{const v=(part[pk(a,b)]||0)*100+Math.random();if(v<bv){bv=v;bi=j}});pairs.push([a,pool.splice(bi,1)[0]])}
        const pp=shuffle(pairs),ms=[];let c=0;
        pairs.forEach(p=>c+=(part[pk(p[0],p[1])]||0)*100);
        while(pp.length){const A=pp.shift();let bi=0,bv=1e9;pp.forEach((B,j)=>{let v=Math.random()*.5;A.forEach(x=>B.forEach(y=>{const o=opp[pk(x,y)]||0;v+=2*o+1}));if(v<bv){bv=v;bi=j}});const B=pp.splice(bi,1)[0];ms.push([A,B]);c+=bv}
        if(!bR||c<bR.c)bR={c,ms};
      }
      bR.ms.forEach(([A,B])=>{part[pk(A[0],A[1])]=(part[pk(A[0],A[1])]||0)+1;part[pk(B[0],B[1])]=(part[pk(B[0],B[1])]||0)+1;A.forEach(x=>B.forEach(y=>{opp[pk(x,y)]=(opp[pk(x,y)]||0)+1}))});
      rounds.push({m:bR.ms,rest});last=new Set(rest);
    }
    Object.values(part).forEach(v=>{if(v>1)cost+=(v-1)*100});
    const ov=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ov.push(opp[pk(ids[i],ids[j])]||0);
    cost+=ov.reduce((s,v)=>s+v*v,0)+(Math.max(...ov)-Math.min(...ov))*20;
    if(!best||cost<best.cost)best={cost,rounds,ov};
  }
  return best;
}
if(typeof module!=='undefined')module.exports={genSchedule};
