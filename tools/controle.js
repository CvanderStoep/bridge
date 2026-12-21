// Automatische biedcontrole voor de speeltafel (ontwikkelhulp, geen onderdeel van de pagina).
// Gebruik: open speeltafel/index.html, plak dit in de console en roep CHK(1,5000) aan; window.__CHK bevat per soort het aantal en voorbeelden.
window.bL=c=>+__bt.callTxt(c)[0];
window.bS=c=>{const t=__bt.callTxt(c).slice(1);return t==='SA'?4:'♠♥♦♣'.indexOf(t)};
window.CHK=(from,to)=>{const SUI='♠♥♦♣';const cats={};const add=(k,s,txt)=>{(cats[k]=cats[k]||{n:0,ex:[]}).n++;if(cats[k].ex.length<14)cats[k].ex.push(s+': '+txt)};
const ART=/Stayman:|vraagt|partner kiest|relay|azen vragen|afwachtbod|Checkback/;
const hp=h=>h.reduce((a,c)=>a+Math.max(0,c%13-8),0);const Ls=h=>[0,1,2,3].map(q=>h.filter(c=>Math.floor(c/13)===q).length);
let t0=performance.now();
for(let s=from;s<=to;s++){newGame(s);const S=__bt.S,H=S.orig;const calls=[],ch=[];let st;
 for(let i=0;i<45;i++){st=auctionState(S.auction.dealer,calls);if(__bt.auctionOver(st))break;const seat=__bt.toAct(st);const o=__bt.chooseCall(st,seat,H[seat]);calls.push(o.c);ch.push(o)}
 st=auctionState(S.auction.dealer,calls);const C=st.calls;const tx=(k)=>C.slice(0,k+1).map(x=>'NOZW'[x.seat]+__bt.callTxt(x.c)).join(' ');
 const passedBefore=(seat,i)=>C.slice(0,i).some(x=>x.seat===seat&&x.c===-1)&&C.slice(0,i).filter(x=>x.seat===seat).every(x=>x.c===-1);
 C.forEach((x,i)=>{const o=ch[i]||{},d=o.d||'',h=H[x.seat],L=Ls(h),p=hp(h);
  if(o.gen)add('1 algemeen noodbod (geen eigen regel)',s,tx(i)+'  ['+d+']');
  if(x.c===-1&&x.e&&x.e.d&&/\d\+ [♠♥♦♣]|\d+-\d+ punten|\d+\+ punten/.test(x.e.d)&&x.e.d!==d){const e=x.e;if((e.min&&p<e.min)||(e.len&&[0,1,2,3].some(q=>L[q]<e.len[q])))add('11 tafeluitleg van een pas klopt niet',s,tx(i)+'  [tafel: '+e.d+'; echt: '+d+']')}
  let m;const dd=d.replace(/fitpunten|FP[^,]*/g,'');
  if((m=dd.match(/(\d+)-(\d+) punten/))&&!/partner|samen|opener|hij |opening/.test(d)){if(p<+m[1]-1||p>+m[2]+1)add('2 punten kloppen niet met de uitleg',s,tx(i)+'  ['+d+'] heeft '+p+' HP')}
  if(!/partner|steun|fit|samen|strafpas/.test(d))for(const mm of d.matchAll(/(\d)\+ ([♠♥♦♣])/g)){const q=SUI.indexOf(mm[2]);if(L[q]<+mm[1]){add('3 lengte klopt niet met de uitleg',s,tx(i)+'  ['+d+'] heeft '+L[q]+mm[2]);break}}
  if(x.c===-1&&i>=2){const pc=C[i-2],rc=C[i-1];if(pc.seat===(x.seat+2)%4&&pc.c>=0&&rc.c===-1){const pd=(pc.e&&pc.e.d)||'';
   if(pc.e&&pc.e.force&&!/signoff|eindbod|antwoord/.test(pd)&&!passedBefore(pc.seat,i-2))add('4 pas op een forcing bod van partner',s,tx(i)+'  [partner: '+pd+']');
   else if(ART.test(pd)&&!/eindbod|antwoord/.test(pd))add('5 pas op een kunstmatig vraagbod van partner',s,tx(i)+'  [partner: '+pd+']')}}
 });
 const bids=C.filter(x=>x.c>=0);if(!bids.length)continue;const last=bids[bids.length-1],sd=last.seat%2,lv=bL(last.c),stn=bS(last.c);
 const both=[sd,sd+2].map(q=>H[q]);const tot=hp(both[0])+hp(both[1]);const LL=both.map(Ls);const fit=[0,1,2,3].map(q=>LL[0][q]+LL[1][q]);
 const contested=C.some(x=>x.c>=0&&x.seat%2!==sd)||C.some(x=>x.c===-2);const str=lv+(stn===4?'SA':SUI[stn]);const all=tx(C.length-1);
 const game=stn===4?lv>=3:stn<2?lv>=4:lv>=5;
 if(!contested){
  if(game&&lv<6&&tot<=21&&Math.max(...fit)<=8)add('6 manche met te weinig punten',s,str+' met '+tot+' HP samen: '+all);
  if(!game&&tot>=26&&(stn===4||stn<2||Math.max(fit[0],fit[1])>=8||tot>=28))add('7 manche gemist',s,str+' met '+tot+' HP samen, fit ♠'+fit[0]+' ♥'+fit[1]+': '+all);
  if(lv>=6&&tot<=29&&Math.max(...fit)<=9)add('8 slem met te weinig punten',s,str+' met '+tot+' HP, langste fit '+Math.max(...fit)+': '+all);
  if(game&&lv<6&&tot>=34)add('9 slem gemist',s,str+' met '+tot+' HP: '+all);
 }
 if(stn===4){for(const M of [0,1]){const kn=[sd,sd+2].some((q,ix)=>st.K[q].len[M]+LL[1-ix][M]>=8);if(kn&&fit[M]>=8){add('10 SA terwijl een fit in een hoge kleur bekend was',s,str+' ('+fit[M]+SUI[M]+'): '+all);break}}}
}
window.__CHK=cats;return {tijd:Math.round(performance.now()-t0),n:Object.fromEntries(Object.entries(cats).sort().map(([k,v])=>[k,v.n]))}};
// Hulpjes bij de analyse: biedverloop, opties op een moment, eindcontract en double-dummy-slagen.
window.AUC=seed=>{const b=__bt;newGame(seed);const S=b.S;const calls=[];const L=[];for(let i=0;i<40;i++){const st=auctionState(S.auction.dealer,calls);if(b.auctionOver(st))break;const seat=b.toAct(st);const o=b.chooseCall(st,seat,S.orig[seat]);calls.push(o.c);L.push('NOZW'[seat]+' '+b.callTxt(o.c)+' — '+(o.d||''))}return L};
window.OPTS=(seed,n)=>{newGame(seed);const S=__bt.S,H=S.orig;const calls=[];for(let i=0;i<n;i++){const st=auctionState(S.auction.dealer,calls);const seat=__bt.toAct(st);calls.push(__bt.chooseCall(st,seat,H[seat]).c)}const st=auctionState(S.auction.dealer,calls);const seat=__bt.toAct(st);const R='23456789TBVHA';const h=H[seat];return {seat:'NOZW'[seat],hand:[0,1,2,3].map(s=>h.filter(c=>Math.floor(c/13)===s).sort((a,b)=>b-a).map(c=>R[c%13]).join('')).join(' '),hp:h.reduce((a,c)=>a+Math.max(0,c%13-8),0),auc:st.calls.map(x=>'NOZW'[x.seat]+__bt.callTxt(x.c)+(x.e&&x.e.force?'!':'')).join(' '),Kp:st.K[(seat+2)%4].len,opts:__bt.options(st,seat).slice(0,9).map(o=>__bt.callTxt(o.c)+' | '+o.d),chosen:__bt.chooseCall(st,seat,h).d}};
window.FINAL=(seed)=>{newGame(seed);const S=__bt.S,H=S.orig;const calls=[];let st;for(let i=0;i<45;i++){st=auctionState(S.auction.dealer,calls);if(__bt.auctionOver(st))break;const seat=__bt.toAct(st);calls.push(__bt.chooseCall(st,seat,H[seat]).c)}st=auctionState(S.auction.dealer,calls);const bids=st.calls.filter(x=>x.c>=0);const last=bids[bids.length-1];const strain=bS(last.c),lv=bL(last.c),sd=last.seat%2;const decl=st.calls.find(x=>x.c>=0&&x.seat%2===sd&&bS(x.c)===strain).seat;return {H:H.map(h=>[...h]),strain,lv,decl}};
window.DDS=(H,strain,decl)=>{const mk=ddSolver(H,strain<4?strain:-1);const ld=(decl+1)%4;let lo=0,hi=13;while(lo<hi){const m=(lo+hi+1)>>1;if(mk([],m,ld))lo=m;else hi=m-1}return decl%2===0?lo:13-lo};
window.DDT=(seed)=>{const f=FINAL(seed);const t=DDS(f.H,f.strain,f.decl);return {seed,c:f.lv+(f.strain===4?'SA':'♠♥♦♣'[f.strain])+' '+'NOZW'[f.decl],slagen:t,nodig:f.lv+6}};
window.SHOW=s=>{const hp=h=>h.reduce((a,c)=>a+Math.max(0,c%13-8),0);const R='23456789TBVHA';const hs=h=>[0,1,2,3].map(q=>h.filter(c=>Math.floor(c/13)===q).sort((a,b)=>b-a).map(c=>R[c%13]).join('')||'-').join(' ');const L=AUC(s).filter(y=>!/^. Pas — (geen|tegenpartij|partner koos)/.test(y));const H=__bt.S.orig;return s+' | '+H.map((h,i)=>'NOZW'[i]+hp(h)+' '+hs(h)).join(' / ')+'\n   '+L.join('\n   ')};
window.__G=k=>(window.__CHK[k]||{ex:[]}).ex.map(x=>+x.split(':')[0]);
