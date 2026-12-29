import React, { useMemo, useState } from 'react';
import { Lang, tr } from '../../types';

type Fault = 'none' | 'r3' | 'snubber' | 'c2' | 'd8' | 'c7' | 'ok1' | 'c5';
type Part = { id:string; x:number; y:number; kind:'term'|'res'|'diode'|'cap'|'bjt'|'ic'|'xfmr'|'fuse'|'mov'|'pot'; value:string; zone:'hv'|'lv'|'iso' };
const PARTS:Part[] = [
 {id:'J1',x:5,y:30,kind:'term',value:'230 V~',zone:'hv'},
 {id:'F1',x:13,y:6,kind:'fuse',value:'T2A',zone:'hv'},
 {id:'RV1',x:13,y:15,kind:'mov',value:'275 V',zone:'hv'},
 ...([['D1',22,20],['D2',29,20],['D3',22,32],['D4',29,32]] as [string,number,number][]).map(([id,x,y])=>({id,x,y,kind:'diode' as const,value:'1N4007',zone:'hv' as const})),
 {id:'C2',x:37,y:34,kind:'cap',value:'400 V',zone:'hv'},
 {id:'R3',x:46,y:19,kind:'res',value:'330 kΩ',zone:'hv'},
 {id:'R4',x:46,y:31,kind:'res',value:'330 kΩ',zone:'hv'},
 {id:'R5',x:51,y:19,kind:'res',value:'104',zone:'hv'},
 {id:'C4',x:53.6,y:19,kind:'cap',value:'2.2 nF',zone:'hv'},
 {id:'D5',x:52.5,y:27,kind:'diode',value:'FR107',zone:'hv'},
 {id:'T2',x:53,y:44,kind:'bjt',value:'MJE13003',zone:'hv'},
 {id:'R2',x:42,y:47,kind:'res',value:'271',zone:'hv'},
 {id:'C3',x:48,y:52,kind:'cap',value:'22 nF',zone:'hv'},
 {id:'D6',x:60,y:40,kind:'diode',value:'1N4148',zone:'hv'},
 {id:'T1',x:12,y:47,kind:'bjt',value:'C945',zone:'hv'},
 {id:'R1',x:8,y:53,kind:'res',value:'102',zone:'hv'},
 {id:'C1',x:17,y:53,kind:'cap',value:'10 nF',zone:'hv'},
 {id:'R6',x:20,y:44,kind:'res',value:'471',zone:'hv'},
 {id:'TR1',x:66,y:24,kind:'xfmr',value:'EE19 · AUX + 2SEC',zone:'iso'},
 {id:'OK1',x:66,y:48,kind:'ic',value:'PC817',zone:'iso'},
 {id:'D7',x:80,y:10,kind:'diode',value:'FR107',zone:'lv'},
 {id:'D8',x:80,y:19,kind:'diode',value:'SR360',zone:'lv'},
 {id:'C6',x:88,y:10.5,kind:'cap',value:'470 µF / 25 V',zone:'lv'},
 {id:'C7',x:83,y:31,kind:'cap',value:'1000 µF / 16 V',zone:'lv'},
 {id:'J2',x:97,y:30,kind:'term',value:'OUT1 · OUT2 · COM',zone:'lv'},
 {id:'R7',x:76,y:44,kind:'res',value:'471',zone:'lv'},
 {id:'U1',x:79,y:54,kind:'ic',value:'TL431',zone:'lv'},
 {id:'R9',x:90,y:45,kind:'res',value:'103',zone:'lv'},
 {id:'R8',x:91,y:50,kind:'pot',value:'2.2–22 kΩ',zone:'lv'},
 {id:'C5',x:76,y:58,kind:'cap',value:'47 nF',zone:'lv'},
];
const ROUTES = [
 {id:'HV+',c:'#ed493b',p:[[22,12],[37,12],[46,12],[53,12],[66,12]]},
 {id:'HV−',c:'#398bd0',p:[[22,58],[37,58],[53,58],[53,49]]},
 {id:'COL',c:'#e88b35',p:[[53,44],[53,36],[53,27],[66,27]]},
 {id:'AUX',c:'#a47ad6',p:[[66,34],[60,34],[60,40],[48,40],[42,47]]},
 {id:'FB',c:'#bb85dc',p:[[42,47],[48,52],[53,49]]},
 {id:'OUT1',c:'#e9ae42',p:[[66,15],[80,10],[88,10.5],[97,25]]},
 {id:'OUT2',c:'#e36b43',p:[[66,19],[80,19],[83,31],[97,30]]},
 {id:'COM',c:'#398bd0',p:[[66,58],[76,58],[83,37],[97,35]]},
 {id:'LED',c:'#e5a34b',p:[[97,30],[90,45],[79,54],[76,48],[66,48]]},
];
const FAULTS:{id:Fault;label:string}[]=[
 {id:'none',label:'Aucune panne'}, {id:'r3',label:'R3 ouverte – pas de démarrage'},
 {id:'snubber',label:'Snubber ouvert / D5 absente'}, {id:'c2',label:'C2 sec'},
 {id:'d8',label:'D8 en court-circuit'}, {id:'c7',label:'C7 ESR élevé'},
 {id:'ok1',label:'OK1 coupé'}, {id:'c5',label:'C5 absent'}
];

interface Props { lang:Lang }
export const RccFlybackPcbView:React.FC<Props> = ({lang}) => {
 const [view,setView]=useState<'iso'|'top'>('iso');
 const [pivot,setPivot]=useState(35);
 const [elevation,setElevation]=useState(62);
 const [fault,setFault]=useState<Fault>('none');
 const [selected,setSelected]=useState('TR1');
 const [glow,setGlow]=useState(true);
 const [bottom,setBottom]=useState(true);
 const [labels,setLabels]=useState(true);
 const [running,setRunning]=useState(true);
 const [speed,setSpeed]=useState(1);
 const broken=(id:string)=>fault==='r3'&&id==='R3'||fault==='snubber'&&['R5','C4','D5'].includes(id)||fault==='c2'&&id==='C2'||fault==='d8'&&id==='D8'||fault==='c7'&&id==='C7'||fault==='ok1'&&id==='OK1'||fault==='c5'&&id==='C5';
 const stopped=!running||['r3','snubber','ok1'].includes(fault);
 const hiccup=fault==='d8';
 const values={hv:fault==='c2'?258:stopped?0:325,vce:fault==='snubber'?600:stopped?0:285,f:stopped?0:hiccup?18:42,ip:stopped?0:0.42,iled:stopped||fault==='ok1'?0:8.2,o1:stopped?0:12,o2:stopped?0:hiccup?3.4:5};
 const status=fault==='none'?(running?'RCC en marche · transfert d’énergie par le transformateur · deux sorties isolées.':'Alimentation arrêtée manuellement.'):
 fault==='r3'?'ARRÊT · R3 ouverte : aucun courant de démarrage, T2 reste bloqué.':
 fault==='snubber'?'PANNE CRITIQUE · réseau RCD interrompu : surtension collecteur, T2 détruit et F1 fondu (séquence pédagogique).':
 fault==='c2'?'ALERTE · C2 sec : bus HV fortement ondulé et échauffement du condensateur.':
 fault==='d8'?'HOQUET · D8 en court-circuit : limitation et redémarrages cycliques.':
 fault==='c7'?'ALERTE · C7 ESR élevée : ondulation de OUT2 fortement augmentée.':
 fault==='ok1'?'ARRÊT DE RÉGULATION · OK1 coupé : boucle TL431 isolée interrompue.':'C5 absent · compensation de boucle dégradée, stabilité non garantie.';
 const project=(x:number,y:number)=>{
  if(view==='top') return {x,y};
  const a=pivot*Math.PI/180, k=elevation/100;
  return {x:50+(x-50)*Math.cos(a)-(y-32)*Math.sin(a)*.42,
   y:32+(x-50)*Math.sin(a)*k+(y-32)*Math.cos(a)*k};
 };
 const xy=(p:number[])=>project(p[0],p[1]);
 const d=(pts:number[][])=>pts.map((p,i)=>{const q=xy(p);return (i?'L':'M')+q.x+' '+q.y}).join(' ');
 const chosen=PARTS.find(p=>p.id===selected)??PARTS[0];
 const drawPart=(p:Part)=>{
  const q=project(p.x,p.y),bad=broken(p.id),active=selected===p.id;
  const common={stroke:bad?'#ff5148':'#d7c58a',strokeWidth:.38};
  return <g key={p.id} transform={`translate(${q.x} ${q.y})`} onClick={()=>setSelected(p.id)} style={{cursor:'pointer'}} filter={glow&&(bad||active)?'url(#rccGlow)':undefined}>
   {active&&<circle r="4.8" fill="none" stroke="#fff" strokeWidth=".35" strokeDasharray="1 1"/>}
   {p.kind==='term'&&<><rect x="-3" y="-3" width="6" height="6" rx=".7" fill="#1c3028" {...common}/><circle r="1.15" fill="#d9a84e"/></>}
   {p.kind==='res'&&<><path d="M-4 0H-2 M2 0H4" stroke="#d4b46c" strokeWidth=".55"/><rect x="-2" y="-1.1" width="4" height="2.2" rx=".7" fill="#d6bd8a" stroke="#684c2e" strokeWidth=".3"/><path d="M-1 -1L-.4 1 M.3 -1L.9 1" stroke="#76502e" strokeWidth=".35"/></>}
   {p.kind==='diode'&&<><path d="M-4 0H-2 M2 0H4" stroke="#d4b46c" strokeWidth=".55"/><rect x="-2" y="-1.35" width="4" height="2.7" rx=".5" fill="#283034" {...common}/><path d="M1 -1.2V1.2" stroke="#f3d9a0" strokeWidth=".55"/><path d="M-1.2 -1L.6 0L-1.2 1Z" fill="#eee"/></>}
   {p.kind==='cap'&&<><circle r="3" fill="#233a31" {...common}/><path d="M-1 -1.7V1.7 M1 -1.7V1.7" stroke="#f1e8d4" strokeWidth=".65"/></>}
   {p.kind==='bjt'&&<><rect x="-3" y="-3.4" width="6" height="6.8" rx="1" fill="#263a3c" {...common}/><path d="M-1 -3.4V-5 M1 -3.4V-5 M0 3.4V5" stroke="#d4ad66" strokeWidth=".65"/><text y=".7" textAnchor="middle" fontSize="1.7" fill="#fff">NPN</text></>}
   {p.kind==='xfmr'&&<><rect x="-6" y="-7" width="12" height="14" rx="1" fill="#252d2c" stroke="#dfbd71" strokeWidth=".65"/><rect x="-4.5" y="-5.5" width="9" height="11" fill="#3d4840" stroke="#b9c1aa" strokeWidth=".35"/><path d="M-2.5 -4V4 M-.8 -4V4 M.8 -4V4 M2.5 -4V4" stroke="#dca74e" strokeWidth=".7"/></>}
   {p.kind==='ic'&&<><rect x="-4" y="-2.5" width="8" height="5" rx=".5" fill="#171f1b" {...common}/>{[-2,0,2].map(y=><path key={y} d={`M-5 ${y}H-4 M4 ${y}H5`} stroke="#d5b16b" strokeWidth=".5")}</>}
   {p.kind==='fuse'&&<rect x="-4" y="-1.3" width="8" height="2.6" rx="1" fill="#d6d1bd" {...common}/>}
   {p.kind==='mov'&&<circle r="3.2" fill="#b8a66e" {...common}/>}
   {p.kind==='pot'&&<><circle r="3" fill="#c6a65b" {...common}/><path d="M-2 2L2 -2L3 -3" stroke="#26372d" strokeWidth=".7"/></>}
   {labels&&<text y={p.kind==='xfmr'?9:6} textAnchor="middle" fontSize="2.3" fontWeight="bold" fill={bad?'#ff665b':'#f4f4e8'} stroke="#15382c" strokeWidth=".45" paintOrder="stroke">{p.id}</text>}
  </g>;
 };
 const callout=(x:number,y:number,label:string,val:string,color:string)=><g key={label}><path d={`M${xy([x,y]).x} ${xy([x,y]).y} l0 -5 l7 -4`} fill="none" stroke={color} strokeWidth=".35"/><rect x={xy([x,y]).x+5} y={xy([x,y]).y-12} width="17" height="7" rx=".8" fill="#10231d" stroke={color} strokeWidth=".3"/><text x={xy([x,y]).x+6} y={xy([x,y]).y-9.3} fontSize="2" fill="#dce9dc">{label}</text><text x={xy([x,y]).x+6} y={xy([x,y]).y-6.2} fontSize="2.2" fill={color}>{val}</text></g>;
 return <section className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 p-3 sm:p-4 space-y-3">
  <div className="flex flex-wrap justify-between items-center gap-2"><div><div className="text-sm font-black tracking-wide text-stone-900 dark:text-stone-100">RCC FLYBACK · DOUBLE SORTIE ISOLÉE</div><div className="text-[10px] uppercase tracking-widest text-stone-500">PCB FR-4 · 100 × 64 mm · 2 copper layers</div></div><div className="flex flex-wrap gap-1"><button onClick={()=>setView('iso')} className={`px-2 py-1 rounded text-xs border ${view==='iso'?'bg-emerald-600 text-white border-emerald-600':'border-stone-300 dark:border-stone-700'}`}>2,5D</button><button onClick={()=>setView('top')} className={`px-2 py-1 rounded text-xs border ${view==='top'?'bg-emerald-600 text-white border-emerald-600':'border-stone-300 dark:border-stone-700'}`}>Dessus 2D</button><button onClick={()=>setGlow(!glow)} className="px-2 py-1 rounded text-xs border border-stone-300 dark:border-stone-700">Glow {glow?'ON':'OFF'}</button><button onClick={()=>setBottom(!bottom)} className="px-2 py-1 rounded text-xs border border-stone-300 dark:border-stone-700">Cuivre dessous {bottom?'ON':'OFF'}</button></div></div>
  {view==='iso'&&<div className="grid grid-cols-2 gap-3"><label className="text-[10px] text-stone-500">Pivot {pivot}°<input className="w-full accent-emerald-600" type="range" min="-50" max="55" value={pivot} onChange={e=>setPivot(+e.target.value)}/></label><label className="text-[10px] text-stone-500">Élévation {elevation}%<input className="w-full accent-emerald-600" type="range" min="30" max="100" value={elevation} onChange={e=>setElevation(+e.target.value)}/></label></div>}
  <div className="rounded-xl overflow-hidden bg-[#14231e] p-2">
   <svg viewBox="-5 -9 112 85" className="w-full h-auto" role="img" aria-label="Carte électronique RCC Flyback à double sortie">
    <defs><linearGradient id="rccBoard" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#26754c"/><stop offset="1" stopColor="#103b2d"/></linearGradient><linearGradient id="rccEdge" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#c5ad70"/><stop offset="1" stopColor="#5c4d30"/></linearGradient><filter id="rccGlow"><feGaussianBlur stdDeviation="1.1" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><pattern id="rccGrid" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".12" fill="#fff" opacity=".22"/></pattern></defs>
    <path d={d([[0,0],[100,0],[100,64],[0,64],[0,0]])} transform={view==='iso'?'translate(0 3)':''} fill="url(#rccEdge)" stroke="#c6ae72" strokeWidth=".6"/>
    <path d={d([[0,0],[100,0],[100,64],[0,64],[0,0]])} fill="url(#rccBoard)" stroke="#c6ae72" strokeWidth=".7"/><path d={d([[1,1],[99,1],[99,63],[1,63],[1,1]])} fill="url(#rccGrid)"/>
    <path d={d([[66,1],[66,63]])} stroke="#f0e6c9" strokeWidth="1.1" strokeDasharray="1.5 .7"/><text {...xy([66,3])} fontSize="1.7" textAnchor="middle" fill="#f6d99c">ISOLATION</text>
    <text {...xy([32,4])} fontSize="2.5" textAnchor="middle" fill="#dcebdd">PRIMARY · HV</text><text {...xy([83,4])} fontSize="2.5" textAnchor="middle" fill="#dcebdd">SECONDARY · LV</text>
    {ROUTES.map(r=><g key={r.id}><path d={d(r.p)} fill="none" stroke="#0b1d16" strokeWidth="1.45"/><path d={d(r.p)} fill="none" stroke={r.c} strokeWidth=".55" strokeLinecap="round"/>{r.p.map((p,i)=><circle key={i} {...xy(p)} r=".55" fill="#dfb55e"/>)}</g>)}
    {bottom&&[[[5,35],[13,40],[22,38],[29,38],[37,45],[46,45]],[[97,35],[92,38],[83,39],[76,58],[66,58]],[[5,25],[13,25],[22,27],[29,27]],[[66,52],[75,52],[83,48],[90,50],[97,35]]].map((r,i)=><path key={i} d={d(r)} fill="none" stroke="#83c9ec" strokeWidth=".4" strokeDasharray="1 .8" opacity=".8"/>)}
    {!stopped&&ROUTES.map((r,i)=><path key={r.id+'pulse'} d={d(r.p)} fill="none" stroke="#fff" strokeWidth=".8" strokeDasharray=".3 4" opacity=".85"><animate attributeName="stroke-dashoffset" from="0" to="-18" dur={`${1.35/speed+i*.06}s`} repeatCount="indefinite"/></path>)}
    {PARTS.map(drawPart)}
    {callout(37,34,'HV BUS',values.hv+' V','#ffb45a')}{callout(53,44,'VCE',values.vce+' V','#f07858')}{callout(53,44,'FREQ',values.f+' kHz','#e7c36c')}{callout(66,24,'IP',values.ip+' A','#e8a44f')}{callout(66,48,'ILED',values.iled+' mA','#e8a44f')}{callout(97,30,'OUT1',values.o1+' V','#e9c15e')}{callout(97,35,'OUT2',values.o2+' V','#e9c15e')}
   </svg>
  </div>
  <div className="flex flex-wrap gap-2 items-center"><button onClick={()=>setRunning(!running)} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white">{running?'Arrêter':'Démarrer'}</button><button onClick={()=>setLabels(!labels)} className="px-3 py-1.5 rounded-lg text-xs border border-stone-300 dark:border-stone-700">Repères {labels?'ON':'OFF'}</button><label className="text-[10px] text-stone-500 flex items-center gap-2">Vitesse <input type="range" min=".5" max="3" step=".5" value={speed} onChange={e=>setSpeed(+e.target.value)}/>{speed}×</label></div>
  <div className={`rounded-lg p-3 text-xs leading-relaxed border ${fault==='none'&&running?'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900':fault==='c2'||fault==='c7'||fault==='c5'?'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-900':'bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-900'}`}>{status}</div>
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">{[['Bus HV',values.hv+' V'],['VCE T2',values.vce+' V'],['Fréquence',values.f+' kHz'],['Ip primaire',values.ip+' A'],['LED OK1',values.iled+' mA'],['OUT1',values.o1+' V'],['OUT2',values.o2+' V'],['ESR C7',fault==='c7'?'4.8 Ω':'0.08 Ω']].map(([k,v])=><div key={k} className="rounded-lg bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2"><div className="text-[10px] text-stone-500">{k}</div><div className="font-mono-num font-bold text-sm text-emerald-700 dark:text-emerald-300">{v}</div></div>)}</div>
  <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr] gap-2"><label className="text-xs text-stone-600 dark:text-stone-300">Panne simulée<select value={fault} onChange={e=>setFault(e.target.value as Fault)} className="mt-1 w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-2">{FAULTS.map(f=><option key={f.id} value={f.id}>{f.label}</option>)}</select></label><div className="text-xs rounded-lg border border-stone-200 dark:border-stone-800 p-2"><div className="font-bold text-stone-700 dark:text-stone-200">{chosen.id} · {chosen.value}</div><div className="text-stone-500">Position {chosen.x} × {chosen.y} mm · {chosen.zone.toUpperCase()}</div><div className={broken(chosen.id)?'text-rose-600 font-bold':''}>{broken(chosen.id)?'COMPOSANT DÉFAILLANT':'Composant sélectionné'}</div></div></div>
  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-stone-500"><span><i className="inline-block w-3 h-1 bg-sky-500 mr-1"/>0 V / retour</span><span><i className="inline-block w-3 h-1 bg-violet-500 mr-1"/>Potentiel intermédiaire</span><span><i className="inline-block w-3 h-1 bg-orange-500 mr-1"/>Tension élevée</span><span><i className="inline-block w-3 h-1 bg-red-500 mr-1"/>HV crête</span></div>
  <p className="text-[10px] text-stone-500">Modèle visuel pédagogique : les valeurs affichées sont des états paramétriques, pas une simulation SPICE ni une validation de sécurité secteur.</p>
 </section>;
};
