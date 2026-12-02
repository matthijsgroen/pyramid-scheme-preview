const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/WebMode-B--b2u69.js","assets/rolldown-runtime-pP25SEvz.js","assets/DeveloperButton-Dt-Yoab2.js","assets/jsx-runtime-dC67yryO.js","assets/index-DURl2gEq.js","assets/preload-helper-DrJl6_ZT.js","assets/mosaicPieces.generated-D-LIml1X.js","assets/index-DVTskbgB.css","assets/roomEditorUrl-DO1epCOk.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-pP25SEvz.js";import{a as t,n,t as r}from"./DeveloperButton-Dt-Yoab2.js";import{$n as i,$r as a,Bn as o,Dr as s,Fa as c,In as l,Jr as u,Kr as d,Ln as f,Mn as p,Nr as m,Or as h,Qr as g,Rn as _,Xr as v,Yr as y,Zn as b,Zs as x,_ as S,_r as C,ai as w,ar as T,br as E,ci as D,ei as O,er as k,i as A,ii as j,ir as M,kr as N,li as P,n as F,ni as I,nr as L,oi as R,qn as z,qr as B,r as ee,ri as te,rr as ne,si as re,t as ie,ta as ae,ti as V,tr as oe,ui as se,vn as ce,vr as le,yr as ue,zr as de}from"./preload-helper-DrJl6_ZT.js";import{C as fe,S as pe,_ as me,b as he,c as ge,d as _e,f as ve,g as ye,h as be,l as xe,m as Se,p as Ce,u as we,x as Te,y as Ee}from"./index-DURl2gEq.js";import{t as De}from"./jsx-runtime-dC67yryO.js";import{c as Oe,d as ke,i as Ae,l as je,r as Me,t as Ne,u as Pe}from"./roomEditorUrl-DO1epCOk.js";var H=e(t(),1),Fe=`THE BASIS
  in -- hall                    a lock is regions joined by corridors; in and out are the way in and the way out
  in -- hall -- out             one line may chain regions, a corridor between each two

IN A CORRIDOR (obstacles: between the dashes, or in place of them)
  in -[S1]- hall                gate: open while S1 is in its second state
  in -[S1:a]- hall              gate: open while S1 is in state a
  in -[A+B]- hall               every owner   ·   -[A|B]- any owner
  hall >> in   in << hall       a drop, one-way along the arrow, taken only with empty hands
  in -[unladen]- hall           a narrow passage, only with empty hands; never on a corridor with a drop
  in -[p1]- hall   in -[p1:empty]- hall    open while a stone rests on p1, or while none does
  in -&> hall                   the nest spot: another lock may be spliced in here, its in at in, its out at hall;
                                one per lock, a plain corridor where nothing nests, ignored beside other items
  in -[Y]- >> hall              one corridor, its items in order from the left region, apart by spaces
  in -[A]--- hall   in ---[A]- hall   aligned left: right after what stands left of it; aligned right: right before
  in --[A]-- hall               centred: room for puzzles either side   ·   -[A]- free: the carve decides
  in -[Y]- hall   hall >> in    two lines on one pair: two corridors side by side

IN A REGION (items: placed @region)
  S1 toggle @s1                 two states a b, back and forth, starts at a
  sluice toggle @hall dry wet   the same, its states named
  T1 activator @hall            off then on, for good: a floor key, or a prize; water and sand never touch it
  T torch @hall   T torch @hall lit   off until lit, or lit from the start; water or sand over its region
                                puts it out, and it can be lit again
  Y fork @in                    a fork puzzle: the gates naming it are its ways
  P sequence hall vault [reset hall-vault]   steps in order; -[P]- opens when done and resets it; reset names the corridor when P opens several
  P procession hall vault [reset hall-vault]   a sequence whose door is a procession board: a tile unlocks its bar;
                                solve the board, then walk the order it shows
  p1 plate @hall   p2 plate @hall stone   a plate, empty or with a stone on it; any stone presses any plate
  P pipe @hall @vault [stone]   a stone pipe: post a stone at one hole, it lies in the other; one stone in it at a time
  hall -[sluice:wet]            region gate: hall impassable unless sluice is wet
  hall *   s2 $   spare ?   corridor -     takes puzzles, a reward, anything, nothing

FROM OFF THE FLOOR
  A outside                     an outside input: held from elsewhere, never worked here; it only arrives, at any time
  in -[A]- hall   hall -[A]     open once A is held; named bare, never A:state; at most three inputs to a lock

COMMENTS
  // comment                    ignored to the end of the line; a lock's file opens with // designed by: name
`,Ie=()=>{let e=[];for(let t of Fe.split(`
`)){if(t.trim()===``)continue;if(!t.startsWith(` `)){e.push({heading:t,rows:[]});continue}let{rows:n}=e[e.length-1];if(/^ {20,}\S/.test(t)){n[n.length-1].meaning+=` ${t.trim()}`;continue}let r=t.trim(),i=[...r.matchAll(/ {3,}/g)].filter(e=>r[e.index+e[0].length]!==`·`&&r[e.index-1]!==`·`).at(-1);n.push(i?{syntax:r.slice(0,i.index),meaning:r.slice(i.index+i[0].length)}:{syntax:r,meaning:``})}return e},Le=`// designed by: you
in -- hall
hall -[H]- out
hall -- side
H toggle @side
side ?
`,Re=/^\w+$/,ze={toggle:[`a`,`b`],activator:[`off`,`on`]},Be={"*":`puzzles`,$:`reward`,"?":`free`,"-":`nothing`},Ve=/(-+)\[([^\]]*)\](-+)|-&>|-&-|<&-|>>|<<|-+|\w+|-*\[([^\]]*)\]-*|\S/y,He=/(?:^|[\s<>])(\w+(?:-\w+)+)(?=[\s<>]|$)/,Ue=/\[([^\]]*)\]-*\[([^\]]*)\]/,We=`an item is -[…]-, >>, << or -&>`,Ge=e=>e.kind===`gate`?`-[${e.condition}]-`:e.kind===`drop`?e.arrow:`-&>`,Ke=(e,t)=>e===t?e===1?void 0:`center`:e<t?`left`:`right`,qe=(e,t)=>{let n=e.match(He);n&&t(`cannot read a region called "${n[1]}"`);let r=e.match(/\[\s*\[([^\]]*)\]\s*\]/);r&&t(`a gate holds its owners in single brackets: write -[${r[1]}]-`);for(let[n]of e.matchAll(/\S*&>\S*/g)){let e=n.replace(/^\w+/,``).replace(/\w+$/,``);e!==`-&>`&&t(`cannot read "${e}" on a corridor: ${We}; items stand apart`)}let i=e.match(Ue);i&&t(`items on a corridor stand apart: write -[${i[1]}]- -[${i[2]}]-`);let a=[],o=!0;for(let n=0;n<e.length;){if(/\s/.test(e[n])){o=!0,n++;continue}Ve.lastIndex=n;let r=Ve.exec(e);n=Ve.lastIndex;let i=r[0];(i===`-&-`||i===`<&-`)&&t(`a nest spot is written a -&> b, from the nested lock's in to its out`),r[4]!==void 0&&t(`a gate stands between dashes: write -[${r[4]}]-`);let s=r[1]===void 0?i===`>>`||i===`<<`?{spaced:o,text:i,kind:`item`,item:{kind:`drop`,arrow:i}}:i===`-&>`?{spaced:o,text:i,kind:`item`,item:{kind:`nest`}}:/^-+$/.test(i)?{spaced:o,text:i,kind:`dashes`,count:i.length}:/^\w+$/.test(i)?{spaced:o,text:i,kind:`region`,name:i}:void 0:{spaced:o,text:i,kind:`item`,item:{kind:`gate`,condition:r[2],left:r[1].length,right:r[3].length}};s||t(`cannot read "${e}"`),a.push(s),o=!1}a.forEach((e,n)=>{if(e.kind!==`item`||e.item.kind!==`drop`)return;let[r,i]=[n,n];for(;r>0&&!a[r].spaced&&a[r-1].kind===`dashes`;)r--;for(;i+1<a.length&&!a[i+1].spaced&&a[i+1].kind===`dashes`;)i++;(r<n||i>n)&&t(`cannot read "${a.slice(r,i+1).map(e=>e.text).join(``)}" on a corridor: ${We}`)});let s=[],c=[],l=[],u=[];return a.forEach((n,r)=>{if(n.kind===`region`){s.length>0&&(l.length===0&&u.length===0&&t(`cannot read "${e}"`),u.length>0&&(l.length>0||u.length>1||u[0]!==2)&&t(`-- is a bare corridor, exactly two dashes, and carries no items`),c.push(l)),s.push(n.name),l=[],u=[];return}s.length===0&&t(`a line starts and ends with a region`);let i=a[r-1];n.kind===`item`&&i.kind===`item`&&!n.spaced&&t(`items on a corridor stand apart: write ${Ge(i.item)} ${Ge(n.item)}`),n.kind===`item`?l.push(n.item):u.push(n.count)}),(l.length>0||u.length>0)&&t(`a line starts and ends with a region`),s.length<2&&t(`cannot read "${e}"`),{regions:s,corridors:c}},Je=(e,t=`lock`)=>{let n=(e,t)=>{throw Error(`line ${e}: ${t}`)},r=e.split(`
`).map((e,t)=>({n:t+1,line:e.replace(/\/\/.*/,``).trim()})).filter(({line:e})=>e!==``),i=new Map,o=[],s=[],l={},u={},d={},f=new Map,p=[],m=new Map,h=new Map,g=[],_=new Map,v=e=>{let t=e;for(let n=2;Object.hasOwn(l,t)||Object.hasOwn(d,t);n++)t=`${e}#${n}`;return t},y=(e,t)=>(Re.test(t)||n(e,`cannot read a region called "${t}"`),i.has(t)||i.set(t,t===`in`?`puzzles`:`nothing`),t),b=(e,t)=>{t.includes(`+`)&&t.includes(`|`)&&n(e,`-[${t}]- mixes + and |`);let r=t.split(/[+|]/).map(t=>{let r=t.trim().match(/^(\w+)(?::(\w+))?$/)??n(e,`cannot read owner "${t.trim()}"`);return{owner:r[1],state:r[2]}}),i=r.map(e=>e.owner),a=i.find((e,t)=>i.indexOf(e)!==t);return a&&n(e,`-[${t}]- names ${a} twice`),{list:r,owners:i,mode:t.includes(`|`)?`any`:void 0}},x=(e,t,r,i)=>{t===r&&n(e,`a join leads from ${t} to ${r}`),i.filter(e=>e.kind===`drop`).length>1&&n(e,`a corridor falls once: put a region between two drops`),i.some(e=>e.kind===`nest`)&&s.push({from:t,to:r,n:e});let a={},c=i.flatMap(n=>{if(n.kind===`nest`)return[];if(n.kind===`drop`){let[e,i]=n.arrow===`>>`?[t,r]:[r,t],a=v(`${e}>${i}`);return d[a]={from:e,to:i},[a]}let{list:i,owners:o,mode:s}=b(e,n.condition),c=v(`${t}-${r}`);l[c]={from:t,to:r,owners:o,...s?{mode:s}:{}},u[c]={n:e,list:i};let f=Ke(n.left,n.right);return f&&(a[c]=f),[c]});o.push({between:[t,r],barriers:c,align:a,n:e})},S=e=>f.has(e)||m.has(e)||_.has(e)||g.some(t=>t.id===e),C=(e,t,r)=>{S(t)&&n(e,`${t} is placed twice`),f.set(t,r)};for(let{n:e,line:t}of r){let r;if(r=t.match(/^(\w+)\s+torch\s+@(\w+)((?:\s+\w+)*)$/)){let t=r[3].trim().split(/\s+/).filter(Boolean);(t.length>1||t.length===1&&t[0]!==`lit`)&&n(e,`a torch is off or lit at the start: write ${r[1]} torch @${r[2]} lit`),C(e,r[1],{control:`flame`,in:r[2],states:se,lit:t.length===1,n:e})}else if(r=t.match(/^(\w+)\s+(toggle|activator)\s+@(\w+)((?:\s+\w+)*)$/)){let t=r[2],i=r[4].trim().split(/\s+/).filter(Boolean);i.length!==0&&i.length!==2&&n(e,`a ${t} has two states, not ${i.length}`);let a=i.length>0?i:ze[t];a[0]===a[1]&&n(e,`${r[1]} names one state twice`),C(e,r[1],{control:t,in:r[3],states:a,n:e})}else if(r=t.match(/^(\w+)\s+fork\s+@(\w+)(.*)$/))r[3].trim()!==``&&n(e,`a fork's states are its ways; write ${r[1]} fork @${r[2]}`),C(e,r[1],{control:`fork-switch`,in:r[2],n:e});else if(r=t.match(/^(\w+)\s+(sequence|procession)\s+(\w+(?:\s+\w+)*?)(?:\s+reset\s+(\S+))?$/)){let t=r[2]===c;C(e,r[1],{control:`sequence`,steps:r[3].trim().split(/\s+/),resetAt:r[4],procession:t,n:e})}else if(r=t.match(/^(\w+)\s+plate\s+@(\w+)(\s+stone)?$/))S(r[1])&&n(e,`${r[1]} is placed twice`),m.set(r[1],{in:r[2],stone:r[3]!==void 0,n:e});else if(r=t.match(/^(\w+)\s+pipe\s+@(\w+)(\s+stone)?\s+@(\w+)(\s+stone)?$/))S(r[1])&&n(e,`${r[1]} is placed twice`),r[3]&&r[5]&&n(e,`a pipe holds one stone at a time: write stone after one hole of ${r[1]}`),g.push({id:r[1],ends:[r[2],r[4]],stone:r[3]?r[2]:r[5]?r[4]:void 0,n:e});else if(r=t.match(/^(\w+)\s+outside$/))S(r[1])&&n(e,`${r[1]} is placed twice`),_.set(r[1],e);else if(/^\w+\s+pipe\b/.test(t))n(e,`a pipe joins two regions: P pipe @hall @vault, stone after the hole holding one`);else if(/^\w+\s+stone\b/.test(t))n(e,`a stone is written on the plate it rests on: p plate @hall stone`);else if(r=t.match(/^(\w+)\s+([$*?-])$/))p.push({region:r[1],appetite:Be[r[2]],n:e});else if(r=t.match(/^(\w+)\s+-\[([^\]]*)\]$/)){let{list:t,owners:n,mode:i}=b(e,r[2]),a=v(`${r[1]}:barred`);l[a]={region:r[1],owners:n,...i?{mode:i}:{}},u[a]={n:e,list:t}}else{let{regions:r,corridors:i}=qe(t,t=>n(e,t));i.forEach((t,n)=>x(e,y(e,r[n]),y(e,r[n+1]),t))}}for(let e of[`in`,`out`])if(!i.has(e))throw Error(`the lock never reaches ${e}`);let T=[];for(let{region:e,appetite:t,n:r}of p)i.has(e)||n(r,`no corridor reaches ${e}`),i.set(e,t);let E=g[0];for(let e of g.slice(1))T.push(`line ${e.n}: pipesRepeated: a lock has one pipe, and ${E.id} is one already`);let D=[...m.values()].filter(e=>e.stone).length+(E?.stone===void 0?0:1),k=new Map,A=new Set;for(let[e,t]of Object.entries(l)){let{n:r,list:a}=u[e];`region`in t&&(i.has(t.region)||n(r,`no corridor reaches ${t.region}`),(t.region===`in`||t.region===`out`)&&n(r,`the region holding ${t.region} cannot be barred`));for(let{owner:i,state:s}of a){if(O.includes(i)){D===0&&n(r,`${i} asks about stones, and the lock has none`);continue}if(_.has(i)){s!==void 0&&T.push(`line ${r}: outsideState: an outside input is named bare, and ${e} names ${i}:${s}`);continue}if(E?.id===i){T.push(`line ${r}: pipeOwnsGate: a pipe opens nothing, and ${e} names ${i}`),A.add(i);continue}if(m.has(i)){`region`in t&&m.get(i).in===t.region&&n(r,`${i} stands in ${t.region}, which it would bar`);let a=s??`weighted`;a!==`weighted`&&a!==`empty`&&n(r,`plate ${i} has no state ${a}`);let o=h.get(i)??{weighted:[],empty:[]};o[a].push(e),h.set(i,o);continue}let a=f.get(i);if(!a){A.add(i);continue}if(`region`in t&&`in`in a&&a.in===t.region&&n(r,`${i} stands in ${t.region}, which it would bar`),a.control===`fork-switch`){s&&n(r,`a fork's way is the gate itself: write -[${i}]-`);let t=o.find(t=>t.barriers.includes(e));t&&(t.between[0]===a.in?t.barriers[0]===e:t.between[1]===a.in&&t.barriers.at(-1)===e)||n(r,`fork ${i}'s gate must be the first thing on a join leaving ${a.in}`);continue}let c=s??(a.control===`sequence`?`done`:a.states[1]);(a.control===`sequence`?[`done`]:a.states).includes(c)||n(r,`${i} has no state ${c}`);let l=k.get(i)??{};(l[c]??=[]).push(e),k.set(i,l)}}for(let[,e]of m)i.has(e.in)||n(e.n,`no corridor reaches ${e.in}`);if(E){for(let e of E.ends)i.has(e)||n(E.n,`no corridor reaches ${e}`);E.ends[0]===E.ends[1]&&T.push(`line ${E.n}: pipeInOneRegion: ${E.id}'s holes are both in ${E.ends[0]}`),D===0&&T.push(`line ${E.n}: pipeWithoutStones: ${E.id} carries stones, and the lock has none`)}for(let[e,t]of Object.entries(l)){let r=t.owners.filter(t=>h.get(t)?.weighted.includes(e)).length,i=t.mode===`any`?Math.min(r,1):r;i>D&&n(u[e].n,`${e} needs stones on ${i} plates, the lock has ${D}`)}let j=E?{[E.id]:{ends:E.ends,...E.stone===void 0?{}:{stone:E.stone}}}:{},M=m.size>0||E?{plates:Object.fromEntries([...m].map(([e,t])=>[e,{in:t.in,stone:t.stone,opens:h.get(e)??{weighted:[],empty:[]}}])),...E?{pipes:j}:{}}:void 0,N={};for(let[e,t]of f){for(let e of t.control===`sequence`?t.steps:[t.in])i.has(e)||n(t.n,`no corridor reaches ${e}`);Object.values(l).some(t=>t.owners.includes(e))||T.push(`line ${t.n}: ${e} owns no gate`);let r=k.get(e)??{};if(t.control===`fork-switch`)N[e]={control:`fork-switch`,in:t.in};else if(t.control===`sequence`){let i=(r.done??[]).filter(e=>`from`in l[e]),a;if(t.resetAt===void 0)i.length!==1&&n(t.n,`${e} opens ${i.length===0?`no corridor gate`:`several gates`}: write reset a-b`),a=i[0];else{let r=l[t.resetAt];(!r||`region`in r)&&n(t.n,`reset ${t.resetAt} names no gate between two regions`);let o=Object.keys(l).filter(e=>e===t.resetAt||e.startsWith(`${t.resetAt}#`));a=t.resetAt,o.length>1&&(a=o.find(e=>i.includes(e))??n(t.n,`reset ${t.resetAt}: the corridor carries several gates; ${e} opens none of them`))}N[e]={control:`sequence`,steps:t.steps.map(e=>({in:e})),resetAt:a,opens:r,...t.procession?{procession:!0}:{}}}else if(t.control===`flame`)N[e]={control:`flame`,in:t.in,starts:t.lit?`on`:`off`,opens:{off:r.off??[],on:r.on??[]}};else{let[n,i]=t.states;N[e]={control:t.control,in:t.in,starts:n,opens:{[n]:r[n]??[],[i]:r[i]??[]}}}}for(let[e,t]of _)Object.values(l).some(t=>t.owners.includes(e))||T.push(`line ${t}: ${e} owns no gate`);for(let[e,t]of[..._].slice(3))T.push(`line ${t}: outsideTooMany: a lock carries at most 3 outside inputs, and ${e} is one more`);let F=o.map(e=>e.barriers.length>0?{between:e.between,barriers:e.barriers,...Object.keys(e.align).length>0?{align:e.align}:{}}:e.between),I={name:t,regions:Object.fromEntries([...i].map(([e,t])=>[e,{takes:t}])),connections:F,gates:l,...Object.keys(d).length>0?{oneWays:d}:{},mechanics:N,...M?{weights:M}:{},in:`in`,out:`out`,...s.length>0?{nestSpot:{from:s[0].from,to:s[0].to}}:{},..._.size>0?{inputs:[..._.keys()]}:{}};if(M){let{opens:e}=a(I);for(let[t,r]of Object.entries(l))r.owners.some(e=>w(I,e))&&!Object.values(e).some(e=>e.includes(t))&&n(u[t].n,`gate ${t}: its stones never open it`)}for(let e of P(I))T.push(`line ${u[e.barrier].n}: ${e.type===`unladenOnDrop`?`a drop already takes empty hands`:`unladen stands alone, as a narrow passage`}`);for(let e of s.slice(1))T.push(`line ${e.n}: nestSpotsRepeated: a lock has one nest spot, and ${s[0].from} -&> ${s[0].to} is one already`);let L=new Set(Object.values(l).flatMap(e=>`region`in e?[e.region]:[]));for(let[e,t]of f)t.control===`activator`&&`in`in t&&L.has(t.in)&&T.push(`line ${t.n}: activatorUnderBarrier: ${e} stands in ${t.in}, which water or sand covers; write it as a torch`);let R=s[0];return R&&o.filter(e=>[R.from,R.to].every(t=>e.between.includes(t))).length>1&&T.push(`line ${R.n}: nestSpotShared: ${R.from} and ${R.to} have another connection, and a nest spot is a corridor of its own`),{lock:I,drafts:[...A],refused:T}},U=null,Ye=class extends Error{},Xe=(e,t)=>{let n=e.lockNesting??[],r=new Set(n.map(e=>e.instance)),i=new Map(n.map(e=>[e.instance,e.host])),a=new Map,s=(e,t)=>{let n=t!==void 0&&r.has(t)?t:U;for(let o=e;o!==void 0&&o!==t&&r.has(o);o=i.get(o))a.has(o)||a.set(o,n)},{of:c}=o(e),l=new Map;e.cells.forEach((e,t)=>e.forEach((e,n)=>{let r=c.get(`${t},${n}`);r===void 0||e.type!==`room`&&e.type!==`corridor`||e.region===void 0||l.set(r,(l.get(r)??new Set).add(e.region))}));let u=[];for(let{instance:e,stones:t}of n)t?.case===`shared`||t?.case===`passThrough`&&t.oneWays?(s(e,t.pool),u.push(t.pool)):t?.case===`contained`&&s(e,void 0);if((t.emptyHands??[]).length>0)for(let{instance:e,regions:r}of n){let n=new Set(r),i=e=>[...l.get(e)??[]].some(e=>n.has(e));(t.oneWays??[]).some(({from:e,to:t})=>i(e)||i(t))&&s(e,void 0)}let d=e=>{let t=e;for(;t!==U&&a.has(t);)t=a.get(t);return t},f=new Map;for(let e of[...u,...a.keys()]){let t=r.has(e)?d(e):U,n=f.get(t)??[];n.includes(e)||f.set(t,[...n,e])}let p=new Map(n.flatMap(e=>e.regions.map(t=>[t,d(e.instance)]))),m=new Map(n.map(e=>[e.instance,r.has(e.host)?d(e.host):U])),h=e=>e.startsWith(`door `),g=(e,t)=>{if(e.size>1)throw new Ye(`${t} belongs to more than one lock`);return[...e][0]},_=new Map;for(let e of t.regions)_.set(e,g(new Set([...l.get(e)??[]].map(e=>p.get(e)??U)),e)??U);let v=new Map;for(let[e,n]of Object.entries(t.mechanisms))v.set(e,g(new Set([...n.transitions,...n.entries??[]].map(e=>_.get(e.at))),e));let y=e=>g(new Set(Object.values(t.gates).filter(t=>t.from===e||t.to===e).flatMap(e=>e.owners.map(e=>v.get(e))).filter(e=>e!==void 0)),e);for(let e of t.regions)h(e)&&_.set(e,y(e)??_.get(e));let b=new Map;for(let[e,n]of Object.entries(t.gates))b.set(e,g(new Set(n.owners.flatMap(e=>v.has(e)?[v.get(e)]:[]).filter(e=>e!==void 0)),e)??_.get(h(n.to)?n.to:n.from));for(let{mechanism:e}of t.arrivals??[])g(new Set(Object.entries(t.gates).filter(([,t])=>t.owners.includes(e)).map(([e])=>b.get(e))),e);return{lock:t,regionOwner:_,gateOwner:b,mechanismOwner:v,portOf:e=>{let n=t.regions.filter(t=>!h(t)&&!t.startsWith(`tile `)&&l.get(t)?.has(e));if(n.length!==1)throw new Ye(`${e} is not one region of the floor`);return n[0]},within:(e,t)=>{for(let n=e;n!==void 0;n=n===U?void 0:m.get(n))if(n===t)return!0;return!1},fusedInto:a,pools:f}},Ze=(e,t,n)=>{let{lock:r}=e,i=new Set(r.regions.filter(n=>e.within(e.regionOwner.get(n),t))),a={},o=[];for(let[n,i]of Object.entries(r.gates)){let r=e.gateOwner.get(n);e.within(r,t)&&(r===t?a[n]=i:o.push({a:i.from,b:i.to}))}let s=new Set(Object.values(a).flatMap(e=>e.owners)),c=Object.fromEntries(Object.entries(r.mechanisms).filter(([n])=>e.mechanismOwner.get(n)===void 0?s.has(n):e.mechanismOwner.get(n)===t)),l=new Set(i);for(let e of Object.values(a))l.add(e.from).add(e.to);let u=t===U?void 0:n?.find(e=>e.instance===t),d=u?e.portOf(u.in):void 0,f=(r.emptyHands??[]).filter(({mechanism:e})=>Object.hasOwn(c,e)),p=(r.torches??[]).filter(({mechanism:e})=>Object.hasOwn(c,e)).map(({mechanism:e,coveredBy:t})=>({mechanism:e,coveredBy:t.filter(e=>Object.hasOwn(a,e))})),m=(r.crossings??[]).filter(e=>l.has(e)),h=(r.arrivals??[]).filter(({mechanism:e})=>Object.hasOwn(c,e));return{regions:r.regions.filter(e=>l.has(e)),gates:a,mechanisms:c,oneWays:(r.oneWays??[]).filter(({from:e,to:t})=>i.has(e)&&i.has(t)),passages:[...(r.passages??[]).filter(({a:e,b:t})=>i.has(e)&&i.has(t)),...o],...f.length>0?{emptyHands:f}:{},...p.length>0?{torches:p}:{},...m.length>0?{crossings:m}:{},...h.length>0?{arrivals:h}:{},in:d??r.in,out:d??r.out}},Qe=(e,t,n,r,i)=>{let a=k(n);if(a)return{failure:{type:`entangled`,problem:a}};let o=new Set(e.lock.regions.filter(n=>e.within(e.regionOwner.get(n),t))),s=new Set([n.in]),c=(e,t)=>{o.has(e)!==o.has(t)&&s.add(o.has(e)?e:t)};for(let[n,r]of Object.entries(e.lock.gates))if(e.within(e.gateOwner.get(n),t))for(let e of[r.from,r.to])o.has(e)||s.add(e);else c(r.from,r.to);for(let{a:t,b:n}of e.lock.passages??[])c(t,n);for(let{from:t,to:n}of e.lock.oneWays??[])c(t,n);let l=M(n,r,i);if(l===`tooLarge`)return{failure:{type:`tooLarge`}};let{order:u,edges:d}=l,f=new Map,p=(e,t)=>f.set(e,[...f.get(e)??[],t]);for(let e of Object.values(n.gates))p(e.from,e.to),p(e.to,e.from);for(let{a:e,b:t}of n.passages??[])p(e,t),p(t,e);for(let{from:e,to:t}of n.oneWays??[])p(e,t);let m=e=>{let t=new Set([e]),n=[e];for(let e=0;e<n.length;e++)for(let r of f.get(n[e])??[])t.has(r)||(t.add(r),n.push(r));return t},h=u.map(()=>[]);d.forEach((e,t)=>e.forEach(e=>h[e].push(t)));let g=new Map;for(let e of s){let t=new Set,n=[];u.forEach((r,i)=>{r.region===e&&(t.add(i),n.push(i))});for(let e=0;e<n.length;e++)for(let r of h[n[e]])t.has(r)||(t.add(r),n.push(r));g.set(e,t)}let _=new Map;for(let e=0;e<u.length;e++){let t=u[e].region,n=_.get(t)??m(t);_.set(t,n);for(let t of s)if(n.has(t)&&!g.get(t).has(e))return{failure:{type:`notFree`,at:u[e],cannotReach:t}}}let v=L(n,u,h);return v?{failure:{type:`regionLost`,...v}}:{states:u.length}},$e=(e,t,n,r)=>{let i=Xe(e,t),a={},o=[],s=(e,t)=>{let n=i.pools.get(e);return n?{type:`pooled`,instances:n,failure:t}:t};for(let{instance:t}of e.lockNesting??[]){if(i.fusedInto.has(t))continue;let c=Ze(i,t,e.lockNesting),l=Qe(i,t,c,n,r);if(`failure`in l)return{ok:!1,failure:{type:`nested`,instance:t,failure:s(t,l.failure)}};a[t]=l.states,o.push({instance:t,spec:c})}return o.push({instance:void 0,spec:Ze(i,U,e.lockNesting)}),{ok:!0,levels:o,counts:a,pooled:s}},et=(e,t,n,r)=>{try{return $e(e,t,n,r)}catch(e){if(e instanceof Ye)return{ok:!1,failure:{type:`entangled`,problem:e.message}};throw e}},tt=(e,t)=>{let n=e.mechanisms[t];return n.transitions.length===0&&(n.entries??[]).length===0&&!(e.arrivals??[]).some(e=>e.mechanism===t)},nt=(e,t=i,n={})=>{let r=new Set(e.outsideLocks),a={...e,mechanisms:Object.fromEntries(Object.entries(e.mechanisms).map(([t,n])=>[t,tt(e,t)?{...n,opens:Object.fromEntries(n.states.map(e=>[e,(n.opens[e]??[]).filter(e=>r.has(e))]))}:n]))},o=M(a,t,n);if(o===`tooLarge`)return;let s=new Set(o.order.map(e=>e.region));return Object.keys(e.mechanisms).sort().find(t=>{let n=e.mechanisms[t],r=[...n.transitions,...n.entries??[]].map(e=>e.at);return r.length>0&&!r.some(e=>s.has(e))})},rt=(e,{maxStates:t=i,arriving:n,reentry:r=!1}={})=>{let a=_(e,{arriving:n});if(!a)return;if(!e.lockNesting||e.lockNesting.length===0){let e=T(a,t,{reentry:r});if(!e.sound)return e;let n=nt(a,t,{reentry:r});return n?{sound:!1,failure:{type:`leansOffFloor`,mechanism:n}}:e}let o=et(e,a,t,{reentry:r});if(!o.ok)return{sound:!1,failure:o.failure};let s=T(o.levels[o.levels.length-1].spec,t,{reentry:r});if(!s.sound)return{sound:!1,failure:o.pooled(U,s.failure)};for(let{instance:e,spec:n}of o.levels){let i=nt(n,t,{reentry:r});if(!i)continue;let a={type:`leansOffFloor`,mechanism:i};return{sound:!1,failure:e===void 0?o.pooled(U,a):{type:`nested`,instance:e,failure:a}}}return{sound:!0,states:s.states,nested:o.counts}},W=ae[0].id,it={toggle:[`handle`],activator:[`torch`],flame:[`torch`],sequence:[`pressure-plate`],"fork-switch":[`lightbeamSwitch`],"one-way":[`zipline`],"region-barrier":[`water`,`sand`],weights:[`stonePlate`],pipe:[`stonePipe`],unladen:[`narrowPassage`]},at=()=>Object.fromEntries(Object.entries(it).map(([e,[t]])=>[e,t])),ot=(e,t,n)=>({pathPuzzles:0,difficulty:`expert`,end:`treasure`,exitOrStaircase:`exit`,sideSections:[],locks:[{lock:I(e)},...n?[{lock:I(n),as:`inner`,inside:{instance:e.name}}]:[]],realisations:t}),st=(e,t,n=[])=>{let r=be(W,e,t,0);if(r.success)return{status:`found`,seed:t,grid:r.grid};let i=n.length>0?n:r.reasons;return t+1>=200?{status:`refused`,reasons:i}:{status:`carving`,tried:t+1,reasons:i}},G=De(),ct=e=>({journeyId:e,levelNr:1,completionCount:0,active:!0,exploredCells:{},positionKey:null,standingKey:null,interiorLevelNr:null,mechanismStates:{}}),lt=e=>({id:e,exterior:`pyramid`,difficulty:`starter`,levelCount:1,journeyLength:`short`,name:e,lengthLabel:`short`}),ut=e=>{let[t,n]=(0,H.useState)(()=>[ct(e)]);return{journeys:(0,H.useMemo)(()=>({...S({journeys:t,setJourneys:n,journeyData:[lt(e)]}),getPurchasedShopSlots:()=>new Set}),[t,e]),doc:t[0],reset:()=>n([ct(e)])}},dt=e=>{let[t,n]=(0,H.useState)(null);return(0,H.useEffect)(()=>{if(!e)return;let t,r=(i,a)=>{let o=st(e,i,a);if(o.status===`found`)return n({config:e,state:{status:`found`,seed:i,base:o.grid}});if(o.status===`refused`)return n({config:e,state:o});n({config:e,state:{status:`carving`,tried:o.tried}}),t=setTimeout(()=>r(i+1,o.reasons),0)};return t=setTimeout(()=>r(0,[]),0),()=>clearTimeout(t)},[e]),e&&t?.config===e?t.state:null},ft=({config:e,seed:t,base:n})=>{let{journeys:r,doc:i,reset:a}=ut(W),o=ee(),s=F(),c=pe(r,W),l=Te(r,W),{grid:u,explorerPos:d,openGateKeys:f,baseGrid:p,heldKeys:m}=ye(W,e,t,0,r.getExploredCells(W),i.positionKey,0,void 0,void 0,c,i.standingKey,l),h=Se({journeys:r,journeyId:W,floor:p,currentFloor:0,heldKeys:m}),g=(0,H.useMemo)(()=>new Set([...u?z(u):[],...f]),[u,f]),_=ve({journeys:h,journeyId:W,levelNr:1,currentFloor:0,difficulty:e.difficulty,grid:u,ownedKeys:g,onReward:()=>{}}),{ride:v,squeeze:y,playTraversal:b}=_e(),{onCellClick:x,prompt:S,notice:C,explorerHidden:w,waypoint:T}=ge({journeys:h,journeyId:W,siteConfig:[e],seed:t,currentFloor:0,grid:u,explorerPos:d,onEncounter:_.open,onExitReached:()=>{},playTraversal:b}),E=we(),D=xe(),O=(0,H.useMemo)(()=>u?fe(u,d):null,[u,d]),k=(0,H.useMemo)(()=>rt(n),[n]);if(!u)return(0,G.jsx)(`p`,{"data-playground-refused":``,children:`the floor does not assemble`});let j=_.family?.Component??null;return(0,G.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,G.jsxs)(`div`,{className:`flex gap-4 text-sm text-white/80`,children:[(0,G.jsx)(`button`,{type:`button`,onClick:a,children:`Start again`}),(0,G.jsxs)(`span`,{children:[`seed `,t]}),(0,G.jsx)(`span`,{children:k?k.sound?`walks sound`:`does not walk sound`:`no lock walk`}),(0,G.jsx)(`span`,{"data-playground-states":``,children:JSON.stringify(i.mechanismStates??{})})]}),(0,G.jsx)(`div`,{className:`relative h-160 w-full`,children:(0,G.jsx)(me,{grid:O??u,dressedOn:p??void 0,onCellClick:x,explorerPos:d,waypoint:T,explorerHidden:w,ride:v,squeeze:y,currentFloor:0,ownedKeys:g,mechanismStates:c,prompt:S&&{label:E(S),at:S.at,onTake:S.take},notice:C&&{label:D,at:C.at},className:`size-full`})}),_.isOpen&&j&&_.ctx&&(0,G.jsx)(A,{tileset:_.ctx.tileset,children:(0,G.jsx)(Ce,{value:_.roomKey,children:(0,G.jsx)(j,{puzzle:_.puzzle,ctx:_.ctx,progression:o,journeys:h,inventory:s,applyReward:()=>{},onSolved:_.solved,onCancel:_.cancel})})})]})},pt=({locks:e,initial:t,nest:n})=>{let r=(0,H.useMemo)(()=>Object.keys(e).sort(),[e]),[i,a]=(0,H.useState)(t&&t in e?t:r[0]),[o,s]=(0,H.useState)(at),c=(0,H.useMemo)(()=>{try{return{ok:!0,...Je(e[i],i)}}catch(e){return{ok:!1,message:e.message}}},[e,i]),l=(0,H.useMemo)(()=>{if(n)try{return{ok:!0,...Je(e[n],n)}}catch(e){return{ok:!1,message:e.message}}},[e,n]),u=(0,H.useMemo)(()=>c.ok&&(l===void 0||l.ok)?ot(c.lock,o,l?.lock):null,[c,l,o]),d=(0,H.useMemo)(()=>[...c.ok?[...c.drafts]:[],...l?.ok?[...l.drafts]:[]],[c,l]),f=[...c.ok?c.refused:[],...l?.ok?l.refused:[]],p=dt(d.length>0?null:u),m=l&&!l.ok?l.message:c.ok?f.length>0?f.join(`; `):p?.status===`refused`?JSON.stringify(p.reasons):void 0:c.message;return(0,G.jsxs)(`div`,{className:`flex h-(--screen-height) flex-col gap-2 overflow-auto bg-neutral-900 p-4 text-white`,children:[(0,G.jsxs)(`div`,{className:`flex flex-wrap gap-4 text-sm`,children:[(0,G.jsxs)(`label`,{children:[`lock`,` `,(0,G.jsx)(`select`,{value:i,onChange:e=>a(e.target.value),className:`text-black`,children:r.map(e=>(0,G.jsx)(`option`,{children:e},e))})]}),Object.entries(it).map(([e,t])=>(0,G.jsxs)(`label`,{children:[e,` `,(0,G.jsx)(`select`,{value:o[e],onChange:t=>s(n=>({...n,[e]:t.target.value})),className:`text-black`,children:t.map(e=>(0,G.jsx)(`option`,{children:e},e))})]},e))]}),d.length>0&&(0,G.jsxs)(`p`,{className:`text-xs text-amber-300`,children:[`drafts, not buildable: `,d.join(`, `)]}),p?.status===`carving`&&(0,G.jsxs)(`p`,{className:`text-xs text-white/60`,children:[`carving, `,p.tried,` seeds tried`]}),m===void 0?p?.status===`found`&&u&&(0,G.jsx)(ft,{config:u,seed:p.seed,base:p.base},`${i}|${JSON.stringify(o)}`):(0,G.jsx)(`pre`,{"data-playground-refused":``,className:`text-xs whitespace-pre-wrap text-red-300`,children:m})]})},mt=`·`,ht=`rest`,gt=`draft`,_t=e=>e.includes(`|`),K=e=>e.replace(/(\w+)\|(\w+)#[\d.]+/g,`between $1 and $2`).replaceAll(`, ${mt} at open`,``),vt=(e,t=[])=>{let{weights:n}=e,r=t=>{let n=t.filter(t=>!w(e,t));return n.length<t.length?[...n,`⚖`]:n},i=Object.keys(e.regions),o={},s=[],c=new Map,l=new Map,u=[],d=Object.entries(e.gates).filter(([,e])=>j(e)),f=new Set(e.connections.flatMap(e=>V(e))),p=Object.entries(e.oneWays??{}).flatMap(([e,{from:t,to:n}])=>f.has(e)?[]:[{between:[t,n],barriers:[e]}]);[...e.connections,...p].forEach((t,n)=>{let[a,f]=R(t),p=V(t).map(t=>({kind:Object.hasOwn(e.oneWays??{},t)?`oneWay`:`gate`,id:t})),m=(t,n)=>t.kind===`oneWay`&&e.oneWays[t.id].to===n;for(let[e,t]of d)if(j(t)){if(t.region===f){let t=p.at(-1);p.splice(t&&m(t,f)?p.length-1:p.length,0,{kind:`region`,id:e})}if(t.region===a){let t=p[0];p.splice(t&&m(t,a)?1:0,0,{kind:`region`,id:e})}}if(p.length===0){o[`${a}~${f}#${n}`]={from:a,to:f,owners:[mt]},u.push(`${a}~${f}#${n}`);return}let h=[a,...p.slice(1).map((e,t)=>`${a}|${f}#${n}.${t+1}`),f];i.push(...h.slice(1,-1)),p.forEach((t,i)=>{let[u,d]=[h[i],h[i+1]];if(t.kind===`oneWay`){s.push(e.oneWays[t.id].from===a?{from:u,to:d}:{from:d,to:u});return}let f=e.gates[t.id],p=t.kind===`region`?`${t.id}@${n}`:t.id;o[p]={from:u,to:d,owners:r(f.owners),...f.mode===`any`?{mode:`any`}:{}},c.set(t.id,[...c.get(t.id)??[],p]),t.kind===`gate`&&l.set(t.id,[u,d])})});let m=(e=[])=>e.flatMap(e=>c.get(e)??[]),h=(t,n)=>{if(n.control===`fork-switch`){let r=[ht,...Object.entries(e.gates).filter(([,e])=>!j(e)&&e.owners.includes(t)).map(([e])=>e)];return{states:r,initial:ht,opens:Object.fromEntries(r.map(e=>[e,e===ht?[]:[e]])),transitions:r.flatMap(e=>r.filter(t=>t!==e).map(t=>({from:e,to:t,at:n.in})))}}if(n.control===`sequence`){let e=n.steps.length,r=ue(e),i=C(e);return{states:r,initial:C(0),opens:Object.fromEntries(r.map(e=>[e,e===i?m(n.opens.done):[]])),transitions:(l.get(n.resetAt)??[]).flatMap(t=>le(e).map(e=>({from:e,to:C(0),at:t}))),entries:E(n.steps.map(e=>e.in)),goal:{state:i,label:`sequence ${t}`}}}if(n.control===`flame`)return{states:[`off`,`on`],initial:n.starts,opens:{off:m(n.opens.off),on:m(n.opens.on)},transitions:[{from:`off`,to:`on`,at:n.in}]};let r=Object.keys(n.opens),i=r.find(e=>e!==n.starts);return{states:r,initial:n.starts,opens:Object.fromEntries(r.map(e=>[e,m(n.opens[e])])),transitions:n.control===`toggle`?[{from:n.starts,to:i,at:n.in},{from:i,to:n.starts,at:n.in}]:[{from:n.starts,to:i,at:n.in}]}},g=Object.fromEntries(Object.entries(e.mechanics).map(([e,t])=>[e,h(e,t)])),_=[];for(let t of e.inputs??[]){let n=Object.entries(e.gates).flatMap(([e,{owners:n}])=>n.includes(t)?[e]:[]),{mechanism:r,arrival:i}=ne(t,m(n));g[t]=r,_.push(i)}for(let e of t)g[e]={states:[gt],initial:gt,opens:{[gt]:[]},transitions:[]};u.length>0&&(g[mt]={states:[`open`],initial:`open`,opens:{open:u},transitions:[]}),n&&(g[`⚖`]=yt(e,m));let v=n?[{mechanism:`⚖`,notIn:a(e).carrying}]:void 0,y=Object.entries(e.mechanics).flatMap(([e,t])=>t.control===`flame`?[{mechanism:e,coveredBy:d.flatMap(([e,n])=>j(n)&&n.region===t.in?c.get(e)??[]:[])}]:[]);return{regions:i,gates:o,mechanisms:g,oneWays:s,in:e.in,out:e.out,...v?{emptyHands:v}:{},...y.length>0?{torches:y}:{},..._.length>0?{arrivals:_}:{}}},yt=(e,t)=>{let{states:n,initial:r,moves:i,opens:o}=a(e);return{states:n,initial:r,opens:Object.fromEntries(n.map(e=>[e,t(o[e])])),transitions:i.map(t=>({from:t.from,to:t.to,at:`plate`in t?e.weights.plates[t.plate].in:g(t.hole)}))}},bt=e=>{let t=e.weights?a(e):void 0;return Object.entries(e.gates).filter(([n,r])=>{let i=r.owners.filter(t=>w(e,t)),a=[...t&&i.length>0?[t.opens[t.initial].includes(n)]:[],...r.owners.filter(e=>!i.includes(e)).map(t=>{let r=e.mechanics[t];return r!==void 0&&`starts`in r&&(r.opens[r.starts]??[]).includes(n)})];return r.mode===`any`?a.some(Boolean):a.every(Boolean)}).map(([e])=>e)},xt=e=>Object.entries(e.gates).filter(([,e])=>e.mode!==`any`&&e.owners.length>1).map(([e,{owners:t}])=>({gate:e,owners:t})),St=1,Ct=2,wt=4,Tt=8,Et={5:`│`,10:`─`,[St]:`│`,[wt]:`│`,[Tt]:`─`,[Ct]:`─`,6:`┌`,12:`┐`,3:`└`,9:`┘`,7:`├`,13:`┤`,14:`┬`,11:`┴`,15:`┼`},Dt={5:`╎`,10:`╌`,6:`╭`,12:`╮`,3:`╰`,9:`╯`},q=[{dx:0,dy:-1,out:St,back:wt,arrow:`▲`},{dx:1,dy:0,out:Ct,back:Tt,arrow:`▶`},{dx:0,dy:1,out:wt,back:St,arrow:`▼`},{dx:-1,dy:0,out:Tt,back:Ct,arrow:`◀`}],Ot=5,kt=4,At=3,jt=e=>{let t=t=>e.edges[t].token,n=t=>e.boxes[t],r=new Map;for(let[t,{from:n,to:i}]of Object.entries(e.edges))r.set(n,[...r.get(n)??[],{to:i,gate:t}]),r.set(i,[...r.get(i)??[],{to:n,gate:t}]);let i=new Map,a=new Set([e.in]),o=[e.in];for(;o.length>0;){let e=o.shift();for(let{to:t,gate:n}of r.get(e)??[])a.has(t)||(a.add(t),i.set(t,{of:e,gate:n}),o.push(t))}let s=[];for(let t=a.has(e.out)?e.out:e.in;t;t=i.get(t)?.of)s.unshift(t);let c=new Map;for(let t=!0;t;){t=!1;for(let{from:n,to:r}of e.drops)a.has(r)||c.has(r)||!(a.has(n)||c.has(n))||(c.set(r,n),t=!0)}let l=[...s,...e.regions.filter(e=>!a.has(e)&&!c.has(e))],u=new Map,d=0,f=(e,t)=>{let n=(r.get(e)??[]).map(e=>e.to).filter(t=>i.get(t)?.of===e&&!s.includes(t));n.push(...[...c].filter(([,t])=>t===e).map(([e])=>e));let a=d;n.length===0&&d++;for(let e of n)f(e,t+1);u.set(e,{col:a,level:t})};l.forEach((e,t)=>{t>0&&d===u.get(l[t-1]).col+1&&d++,f(e,0)});let p=Math.max(...[...u.values()].map(e=>e.level)),m=d,h=Array(m).fill(0);for(let t of e.regions){let{col:e}=u.get(t);h[e]=Math.max(h[e],n(t).length)}let g=Array(m).fill(kt),_=[...i].filter(([e,{of:t}])=>u.get(e).level===u.get(t).level),v=e=>5+h.slice(0,e).reduce((e,t,n)=>e+t+g[n],0),y=e=>{let{col:t}=u.get(e);return v(t)+Math.floor(h[t]/2)},b=e=>{let t=n(e).length;return{x:y(e)-Math.floor(t/2),w:t}};for(let e=!0;e;){e=!1;for(let[n,{of:r,gate:i}]of _){let[a,o]=[b(r),b(n)],[s,c]=a.x<=o.x?[a,o]:[o,a],l=t(i).length+4-(c.x-(s.x+s.w));if(l<=0)continue;let[d,f]=[u.get(r).col,u.get(n).col];g[Math.max(Math.min(d,f),Math.max(d,f)-1)]+=l,e=!0}}let x=v(m)+At+2,S=p*Ot+1+6,C=e=>At+(p-u.get(e).level)*Ot,w=Array.from({length:S},()=>Array(x).fill(void 0)),T=Array.from({length:S},()=>Array(x).fill(0)),E=Array.from({length:S},()=>Array(x).fill(0)),D=(e,t,n)=>[...n].forEach((n,r)=>w[t][e+r]=n),O=(e,t,n,r)=>{let[i,a]=[Math.sign(n-e),Math.sign(r-t)],o=q.find(e=>e.dx===i&&e.dy===a);for(let s=e,c=t;s!==n||c!==r;s+=i,c+=a)T[c][s]|=o.out,T[c+a][s+i]|=o.back},k=new Map;for(let t of e.regions){let e=n(t),r=y(t)-Math.floor(e.length/2);k.set(t,{x:r,y:C(t),w:e.length})}for(let[e,{of:n,gate:r}]of i){let[i,a,o,s]=[y(e),C(e),y(n),C(n)];if(s===a){let[i,o]=[k.get(n),k.get(e)];O(i.x+i.w,a,o.x-1,a);let s=t(r);D(Math.floor((i.x+i.w+o.x-s.length)/2),a,s);continue}let c=s-2;O(i,a+1,i,c),O(i,c,o,c),O(o,c,o,s-1),D(i,a+2,t(r))}for(let[e,{x:t,y:r}]of k)D(t,r,n(e));D(k.get(e.in).x-2,C(e.in),`→`);let A=k.get(e.out);D(A.x+A.w+1,A.y,`→`);let j=(e,t)=>e>=0&&t>=0&&e<x&&t<S&&w[t][e]===void 0&&T[t][e]===0&&E[t][e]===0,M=e=>{let{x:t,y:n,w:r}=k.get(e),i=[[t-1,n],[t+r,n]];for(let e=0;e<r;e++)i.push([t+e,n-1],[t+e,n+1]);return i.filter(([e,t])=>j(e,t))},N=[],P=(e,t)=>{let n=new Set(M(t).map(([e,t])=>`${e},${t}`)),r=M(e).map(([e,t])=>({x:e,y:t,dir:-1,cost:0})),i=new Map;for(;r.length>0;){r.sort((e,t)=>e.cost-t.cost);let e=r.shift(),t=`${e.x},${e.y},${e.dir}`;if(!((i.get(t)??1/0)<=e.cost)){if(i.set(t,e.cost),n.has(`${e.x},${e.y}`)){let t=[];for(let n=e;n;n=n.prev)t.unshift(n);return t}q.forEach((t,n)=>{let[i,a]=[e.x+t.dx,e.y+t.dy],o=e.dir!==-1&&e.dir!==n?4:0;j(i,a)&&r.push({x:i,y:a,dir:n,cost:e.cost+1+o,prev:e})})}}},F=(e,t)=>{let{x:n,y:r,w:i}=k.get(t);return q.find(t=>{let[a,o]=[e.x+t.dx,e.y+t.dy];return o===r&&a>=n&&a<n+i})},I=(e,t)=>e.forEach((n,r)=>{for(let i of[e[r-1],e[r+1]])i&&(t[n.y][n.x]|=q.find(e=>e.dx===i.x-n.x&&e.dy===i.y-n.y).out)}),L=(e,t)=>{for(let n=0;n<e.length;n++){let r=n;for(;r+1<e.length&&e[r+1].y===e[n].y;)r++;if(!(r-n+1<t.length+2))return D(Math.min(e[n].x,e[r].x)+Math.floor((Math.abs(e[r].x-e[n].x)+1-t.length)/2),e[n].y,t),!0}return!1};for(let[n,{from:r,to:a}]of Object.entries(e.edges)){if(i.get(a)?.gate===n||i.get(r)?.gate===n)continue;let o=P(r,a);if(!o){N.push(`${r} -[${t(n)}]- ${a}`);continue}I(o,T);let[s,c]=[o[0],o[o.length-1]];T[s.y][s.x]|=F(s,r).out,T[c.y][c.x]|=F(c,a).out;let l=t(n);L(o,l)||e.notes.push(`${r} -[${l}]- ${a}`)}for(let{from:t,to:n,token:r}of e.drops){let i=P(t,n);if(!i){N.push(`${t} ╌▶ ${n}`);continue}I(i,E);let[a,o]=[i[0],i[i.length-1]];i.length>1&&(E[a.y][a.x]|=F(a,t).out),w[o.y][o.x]=F(o,n).arrow,r!==void 0&&!L(i,r)&&e.notes.push(`${t} >> -[${r}]- ${n}`)}let R=w.map((e,t)=>e.map((e,n)=>e??(T[t][n]?Et[T[t][n]]:E[t][n]?Dt[E[t][n]]??`┼`:` `)).join(``).trimEnd());for(;R[0]===``;)R.shift();for(;R[R.length-1]===``;)R.pop();let z=Math.min(...R.filter(Boolean).map(e=>e.length-e.trimStart().length)),B=`■ shut at the start   □ open   ▒ region barred   ╌▶ one-way   ↺ reset   ⊙ plate   ◉ plate with a stone   ${e.pipe?`○ pipe hole   ● hole with a stone   `:``}Name:state opens it`;return[...R.map(e=>e.slice(z)),``,...e.notes,B,...N.map(e=>`no room to draw without crossing: ${e}`)].join(`
`)},Mt=(e,t)=>{let n=new Set(bt(e)),r=n=>{let r=e.gates[n],i=r=>{let i=e.mechanics[r];return t.includes(r)?`${r}?`:i?i.control===`fork-switch`||i.control===`sequence`?r:`${r}:${Object.keys(i.opens).filter(e=>i.opens[e].includes(n)).join(`/`)}`:e.weights?.plates[r]?.opens.empty.includes(n)?`${r}:empty`:r},a=Object.values(e.mechanics).some(e=>e.control===`sequence`&&e.resetAt===n)?`↺`:``;return r.owners.map(i).join(r.mode===`any`?`|`:`+`)+a},i=e=>(n.has(e)?`□`:`■`)+r(e),a={},o=[],s=[],c=D(e);e.connections.forEach((t,n)=>{let[r,s]=R(t),l=V(t),u=l.find(t=>Object.hasOwn(e.oneWays??{},t));if(!u){let e=c&&[r,s].includes(c.from)&&[r,s].includes(c.to);a[String(n)]={from:r,to:s,token:e?`&`:l.map(i).join(` `)};return}let d=l.filter(e=>e!==u);o.push({...e.oneWays[u],...d.length>0?{token:d.map(i).join(` `)}:{}})});let l=new Set(e.connections.flatMap(e=>V(e)));for(let[t,n]of Object.entries(e.oneWays??{}))l.has(t)||o.push(n);let u=Object.fromEntries(Object.keys(e.regions).map(t=>{let i=Object.entries(e.mechanics).flatMap(([e,n])=>`in`in n&&n.in===t?[e]:[]),a=Object.entries(e.mechanics).flatMap(([e,n])=>n.control===`sequence`?n.steps.flatMap((n,r)=>n.in===t?[`${e}${r+1}`]:[]):[]),o=e.weights,s=Object.entries(o?.plates??{}).flatMap(([e,n])=>n.in===t?[`${n.stone?`◉`:`⊙`}${e}`]:[]),c=Object.entries(o?.pipes??{}).flatMap(([e,n])=>n.ends.includes(t)?[`${n.stone===t?`●`:`○`}${e}`]:[]),l=Object.entries(e.gates).filter(([,e])=>j(e)&&e.region===t).map(([e])=>` ${n.has(e)?`░`:`▒`}${r(e)}`).join(``);return[t,`[${[t,...i,...a,...s,...c].join(` · `)}${l}]`]})),d=Object.keys(e.weights?.pipes??{}).length>0;return{regions:Object.keys(e.regions),edges:a,drops:o,boxes:u,notes:s,in:e.in,out:e.out,...d?{pipe:!0}:{}}},Nt=(e,t=[])=>jt(Mt(e,t)),Pt=e=>{let t=M(e);if(t===`tooLarge`)return t;let n=new Set(t.order.map(e=>e.region));return e.regions.filter(e=>!_t(e)&&!n.has(e))},Ft=e=>{let t=D(e);if(t)return[`nest spot: ${t.from} -&> ${t.to}`];let n=re(e);return e.nestSpot&&n.length>0?[`nest spot ignored: ${e.nestSpot.from} -&> ${e.nestSpot.to} also carries ${n.join(`, `)}`]:[]},It=(e,t)=>{let n=e.weights?.plates[t];if(n)return[n.in];if(w(e,t))return[];let r=e.mechanics[t];return!r||r.control===`fork-switch`?[]:r.control===`sequence`?r.steps.map(e=>e.in):[r.in]},Lt=(e,t)=>{let n=M(t);if(n===`tooLarge`)return n;let{order:r,edges:i}=n,a=new Set(bt(e)),o=new Map;for(let[n,s]of Object.entries(e.gates)){if(a.has(n)||!s.owners.some(t=>It(e,t).length>0||te(e,t)))continue;let c=new Set(s.owners.flatMap(t=>It(e,t))),l=Object.entries(t.gates).filter(([e])=>e===n||e.startsWith(`${n}@`)),u=[...new Set(l.flatMap(([,e])=>e.owners))],d=new Set(l.flatMap(([,e])=>[e.from,e.to])),f=e=>u.every(t=>r[e].config[t]===r[0].config[t]),p,m=new Set([0]),h=c.has(r[0].region)?[]:[0];for(;h.length>0&&p===void 0;){let e=h.shift();d.has(r[e].region)&&(p=r[e].region);for(let t of i[e])m.has(t)||c.has(r[t].region)||!f(t)||(m.add(t),h.push(t))}o.set(n,p)}return o},Rt=(e,t,n)=>{if(t===`tooLarge`)return[];let r=e.inputs??[],i=[...t].flatMap(([e,t])=>t===void 0?[e]:[]);if(i.length===0){let n=r.flatMap(n=>{let r=[...t].find(([t])=>e.gates[t].owners.includes(n));return r?[`${n} at ${K(r[1])}`]:[]});return[`✓ every shut door is seen before its control${n.length>0?`: ${n.join(`, `)}`:``}`]}let a=n?`✗`:`⚠`,o=t=>e.gates[t].owners.every(t=>te(e,t)),s=i.filter(e=>!o(e)),c=[...new Set(i.filter(o).map(t=>{let{owners:n,mode:r}=e.gates[t],i=n.join(r===`any`?` or `:` and `);return`${a} ${n.join(`, `)}: its door is reached only once ${i} ${n.length>1&&r!==`any`?`are`:`is`} held`}))];return[...s.length>0?[`${a} its control is reached before its door is seen: ${s.join(`, `)}`]:[],...c]},zt=e=>(e.inputs??[]).length>0?[`inputs: ${e.inputs.join(`, `)}, arriving in any order`]:[],Bt=e=>Object.entries(e.weights?.pipes??{}).map(([e,{ends:t}])=>`pipe ${e}: ${t[0]} ⇄ ${t[1]}`),Vt=({lock:e,drafts:t,refused:n},{lesson:r=!1}={})=>{let i=vt(e,t),a=T(i),o=Pt(i),c=Array.isArray(o)&&o.length===0,l=!a.sound&&a.failure.type===`strands`,u=!a.sound&&a.failure.type===`regionLost`,d=bt(e),f=s(e),p=f.length===0,m=a.sound?Lt(e,i):`tooLarge`,g=m===`tooLarge`?m:[...m.values()].filter(e=>e===void 0);return{spec:i,walked:a,checks:[...n.map(e=>`✗ ${e}`),...t.length>0?[`✗ not placed yet: ${t.join(`, `)}`]:[],p?`✓ compiles`:`✗ refused: ${h(f[0])}`,c?`✓ every region is reachable`:`✗ ${o===`tooLarge`?`too many states to walk`:`never reached: ${o.join(`, `)}`}`,a.sound||l||u?`✓ solvable`:`✗ not solvable: ${K(oe(a.failure))}`,...l?[`✗ a dead end: ${K(oe(a.failure))}`]:[],...u?[`✗ a region is lost: ${K(oe(a.failure))}`]:[],...zt(e),`at the start ${d.length>0?`these gates stand open: ${d.join(`, `)}`:`no gate stands open`}`,...Rt(e,m,r),...Ft(e),...Bt(e),...xt(e).map(({gate:e,owners:t})=>`${e} shows what it waits for: ${t.join(`, `)}`)],sound:n.length===0&&t.length===0&&p&&c&&a.sound&&!(r&&g!==`tooLarge`&&g.length>0)}},Ht=e=>{try{let t=Je(e),{checks:n,sound:r}=Vt(t);return{checks:n,drawing:Nt(t.lock,t.drafts),sound:r}}catch(e){return{checks:[`✗ ${e.message}`],drawing:``,sound:!1}}},Ut=(0,H.lazy)(()=>ie(()=>import(`./WebMode-B--b2u69.js`).then(e=>({default:e.WebMode})),__vite__mapDeps([0,1,2,3,4,5,6,7,8]))),Wt=({mode:e,onMode:t})=>{let{t:r}=n();return(0,G.jsx)(`div`,{className:`flex overflow-hidden rounded-md border border-red-400`,role:`group`,children:[`lock`,`web`].map(n=>(0,G.jsx)(`button`,{type:`button`,"aria-pressed":e===n,onClick:()=>t(n),className:`px-3 py-2 text-sm ${e===n?`bg-red-600 text-white`:`text-red-200`}`,children:r(n===`lock`?`devLockEditor.modeLock`:`devLockEditor.modeWeb`)},n))})},Gt=e=>e.startsWith(`✗`)?`text-red-300`:e.startsWith(`⚠`)?`text-amber-300`:`text-white/80`,Kt=({onUse:e,onClose:t})=>{let{t:i}=n(),a=(0,H.useMemo)(()=>Ie(),[]);return(0,H.useEffect)(()=>{let e=e=>e.key===`Escape`&&t();return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[t]),(0,G.jsxs)(`div`,{className:`fixed inset-0 z-50 flex items-center justify-center p-3`,children:[(0,G.jsx)(`div`,{"aria-hidden":!0,className:`absolute inset-0 bg-black/70`,onClick:t}),(0,G.jsxs)(`div`,{role:`dialog`,"aria-modal":`true`,"aria-label":i(`devLockEditor.syntax`),className:`relative flex max-h-full w-full max-w-2xl flex-col gap-3 rounded-lg border border-red-400 bg-neutral-900 p-3 text-white shadow-xl`,children:[(0,G.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,G.jsx)(`h2`,{className:`text-sm font-bold tracking-wide text-red-300 uppercase`,children:i(`devLockEditor.syntax`)}),(0,G.jsx)(r,{label:i(`devLockEditor.close`),onClick:t})]}),(0,G.jsxs)(`div`,{className:`flex flex-col gap-2 overflow-y-auto`,children:[a.map(e=>(0,G.jsxs)(`section`,{className:`flex flex-col gap-2`,children:[(0,G.jsx)(`h3`,{className:`mt-1 text-xs font-bold text-red-300 uppercase`,children:e.heading}),e.rows.map(e=>(0,G.jsxs)(`div`,{className:`sm:grid sm:grid-cols-[2fr_3fr] sm:gap-3`,children:[(0,G.jsx)(`code`,{className:`block font-mono text-xs break-words whitespace-pre-wrap text-amber-200`,children:e.syntax}),(0,G.jsx)(`p`,{className:`text-xs text-white/80`,children:e.meaning})]},e.syntax))]},e.heading)),(0,G.jsx)(`h3`,{className:`text-xs font-bold text-white/60 uppercase`,children:i(`devLockEditor.example`)}),(0,G.jsx)(`pre`,{className:`overflow-x-auto rounded-md bg-stone-950 p-2 font-mono text-xs`,children:Le}),(0,G.jsx)(`div`,{children:(0,G.jsx)(r,{label:i(`devLockEditor.useExample`),onClick:e})})]})]})]})},qt=({initialText:e=Pe(window.location.hash),initialMode:t=window.location.hash.startsWith(`#web=`)?`web`:`lock`,initialWeb:i=ke(window.location.hash),webEngine:a,onClose:o})=>{let{t:s}=n(),[c,l]=(0,H.useState)(t),[u,d]=(0,H.useState)(e),[f,p]=(0,H.useState)(i),[m,h]=(0,H.useState)(!1),[g,_]=(0,H.useState)(!1),[v,y]=(0,H.useState)(null),b=(0,H.useDeferredValue)(u),x=(0,H.useMemo)(()=>Ht(b),[b]),S=e=>{d(e),y(null),window.history.replaceState(null,``,Oe(e))},C=async()=>{try{await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}${Oe(u)}`),y(`copied`)}catch{y(`failed`)}},w=(0,G.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,G.jsx)(`h2`,{className:`text-sm font-bold tracking-wide text-red-300 uppercase`,children:s(`devLockEditor.title`)}),(0,G.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,G.jsx)(Wt,{mode:c,onMode:e=>{l(e),window.history.replaceState(null,``,e===`lock`?Oe(u):je(f))}}),c===`lock`&&(0,G.jsx)(r,{label:s(`devLockEditor.syntax`),onClick:()=>_(!0)}),o&&(0,G.jsx)(r,{label:s(`devLockEditor.close`),onClick:o})]})]});return c===`web`?(0,G.jsxs)(`div`,{className:`flex h-(--screen-height) flex-col gap-3 overflow-y-auto bg-neutral-900 p-4 text-white`,children:[w,(0,G.jsx)(H.Suspense,{fallback:(0,G.jsx)(`p`,{className:`text-sm text-white/60`,children:s(`devLockEditor.checking`)}),children:(0,G.jsx)(Ut,{text:f,onText:p,engine:a})})]}):m?(0,G.jsxs)(`div`,{className:`flex h-(--screen-height) flex-col overflow-y-auto bg-neutral-900 text-white`,children:[(0,G.jsx)(`div`,{className:`sticky top-0 z-10 bg-neutral-900 p-2`,children:(0,G.jsx)(r,{label:s(`devLockEditor.backToEditor`),onClick:()=>h(!1)})}),(0,G.jsx)(pt,{locks:{lock:u}})]}):(0,G.jsxs)(`div`,{className:`flex h-(--screen-height) flex-col gap-3 overflow-y-auto bg-neutral-900 p-4 text-white`,children:[w,g&&(0,G.jsx)(Kt,{onUse:()=>{S(Le),_(!1)},onClose:()=>_(!1)}),(0,G.jsx)(`textarea`,{"aria-label":s(`devLockEditor.notation`),value:u,onChange:e=>S(e.target.value),rows:10,autoCapitalize:`off`,autoComplete:`off`,autoCorrect:`off`,spellCheck:!1,className:`w-full rounded-md border border-red-400 bg-stone-950 p-2 font-mono text-base text-white`}),(0,G.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,G.jsx)(r,{label:s(`devLockEditor.carveAndPlay`),onClick:()=>h(!0)}),(0,G.jsx)(r,{label:s(`devLockEditor.copyLink`),onClick:C}),v&&(0,G.jsx)(`span`,{role:`status`,className:`text-sm text-white/80`,children:s(`devLockEditor.${v}`)})]}),(0,G.jsxs)(`section`,{"aria-label":s(`devLockEditor.checks`),children:[(0,G.jsx)(`h3`,{className:`mb-1 text-xs font-bold text-white/60 uppercase`,children:s(`devLockEditor.checks`)}),(0,G.jsx)(`ul`,{className:`font-mono text-sm`,children:x.checks.map(e=>(0,G.jsx)(`li`,{className:Gt(e),children:e},e))})]}),x.drawing!==``&&(0,G.jsxs)(`section`,{"aria-label":s(`devLockEditor.drawing`),children:[(0,G.jsx)(`h3`,{className:`mb-1 text-xs font-bold text-white/60 uppercase`,children:s(`devLockEditor.drawing`)}),(0,G.jsx)(`pre`,{className:`overflow-x-auto rounded-md bg-stone-950 p-2 font-mono text-xs`,children:x.drawing})]})]})},Jt=[`wall`,`floor`,`ground`,`wallItem`],Yt=[`stop`,`mechanism`,`door`],Xt=[`chest`,`portal`],Zt=new Set([`#`,`d`,`.`]),Qt=/^[A-Za-z_]\w*$/,$t=(e,t,n)=>{let r=new Set,i=[];return e.forEach((a,o)=>[...a].forEach((a,s)=>{if(a!==t||r.has(`${o},${s}`))return;let c=[[o,s]];r.add(`${o},${s}`);let l=[];for(;c.length>0;){let[n,i]=c.pop();l.push([n,i]);for(let[a,o]of[[1,0],[-1,0],[0,1],[0,-1]]){let s=`${n+a},${i+o}`;e[n+a]?.[i+o]===t&&!r.has(s)&&(r.add(s),c.push([n+a,i+o]))}}let u=l.map(([e])=>e),d=l.map(([,e])=>e),f={top:Math.min(...u),rows:Math.max(...u)-Math.min(...u)+1,cols:Math.max(...d)-Math.min(...d)+1,cells:l.length};f.cells!==f.rows*f.cols&&n(`"${t}" is not drawn as a full rectangle`),i.push(f)})),i},en=(e,t)=>{let n=e.kinds[0];if(e.layer===`wallItem`||n===`patron`||!p.includes(n))return{cols:1,rows:1};let{cols:r,rows:i}=t(n);return{cols:r,rows:i}},tn=(e,t=`room`,n=f)=>{let r=(e,t)=>{throw Error(`line ${e}: ${t}`)},i=e.match(/^[ \t]*\/\/[ \t]*designed by:[ \t]*(\S.*?)[ \t]*$/im)?.[1],a=e.split(`
`).flatMap(e=>e.match(/\/\/(.*)/)?.[1].trim()??[]).filter(e=>!/^designed by:/i.test(e)),o=e.split(`
`).map((e,t)=>({n:t+1,line:e.replace(/\/\/.*/,``).trim()})).filter(({line:e})=>e!==``),s=t,c,u,d=!1,m=[],h=new Map,g=[],_=new Map,v=!1;for(let{n:e,line:t}of o){let[n,...i]=t.split(/\s+/);if(v&&/^\S( \S)*$/.test(t))g[g.length-1].rows.push(t.replace(/ /g,``));else if(v=!1,n===`room`&&i.length===1)s=i[0];else if(n===`tier`&&i.length===1)c=x.includes(i[0])?i[0]:r(e,`unknown tier "${i[0]}"`);else if(n===`activity`&&i.length===1)u=ce.some(e=>e.id===i[0])?i[0]:r(e,`unknown activity "${i[0]}"`);else if(n===`mirror`&&i.length===0)d=!0;else if(n===`holds`&&i.length>0)for(let t of i)m.push(Xt.includes(t)?t:r(e,`cannot hold "${t}"`));else if(n===`layout`&&i.length<=1)g.push({name:i[0]??``,rows:[],n:e}),v=!0;else if(t.includes(`=`)){let[n,i,...a]=t.split(`=`).map(e=>e.trim());(!Qt.test(n)||!i||a.length>0)&&r(e,`cannot read list "${t}"`),h.set(n,i.split(`|`).map(e=>e.trim()))}else{let a=n;(a.length!==1||Zt.has(a))&&r(e,`cannot read legend line "${t}"`),_.has(a)&&r(e,`"${a}" is declared twice`);let o=i[0]?.replace(/\?$/,``);if(Yt.includes(i[0])&&i.length===1){_.set(a,{n:e,special:i[0]});continue}Jt.includes(o)||r(e,`"${i[0]??``}" is neither a layer nor a special`);let s=i.slice(1).join(` `),c,l=s.match(/\s+unless (\S)$/);l&&(c=l[1],s=s.slice(0,l.index));let u,d=s.match(/\s*\b(\d+) of (\d+)(?: per (\S))?$/);d&&(u={take:Number(d[1]),of:Number(d[2]),...d[3]?{per:d[3]}:{}},s=s.slice(0,d.index)),s.trim()===``&&r(e,`"${a}" lists no kinds`);let f=s.split(`|`).flatMap(e=>{let t=e.trim();return h.get(t)??[t]});for(let t of f)Qt.test(t)||r(e,`cannot read kind "${t}"`);_.set(a,{n:e,place:{letter:a,layer:o,optional:i[0].endsWith(`?`),kinds:f,...u?{group:u}:{},...c?{unless:c}:{}}})}}let y=c??r(1,`the room has no tier`);g.length===0&&r(1,`the room has no layout`);let b=[],S=new Map;for(let e of g){let{rows:t,n}=e;t.length<3&&r(n,`a layout needs at least three rows`),t.some(e=>e.length!==t[0].length)&&r(n,`the rows of a layout are not all as wide`),t[0].length<3&&r(n,`a layout needs at least three columns`);let i=t.length-1,a=t[0].length-1,o=0;t.forEach((e,t)=>[...e].forEach((e,s)=>{let c=n+1+t,l=t===0||t===i||s===0||s===a;if(e===`#`||e===`.`){e===`.`&&l&&r(c,`free floor on the ring`);return}if(e===`d`){l||r(c,`a door place inside the ring`);return}let u=_.get(e)??r(c,`"${e}" is used but never declared`);if(`special`in u&&u.special===`door`){l||r(c,`door "${e}" inside the ring`);return}let d=`place`in u&&u.place.layer===`wallItem`;d&&!l&&r(c,`wall item "${e}" inside the ring`),d&&t!==0&&r(c,`wall item "${e}" off the north wall`),!d&&l&&r(c,`"${e}" on the ring`),`special`in u&&u.special===`stop`&&o++})),o!==1&&r(n,`a layout needs exactly one stop, this has ${o}`);for(let[e,i]of _){if(!t.some(t=>t.includes(e)))continue;let a=$t(t,e,e=>r(n,e));if(`special`in i)continue;let o=S.get(e)??{cols:a[0].cols,rows:a[0].rows};a.some(e=>e.cols!==o.cols||e.rows!==o.rows)&&r(n,`"${e}" is drawn in more than one footprint`),S.set(e,o),i.place.layer===`wall`&&a.some(e=>e.top!==1)&&r(n,`wall place "${e}" stands below the first inside row`)}b.push({name:e.name,cells:t})}let C={},w={};for(let[e,t]of _){if(`special`in t){w[e]=t.special;continue}let{place:i}=t,a=S.get(e)??en(i,n);for(let o of i.kinds){let s=l.includes(o),c=p.includes(o);if(i.layer===`wallItem`){s||r(t.n,`"${o}" is not a wall item`),(a.cols!==1||a.rows!==1)&&r(t.n,`wall item "${e}" is drawn larger than one cell`);continue}if(o===`patron`){i.layer!==`floor`&&r(t.n,`a patron stands on a floor place`),(a.cols!==1||a.rows!==1)&&r(t.n,`"patron" does not fit ${a.cols}x${a.rows}`);continue}c||r(t.n,`unknown kind "${o}"`);let u=n(o);(u.cols!==a.cols||u.rows!==a.rows)&&r(t.n,`"${o}" is ${u.cols}x${u.rows}, "${e}" is drawn ${a.cols}x${a.rows}`),u.ground&&i.layer!==`ground`&&r(t.n,`"${o}" lies on the ground, "${e}" is a ${i.layer} place`),!u.ground&&i.layer===`ground`&&r(t.n,`"${o}" stands free, "${e}" is a ground place`)}if(i.group&&i.group.take>i.group.of&&r(t.n,`cannot take ${i.group.take} of ${i.group.of}`),i.group?.per&&!_.has(i.group.per)&&r(t.n,`"per ${i.group.per}" names no letter`),i.unless){let n=_.get(i.unless);n&&`special`in n&&n.special===`door`||r(t.n,`"unless ${i.unless}" names no door`),i.optional||r(t.n,`"${e}" stands only unless a door is used, so it is optional: write "${i.layer}?"`)}C[e]={...i,...a}}return{name:s,tier:y,activity:u,mirror:d,...m.length>0?{holds:m}:{},designedBy:i,...a.length>0?{notes:a}:{},...h.size>0?{lists:Object.fromEntries(h)}:{},layouts:b,places:C,specials:w}},nn=(e,t)=>{let n=Object.entries(t).sort(([,e],[,t])=>t.length-e.length),r=[];for(let t=0;t<e.length;){let i=n.find(([,n])=>n.every((n,r)=>e[t+r]===n));r.push(i?i[0]:e[t]),t+=i?i[1].length:1}return r},rn=(e,t)=>{let{group:n}=e,r=n?` ${n.take} of ${n.of}${n.per?` per ${n.per}`:``}`:``,i=e.unless?` unless ${e.unless}`:``;return`${e.letter} ${e.layer}${e.optional?`?`:``} ${nn(e.kinds,t).join(` | `)}${r}${i}`},an=(e,{readAs:t}={})=>{let n=e.lists??{};return`${[e.designedBy?`// designed by: ${e.designedBy}`:`// designed by:`,...(e.notes??[]).map(e=>e?`// ${e}`:`//`),...e.name===t?[]:[`room ${e.name}`],`tier ${e.tier}`,...e.activity?[`activity ${e.activity}`]:[],...e.mirror?[`mirror`]:[],...e.holds?[`holds ${e.holds.join(` `)}`]:[],...Object.entries(n).map(([e,t])=>`${e} = ${t.join(` | `)}`),...e.layouts.flatMap(e=>[``,e.name?`layout ${e.name}`:`layout`,...e.cells.map(e=>[...e].join(` `))]),``,...Object.values(e.places).map(e=>rn(e,n)),...Object.entries(e.specials).map(([e,t])=>`${e} ${t}`)].join(`
`)}\n`},on={n:[-1,0],s:[1,0],e:[0,1],w:[0,-1]},sn={".":e=>({type:`corridor`,dirs:new Set(e),state:`fogged`}),F:e=>({type:`room`,roomType:`fork`,dirs:new Set(e),state:`fogged`}),E:e=>({type:`room`,roomType:`portal`,dirs:new Set(e),state:`fogged`})},cn=(e,t={})=>{let n={...sn,...t},r=Math.max(...e.map(e=>e.length)),i=(t,n)=>(e[t]?.[n]??` `)!==` `,a=null,o=e.map((e,t)=>Array.from({length:r},(r,o)=>{let s=e[o]??` `;if(s===` `)return{type:`empty`};let c=n[s];if(!c)throw Error(`no piece for "${s}" at ${t},${o}`);return s===`E`&&(a=[t,o]),c(Object.keys(on).filter(e=>i(t+on[e][0],o+on[e][1])))}));if(!a)throw Error(`a floor needs an E`);return ln({siteId:`test`,rows:e.length,cols:r,entrancePos:a,exitPos:a,staircases:{},difficulty:`expert`,cells:o})},ln=e=>{let t=e.cells.map((t,n)=>t.map((t,r)=>{if(t.type===`empty`)return t;let i=`${n*e.cols+r}`,a={...t,sectionAddress:`s${i}`,sectionHash:`s${i}`,ordinal:i};return n===e.entrancePos[0]&&r===e.entrancePos[1]?{...a,state:`reachable`}:a}));return{...e,cells:t}},un=[`n`,`s`,`e`,`w`],dn=3,fn=(e,t)=>{let n=y(e);return{variants:n.length,fills:d(n[t%n.length],e).length}},pn=(e,t,n,r)=>{let i={};for(let a of un){let[o,s]=m[a],[c,l]=[n+o,r+s];for(;t[c]?.[l]!==void 0&&t[c][l]!==`#`&&!mn(t,c,l);)[c,l]=[c+o,l+s];t[c]?.[l]!==void 0&&v(e,t[c][l])&&(i[a]=[c,l])}return i},mn=(e,t,n)=>t===0||n===0||t===e.length-1||n===e[0].length-1,hn=(e,t=0,n=0)=>{let r=y(e),i=r[t%r.length].cells,a=[];i.forEach((t,n)=>[...t].forEach((t,r)=>{t===`.`&&a.push({i:n,j:r,arms:pn(e,i,n,r)})})),a.sort((e,t)=>Object.keys(t.arms).length-Object.keys(e.arms).length);let o=[...i.join(``)].filter(t=>v(e,t)).length;for(let{i:r,j:s,arms:c}of a){let a=Array.from({length:i.length+6},()=>Array(i[0].length+6).fill(` `)),l=(e,t)=>[dn+e,dn+t],u=([e,t],n)=>a[e][t]=n;u(l(r,s),`G`);let d=!0;for(let e of un){let t=c[e];if(!t)continue;let[n,i]=m[e],[a,o]=[r+n,s+i];for(;a!==t[0]||o!==t[1];[a,o]=[a+n,o+i])u(l(a,o),`.`);u(l(a,o),`.`),u(l(a+n,o+i),`.`),u(l(a+2*n,o+2*i),d?`E`:`R`),d=!1}d&&u([0,0],`E`);let f=cn(a.map(e=>e.join(``)),{R:e=>({type:`room`,roomType:`encounter`,dirs:new Set(e),state:`fogged`}),G:e=>({type:`room`,roomType:`chamber`,dirs:new Set(e),state:`fogged`})}),[p,h]=l(r,s),g=N(f,p,h,e,f.siteId,{variant:t,fill:n});if(!g)continue;let _=f.cells[p][h];if(_.type===`empty`)continue;let v=f.cells.map(e=>[...e]);v[p][h]={..._,prefabRoom:g};let y=Object.fromEntries(g.doors.map(([e,t])=>{let n=de(g.rect,[e,t]);return[`${e},${t}`,{side:n,out:[e+m[n][0],t+m[n][1]]}]}));return{grid:{...f,difficulty:e.tier,cells:v},node:[p,h],stop:g.stop,doors:y,unusedDoors:o-g.doors.length}}throw Error(`${e.name} fits no node of its variant ${t}`)},gn=({prefab:e,tileset:t,variant:r=0,fill:i=0,from:a,to:o,className:s})=>{let c=(0,H.useMemo)(()=>{try{let n=hn(e,r,i);return{preview:n,grid:b({...n.grid,...t?{tileset:t}:{}})}}catch(e){return{error:e instanceof Error?e.message:String(e)}}},[e,r,i,t]),{t:l}=n(),[u,d]=(0,H.useState)({at:`stop`,on:c}),f=u.on===c?u.at:`stop`,p=e=>d({at:e,on:c});if(`error`in c)return(0,G.jsx)(`p`,{className:`p-2 text-sm text-red-700`,children:c.error});let{preview:m,grid:h}=c,g=Object.values(m.doors),_=e=>g.find(t=>t.side===e)?.out,v={from:_(a)??g[0]?.out??m.stop,to:_(o)??g[g.length-1]?.out??m.stop,stop:m.stop},y=typeof f==`string`?v[f]:f;return(0,G.jsxs)(`div`,{children:[(0,G.jsxs)(`div`,{className:`flex gap-4 p-2 text-sm`,children:[(0,G.jsx)(`button`,{type:`button`,onClick:()=>p(`from`),children:l(`devPrefabPreview.firstDoor`)}),(0,G.jsx)(`button`,{type:`button`,onClick:()=>p(`stop`),children:l(`devPrefabPreview.stop`)}),(0,G.jsx)(`button`,{type:`button`,onClick:()=>p(`to`),children:l(`devPrefabPreview.secondDoor`)}),(0,G.jsxs)(`span`,{children:[l(`devPrefabPreview.doorsInUse`,{count:g.length}),m.unusedDoors>0?`, ${l(`devPrefabPreview.walled`,{count:m.unusedDoors})}`:``]})]}),(0,G.jsx)(me,{grid:h,explorerPos:y,onCellClick:(e,t)=>p([e,t]),className:s??`h-160 w-full`})]})},_n=e=>{let t=(t,n,r,i)=>{let a=he(e,t);return{kind:t,layer:n,cols:r,rows:i,painted:a!==void 0,url:a??Ee(t)??``}};return[...p.map(e=>{let{cols:n,rows:r,ground:i}=f(e);return t(e,i?`ground`:`prop`,n,r)}),...l.map(e=>t(e,`wallItem`,1,1))]},vn={prop:`floor`,ground:`ground`,wallItem:`wallItem`},yn=`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`,bn=(e,t)=>{let n=new Set(e.replace(/\/\/.*/g,``).split(/\s+/));n.add(`d`);let r=[...yn].find(e=>!n.has(e));return r?`${e}${e===``||e.endsWith(`
`)?``:`
`}${r} ${vn[t.layer]} ${t.kind}\n`:e},J=e=>`refused`in e,xn=`abcefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`,Sn=new Set([`#`,`.`,`d`]),Cn=e=>e!==void 0&&!Sn.has(e),Y=(e,t,n)=>t===0||n===0||t===e.length-1||n===e[0].length-1,X=(e,t)=>{try{return tn(an(e),e.name,t)}catch(e){return{refused:`notation`,message:e instanceof Error?e.message:String(e)}}},Z=(e,t,n)=>({...e,layouts:e.layouts.map((e,r)=>r===t?{...e,cells:n}:e)}),Q=(e,t,n,r)=>e.map((e,i)=>i===t?`${e.slice(0,n)}${r}${e.slice(n+1)}`:e),wn=(e,t,n)=>{let r=e[t][n],i=[[t,n]],a=new Set([`${t},${n}`]);for(let t=0;t<i.length;t++){let[n,o]=i[t];for(let[t,s]of[[1,0],[-1,0],[0,1],[0,-1]])e[n+t]?.[o+s]===r&&!a.has(`${n+t},${o+s}`)&&(a.add(`${n+t},${o+s}`),i.push([n+t,o+s]))}return i},Tn=(e,t,n)=>wn(e,t,n).reduce((t,[n,r])=>Q(t,n,r,Y(e,n,r)?`#`:`.`),[...e]),En=e=>{let t=t=>e.layouts.some(e=>e.cells.some(e=>e.includes(t))),n={};for(let[r,i]of Object.entries(e.places)){if(!t(r))continue;let e=i.group?.per;n[r]=i.group&&e&&!t(e)?{...i,group:{take:i.group.take,of:i.group.of}}:i}let r=Object.fromEntries(Object.entries(e.specials).filter(([e])=>t(e)));return{...e,places:n,specials:r}},Dn=e=>[...xn].find(t=>!(t in e.places)&&!(t in e.specials)),On=(e,t,n,r,i,a=f)=>{let o=e.layouts[t].cells;return o[n]?.[r]===void 0||o[n][r]===i?e:i===`.`&&Y(o,n,r)?{refused:`floorOnRing`}:i===`d`&&!Y(o,n,r)?{refused:`doorInside`}:e.specials[o[n][r]]===`stop`?{refused:`keepStop`}:X(En(Z(e,t,Q(Cn(o[n][r])?Tn(o,n,r):[...o],n,r,i))),a)},kn=(e,t,n,r,i,a=f)=>{let o=e.layouts[t].cells;if(o[n]?.[r]===void 0||e.specials[o[n][r]]===i)return e;if(o[n][r]!==`.`)return{refused:`notFree`};let s=Object.keys(e.specials).find(t=>e.specials[t]===`stop`),c=i===`stop`&&s?s:Dn(e);return c?X({...Z(e,t,Q(o.map(e=>e.replaceAll(c,`.`)),n,r,c)),specials:{...e.specials,[c]:i}},a):{refused:`noLetter`}},An=(e,t,n,r,i)=>{let a=[...e.layouts[t].cells];if(i.layer===`wall`&&n!==1)return{refused:`wallRow`};for(let e=n;e<n+i.rows;e++)for(let t=r;t<r+i.cols;t++){let n=a[e]?.[t];if(!(i.layer===`wallItem`?e===0&&n===`#`:n===`.`&&!Y(a,e,t)))return{refused:i.layer===`wallItem`?`northWall`:`notFree`};a=Q(a,e,t,i.letter)}return{...Z(e,t,a),places:{...e.places,[i.letter]:i}}},jn=(e,t)=>l.includes(e)?`wallItem`:t.ground?`ground`:`floor`,Mn=(e,t,n,r,i,{layer:a,footprintOf:o=f}={})=>{let s=Dn(e);if(!s)return{refused:`noLetter`};let c=i===`patron`||l.includes(i)?{cols:1,rows:1,tall:0}:o(i),u=An(e,t,n,r,{letter:s,layer:a??jn(i,c),optional:!1,kinds:[i],cols:c.cols,rows:c.rows});return J(u)?u:X(u,o)},Nn=(e,t,n,r,i,a=f)=>{let o=e.places[i];if(!o)return e;let s=An(e,t,n,r,o);return J(s)?s:X(s,a)},Pn=(e,t,n,r,i=f)=>{let a=e.layouts[t].cells;return Cn(a[n]?.[r])?e.specials[a[n][r]]===`stop`?{refused:`keepStop`}:X(En(Z(e,t,Tn(a,n,r))),i):e},Fn=(e,t,n,r=f)=>{let i=e.places[t];if(!i)return e;let{group:a,...o}={...i,...n},s={...o,...a?{group:a}:{}};return X({...e,places:{...e.places,[t]:s}},r)},In=(e,t,n,r=f)=>{let i=e.layouts[t];return i?n===``||e.layouts.some(e=>e.name===n)?{refused:`layoutName`}:X({...e,layouts:[...e.layouts,{name:n,cells:i.cells}]},r):e},Ln=Object.fromEntries(Object.entries(Object.assign({"../../game/rooms/expert/formulaWallExpert.room":`// designed by: Claude
// expert. The tomb's formula: the list of things given away on a stela on the north wall, an offering table before it, a lamp either side, the stop facing it.
room formulaWallExpert
tier expert

layout
# # n f n # #
# l . o . l #
d . . s . . d
# . . . . . #
# # d # d # #

f wallItem formulaPanel
n wallItem sconce
l wall lamp
o wall offeringTable
s stop
`,"../../game/rooms/junior/bakery.room":`// designed by: Claude
// junior. The bakery-brewery: the bread oven, the quern between, the beer jars on their rack.
room bakery
tier junior
activity bakeryBrewery
mirror

layout
# # d # d # #
# o . g . j #
d . . . . . d
# . . s . . #
# # d # d # #

o wall breadOven
g wall grindstone
j wall jarRack
s stop
`,"../../game/rooms/junior/bakeryWorks.room":`// designed by: Claude
// junior. The bakery's works: the lever or torch stands in the middle of the floor, the bread oven and the beer jars
// keep to the corners of the north wall, out of its way.
room bakeryWorks
tier junior
activity bakeryBrewery
mirror

layout
# # d # d # #
# o . . . j #
d . . m . . d
# . . s . . #
# # d # d # #

o wall breadOven
j wall jarRack
m mechanism
s stop
`,"../../game/rooms/junior/banquetRoom.room":`// designed by: Claude
// junior. The banquet: the table laid in the middle of the floor, the harp and the frieze on the north wall. On a floor
// with a patron, the god's statue stands at the north wall where no corridor comes in.
room banquetRoom
tier junior
activity banquet
mirror

layout
# N # # d #
# p h g . #
d . t t . d
# . . s . #
# d # # d #

h wall harp
g wall hanging | jarRack
t floor banquetTable
N door
p floor? patron unless N
s stop
`,"../../game/rooms/junior/bedroom.room":`// designed by: Claude
// junior. The bedroom: the bed on its lion legs along the north wall, the headrest beside it. On a floor with a
// patron, the god's statue stands at the north wall where no corridor comes in.
room bedroom
tier junior
activity bedroom
mirror
holds chest

layout
# N # # # #
# p b b h #
d . . . . d
# . s . . #
# # d # d #

b wall bed
h wall headrest
N door
p floor? patron unless N
s stop
`,"../../game/rooms/junior/bigBanquetHall.room":`// designed by: Claude
// junior. A big banquet hall: the table in the middle, the harp and the frieze between wine racks on the north wall. On a
// floor with a patron, the god's statue stands at the north wall where no corridor comes in.
room bigBanquetHall
tier junior
activity banquet
mirror

layout
# # N # # d # #
# j p h g . k #
d . . . . . . d
# . . t t . . #
# . . . s . . #
# # d # # d # #

j wall jarRack
k wall jarRack
h wall harp
g wall hanging
t floor banquetTable
N door
p floor? patron unless N
s stop
`,"../../game/rooms/junior/bigGardenCourt.room":`// designed by: Claude
// junior. A big garden court: the lotus pool in the middle of an open court, a lotus column on the north wall, potted
// trees in the south corners. On a floor with a patron, the god's statues stand in the north corners, facing into the
// court.
room bigGardenCourt
tier junior
activity gardenCourt

layout
# # d # d # #
# p . c . p #
d . . . . . d
# . b b . . #
d . . . . . d
# t . s . t #
# # d # d # #

t floor pottedTree
c wall pillar
b floor lotusPool
p floor? patron
s stop
`,"../../game/rooms/junior/courtWorks.room":`// designed by: Claude
// junior. A court with the lever or torch where the pool would be: two potted trees in the corners of the north wall.
room courtWorks
tier junior
activity gardenCourt

layout
# # d # d # #
# t . . . t #
d . . m . . d
# . . s . . #
# # d # d # #

t wall pottedTree
m mechanism
s stop
`,"../../game/rooms/junior/dressingRoom.room":`// designed by: Claude
// junior. The dressing room: the table with its mirror and kohl pots, the wig on its stand, a mirror bracket either side.
room dressingRoom
tier junior
activity dressingRoom
mirror
holds chest

layout
# n d n #
# w . e #
d . s . d
# . . . #
# d d d #

w wall dressingTable
e wall wigStand | shelf
n wallItem sconce
s stop
`,"../../game/rooms/junior/formulaWallJunior.room":`// designed by: Claude
// junior. The tomb's formula: the list of things given away on a stela on the north wall, an offering table before it, a lamp either side, the stop facing it.
room formulaWallJunior
tier junior

layout
# # n f n # #
# l . o . l #
d . . s . . d
# . . . . . #
# # d # d # #

f wallItem formulaPanel
n wallItem sconce
l wall lamp
o wall offeringTable
s stop
`,"../../game/rooms/junior/gardenCourt.room":`// designed by: Claude
// junior. The garden court: the lotus pool in the middle, a lotus column on the north wall, potted trees in the south
// corners. On a floor with a patron, the god's statues stand in the north corners, facing into the court.
room gardenCourt
tier junior
activity gardenCourt

layout
# # d # d # #
# p . c . p #
d . . b . . d
# t . s . t #
# # d # d # #

t floor pottedTree
c wall pillar
b floor basin
p floor? patron
s stop
`,"../../game/rooms/junior/henutVanity.room":`// designed by: Claude
// junior. Henut's dressing room in her tomb: Henut at the north wall between her dressing table with its copper mirror and her wig on its stand, north of the place you stop; her linen press and a second wig in the corners.
room henutVanity
tier junior
activity dressingRoom
mirror

layout
# n # # # n #
# . t . w . #
d . . s . . d
# h . . . f #
# # d # d # #

t wall dressingTable
w wall wigStand
h floor wigStand | shelf
f floor shelf
n wallItem sconce
s stop
`,"../../game/rooms/junior/henutWall.room":`// designed by: Claude
// junior. Henut's wall: her name in its cartouche on the north wall, offering tables either side of it and a lamp beyond each, and the stop facing the name.
room henutWall
tier junior
activity householdShrine

layout
# # n f n # #
# l o . o l #
d . . s . . d
# . . . . . #
# # d # d # #

f wallItem namePanel
n wallItem sconce
l wall lamp
o wall offeringTable
s stop
`,"../../game/rooms/junior/musicRoom.room":`// designed by: Claude
// junior. The banquet's music room, cleared for the lever or torch: the harp in one corner of the north wall.
room musicRoom
tier junior
activity banquet
mirror

layout
# # # N #
# h . p #
d . m . d
# . s . #
# d # d #

h wall harp
m mechanism
N door
p floor? patron unless N
s stop
`,"../../game/rooms/junior/quernRoom.room":`// designed by: Claude
// junior. A small room off the bakery: the quern in one corner of the north wall, the lever or torch in the middle.
room quernRoom
tier junior
activity bakeryBrewery
mirror

layout
# d # # #
# . . g #
d . m . d
# . s . #
# d # d #

g wall grindstone
m mechanism
s stop
`,"../../game/rooms/junior/shrineRoom.room":`// designed by: Claude
// junior. The household shrine: Bes in his shrine under the false door, lamps and flowers either side, the stop in front.
// On a floor with a patron, the god's statues stand either side of the way up to the shrine.
room shrineRoom
tier junior
activity householdShrine

layout
# # # f # # #
# l o r o l #
d . p . p . d
# . . s . . #
# d # d # d #

r wall shrine
o wall offeringTable
l wall lamp
f wallItem stela
p floor? patron
s stop
`,"../../game/rooms/junior/shrineWorks.room":`// designed by: Claude
// junior. A shrine with the lever or torch before it: the shrine alone under its false door, the mechanism in front.
// On a floor with a patron, the god's statue stands beside the shrine wherever no corridor comes in.
room shrineWorks
tier junior
activity householdShrine

layout
# A f B #
# p r q #
d . m . d
# . s . #
# d # d #

r wall shrine
f wallItem stela
A door
B door
p floor? patron unless A
q floor? patron unless B
m mechanism
s stop
`,"../../game/rooms/master/audienceHall.room":`// designed by: Claude
// master. The throne room, a set piece: the throne on its dais against the north wall between two fans, the regalia on
// a stand, envoys bringing tribute painted either side, two columns down the hall.
room audienceHall
tier master

layout
# # d f # # f # d #
# . . a t t a g . #
d . . . . . . . . d
# . p . . . . p . #
# . . . . s . . . #
# # d # # # # d # #

t wall throne
a wall fan
g wall regaliaStand
p floor pillar
f wallItem envoyFrieze
s stop
`,"../../game/rooms/master/audienceRoom.room":`// designed by: Claude
// master. A small audience room: the regalia on its stand under the envoy frieze, a fan beside it.
room audienceRoom
tier master
mirror

layout
# # d f # #
# . . g a #
d . . . . d
# . s . . #
# d # # d #

g wall regaliaStand
a wall fan
f wallItem envoyFrieze
s stop
`,"../../game/rooms/master/bigTreasury.room":`// designed by: Claude
// master. The great treasury, a set piece: the king's chariot in the middle, tribute heaped along the north wall.
room bigTreasury
tier master
holds chest

layout
# # d # n # d # #
# h . r . e . h #
d . . . . . . . d
# . . . c c . . #
# . . . c c . . #
# . . . s . . . #
# # d # # # d # #

h wall tributeHeap
r wall shelf
e wall jarRack
c floor chariot
n wallItem niche
s stop
`,"../../game/rooms/master/boatPit.room":`// designed by: Claude
// master. The boat pit: the funeral barque lies at full length down the middle, an offering table at its prow.
room boatPit
tier master
mirror

layout
# # d # d # # #
# . . . . . o #
d . . . . . . d
# . b b b . . #
# . . . . . . #
# . . s . . . #
# # d # # d # #

b floor funeralBoat
o wall offeringTable
s stop
`,"../../game/rooms/master/burialChamber.room":`// designed by: Claude
// master. The burial chamber: the sarcophagus in the middle, the canopic chest at its head, the king's statue and his
// mask on the north wall, a false door between.
room burialChamber
tier master
mirror

layout
# # d k f # # #
# u . . . o . #
d . . . . . . d
# . . x . . . #
# . . . s . . #
# # d # # d # #

u wall statue
o wall canopicChest
x floor sarcophagus
k wallItem mask
f wallItem stela
s stop
`,"../../game/rooms/master/canopicWorks.room":`// designed by: Claude
// master. A burial room with the lever or torch: the canopic chest alone under the false door, the mechanism before it.
room canopicWorks
tier master

layout
# # d f d # #
# . . o . . #
d . . m . . d
# . . s . . #
# # d # d # #

o wall canopicChest
f wallItem stela
m mechanism
s stop
`,"../../game/rooms/master/fallenStatueHall.room":`// designed by: Claude
// master. The statue hall of a fallen pyramid: the colossus lies across the hall where it fell, rubble from its plinth.
room fallenStatueHall
tier master
mirror

layout
# # d # # # d # #
# r . . . . . . #
d . . . . . . . d
# . . c c c . . #
# . . . . . . r #
# . . . s . . . #
# # d # # # d # #

c floor fallenColossus
r floor rubblePile
s stop
`,"../../game/rooms/master/formulaWallMaster.room":`// designed by: Claude
// master. The tomb's formula: the list of things given away on a stela on the north wall, an offering table before it, a lamp either side, the stop facing it.
room formulaWallMaster
tier master

layout
# # n f n # #
# l . o . l #
d . . s . . d
# . . . . . #
# # d # d # #

f wallItem formulaPanel
n wallItem sconce
l wall lamp
o wall offeringTable
s stop
`,"../../game/rooms/master/sedCourt.room":`// designed by: Claude
// master. The Sed court, a set piece: the double throne under its canopy on the north wall, and down the court the
// boundary markers the king runs between to prove he can still rule.
room sedCourt
tier master

layout
# # d # # # # d # #
# . . . t t . . . #
d . . . . . . . . d
# . b . . . . b . #
# . . . . . . . . #
# . b . . s . b . #
# # # d # # d # # #

t wall sedThrone
b floor boundaryMarker
s stop
`,"../../game/rooms/master/shabtiRoom.room":`// designed by: Claude
// master. The shabti room: the boxes of servant figures that will work for the king, a shelf of more along the wall.
room shabtiRoom
tier master
mirror

layout
# # d # # #
# x . r x #
d . . . . d
# . s . . #
# d # # d #

x wall shabtiBox
r wall shelf
s stop
`,"../../game/rooms/master/shabtiWorks.room":`// designed by: Claude
// master. A shabti room with the lever or torch: two shabti boxes in the corners of the north wall, the mechanism between.
room shabtiWorks
tier master

layout
# # d # d # #
# x . . . x #
d . . m . . d
# . . s . . #
# # d # d # #

x wall shabtiBox
m mechanism
s stop
`,"../../game/rooms/master/statueHall.room":`// designed by: Claude
// master. The statue hall, a set piece: the seated colossus of the king against the north wall, a lamp either side.
room statueHall
tier master

layout
# # d # # # # d #
# . . l c c l . #
d . . . c c . . d
# . . . . . . . #
# . . . s . . . #
# # d # # # d # #

c wall colossus
l wall lamp
s stop
`,"../../game/rooms/master/sunCourt.room":`// designed by: Claude
// master. The sun court, a set piece: small golden pyramids stand in the sunlight falling through the roof; two of the
// four shafts may stay dark.
room sunCourt
tier master

layout
# # d # # # d # #
# . . y . y . . #
d . l . . . l . d
# . . . y . . . #
# . l . . . l . #
# . . . s . . . #
# # d # # # d # #

y floor pyramidion
l ground? lightShaft 2 of 4
s stop
`,"../../game/rooms/master/treasury.room":`// designed by: Claude
// master. The pharaoh's treasury: tribute of foreign peoples heaped between a shelf of gold vessels and the jar rack.
room treasury
tier master
mirror
holds chest

layout
# # d n # #
# e . h r #
d . . . . d
# . s . . #
# d # # d #

e wall jarRack
h wall tributeHeap
r wall shelf
n wallItem niche
s stop
`,"../../game/rooms/master/tributeWorks.room":`// designed by: Claude
// master. A treasury with the lever or torch before the tribute: one heap on the north wall, the mechanism in front.
room tributeWorks
tier master

layout
# # d # d # #
# . . h . . #
d . . m . . d
# . . s . . #
# # d # d # #

h wall tributeHeap
m mechanism
s stop
`,"../../game/rooms/starter/bigPackingRoom.room":`// designed by: Claude
// starter. A big packing room: a litter set down mid-floor, baskets and bales around it, to be walked round.
room bigPackingRoom
tier starter
activity packing
mirror

layout
# # # d # # #
# g p . . h #
# s . x . . d
# . l l . g #
# d # # d # #

goods = basketStack | bales
g floor goods
h floor goods
l floor litter
x ground floorClutter
p floor? patron
s stop
`,"../../game/rooms/starter/bigSellingRoom.room":`// designed by: Claude
// starter. A big selling room: a counter and wares on the north wall, goods waiting in the middle of the floor.
room bigSellingRoom
tier starter
activity selling
mirror

layout
# # # d # # #
# k p . g h #
# s . . b . d
# . e . x . #
# d # # # d #

wares = hanging | offeringTable
goods = basketStack | bales
k wall counter
g wall wares
h wall? wares
b floor goods
e floor goods
x ground floorClutter
p floor? patron
s stop
`,"../../game/rooms/starter/bigStoreroom.room":`// designed by: Claude
// starter. A big storeroom: a jar rack on the north wall, a loaded hand cart in the middle of the floor, the chest at the stop.
room bigStoreroom
tier starter
activity storage
mirror
holds chest

layout
# n # d # n #
# w . x . . #
# s . t t . d
# p . . . g #
# # d # # # #

stock = jarRack | shelf
goods = basketStack | bales
w wall stock
g floor goods
t floor cart
n wallItem? niche
x ground floorClutter
p floor? patron
s stop
`,"../../game/rooms/starter/caveBasin.room":`// designed by: Claude
// starter. A crossing in the cave: the basin stands in the middle and the ways go around it.
room caveBasin
tier starter
mirror

layout
# # d # #
# . . . #
d . b s d
# . . . #
# # d # #

b floor basin
s stop
`,"../../game/rooms/starter/fezStall.room":`// designed by: Matthijs
// starter. Fez's stall on the first floor: Fez at the north wall beside his counter, north of the place you stop.
room fezStall
tier starter
activity selling
mirror

layout
# # d c #
# a . k #
d . . s d
# . b . #
# d # d #

k wall counter
s stop
b floor basketStack
a floor scale
c wallItem tallyBoard
`,"../../game/rooms/starter/ipiLedger.room":`// designed by: Claude
// starter. Ipi's room in his tomb: his jars on the north wall either side of him, his scribe's desk in the corner, Ipi in front of them, north of the place you stop.
room ipiLedger
tier starter
activity ledger
mirror

layout
# t # # # n #
# k j . i . #
d . . s . . d
# . . . b a #
# # # d # # #

k wall scribeDesk
j wall jarRack
i wall jarRack
t wallItem tallyBoard
n wallItem niche
s stop
a floor weightsTable
b floor scale
`,"../../game/rooms/starter/ledgerRoom.room":`// designed by: Claude
// starter. The scribe's room: a desk and a shelf of rolls on the north wall, the tally board above them.
room ledgerRoom
tier starter
activity ledger
mirror

layout
# t N n #
# k p h #
d s . . d
# . . . #
# d d d #

k wall scribeDesk
h wall? shelf
t wallItem tallyBoard
n wallItem? niche
N door
p floor? patron unless N
s stop
`,"../../game/rooms/starter/packingRoom.room":`// designed by: Claude
// starter. A packing room on the way through: a basket stack and a bale against the north wall, the floor kept clear.
room packingRoom
tier starter
activity packing
mirror

layout
# # N # #
# g p g #
d s . . d
# . . . #
# d d d #

goods = basketStack | bales
g floor goods
N door
p floor? patron unless N
s stop
`,"../../game/rooms/starter/sellingRoom.room":`// designed by: Claude
// starter. The selling room: a counter on the north wall, and an awning or a market table beside it.
room sellingRoom
tier starter
activity selling
mirror

layout
# # N # #
# k p g #
d s . . d
# . . . #
# d d d #

wares = hanging | offeringTable
k wall counter
g wall? wares
N door
p floor? patron unless N
s stop
`,"../../game/rooms/starter/storeroom.room":`// designed by: Claude
// starter. A storeroom at the end of the way: a jar rack or a shelf on the north wall, the chest at the stop.
room storeroom
tier starter
activity storage
mirror
holds chest

layout
# n d # #
# w . p #
d s . . d
# . . . #
# d d d #

stock = jarRack | shelf
w wall stock
n wallItem? niche
p floor? patron
s stop
`,"../../game/rooms/starter/weighingRoom.room":`// designed by: Claude
// starter. The weighing room: the weights on their table by the wall, the scale standing free beside it.
room weighingRoom
tier starter
activity weighing
mirror

layout
# t N # #
# w p x #
d . . s d
# . . . #
# d d d #

w wall weightsTable
x floor scale
t wallItem? tallyBoard
N door
p floor? patron unless N
s stop
`,"../../game/rooms/wizard/formulaWallWizard.room":`// designed by: Claude
// wizard. The tomb's formula: the list of things given away on a stela on the north wall, an offering table before it, a lamp either side, the stop facing it.
room formulaWallWizard
tier wizard

layout
# # n f n # #
# l . o . l #
d . . s . . d
# . . . . . #
# # d # d # #

f wallItem formulaPanel
n wallItem sconce
l wall lamp
o wall offeringTable
s stop
`})).filter(([e])=>!e.endsWith(`-blocked.room`)).map(([e,t])=>[e.slice(e.lastIndexOf(`/`)+1,-5),t])),Rn=`w-14 rounded-md border border-red-400 bg-stone-950 p-1 text-sm text-white`,zn=({place:e,fitting:t,letters:i,drawn:a,onChange:o,onDrawAnother:s,onClose:c})=>{let{t:l}=n(),{group:u}=e,d=t=>{let n=e.kinds.includes(t)?e.kinds.filter(e=>e!==t):[...e.kinds,t];n.length>0&&o({kinds:n})};return(0,G.jsxs)(`section`,{"aria-label":l(`devRoomEditor.inspector.title`,{letter:e.letter}),className:`flex flex-col gap-2 rounded-md border border-white/20 p-2 text-sm`,children:[(0,G.jsxs)(`h3`,{className:`text-xs font-bold text-white/60 uppercase`,children:[l(`devRoomEditor.inspector.title`,{letter:e.letter}),` · `,l(`devRoomEditor.layer.${e.layer}`),` `,e.cols,`x`,e.rows]}),(0,G.jsxs)(`label`,{className:`flex items-center gap-2`,children:[(0,G.jsx)(`input`,{type:`checkbox`,checked:e.optional,onChange:e=>o({optional:e.target.checked})}),l(`devRoomEditor.inspector.optional`)]}),(0,G.jsxs)(`fieldset`,{className:`flex flex-wrap gap-x-3 gap-y-1`,children:[(0,G.jsx)(`legend`,{className:`text-xs text-white/60`,children:l(`devRoomEditor.inspector.kinds`)}),t.map(t=>(0,G.jsxs)(`label`,{className:`flex items-center gap-1`,children:[(0,G.jsx)(`input`,{type:`checkbox`,checked:e.kinds.includes(t),onChange:()=>d(t)}),t]},t))]}),(0,G.jsxs)(`label`,{className:`flex items-center gap-2`,children:[(0,G.jsx)(`input`,{type:`checkbox`,checked:u!==void 0,onChange:e=>o({group:e.target.checked?{take:1,of:Math.max(a,1)}:void 0})}),l(`devRoomEditor.inspector.counted`)]}),u&&(0,G.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[l(`devRoomEditor.inspector.take`),(0,G.jsx)(`input`,{type:`number`,min:1,"aria-label":l(`devRoomEditor.inspector.take`),value:u.take,onChange:e=>o({group:{...u,take:Number(e.target.value)||1}}),className:Rn}),l(`devRoomEditor.inspector.of`),(0,G.jsx)(`input`,{type:`number`,min:1,"aria-label":l(`devRoomEditor.inspector.of`),value:u.of,onChange:e=>o({group:{...u,of:Number(e.target.value)||1}}),className:Rn}),l(`devRoomEditor.inspector.per`),(0,G.jsxs)(`select`,{"aria-label":l(`devRoomEditor.inspector.per`),value:u.per??``,onChange:e=>o({group:{take:u.take,of:u.of,...e.target.value?{per:e.target.value}:{}}}),className:`rounded-md border border-red-400 bg-stone-950 p-1 text-sm text-white`,children:[(0,G.jsx)(`option`,{value:``,children:l(`devRoomEditor.inspector.perNone`)}),i.map(e=>(0,G.jsx)(`option`,{value:e,children:e},e))]})]}),(0,G.jsxs)(`div`,{className:`flex gap-2`,children:[(0,G.jsx)(r,{label:l(`devRoomEditor.inspector.drawAnother`),onClick:s}),(0,G.jsx)(r,{label:l(`devRoomEditor.inspector.close`),onClick:c})]})]})},Bn=(e,t)=>e(`devRoomEditor.refused.${t.refused}`,{message:t.message}),Vn=`application/x-room-kind`,Hn=[`select`,`wall`,`floor`,`door`,`stop`,`mechanism`,`erase`],Un={wall:`#`,floor:`.`,door:`d`},Wn={floor:`prop`,wall:`prop`,ground:`ground`,wallItem:`wallItem`},Gn={stop:`bg-sky-500`,mechanism:`bg-rose-500`,door:`bg-amber-600`},Kn=({prefab:e,layout:t,palette:r,onChange:i})=>{let{t:a}=n(),[o,s]=(0,H.useState)(`select`),[c,l]=(0,H.useState)(),[u,d]=(0,H.useState)(),[f,p]=(0,H.useState)(!1),[m,h]=(0,H.useState)(),[g,_]=(0,H.useState)(`none`);(0,H.useEffect)(()=>{let e=()=>_(`none`);return window.addEventListener(`pointerup`,e),()=>window.removeEventListener(`pointerup`,e)},[]);let v=e.layouts[t].cells,y=u?e.places[u]:void 0,b=B({layout:t,mirrored:!1,cells:v},e),x=t=>{if(t===`#`)return a(`devRoomEditor.cellWhat.wall`);if(t===`.`)return a(`devRoomEditor.cellWhat.floor`);if(t===`d`||e.specials[t]===`door`)return a(`devRoomEditor.cellWhat.door`);let n=e.specials[t],r=n?a(`devRoomEditor.tool.${n}`):e.places[t]?.kinds.join(` | `)??``;return a(`devRoomEditor.cellWhat.place`,{letter:t,kinds:r})},S=e=>r.find(t=>t.kind===e)?.url,C=(t,n)=>J(t)?(h(t),!1):t!==e&&(h(void 0),i(t,n),!0),w=(n,r,i)=>{let a=v[n][r];if(o===`select`)return d(a in e.places?a:void 0),!1;let s=o===`wall`||o===`floor`||o===`door`?On(e,t,n,r,Un[o]):o===`erase`?Pn(e,t,n,r):o===`copy`?c?Nn(e,t,n,r,c):e:kn(e,t,n,r,o);return C(s,i)},T=(n,i,a)=>{let o=r.find(e=>e.kind===a)?.layer===`prop`;C(Mn(e,t,n,i,a,f&&o?{layer:`wall`}:{}),!1)},E=y?[...new Set([...y.kinds,...r.filter(e=>e.layer===Wn[y.layer]&&e.cols===y.cols&&e.rows===y.rows).map(e=>e.kind),...y.layer===`floor`&&y.cols===1&&y.rows===1?[`patron`]:[]])]:[];return(0,G.jsxs)(`section`,{"aria-label":a(`devRoomEditor.drawing`),className:`flex flex-col gap-2`,children:[(0,G.jsx)(`h3`,{className:`text-xs font-bold text-white/60 uppercase`,children:a(`devRoomEditor.drawing`)}),(0,G.jsxs)(`div`,{role:`toolbar`,className:`flex flex-wrap gap-1`,children:[Hn.map(e=>(0,G.jsx)(`button`,{type:`button`,"aria-pressed":o===e,onClick:()=>s(e),className:`rounded-md border px-2 py-1 text-xs ${o===e?`border-red-400 bg-red-600`:`border-white/20`}`,children:a(`devRoomEditor.tool.${e}`)},e)),c&&(0,G.jsx)(`button`,{type:`button`,"aria-pressed":o===`copy`,onClick:()=>s(`copy`),className:`rounded-md border px-2 py-1 text-xs ${o===`copy`?`border-red-400 bg-red-600`:`border-white/20`}`,children:a(`devRoomEditor.tool.copy`,{letter:c})})]}),(0,G.jsxs)(`label`,{className:`flex items-center gap-2 text-xs text-white/60`,children:[(0,G.jsx)(`input`,{type:`checkbox`,checked:f,onChange:e=>p(e.target.checked)}),a(`devRoomEditor.againstWall`)]}),(0,G.jsx)(`p`,{className:`text-xs text-white/60`,children:a(`devRoomEditor.dropHint`)}),(0,G.jsx)(`p`,{className:`text-xs text-white/60`,children:a(`devRoomEditor.rewrites`)}),(0,G.jsxs)(`div`,{className:`grid w-fit touch-none gap-px bg-black select-none`,style:{gridTemplateColumns:`repeat(${v[0].length}, 2rem)`,gridAutoRows:`2rem`},children:[v.flatMap((t,n)=>[...t].map((t,r)=>{let i=e.specials[t],s=t===`#`?`bg-stone-700`:t===`d`?`bg-amber-600`:i?Gn[i]:t===u?`bg-red-300 text-black`:`bg-stone-300 text-black`;return(0,G.jsx)(`button`,{type:`button`,"data-cell":`${n},${r}`,title:x(t),"aria-label":a(`devRoomEditor.cell`,{row:n,col:r,what:x(t)}),style:{gridRow:n+1,gridColumn:r+1},className:`font-mono text-xs ${s}`,onPointerDown:e=>{e.currentTarget.releasePointerCapture?.(e.pointerId),_(w(n,r,!1)?`changed`:`down`)},onPointerEnter:()=>{g!==`none`&&o!==`select`&&w(n,r,g===`changed`)&&_(`changed`)},onClick:e=>e.detail===0&&w(n,r,!1),onDragOver:e=>e.preventDefault(),onDrop:e=>{e.preventDefault(),T(n,r,e.dataTransfer.getData(Vn))},children:t===`.`||t===`#`?``:t},`${n},${r}`)})),b.map(t=>{let n=S(e.places[t.letter].kinds[0]);return n&&(0,G.jsx)(`img`,{src:n,alt:``,className:`pointer-events-none size-full object-contain opacity-80`,style:{gridRow:`${t.top+1} / span ${t.rows}`,gridColumn:`${t.left+1} / span ${t.cols}`}},`${t.top},${t.left}`)})]}),m&&(0,G.jsxs)(`p`,{role:`alert`,className:`text-sm text-amber-300`,children:[`⚠ `,Bn(a,m)]}),y&&(0,G.jsx)(zn,{place:y,fitting:E,letters:Object.keys(e.places).filter(e=>e!==y.letter),drawn:b.filter(e=>e.letter===y.letter).length,onChange:t=>{C(Fn(e,y.letter,t),!1)},onDrawAnother:()=>{l(y.letter),s(`copy`)},onClose:()=>d(void 0)})]})},qn=[...x,`cave`,`sphinx`],Jn=[`n`,`e`,`s`,`w`],Yn=`room`,Xn=(e,t)=>{try{let n=tn(e,t);return{prefab:n,faults:u(n)}}catch(e){return{error:e instanceof Error?e.message:String(e)}}},$=({label:e,value:t,options:n,onChange:r})=>(0,G.jsxs)(`label`,{className:`flex flex-col gap-1 text-xs text-white/60`,children:[e,(0,G.jsx)(`select`,{value:t,onChange:e=>r(e.target.value),className:`rounded-md border border-red-400 bg-stone-950 p-1 text-sm text-white`,children:n.map(e=>(0,G.jsx)(`option`,{value:e.value,children:e.label},e.value))})]}),Zn=({initialText:e=Ae(window.location.hash),onClose:t})=>{let{t:i}=n(),[a,o]=(0,H.useState)(e),[s,c]=(0,H.useState)([]),[l,u]=(0,H.useState)(``),[d,f]=(0,H.useState)(),[p,m]=(0,H.useState)(Yn),[h,g]=(0,H.useState)(null),[_,v]=(0,H.useState)(0),[b,x]=(0,H.useState)(0),[S,C]=(0,H.useState)(),[w,T]=(0,H.useState)(),[E,D]=(0,H.useState)(null),O=(0,H.useMemo)(()=>Xn(a,p),[a,p]),k=e=>an(e,{readAs:p}),A=`prefab`in O?O.prefab:void 0,j=h??A?.tier??`starter`,M=(0,H.useMemo)(()=>_n(j),[j]),N=(0,H.useMemo)(()=>A?y(A):[],[A]),P=Math.min(_,Math.max(N.length-1,0)),F=A?fn(A,P).fills:0,I=Math.min(b,Math.max(F-1,0)),L=A&&A.tier!==j?i(`devRoomEditor.tierDisagrees`,{header:A.tier,picked:j}):null,R=A?[...L?[L]:[],...`faults`in O?O.faults:[]]:[],z=e=>{o(e),D(null),window.history.replaceState(null,``,Me(e))},B=(e,t=!0)=>{e!==a&&(t&&c([...s,a]),z(e))},ee=()=>{s.length!==0&&(z(s[s.length-1]),c(s.slice(0,-1)))},te=e=>{B(Ln[e]),m(e),g(null),v(0),x(0)},ne=async e=>{try{await navigator.clipboard.writeText(e),D(`copied`)}catch{D(`failed`)}},re=[{value:``,label:i(`devRoomEditor.automatic`)},...Jn.map(e=>({value:e,label:i(`devRoomEditor.direction.${e}`)}))],ie=Object.keys(Ln),ae=N[P]?.layout??0;return(0,G.jsxs)(`div`,{className:`flex h-(--screen-height) flex-col gap-3 overflow-y-auto bg-neutral-900 p-4 text-white`,children:[(0,G.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,G.jsx)(`h2`,{className:`text-sm font-bold tracking-wide text-red-300 uppercase`,children:i(`devRoomEditor.title`)}),(0,G.jsxs)(`div`,{className:`flex flex-wrap items-end gap-2`,children:[(0,G.jsx)($,{label:i(`devRoomEditor.tier`),value:j,options:qn.map(e=>({value:e,label:e})),onChange:e=>g(e)}),ie.length>0&&(0,G.jsx)($,{label:i(`devRoomEditor.catalogue`),value:``,options:[{value:``,label:`…`},...ie.map(e=>({value:e,label:e}))],onChange:e=>e&&te(e)}),t&&(0,G.jsx)(r,{label:i(`devRoomEditor.close`),onClick:t})]})]}),(0,G.jsxs)(`div`,{className:`grid gap-3 lg:grid-cols-2`,children:[(0,G.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,G.jsx)(`textarea`,{"aria-label":i(`devRoomEditor.notation`),value:a,onChange:e=>B(e.target.value),rows:16,autoCapitalize:`off`,autoComplete:`off`,autoCorrect:`off`,spellCheck:!1,className:`w-full rounded-md border border-red-400 bg-stone-950 p-2 font-mono text-base text-white`}),(0,G.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,G.jsx)(r,{label:i(`devRoomEditor.copyLink`),onClick:()=>ne(`${window.location.origin}${window.location.pathname}${Me(a)}`)}),(0,G.jsx)(r,{label:i(`devRoomEditor.copyText`),onClick:()=>ne(a)}),s.length>0&&(0,G.jsx)(r,{label:i(`devRoomEditor.undo`),onClick:ee}),E&&(0,G.jsx)(`span`,{role:`status`,className:`text-sm text-white/80`,children:i(`devRoomEditor.${E}`)})]}),(0,G.jsxs)(`section`,{"aria-label":i(`devRoomEditor.palette`),children:[(0,G.jsx)(`h3`,{className:`mb-1 text-xs font-bold text-white/60 uppercase`,children:i(`devRoomEditor.palette`)}),(0,G.jsx)(`ul`,{className:`flex flex-wrap gap-2`,children:M.map(e=>(0,G.jsx)(`li`,{children:(0,G.jsxs)(`button`,{type:`button`,onClick:()=>B(bn(a,e)),draggable:!0,onDragStart:t=>t.dataTransfer.setData(Vn,e.kind),title:`${e.layer} ${e.cols}x${e.rows}${e.painted?``:` (${i(`devRoomEditor.unpainted`)})`}`,className:`flex w-20 flex-col items-center gap-1 rounded-md border border-white/20 p-1 text-xs ${e.painted?``:`opacity-50 grayscale`}`,children:[e.url&&(0,G.jsx)(`img`,{src:e.url,alt:``,className:`size-10 object-contain`}),(0,G.jsx)(`span`,{className:`break-all`,children:e.kind}),(0,G.jsxs)(`span`,{className:`text-white/60`,children:[e.cols,`x`,e.rows]})]})},e.kind))})]})]}),(0,G.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[A&&(0,G.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,G.jsx)($,{label:i(`devRoomEditor.layout`),value:String(P),options:N.map((e,t)=>({value:String(t),label:`${A.layouts[e.layout].name||e.layout+1}${e.mirrored?` ${i(`devRoomEditor.mirrored`)}`:``}`})),onChange:e=>v(Number(e))}),(0,G.jsxs)(`label`,{className:`flex flex-col gap-1 text-xs text-white/60`,children:[i(`devRoomEditor.fill`,{count:F}),(0,G.jsx)(`input`,{type:`number`,min:0,max:Math.max(F-1,0),value:I,onChange:e=>x(Math.max(0,Number(e.target.value)||0)),className:`w-20 rounded-md border border-red-400 bg-stone-950 p-1 text-sm text-white`})]}),(0,G.jsx)($,{label:i(`devRoomEditor.fromDoor`),value:S??``,options:re,onChange:e=>C(e||void 0)}),(0,G.jsx)($,{label:i(`devRoomEditor.toDoor`),value:w??``,options:re,onChange:e=>T(e||void 0)})]}),A&&(0,G.jsx)(Kn,{prefab:A,layout:ae,palette:M,onChange:(e,t)=>B(k(e),!t)}),A&&(0,G.jsxs)(`form`,{className:`flex flex-wrap items-end gap-2`,onSubmit:e=>{e.preventDefault();let t=In(A,ae,l.trim());f(J(t)?t:void 0),J(t)||t===A||(B(k(t)),u(``),v(y(t).findIndex(e=>e.layout===t.layouts.length-1)))},children:[(0,G.jsxs)(`label`,{className:`flex flex-col gap-1 text-xs text-white/60`,children:[i(`devRoomEditor.newLayout`),(0,G.jsx)(`input`,{value:l,onChange:e=>u(e.target.value),className:`rounded-md border border-red-400 bg-stone-950 p-1 text-sm text-white`})]}),(0,G.jsx)(r,{label:i(`devRoomEditor.addLayout`)}),d&&(0,G.jsxs)(`p`,{role:`alert`,className:`text-sm text-amber-300`,children:[`⚠ `,Bn(i,d)]})]}),A&&(0,G.jsx)(gn,{prefab:A,tileset:j,variant:P,fill:I,from:S,to:w,className:`h-96 w-full`}),(0,G.jsxs)(`section`,{"aria-label":i(`devRoomEditor.checks`),children:[(0,G.jsx)(`h3`,{className:`mb-1 text-xs font-bold text-white/60 uppercase`,children:i(`devRoomEditor.checks`)}),(0,G.jsxs)(`ul`,{className:`font-mono text-sm`,children:[`error`in O&&(0,G.jsxs)(`li`,{className:`text-red-300`,children:[`✗ `,O.error]}),R.map((e,t)=>(0,G.jsxs)(`li`,{className:`text-amber-300`,children:[`⚠ `,e]},t)),A&&R.length===0&&(0,G.jsxs)(`li`,{className:`text-white/80`,children:[`✓ `,i(`devRoomEditor.sound`)]})]})]})]})]})]})},Qn=e=>(window.addEventListener(`hashchange`,e),()=>window.removeEventListener(`hashchange`,e)),$n=()=>window.location.hash.startsWith(Ne),er=()=>window.location.hash.startsWith(`#lock=`)||window.location.hash.startsWith(`#web=`)||$n(),tr=()=>(0,H.useSyncExternalStore)(Qn,er)?(0,G.jsx)(`div`,{className:`fixed inset-0 z-50 bg-neutral-900`,children:$n()?(0,G.jsx)(Zn,{onClose:()=>window.location.hash=``}):(0,G.jsx)(qt,{onClose:()=>window.location.hash=``})}):null;export{tr as LockEditorHost};