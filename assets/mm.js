/* myco-mind.net shared script (2026-12-23): the seven spores (letters of the key word), the gold change, the small progress line in the footer.
   State lives only in this browser (localStorage: mm-spores = found spore numbers, mm-gold = 1 when the word is complete). Nothing is sent anywhere. */
(()=>{
const W='MYCELIA',K='mm-spores',G='mm-gold',L=(document.documentElement.lang||'en').slice(0,2)==='es'?'es':'en';
const T={en:{s:'Spore',of:'of',whole:'The thread is whole.',clip:'hidden clip'},es:{s:'Espora',of:'de',whole:'El hilo está completo.',clip:'clip oculto'}}[L];
const rd=k=>{try{return localStorage.getItem(k)}catch(e){return null}},wr=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let F=[];try{F=JSON.parse(rd(K)||'[]').filter(n=>Number.isInteger(n)&&n>=0&&n<7)}catch(e){}
const gold=()=>rd(G)==='1',prog=()=>W.split('').map((c,i)=>F.includes(i)?c:'_').join('\u00a0');
const st=document.createElement('style');st.textContent=`.spore{display:inline-block;width:11px;height:11px;margin:0 6px;border-radius:50%;vertical-align:middle;cursor:pointer;background:radial-gradient(circle,rgb(var(--light)/.9) 0,rgb(var(--accent)/.5) 55%,transparent 72%);opacity:.45;animation:spk 3.2s ease-in-out infinite;transition:transform .3s}.spore:hover{transform:scale(1.6)}.spore.got{opacity:.95;background:radial-gradient(circle,#ffe9ad 0,#f0a30a 55%,transparent 72%);animation:none}@keyframes spk{0%,100%{opacity:.2}50%{opacity:.7}}#mmt{position:fixed;left:50%;width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;bottom:7vh;transform:translate(-50%,10px);background:rgb(var(--c)/.95);border:1px solid #f0a30a;color:#ffe9ad;font:600 .9rem 'Chakra Petch',Arial;letter-spacing:.1em;padding:10px 18px;border-radius:12px;opacity:0;transition:opacity .4s,transform .4s;z-index:50;text-align:center;pointer-events:none}#mmt.on{opacity:1;transform:translate(-50%,0)}#mmt a{color:#ffd37a;pointer-events:auto}#mmf{position:fixed;inset:0;background:radial-gradient(circle,#ffd37a,#f0a30a 40%,transparent 70%);opacity:0;pointer-events:none;z-index:60}#mmf.on{animation:mmfl 2.4s ease-out}@keyframes mmfl{0%{opacity:0}20%{opacity:.85}100%{opacity:0}}html[data-gold] .orb{background:radial-gradient(circle,#ffe9ad 0,#f0a30a 45%,transparent 72%)!important}html[data-gold] #pw{color:#ffd37a!important}#mmp{text-align:center;margin:10px auto 0;font:600 .8rem 'Chakra Petch',Arial;letter-spacing:.3em;color:rgb(var(--muted))}#mmp a{color:#ffd37a;letter-spacing:.1em;text-decoration:none}@media (prefers-reduced-motion:reduce){.spore{animation:none}#mmf.on{animation:none}}`;
document.head.appendChild(st);
const tt=document.createElement('div');tt.id='mmt';tt.setAttribute('role','status');const fl=document.createElement('div');fl.id='mmf';document.body.append(tt,fl);
let tm;const show=(h,ms=3800)=>{tt.innerHTML=h;tt.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>tt.classList.remove('on'),ms)};
const link=()=>L==='es'?'/es/spores/':'/spores/';
function foot(){const f=document.querySelector('footer');if(!f||(!F.length&&!gold()))return;let p=document.getElementById('mmp');if(!p){p=document.createElement('div');p.id='mmp';f.insertAdjacentElement('afterend',p)}
 p.innerHTML=prog()+(gold()?' · <a href="'+link()+'">'+T.clip+'</a>':'')}
function paint(){document.querySelectorAll('.spore').forEach(e=>e.classList.toggle('got',F.includes(+e.dataset.i)));if(gold())document.documentElement.dataset.gold='1';foot()}
function done(){wr(G,'1');fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on');paint();show(T.whole+' · <a href="'+link()+'">'+T.clip+'</a>',9000)}
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('.spore');if(!el)return;e.preventDefault();e.stopPropagation();
 const i=+el.dataset.i;if(!F.includes(i)){F.push(i);wr(K,JSON.stringify(F))}paint();
 if(F.length>=7&&!gold())done();else show(T.s+' '+F.length+' '+T.of+' 7 · '+prog())},true);
if(F.length>=7&&!gold())wr(G,'1');
window.MMspores={all(){F=[0,1,2,3,4,5,6];wr(K,JSON.stringify(F));wr(G,'1');paint()}};
paint();
})();
