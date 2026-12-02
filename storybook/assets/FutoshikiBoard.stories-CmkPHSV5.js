import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./package-D0Ex1IVc.js";import{n}from"./iframe-Cgkdg2_X.js";import{o as r,r as i,s as a,t as o}from"./generateFutoshiki-B0BKjxUS.js";import{n as s,t as c}from"./numberFaces--G5kbta8.js";import{a as l,c as u,f as d,i as f,m as p,o as m,r as h,s as g,u as _}from"./futoshikiState-Bx2AZBy-.js";import{i as v,n as y,r as b,t as x}from"./futoshikiHint-Bcpx03d8.js";var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{s(),S=t(),i(),a(),m(),d(),y(),v(),C=n(),w={title:`Puzzle/FutoshikiBoard`,component:b,parameters:{layout:`centered`,backgrounds:{default:`dungeon`,values:[{name:`dungeon`,value:`#110d08`}]}}},T=(e,t)=>{let{size:n,...i}=r[e];return o(n,t,i)},E=T(`starter`,1),D=T(`wizard`,4),O=e=>{let t=h(e);return{puzzle:e,cells:t.cells,conflicts:_(e,l(t)),onSelect:()=>{}}},k={args:O(E)},A={args:O(D)},j=e=>({args:O(E),render:()=>{let t=h(E);t=u(t,0,0,1),t=u(t,0,0,3),t=u(t,1,1,2),t=u(t,1,1,4),t=g(t,2,1,2);let n=l(t);return(0,C.jsx)(`div`,{className:`w-80`,children:(0,C.jsx)(b,{puzzle:E,cells:t.cells,conflicts:_(E,n),stranded:p(E,n,f(t)),selected:{row:1,col:1},onSelect:()=>{},face:e})})}}),M=j(),N=j(c.nile),P=j(c.lamplight),F=j(c.lapis),I={args:O(E),render:()=>{let e=E.size,t=Array.from({length:e},()=>Array(e).fill(void 0));t[0][0]=e,t[0][1]=e;let n=t.map(e=>e.map(e=>({value:e,notes:[],given:!1})));return(0,C.jsx)(b,{puzzle:E,cells:n,conflicts:_(E,t),onSelect:()=>{}})}},L={args:O(E),render:()=>{let[e,t]=(0,S.useState)(()=>h(E)),n=x(E,l(e),f(e),E.solution,E.techniqueCap);return(0,C.jsxs)(`div`,{className:`flex flex-col items-center gap-3`,children:[(0,C.jsx)(b,{puzzle:E,cells:e.cells,conflicts:_(E,l(e)),highlighted:n?.cells,litSigns:n?.constraints,onSelect:(e,n)=>t(t=>u(t,e,n,1))}),(0,C.jsx)(`p`,{className:`text-sm text-amber-300`,children:n?n.key:`nothing forced`})]})}},R=[`Starter`,`Wizard`,`WithNotes`,`Nile`,`Lamplight`,`Lapis`,`WithConflicts`,`WithHint`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: staticArgs(starter)
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: staticArgs(wizard)
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`withNotesIn()`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`withNotesIn(NUMBER_FACES.nile)`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`withNotesIn(NUMBER_FACES.lamplight)`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`withNotesIn(NUMBER_FACES.lapis)`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: staticArgs(starter),
  render: () => {
    const size = starter.size;
    const values = Array.from({
      length: size
    }, () => new Array<number | undefined>(size).fill(undefined));
    values[0][0] = size;
    values[0][1] = size;
    const cells = values.map(row => row.map(value => ({
      value,
      notes: [] as number[],
      given: false
    })));
    return <FutoshikiBoard puzzle={starter} cells={cells} conflicts={futoshikiConflicts(starter, values)} onSelect={() => {}} />;
  }
}`,...I.parameters?.docs?.source},description:{story:`The same number twice in one row, and a sign the two numbers beside it read the wrong way round.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: staticArgs(starter),
  render: () => {
    const [state, setState] = useState(() => createFutoshikiState(starter));
    const hint = buildFutoshikiHint(starter, futoshikiValues(state), futoshikiNotes(state), starter.solution, starter.techniqueCap);
    return <div className="flex flex-col items-center gap-3">
        <FutoshikiBoard puzzle={starter} cells={state.cells} conflicts={futoshikiConflicts(starter, futoshikiValues(state))} highlighted={hint?.cells} litSigns={hint?.constraints} onSelect={(row, col) => setState(prev => toggleFutoshikiNote(prev, row, col, 1))} />
        <p className="text-sm text-amber-300">{hint ? hint.key : "nothing forced"}</p>
      </div>;
  }
}`,...L.parameters?.docs?.source},description:{story:`The board as played, with the hint's squares and sign lit — the state after pressing Hint.`,...L.parameters?.docs?.description}}}})))()}z();export{P as Lamplight,F as Lapis,N as Nile,k as Starter,I as WithConflicts,L as WithHint,M as WithNotes,A as Wizard,R as __namedExportsOrder,w as default};