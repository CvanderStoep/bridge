// IMP-meting tegen de double-dummy-par (ontwikkelhulp, geen onderdeel van de pagina).
// Draait in jsc (macOS JavaScriptCore) via tools/par.sh: biedt elk spel met de engine, rekent de
// double-dummy-slagen voor elke kleur en leider, bepaalt de par (beste score bij perfect bieden,
// inclusief gedoubleerde offers) en schrijft per spel één JSON-regel met het IMP-verlies.
// Argumenten: van tot.  Niemand kwetsbaar (zoals de standaardinstelling van de speeltafel).
const [FROM,TO]=[+arguments[0]||1,+arguments[1]||10];
const B=__bt,STRS=['♠','♥','♦','♣','SA'];
const IMPT=[20,50,90,130,170,220,270,320,370,430,500,600,750,900,1100,1300,1500,1750,2000,2250,2500,3000,3500,4000];
const imp=d=>{const a=Math.abs(d);let i=0;while(i<IMPT.length&&a>=IMPT[i])i++;return Math.sign(d)*i};
function ddAll(H,extra){ // T[strain][decl] = slagen voor de leider-partij; alleen wat voor de par nodig is
  const hp=h=>h.reduce((a,c)=>a+Math.max(0,c%13-8),0),L=h=>[0,1,2,3].map(q=>h.filter(c=>((c/13)|0)===q).length);
  const LL=H.map(L),HP=H.map(hp),T=[0,1,2,3,4].map(()=>[-1,-1,-1,-1]);const cache=new Map();
  const solve=(t,d)=>{ // slagen voor de partij van d met d als leider
    if(!cache.has(t))cache.set(t,{mk:ddSolver(H.map(h=>[...h]),t<4?t:-1)});
    const C=cache.get(t),ld=(d+1)%4,want=d%2===0;let g=C.g??7;let ns;
    if(C.mk([],g,ld)){ns=g;while(ns<13&&C.mk([],ns+1,ld))ns++}else{ns=g-1;while(ns>0&&!C.mk([],ns,ld))ns--}
    C.g=ns;T[t][d]=want?ns:13-ns;T[t][(d+2)%4]=T[t][d]};
  for(const side of [0,1]){const a=side,b=side+2;
    for(let t=0;t<5;t++){
      if(t<4&&LL[a][t]+LL[b][t]<7)continue; // zonder fit van 7+ geen par-contract
      const d=t<4?(LL[a][t]!==LL[b][t]?(LL[a][t]>LL[b][t]?a:b):(HP[a]>=HP[b]?a:b)):(HP[a]>=HP[b]?a:b);
      solve(t,d)}}
  if(extra&&T[extra.strain][extra.decl]<0)solve(extra.strain,extra.decl);
  else if(extra&&!cache.has('x'+extra.strain+extra.decl)){} // leider van de partij is al uitgerekend (benadering)
  for(let t=0;t<5;t++)for(let d=0;d<4;d++)if(T[t][d]<0)T[t][d]=0; // niet gerekend: geen contract
  return T}
// score vanuit Noord-Zuid
function nsScore(c,decl,tricks){if(!c)return 0;const s=score(c,tricks,false);return decl%2===0?s:-s}
function par(T){
  // per partij en kleur de beste leider
  const best=(side,t)=>{const a=T[t][side],b=T[t][side+2];return a>=b?{d:side,tr:a}:{d:side+2,tr:b}};
  let cur=null,curScore=0,changed=true,turn=0,guard=0;
  while(changed&&guard++<40){changed=false;
    for(const side of [turn,1-turn]){
      const sgn=side===0?1:-1;let bestOpt=null,bestVal=sgn*curScore;
      for(let l=1;l<=7;l++)for(const t of [3,2,1,0,4]){const call=(l-1)*5+(t===4?4:3-t);
        if(cur&&call<=cur.call)continue;
        const b=best(side,t),c={level:l,strain:t,dbl:b.tr>=6+l?0:1};const v=sgn*nsScore(c,b.d,b.tr);
        if(v>bestVal){bestVal=v;bestOpt={call,c,d:b.d,tr:b.tr}}}
      if(bestOpt){cur=bestOpt;curScore=nsScore(bestOpt.c,bestOpt.d,bestOpt.tr);changed=true}
    }}
  return {score:curScore,c:cur?cur.c.level+STRS[cur.c.strain]+(cur.c.dbl?'X':'')+' '+'NOZW'[cur.d]:'pas'}}
const out=[];const t0=Date.now();
for(let s=FROM;s<=TO;s++){
  newGame(s);const H=B.S.orig.map(h=>[...h]);const calls=[];const ex=[];let st;
  for(let i=0;i<60;i++){st=B.auctionState(B.S.auction.dealer,calls);if(B.auctionOver(st))break;const seat=B.toAct(st);const o=B.chooseCall(st,seat,H[seat]);calls.push(o.c);ex.push('NOZW'[seat]+B.callTxt(o.c)+(o.c>=0||o.c<-1?' ['+(o.d||'')+']':''))}
  st=B.auctionState(B.S.auction.dealer,calls);const fc=B.finalContract(st);
  const ts=Date.now();const T=ddAll(H,fc);const P=par(T);
  let act=0,ctr='pas',tr=null;if(fc){tr=T[fc.strain][fc.decl];act=nsScore(fc,fc.decl,tr);ctr=fc.level+STRS[fc.strain]+(fc.dbl===2?'XX':fc.dbl===1?'X':'')+' '+'NOZW'[fc.decl]}
  const d=act-P.score;
  const contested=st.calls.some(x=>x.c>=0&&fc&&x.seat%2!==fc.decl%2)||st.calls.some(x=>x.c===-2);
  print(JSON.stringify({s,ctr,tr,act,par:P.score,parC:P.c,imp:imp(d),loser:d<0?'NZ':d>0?'OW':'',contested,ms:Date.now()-ts,auc:ex.filter(x=>!/Pas$/.test(x)||/\[/.test(x)).join(' | ')}));
}
print(JSON.stringify({klaar:true,ms:Date.now()-t0}));
