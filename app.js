(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const rich = (s,literal=false) => window.RichText?.html ? window.RichText.html(String(s??""),{literal}) : esc(s);
  const literal = s => rich(s,true);
  // In TSP stems each edge cost is a separate expression. Keep operand commas
  // inside their expression, but allow the list to wrap between costs on phones.
  const richProse = s => {
    if(!/,\s+k\([A-Z],\s*[A-Z]\)\s*=/.test(s))return rich(s);
    let out="",start=0;
    for(const m of s.matchAll(/(\(?)(\bk\([A-Z],\s*[A-Z]\)\s*=\s*\d+(?:\.\d+)?)(\)?[,]?)/g)){
      out+=rich(s.slice(start,m.index))+'<span class="edge-cost">'+m[1]+literal(m[2])+m[3]+'</span>';start=m.index+m[0].length;
    }
    return out+rich(s.slice(start));
  };
  // Inputs and attributes take plain strings, never a fragment of typeset HTML.
  const literalAttr = s => literal(s).replace(/<br\s*\/?\s*>/gi,"\n");
  const renderedProse = p => {
    // Source stems sometimes say “format like …” mid-sentence. Keep the example typable.
    const re=/\b(?:answer\s+format\b|format\s+(?:like|as)\b|format\s*:)[^\n]*/gi;
    let out="",start=0,m;while((m=re.exec(p))){out+=richProse(p.slice(start,m.index))+'<span class="answer-format">'+literal(m[0])+'</span>';start=re.lastIndex;}
    return out+richProse(p.slice(start));
  };
  const prose = s => String(s??"").trim().split(/\n(?:[ \t]*\n)+/).map(p=>'<p>'+renderedProse(p)+'</p>').join("");
  // Format only the displayed stem. Keep the source intact for search, copy and grading.
  function questionProse(q){
    if(!["practice","long","written","mock","traps"].includes(q.kind))return prose(q.prompt);
    const text=q.prompt.trim()
      .replace(/(?<!\bProf|\bvs|e\.g|i\.e|\.\.)([.?!])[ \t]+(?=[A-Z]|\(Format:)/g,"$1\n\n")
      .replace(/\n+(?=(?:Enter|Determine|Compute|Find|Format|Answer format|Which|What|How)\b)/g,"\n\n")
      .replace(/[ \t]+(?=\([1-9]\) [A-Za-z])/g,"\n");
    return text.split(/\n(?:[ \t]*\n)+/).map(part=>{
      const format=/^\(?(?:Answer )?Format:/i.test(part);
      return '<p class="study-paragraph'+(format?' format-note':'')+'">'+graphProse(part)+'</p>';
    }).join("");
  }
  // Wrap between neighbors/edges, never inside one node's list or edge cost.
  function graphProse(part){
    const entries=part.match(/\b(?:[A-Z]:\[[A-Z,]*\]|MoveGen\([A-Z]\) = \[[A-Z, ]*\]|[A-Z]\d*(?:->|→)[A-Z]\d* ?\(\d+\))(?:\)?[,.])?/g);
    if(!entries||entries.length<3)return renderedProse(part);
    const group=entries.join(" "),at=part.indexOf(group);
    if(at<0)return renderedProse(part);
    const wide=group.startsWith("MoveGen(")?" wide":"";
    return renderedProse(part.slice(0,at))+'<span class="graph-values'+wide+'">'+
      entries.map(entry=>'<span>'+literal(entry)+'</span>').join(" ")+'</span>'+
      renderedProse(part.slice(at+group.length));
  }
  const list = v => Array.isArray(v) ? v : v ? [v] : [];
  const letter = i => String.fromCharCode(65 + i);
  const pad = n => String(n).padStart(2, "0");
  const icons = {
    speaker:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    muted:'<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>',
    search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
    settings:'<path d="M4 7h7m5 0h4M4 17h3m5 0h8"/><circle cx="13.5" cy="7" r="2.5"/><circle cx="9.5" cy="17" r="2.5"/>',
    keyboard:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5 9h2m2 0h2m2 0h2m2 0h2M5 12h2m2 0h2m2 0h2m2 0h2m-12 3h10"/>',
    right:'<path d="M4 12h15m-6-6 6 6-6 6"/>', next:'<path d="m9 5 7 7-7 7"/>', back:'<path d="m15 5-7 7 7 7"/>',
    paper:'<path d="M6 3h11l3 3v15H6zM16 3v5h4M9 12h8m-8 4h6M3 7v14"/>',
    topic:'<path d="M3 6h8l2 2h8v12H3zM3 6V4h7l2 2"/>',
    clock:'<circle cx="12" cy="13" r="8"/><path d="M12 8v5l3 2M9 2h6m-3 0v3"/>',
    trap:'<path d="m3 18 5-11 5 10 4-10 4 4M17 7h4m-4 0v4"/>',
    written:'<path d="m5 16-1 4 5-1L20 8l-4-4zM14 6l4 4M12 20h9"/>',
    flag:'<path d="M5 21V4m0 1c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>',
    retry:'<path d="M4 11a8 8 0 1 1 1 7M4 4v7h7"/>',
    bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
    copy:'<rect x="8" y="8" width="12" height="13" rx="1"/><path d="M16 6V3H4v14h2"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M7 3v5m10-5v5M3 10h18m-14 5h3"/>',
    plus:'<path d="M5 12h14m-7-7v14"/>', close:'<path d="m6 6 12 12M6 18 18 6"/>',
    zoom:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
    down:'<path d="m5 9 7 7 7-7"/>'
    ,text:'<path d="M4 5h16M4 10h11M4 15h16M4 20h9"/>', scan:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m4 17 5-6 4 4 3-3 4 5"/>'
  };
  const icon = k => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+(icons[k]||"")+'</svg>';
  document.querySelectorAll("[data-icon]").forEach(e => e.innerHTML=icon(e.dataset.icon));
  const PAPER = { "2026T3Q2":"Sep 2026 Quiz 2", "2026T2AN":"May 2026 ET · AN", "2026T2FN":"May 2026 ET · FN", "2026T1AN":"Jan 2026 ET · AN", "2026T1FN":"Jan 2026 ET · FN", "2025T3AN":"Sep 2025 ET · AN", "2025T3FN":"Sep 2025 ET · FN", "2025T2AN":"May 2025 ET · AN", "2025T2FN":"May 2025 ET · FN"};
  const modules = window.CURRICULUM || [], extras = window.EXTRAS || {}, papers=window.PAST_PAPERS||{};
  const bank=new Map(), tracks=new Map(), canonical=new Map();
  const counts={pastPaper:0,practice:0,long:0,mock:0,traps:0,written:0,assignments:0};
  const norm = v => String(v??"").trim().toLowerCase().replace(/[`$'"]/g,"").replace(/\*\*/g,"^").replace(/≤/g,"<=").replace(/≥/g,">=").replace(/\s+/g,"");
  const decimal = /^-?\d+(?:\.\d+)?$/;
  const numberToken = "[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)";
  const rangeText = new RegExp("^("+numberToken+")\\s+to\\s+("+numberToken+")$","i");
  const rangePair = new RegExp("^\\[\\s*("+numberToken+")\\s*,\\s*("+numberToken+")\\s*\\]$");
  const numericInput = new RegExp("^"+numberToken+"$");
  function sameSA(value, accepted, bitAnswer=false) {
    const v=String(value??"").trim(), n=norm(v), frac=s=>s.replace(/1\/10/g,"0.1").replace(/1\/5/g,"0.2").replace(/1\/4/g,"0.25").replace(/1\/2/g,"0.5");
    return !!n && accepted.some(item=>{
      const a=String(item).trim(), range=a.match(rangeText)||a.match(rangePair);
      if(range)return numericInput.test(v)&&+v>=Math.min(+range[1],+range[2])&&+v<=Math.max(+range[1],+range[2]);
      if(/^0\d+$/.test(a)||bitAnswer&&/^[01]+$/.test(a))return v===a;
      return n===norm(a) || (decimal.test(v)&&decimal.test(a)&&Math.abs(+v - +a)<.001) || frac(n)===frac(norm(a));
    });
  }
  function formatHint(p){
    const hint=String(p.placeholder||p.q_txt?.match(/answer format:\s*([^\n.]+)/i)?.[1]||"").trim().replace(/^e\.?g\.?[, :]*\s*/i,"");
    if (hint && hint.length<90 && !p.accept?.some(k=>norm(k)&&norm(hint).includes(norm(k)))) return "e.g. "+hint;
    const example=String(p.accept?.[0]??"");
    if (example.includes(",")) return "e.g. "+(/\d/.test(example)?"2,4,1":"X,Y,Z");
    if (/[<>≤≥]/.test(example)) return "e.g. x < 4";
    if (/^(?:yes|no)$/i.test(example)) return "e.g. yes or no";
    if (decimal.test(example)) return "e.g. "+(example==="12"?"8":"12");
    return "e.g. a short answer";
  }
  const legacyChoices=new Map(),beforeContent=new Map();
  const isBitPrompt=prompt=>/(?:\bbit[\s-]*string|\bbinary\s+(?:code|string)|\b\d+[\s-]+bits?\b)/i.test(prompt);
  function fingerprint(value){
    const str=JSON.stringify(value);let h=2166136261;
    for(let i=0;i<str.length;i++)h=Math.imul(h^str.charCodeAt(i),16777619);
    return str.length.toString(36)+"-"+(h>>>0).toString(36);
  }
  function normalize(p,kind,source,extra,rewritten=false) {
    const id=extra.id||p.qid||p.id, options=list(p.options), optText=rewritten?[]:window.OPTION_TEXT?.[id]?.options||[], imgs=window.OPTION_IMAGES?.[id]||[];
    const correct=p.correctIndices||options.flatMap((o,i)=>o.ok?[i]:[]);
    const choices=options.map((o,i)=>{
      const original=typeof o==="string"?o:o.text;
      const text=optText[i]?.trim()||((original&&(rewritten||kind==="assignments"||original!==letter(i)))?original:"");
      return {text,img:!text&&imgs[i]||"",label:letter(i)};
    });
    const q={id, kind, source, module:p.module, type:p.type||"SA", num:p.qnum, marks:p.marks||"", prompt:p.q_txt||p.prompt||"", passage:p.comp_txt||"", images:p.comp_imgs||(p.comp_img?[p.comp_img]:[]), image:p.q_img||"", svg:p.svg||"", choices, correct, accept:list(p.accept), hint:list(p.hints), steps:list(p.steps||p.solution), trap:p.trap||"", model:p.modelAnswer||"", keywords:list(p.keywords), key:p.official_key||"", format:formatHint(p),...extra};
    q.keyDisputed=!!p.keyDisputed;
    q.bitAnswer=isBitPrompt(q.prompt);
    q.breakdown=list(p.breakdown).filter(b=>b?.prompt).map((b,i)=>({...normalize(b,"part","",{id:id+"-part-"+i},true),label:b.label,takeaway:b.takeaway}));
    q.group=q.images.join("|")||((q.passage&&(kind==="pastPaper"||kind==="assignments"))?source+":"+q.passage:id);
    return q;
  }
  // Apply wording after key/edition normalization. The original grouping, option
  // positions and accepted answers must stay stable for saved attempts and sets.
  function standalone(q) {
    const edit=window.STANDALONE?.[q.id];
    if(!edit)return;
    const {options,...fields}=edit;
    Object.assign(q,fields);
    if(edit.prompt)q.amendedPrompt=true;
    if(options)q.choices=q.choices.map((choice,i)=>({...choice,text:options[i]}));
  }
  function add(p,kind,source,extra={}) {
    const id=extra.id||p.qid||p.id,override=["practice","mock","traps"].includes(kind)&&window.OPTION_REWRITE?.[p.qid||id];
    let q;if(override&&Array.isArray(override.options)&&Array.isArray(override.correctIndices)){
      legacyChoices.set(id,normalize(p,kind,source,extra));
      q=normalize({...p,...override,steps:override.steps??override.solution??p.steps??p.solution,official_key:""},kind,source,extra,true);
    }else q=normalize(p,kind,source,extra);
    const sourceId=extra.sourceId||p.qid||id,fix=window.CONTENT_FIX?.[sourceId]||{};
    const parts=fix.breakdown??window.BREAKDOWN_REWRITE?.[sourceId];
    if(Object.keys(fix).length||parts){
      const old=q, edited={...p,...(override||{}),...fix,options:fix.options??override?.options??p.options,
        steps:fix.steps??fix.solution??old.steps,breakdown:parts??p.breakdown};
      if(fix.options&&!fix.correctIndices){
        if(fix.options.some(o=>o&&typeof o==="object"&&"ok" in o))delete edited.correctIndices;
        else edited.correctIndices=old.correct;
      }
      const answerChange=["accept","options","correctIndices"].some(k=>Object.hasOwn(fix,k));
      const next=normalize(edited,kind,source,extra,!!override||!!fix.options);
      q={...next,prompt:fix.q_txt??fix.prompt??old.prompt,passage:fix.comp_txt??old.passage,
        steps:list(edited.steps),format:fix.format??fix.placeholder??old.format,
        noteAfter:fix.noteAfter??"",takeaway:fix.takeaway??"",key:answerChange?"":old.key,
        amendedPrompt:old.amendedPrompt||fix.q_txt!=null||fix.prompt!=null,amendedPassage:old.amendedPassage||fix.comp_txt!=null};
      q.bitAnswer=isBitPrompt(q.prompt);
      if(answerChange){beforeContent.set(id,old);q.answerEdition=fingerprint([q.accept,q.choices,q.correct]);}
      if(parts)q.guideEdition=fingerprint(parts);
      q.group=q.images.join("|")||((q.passage&&(kind==="pastPaper"||kind==="assignments"))?source+":"+q.passage:id);
    }
    standalone(q);
    q.breakdown.forEach(standalone);
    bank.set(id,q);counts[kind]++;return q;
  }
  const groupQs = qs => {
    const by=new Map();
    for(const q of qs){if(!by.has(q.group))by.set(q.group,[]);by.get(q.group).push(q);}
    return [...by.values()];
  };
  // Partition ordered, indivisible passage groups; avoid short tails and oversize sets.
  function chunk(gs,maxSize=7){
    const n=gs.length, cost=Array(n+1).fill(Infinity), end=Array(n);cost[n]=0;
    for(let i=n-1;i>=0;i--){let size=0;for(let j=i;j<n;j++){
      size+=gs[j].length;if(size>maxSize&&j>i)break;
      const c=(size-5)**2+(size<3?70:0)+cost[j+1];
      if(c<cost[i]){cost[i]=c;end[i]=j+1;}
    }}
    const sets=[];for(let i=0;i<n;i=end[i])sets.push(gs.slice(i,end[i]).flat().map(q=>q.id));return sets;
  }
  function register(k,title,sets,parent) {
    const t={k,title,sets,parent};tracks.set(k,t);
    sets.forEach((set,i)=>set.forEach((id,j)=>{if(!canonical.has(id))canonical.set(id,{k,i,j});}));return t;
  }
  for(const [term,title] of Object.entries(PAPER)){
    const qs=(papers[term]||[]).map(q=>{
      const fix=window.QUESTION_FIX?.[q.qid]||{};
      return add({...q,...fix},"pastPaper",title,{term,alsoIn:q.alsoIn,section:q.section,quizAnswer:term==="2026T3Q2"?q.yourAns:null,quizStatus:q.yourStatus,amendedPrompt:!!fix.q_txt,amendedPassage:!!fix.comp_txt});
    }), gs=groupQs(qs);
    register(term,title,chunk(gs),"papers");
  }
  const writtenPractice=[];
  for (const m of modules){
    // The later EX01–EX10 expansion was inserted among the original questions.
    // Keep the original booklet question numbers when sorting by difficulty.
    const original=m.practice.filter(p=>!/-EX\d+$/.test(p.id)),added=m.practice.filter(p=>/-EX\d+$/.test(p.id));
    const ps=[...original,...added].map((p,i)=>add(p,"practice","Practice · "+m.id,{module:m.id,num:i+1,category:p.category}));
    writtenPractice.push(...ps.filter(q=>q.type==="SUBJ"));
    const long=add(m.l1,"long","Long problem · "+m.id,{id:m.id+"-L1",module:m.id,type:"LONG",num:1,prompt:m.l1.problem,steps:m.l1.walkthroughSteps,table:m.l1.tableRows,headers:m.l1.tableHeaders});
    // Keep each question in one library track. Day sets reference these same IDs.
    const drills=ps.filter(q=>q.type!=="SUBJ").sort((a,b)=>{
      const level=q=>m.practice.find(p=>p.id===q.id).level;
      return level(a).localeCompare(level(b));
    });
    register(m.id,m.title,[...chunk(groupQs(drills)),[long.id]],"topics");
  }
  const mock=(extras.mock_predicted_2026T3||[]).map(q=>add(q,"mock","Mock paper"));
  const traps=(extras.trapsExam||[]).map(q=>add(q,"traps","Trap check · "+q.module,{id:"trap-"+q.id,num:q.id,sourceId:q.qid}));
  const oldTrapRows=new Map((extras.traps_32||[]).map(q=>{const id="trap-"+q.id;return [id,normalize({accept:[q.checkAns]},"traps","Trap check · "+q.module,{module:q.module,id,num:q.id,prompt:q.checkQ,trap:q.rule})];}));
  const written=(extras.subjective_15||[]).map((q,i)=>add(q,"written","Written · "+q.module,{type:"SUBJ",num:i+1}));
  register("mock","Mock paper",chunk(groupQs(mock)),"home");
  register("traps","Trap checks",chunk(groupQs(traps)),"home");
  register("written","Written",chunk(groupQs([...written,...writtenPractice])),"home");
  const assignments=[...(window.SEEK_ASSIGNMENTS||[])].filter(a=>a.questions?.length).sort((a,b)=>a.week-b.week||(["GA","PA","BONUS"].indexOf(a.kind)-["GA","PA","BONUS"].indexOf(b.kind))||a.id.localeCompare(b.id,undefined,{numeric:true}));
  // A partial rollout can already include clean PA stems while the old GA scans still show keys.
  const archiveStyle=window.SEEK_SCAN_STYLE||(window.SEEK_ASSIGNMENTS_META?.clean?"dark-native-clean":"legacy-review");
  for(const a of assignments){
    const qs=a.questions.map(p=>{
      const clean=(p.scanStyle||a.scanStyle||(a.kind==="PA"?"dark-native-clean":archiveStyle))==="dark-native-clean";
      const official=(p.options||[]).some(o=>o.ok===true)||!!p.accept?.length;
      const key=a.kind==="PA"&&!official&&["MCQ","MSQ","SA"].includes(p.type)?window.SEEK_KEYS?.[p.qid]:null;
      const choices=!!p.options?.length,indices=Array.isArray(key?.ok)?[...new Set(key.ok)]:[];
      const valid=choices?indices.length>0&&indices.every(i=>Number.isInteger(i)&&i>=0&&i<p.options.length)&&(p.type!=="MCQ"||indices.length===1):Array.isArray(key?.accept)&&key.accept.some(v=>String(v).trim());
      const unofficial=!!(key&&["low","medium","high"].includes(key.confidence)&&valid);
      const keyed=unofficial?{...p,...(choices?{correctIndices:indices}:{accept:key.accept}),steps:key.steps??p.steps}:p;
      return add(keyed,"assignments",a.title,{assignmentKind:a.kind,week:a.week,module:window.SEEK_MODULES?.[p.qid]||p.module,cleanScan:clean,noKey:!official&&!unofficial,unofficial,confidence:key?.confidence,caveat:key?.confidence==="none"?list(key.steps):[],priorAnswer:p.yourAnswer});
    });
    register(a.id,a.title,chunk(groupQs(qs),8),"assignments");
  }
  const plan=window.buildStudyPlan({assignments,mock,register,bank,groupQs,chunk});
  window.__bankReport=()=>({...counts,unique:bank.size,papers:Object.keys(papers).length,topics:modules.length,assignmentCount:assignments.length,writtenTrack:written.length+writtenPractice.length,breakdown:Object.fromEntries(Object.keys(counts).map(k=>[k,[...bank.values()].filter(q=>q.kind===k&&q.breakdown.length).length]))});
  const keyOf=q=>q.noKey?"No key supplied":q.type==="LONG"?q.steps.join("\n"):q.type==="SUBJ"?q.model:q.key||(q.choices.length?q.correct.map(letter).join(", "):[...new Map(q.accept.map(v=>[norm(v),v])).values()].join(" or "))||"";
  const autoGrade=(q,v)=>q.choices.length?Array.isArray(v)&&v.length===q.correct.length&&q.correct.every(i=>v.includes(i)):sameSA(v,q.accept,q.bitAnswer);
  const hasAnswer=v=>Array.isArray(v)?v.length>0:!!String(v??"").trim();
  const writtenQ=q=>q.type==="SUBJ"||q.type==="LONG"||q.type==="CODE";
  const selfQ=q=>writtenQ(q)||q.noKey;
  const typeName=q=>q.type==="SUBJ"?"Written":q.type==="LONG"?"Long problem":q.type;
  function recolor(svg){
    return svg.replace(/<(text|tspan|rect|circle|ellipse|polygon|polyline|line|path|svg|g)\b[^>]*>/gi,(tag,node)=>tag.replace(/(fill|stroke)="(#[0-9a-f]{3,8}|white|black)"/gi,(_,key,color)=>{
      const c=color.toLowerCase(),isText=/^(text|tspan)$/i.test(node),plane=/^(rect|circle|ellipse|polygon)$/i.test(node);
      return key+'="'+(isText?"#20201f":key==="stroke"?"#565650":plane?(/^(#1c1c1e|#000000|#000|black)$/.test(c)?"#ffffff":"#f4f3ef"):"#41413e")+'"';
    })).replace(/background(?:-color)?:\s*#[a-f\d]+/gi,"background:#fff");
  }
  const fig=q=>window.EXAM_FIGS?.[q.sourceId||q.id]||(q.svg?recolor(q.svg):"");
  const LS="cs3003_17_day_plan_v1";
  const aliases=new Map();
  for(const group of Object.values(window.PAST_PAPERS_DEDUP||{}))for(const {keptQid,removedQid} of group){aliases.set(keptQid,removedQid);aliases.set(removedQid,keptQid);}
  for(const q of traps){aliases.set(q.id,q.sourceId);aliases.set(q.sourceId,q.id);}
  const familyIds=id=>aliases.has(id)?[id,aliases.get(id)]:[id];
  const empty=()=>({activity:{},reading:{},attempts:{},flags:{},sessions:{},guides:{},seen:{},exposed:{},serial:0,xp:0,days:[],last:null,activeMock:null,shortcuts:true,scans:"dark",effects:true,sound:true,pin:0});
  let state=empty(),storageOK=true,baseline=null,readOnly=false,pendingWrites=0;
  try{baseline=localStorage.getItem(LS);const saved=JSON.parse(baseline||"{}");if(saved&&typeof saved==="object"&&!Array.isArray(saved))Object.assign(state,saved);}catch{storageOK=false;}
  for(const k of ["reading","attempts","flags","sessions","guides","seen","exposed"])if(!state[k]||typeof state[k]!=="object"||Array.isArray(state[k]))state[k]={};
  if(!Array.isArray(state.days))state.days=[];if(!Number.isFinite(state.xp))state.xp=0;
  function limitControls(){
    if(!readOnly)return;
    document.querySelectorAll('[data-act="read-note"],.sheet input,.sheet textarea,[data-act="check"],[data-act="retry-now"],[data-act="grade"],[data-act="guide"],[data-act="solution"],[data-act="copy"],[data-act="portal"],[data-act="hint"],[data-act="submit-mock"],[data-act="submit-now"],[data-act="mock-start"],[data-act="import"],[data-act="export"],[data-act="reset"],#reward-sound,#shortcuts,#effects,#sound,[name=scans]').forEach(el=>el.disabled=true);
  }
  function stale(){
    if(!readOnly){
      readOnly=true;$("#stale-tab").hidden=false;closeDialog();limitControls();speak($("#stale-tab span").textContent);
      // Discard any in-memory change that lost the lock race. Keep the reader
      // on the same question even if both tabs had just allocated session s1.
      const id=live().q?.id;
      queueMicrotask(()=>{
        try{state=Object.assign(empty(),JSON.parse(localStorage.getItem(LS)||"{}"));reconcileXP(state);}catch{return;}
        if(id&&live().q?.id!==id)openQ(id);else render();
      });
    }
    return false;
  }
  // Elect one writer with a real exclusive lock. While held, keystrokes and
  // marks commit synchronously, including just before a reload. A fresh tab
  // requests a handoff; a stale snapshot still cannot commit under the lock.
  const handoff=typeof BroadcastChannel!=="undefined"?new BroadcastChannel(LS):null;
  let writer=false,acquiring=false,releaseWriter=null,queue=[];
  function yieldWriter(){if(writer){writer=false;releaseWriter();releaseWriter=null;}}
  if(handoff)handoff.onmessage=yieldWriter;
  window.addEventListener("pagehide",yieldWriter);
  window.addEventListener("beforeunload",()=>{if(writer)rewards.tick();});
  function commit(payload){
    try{
      if(readOnly||localStorage.getItem(LS)!==baseline)return stale();
      if(payload!==baseline)localStorage.setItem(LS,payload);
      baseline=payload;return true;
    }catch{toast("Progress could not be saved on this device.");return false;}
  }
  function save(next=state){
    if(readOnly||!storageOK)return false;
    const payload=JSON.stringify(next);
    if(writer)return commit(payload);
    if(!navigator.locks){storageOK=false;toast("This browser cannot safely save progress. Use a browser with Web Locks.");return false;}
    pendingWrites++;
    const result=new Promise(resolve=>queue.push({payload,resolve}));
    if(!acquiring){
      acquiring=true;
      if(handoff)handoff.postMessage("request");
      navigator.locks.request(LS,async()=>{
        acquiring=false;
        const held=new Promise(resolve=>releaseWriter=resolve);
        writer=true;
        for(const entry of queue.splice(0)){entry.resolve(commit(entry.payload));pendingWrites--;}
        // Simultaneous contenders can both have sent their requests before the
        // first acquired the lock. Never strand an already-queued contender.
        if(!handoff||readOnly||(await navigator.locks.query()).pending.some(lock=>lock.name===LS))yieldWriter();
        await held;
      }).catch(()=>{acquiring=false;for(const entry of queue.splice(0)){entry.resolve(false);pendingWrites--;}toast("Progress could not be saved on this device.");});
    }
    return result;
  }
  window.addEventListener("storage",e=>{if((e.key===LS||e.key===null)&&localStorage.getItem(LS)!==baseline)stale();});
  window.addEventListener("beforeunload",e=>{if(pendingWrites){e.preventDefault();e.returnValue="";}});
  const latest=id=>[state.attempts[id]?.at(-1),state.attempts[aliases.get(id)]?.at(-1)].filter(Boolean).sort((a,b)=>b.at-a.at)[0];
  function expose(q,r){
    r.seen=true;
    if(!latest(q.id))for(const id of familyIds(q.id))state.exposed[id]=true;
  }
  function migrateExposure(progress){
    for(const session of Object.values(progress.sessions))for(const [id,r] of Object.entries(session?.rows||{})){
      if(!r?.seen)continue;
      const ids=familyIds(id),first=Math.min(...ids.map(k=>progress.attempts[k]?.[0]?.at??Infinity));
      if(first===Infinity||r.mark?.at===first)for(const k of ids)progress.exposed[k]=true;
    }
  }
  migrateExposure(state);
  for(const [id,other] of aliases)if(state.attempts[id]?.some(a=>a.ok)){state.seen[id]=true;state.seen[other]=true;}
  const status=id=>{const m=latest(id);return m?.ok?"ok":m?.grade==="Partial"?"partial":m?"bad":"";};
  const needsReview=id=>{const m=latest(id);return m?.ok===false||m?.reviewDue===true;};
  const day=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
  function streak(){const d=new Date(),days=new Set(state.days);if(!days.has(day(d)))d.setDate(d.getDate()-1);let n=0;while(days.has(day(d))){n++;d.setDate(d.getDate()-1);}return n;}
  function award(xp){
    state.xp=roundXP(state.xp+xp);
    const today=day(new Date());
    if(!state.days.includes(today))state.days.push(today);
  }
  async function readNote(el){
    const key=el.dataset.note;
    if(!revision.validNote(key)||state.reading[key]||!el.closest(".revision-module"))return;
    const progress=state,today=day(new Date()),wasActive=state.days.includes(today);
    state.reading[key]=true;
    const xp=revision.points(key);
    award(xp);
    if(!await save()){
      delete progress.reading[key];
      progress.xp-=xp;
      if(!wasActive)progress.days=progress.days.filter(d=>d!==today);
      if(!readOnly)toast("Reading progress couldn't be saved.");
      return;
    }
    if(el.isConnected&&state===progress)revision.complete(el,trail);
  }
  const correctXP=15,roundXP=n=>Math.round(n*100)/100;
  const earnsXP=mark=>mark.ok&&mark.grade!=="Not answered"&&hasAnswer(mark.answer);
  function partialMSQ(q,answer){
    return q?.type==="MSQ"&&!q.noKey&&Array.isArray(answer)&&answer.length>0&&
      answer.length<q.correct.length&&new Set(answer).size===answer.length&&answer.every(i=>q.correct.includes(i));
  }
  function scoreXP(id,mark){
    if(earnsXP(mark))return correctXP;
    const q=bank.get(id)||bank.get(aliases.get(id));
    return mark.grade==="Partial"&&partialMSQ(q,mark.answer)?roundXP(correctXP*mark.answer.length/q.correct.length):0;
  }
  function questionXP(id,mark){
    const paid=familyIds(id).reduce((sum,key)=>(state.attempts[key]||[]).reduce((n,m)=>n+m.xp,sum),0);
    return Math.max(0,roundXP(scoreXP(id,mark)-paid));
  }

  // Pay only improvements to the best score across aliases. Update saved
  // session copies too, preserving reading rewards and unrelated XP.
  function reconcileXP(progress){
    const visited=new Set(),repaired=new Map();
    let total=0,oldQuestions=0,newQuestions=0;
    for(const key of Object.keys(progress.reading)){
      if(revision.validNote(key)&&progress.reading[key])total+=revision.points(key);
    }
    for(const id of Object.keys(progress.attempts)){
      if(visited.has(id))continue;
      const history=[];
      for(const key of familyIds(id)){
        visited.add(key);
        for(const mark of progress.attempts[key]||[])history.push({key,mark});
      }
      history.sort((a,b)=>a.mark.at-b.mark.at);
      let paid=0;
      for(const {key,mark} of history){
        const amount=Math.max(0,roundXP(scoreXP(key,mark)-paid));
        oldQuestions+=mark.xp||0;
        newQuestions+=amount;
        paid=roundXP(paid+amount);
        if(mark.xp===amount)continue;
        mark.xp=amount;
        repaired.set(key+":"+mark.at,amount);
      }
    }
    if(repaired.size){
      for(const session of Object.values(progress.sessions))for(const [id,row] of Object.entries(session.rows||{})){
        const value=repaired.get(id+":"+row.mark?.at);
        if(value!==undefined)row.mark.xp=value;
      }
    }
    const xp=roundXP(Math.max(progress.xp-oldQuestions,total)+newQuestions);
    const changed=xp!==progress.xp||repaired.size>0;
    progress.xp=xp;
    return changed;
  }
  function record(s,q,r,ok,grade){
    if(r.mark)return;
    const wasNew=!attempted(q.id),pending=needsReview(q.id),previous=s.rows[q.id];
    // A retry replaces the displayed response, not the history or the review obligation.
    const retry=previous.retry===r;
    if(retry){
      r.priorXP=roundXP((previous.priorXP||0)+previous.mark.xp);
      s.rows[q.id]=r;
    }
    const mark={ok,grade:grade||(ok?"Correct":partialMSQ(q,r.value)?"Partial":"Missed"),at:Date.now(),answer:Array.isArray(r.value)?r.value.slice():r.value??""};
    if(ok&&retry&&pending)mark.reviewDue=true;
    if(ok&&s.k.startsWith("recall-"))mark.recallDay=Number(s.k.slice(7));
    mark.xp=questionXP(q.id,mark);
    const a=state.attempts[q.id]||=[];
    if(ok){state.seen[q.id]=true;if(aliases.has(q.id))state.seen[aliases.get(q.id)]=true;}
    r.mark=mark;a.push(mark);award(mark.xp);save();
    if(!s.timed||state.activeMock!==s.id)trail.marked(s,q,mark,wasNew,ok&&pending&&!retry);
  }
  const reviewIds=k=>[...bank.keys()].filter(id=>k==="mistakes"?needsReview(id):state.flags[id]);
  function retrySets(day){
    const ids=reviewIds("mistakes").filter(id=>trail.source(id)<=day);
    return chunk(groupQs(ids.map(id=>bank.get(id))));
  }
  const filters=["All","Unsolved","Mistakes","Flagged"],filterByTrack=new Map();
  function filteredSets(t){
    const f=filterByTrack.get(t.k)||"All";
    return f==="All"?t.sets:t.sets.map(ids=>ids.filter(id=>f==="Unsolved"?status(id)!=="ok":f==="Mistakes"?needsReview(id):state.flags[id]));
  }
  const following=(sets,i)=>sets.findIndex((ids,j)=>j>i&&ids.length);
  function track(k){
    // Keep older plan bookmarks and saved scripts readable.
    if(k==="day-16"||k==="day-17")return plan.at(-1);
    if(k?.startsWith("recall-"))return trail.reviewTrack(k);
    if(/^retry-([1-9]|1[0-5])$/.test(k)){
      const number=Number(k.slice(6));
      return {k,number,parent:"retry",title:"Day "+number+" · Wrong questions",sets:retrySets(number)};
    }
    if(k==="mistakes"||k==="flagged")return {k,title:k==="mistakes"?"Mistakes":"Flagged",sets:chunk(groupQs(reviewIds(k).map(id=>bank.get(id)))),parent:"home"};
    return tracks.get(k);
  }
  function newSession(k,i,sets=track(k)?.sets, timed=false){
    if(!sets?.[i]?.length)return null;
    const id="s"+(++state.serial);
    const s={id,k,i,ids:sets[i].slice(),index:0,rows:{},done:false,timed,created:Date.now()};
    if(k==="mistakes"||k==="flagged"||!timed&&track(k)?.parent!=="plan"&&sets!==track(k)?.sets)s.deck=sets;
    if(timed){s.deadline=Date.now()+90*60000;state.activeMock=id;}
    state.sessions[id]=s;save();return s;
  }
  const row=(s,id)=>s.rows[id]||(s.rows[id]={});
  // A saved v1 index refers to the original wording/order. New attempts use the new key.
  function edition(id,r){
    const q=bank.get(id);
    const g=state.guides[id];
    if(g&&g.edition!==q.guideEdition){
      if(q.breakdown.length)state.guides[id]={index:0,parts:[],assisted:g.assisted,edition:q.guideEdition};
      else delete state.guides[id];
      r.guideOpen=false;
    }
    if(q.kind==="traps"){
      if(!r.examTrap&&(r.mark||hasAnswer(r.value))&&oldTrapRows.has(id))return oldTrapRows.get(id);
      r.examTrap=true;
    }
    // A PA that was already self-marked should not become an automatic attempt
    // merely because an optional derived key was installed between sessions.
    if(q.unofficial&&(r.paSelf||r.compare||r.mark?.grade==="Got it"))return {...q,noKey:true,unofficial:false,confidence:null,correct:[],accept:[],steps:[]};
    if(legacyChoices.has(id)){
      if(!r.rewrittenChoices&&(hasAnswer(r.value)||r.mark))return legacyChoices.get(id);
      r.rewrittenChoices=true;
    }
    if(r.answerEdition!==q.answerEdition){
      if(r.mark){
        if(!r.answerEdition&&beforeContent.has(id))return {...beforeContent.get(id),breakdown:[]};
        return {...q,historical:true}; // archive the mark, never apply a new key to old indices
      }
      if(hasAnswer(r.value)||r.compare){delete r.value;delete r.compare;r.editionReset=true;}
      r.answerEdition=q.answerEdition;r.open=false;r.guideOpen=false;
    }
    return q;
  }
  const available=s=>!!(s&&Array.isArray(s.ids)&&s.ids.length&&s.ids.every(id=>bank.has(id))&&track(s.k)&&s.rows);
  const path=()=>location.hash.slice(1).split("/").map(decodeURIComponent);
  const live=()=>{const [v,sid,idx]=path();if(v!=="solve")return {};const s=state.sessions[sid];if(!available(s))return {};const j=Math.max(0,Math.min(s.ids.length-1,parseInt(idx,10)||0)),id=s.ids[j],saved=row(s,id),r=!s.done&&!s.timed&&saved.retry||saved;return {s,j,q:edition(id,r),r};};
  function go(p){if(location.hash==="#"+p)render(true);else location.hash=p;}
  function position(s,j){go("solve/"+s.id+"/"+j);}
  function begin(k,i=0,j=null,fresh=false,sets=null){
    let t=track(k);if(!t)return;
    const ids=(sets||t.sets)[i];if(!ids?.length)return;
    // Returning to a review list should open a fresh attempt, not a locked answer.
    const review=t.parent==="retry"||k==="mistakes";
    let s=!fresh&&Object.values(state.sessions).reverse().find(s=>!s.done&&!s.timed&&s.k===k&&s.i===i&&s.ids.join("|")===ids.join("|")&&(!review||s.ids.every(id=>!s.rows[id]?.mark)));
    if(!s)s=newSession(k,i,sets||t.sets);
    position(s,j??s.index);
  }
  function openQ(id){const c=canonical.get(id);if(c)begin(c.k,c.i,c.j);}
  const btn=(a,t,cls="quiet",attrs="")=>'<button class="'+cls+'" data-act="'+a+'" '+attrs+'>'+t+'</button>';
  const link=(p,t,cls="")=>'<a class="'+cls+'" href="#'+esc(p)+'">'+t+'</a>';
  const crumb=(p,t)=>link(p,icon("back")+esc(t),"crumb");
  const emptyList=(title,copy)=>'<div class="empty"><h2>'+esc(title)+'</h2><p>'+esc(copy)+'</p>'+link("papers","Browse past papers","button")+'</div>';
  const markIcon=ok=>'<svg class="pen '+(ok?'green':'red')+'" aria-hidden="true" viewBox="0 0 28 24"><path pathLength="1" d="'+(ok?'M3 13 Q7 15 10 20 Q16 9 25 3':'M5 4 Q14 11 23 20 M22 3 Q13 13 6 21')+'"/></svg>';
  const rating=(ids)=>{const n=ids.filter(id=>status(id)==="ok").length;return n===ids.length?3:n/ids.length>=.65?2:n>0?1:0;};
  const dots=ids=>'<span class="dots" aria-label="'+ids.map((id,i)=>(i+1)+": "+({ok:"correct",bad:"missed",partial:"partially correct"}[status(id)]||"unanswered")).join(", ")+'">'+ids.map(id=>'<i aria-hidden="true" class="'+status(id)+'"></i>').join("")+'</span>';
  const trackLinks=[
    ["topics","topic","Topics",modules.length+" modules · practice and long problems"],
    ["papers","paper","Past papers",Object.keys(PAPER).length+" original papers"],
    ...(assignments.length?[["assignments","bookmark","Assignments",assignments.length+" assignments"]]:[]),
    ["track/mock","clock","Mock paper","90-minute exam"],
    ["track/traps","trap","Trap checks","Exam-style questions"],
    ["track/written","written","Written","Self-marked responses"]
  ];
  const trackIds=p=>[...new Set(p.startsWith("track/")?track(p.slice(6)).sets.flat():[...tracks.values()].filter(t=>t.parent===p).flatMap(t=>t.sets.flat()))];
  const timedResult=()=>Object.values(state.sessions).findLast(s=>s.timed&&s.done);
  const attempted=id=>bank.get(id).kind==="mock"?state.attempts[id]?.some(a=>a.grade!=="Not answered"):!!latest(id);
  const checked=ids=>ids.filter(attempted).length;
  const left=t=>t.sets.flat().length-checked(t.sets.flat());
  const pendingBlock=t=>t.sets.findIndex(ids=>checked(ids)<ids.length);
  const currentDay=()=>plan.find(t=>pendingBlock(t)>=0)||plan.at(-1);
  const blockSession=(t,i)=>Object.values(state.sessions).findLast(s=>s.k===t.k&&s.i===i&&!s.done);
  function startBlock(t,i){
    if(!t?.blocks?.[i])return;
    const ids=t.sets[i],remaining=ids.filter(id=>!attempted(id));
    if(t.blocks[i].timed){
      const done=timedResult();
      if(state.activeMock||!done)return startMock();
      if(!remaining.length||remaining.some(id=>done.rows[id]?.compare))return go("result/"+done.id);
      // Pick up unanswered mock questions untimed after submission.
    }
    if(!remaining.length)return begin(t.k,i,0,true);
    const previous=blockSession(t,i);
    if(previous&&remaining.every(id=>previous.ids.includes(id))){
      // Keep drafts, but don't require a second attempt after checking in the library.
      const saved=previous.ids[previous.index];
      if(previous.ids.every(id=>previous.rows[id]?.mark||!latest(id))){
        return position(previous,remaining.includes(saved)?previous.index:previous.ids.indexOf(remaining[0]));
      }
    }
    const sets=t.sets.slice();sets[i]=remaining;
    const s=newSession(t.k,i,sets);
    if(previous)for(const id of remaining)if(previous.rows[id])s.rows[id]=structuredClone(previous.rows[id]);
    position(s,0);
  }
  const studyBtn=(t,i,label,cls)=>btn("study",label,cls,'data-k="'+t.k+'" data-i="'+i+'"');
  const duration=min=>Math.floor(min/60)+"h "+String(min%60).padStart(2,"0")+"m";
  const questionsLeft=n=>n+" question"+(n===1?"":"s")+" left";
  function blockTitle(t,i){
    if(!t.blocks[i].timed)return (blockSession(t,i)?"Resume":"Start")+" chunk "+(i+1);
    if(state.activeMock)return "Resume mock";
    const result=timedResult();
    if(!result)return "Start timed mock";
    return t.sets[i].some(id=>!attempted(id)&&result.rows[id]?.compare)?"Self-mark mock":"Finish unanswered";
  }
  const revision=window.createRevision({getState:()=>state,plan,modules,cards:extras.cheatsheet_16.cards,esc,rich,icon,btn,link,bank,missed:retrySets});
  const rewards=window.createRewards({getState:()=>state,plan,day,bank,familyIds,earnsXP,hasAnswer,revision,save,readOnly:()=>readOnly,icon,link,esc,toast,currentDay});
  const firstVisit=!Object.hasOwn(state.activity||{},day(new Date()));
  rewards.checkIn(state);
  if(reconcileXP(state)||firstVisit)save();
  function reviewPage(t,section){
    const i=pendingBlock(t);
    const onward=i<0?link("track/"+t.k,"Day "+t.number+" complete","button"):studyBtn(t,i,blockTitle(t,i)+icon("right"),"button");
    return revision.page(t,section,trail,onward);
  }
  const trail=window.createTrail({plan,revision,rewards,bank,getState:()=>state,icon,icons,esc,link,btn,checked,left,attempted,latest,status,streak,pendingBlock,blockTitle,studyBtn,currentDay,position,newSession,save,modal,closeDialog:()=>closeDialog(),redraw,go});
  function dayPanel(t,homeView){
    const i=pendingBlock(t),done=i<0;
    const action=done?(t.number===plan.length?link("track/mistakes","Review mistakes","primary"):link("track/"+plan[t.number].k,"Day "+(t.number+1)+icon("right"),"primary")):
      studyBtn(t,i,blockTitle(t,i)+icon("right"),"primary");
    const chunkRow=j=>{
      const b=t.blocks[j],n=checked(b.ids),complete=n===b.ids.length;
      const label=complete?(b.timed&&timedResult()?"Result":b.timed?"Timed mock":"Redo"):j===i?"Up next":"";
      return '<li>'+studyBtn(t,j,'<span class="chunk-no">'+(complete?'✓':pad(j+1))+'</span><span class="index-text"><strong>'+esc(b.label)+'</strong><small>'+b.minutes+' min · '+n+' / '+b.ids.length+' checked'+(label?' · '+label:'')+'</small></span>'+icon("next"),"chunk-row"+(complete?" complete":j===i?" upcoming":""))+'</li>';
    };
    const heading=homeView?"h2":"h1",today=homeView||t===currentDay();
    const work=t.sittings.map((indexes,j)=>{
      const active=indexes.includes(i),pool=indexes.flatMap(k=>t.sets[k]),n=checked(pool);
      const title='Session '+(j+1)+' of '+t.sittings.length;
      if(homeView){
        if(!active)return "";
        return '<div class="day-count"><strong>'+title+'</strong><span>'+questionsLeft(pool.length-n)+'</span></div><ol>'+
          indexes.filter(k=>checked(t.sets[k])<t.sets[k].length).slice(0,3).map(chunkRow).join("")+'</ol>';
      }
      return '<details class="sitting"'+(active?' open':'')+'><summary>'+title+'<span>'+n+' / '+pool.length+' checked</span></summary><ol>'+indexes.map(chunkRow).join("")+'</ol></details>';
    }).join("");
    const note=done?'Day complete. Review any missed answers before moving on.':
      t.blocks[i].timed&&!timedResult()?'The 90-minute timer keeps running if you leave. Submit to see your results.':
      'Earn up to 15 XP per question. MSQs give partial credit when every choice you select is correct. Next leaves the question open for later.';
    return trail.banner(t,{heading,action,today,time:duration(t.minutes),secondary:link("plan","All "+plan.length+" days","quiet")})+
      '<div class="daily"><div class="day-copy">'+revision.menu(t)+
      '<h2 class="focus-title">'+icon("target")+(today?"Today’s focus":"Day "+t.number+" focus")+'</h2>'+
      '<ul class="day-guide">'+t.guide.split(/(?<=\.) +/).map(step=>'<li>'+esc(step)+'</li>').join("")+'</ul></div>'+
      '<div class="day-work">'+(work||'<div class="day-count"><strong>All sessions complete</strong></div>')+(homeView?link("track/"+t.k,"View all "+t.blocks.length+" chunks"+icon("next"),"quiet full-day"):"")+'</div></div>'+
      '<div class="day-note"><span>'+note+'</span>'+(done&&t.number<plan.length?link("track/mistakes","Retry mistakes"+icon("next"),"quiet"):"")+'</div>';
  }
  function dayPage(t){
    return trail.shell(crumb("plan",plan.length+"-day plan")+'<div class="desk">'+dayPanel(t,false)+
      '<nav class="day-paging" aria-label="Study days">'+(t.number>1?link("track/"+plan[t.number-2].k,icon("back")+"Previous day","quiet"):"")+
      (t.number<plan.length?link("track/"+plan[t.number].k,"Next day"+icon("next"),"quiet"):"")+'</nav></div>',t);
  }
  function planPage(){
    const current=currentDay(),total=plan.filter(t=>pendingBlock(t)<0).length;
    const all=plan.flatMap(t=>t.sets.flat());
    const i=pendingBlock(current);
    const action=i<0?link("track/mistakes","Review mistakes","primary"):studyBtn(current,i,blockTitle(current,i)+icon("right"),"primary");
    return trail.shell('<div class="desk"><div class="trail-heading"><h1>'+plan.length+'-day study plan</h1>'+trail.stats()+'</div><p class="trail-total">'+checked(all).toLocaleString("en-US")+' of '+all.length.toLocaleString("en-US")+' questions checked · '+total+' of '+plan.length+' days complete</p>'+
      trail.banner(current,{action,time:duration(current.minutes),secondary:link("track/"+current.k,"Open day "+current.number,"quiet")})+revision.banner(current)+
      '<h2 class="trail-route">Your route</h2><p class="plan-guide">Start with Session 0 for review, then work through Sessions 1–4. Keep Days 16–17 for mistakes and flags.</p>'+
      '<ol class="plan-list">'+plan.map(t=>{
        const ids=t.sets.flat(),n=checked(ids),done=n===ids.length;
        return '<li>'+link("track/"+t.k,'<span class="plan-number">Day '+pad(t.number)+'</span><span class="index-text"><strong>'+esc(t.name)+'</strong><small>'+ids.length+' questions · about '+duration(t.minutes)+'</small></span><span class="plan-status">'+(done?'✓ Done':(ids.length-n)+' left')+'</span>'+icon("next"),"plan-row"+(done?" complete":t===current?" upcoming":""))+'</li>';
      }).join("")+'</ol><div class="actions">'+link("track/mistakes","Day 16 · Retry mistakes","quiet")+link("track/flagged","Day 17 · Review flags","quiet")+'</div></div>');
  }
  function home(){
    const last=state.sessions[state.activeMock||state.last];
    const resume=available(last)&&!last.done&&track(last.k).parent!=="plan"?
      link("solve/"+last.id+"/"+last.index,icon("bookmark")+'<span class="index-text"><strong>Resume '+(last.timed?"timed mock":"practice")+'</strong><small>'+esc(track(last.k).title)+'</small></span>'+icon("next"),"review-row"):"";
    const deck=(key,name,ic)=>link("track/"+key,icon(ic)+'<strong>'+name+'</strong><span class="count">'+reviewIds(key).length+'</span>'+icon("next"),"review-row");
    const rows=trackLinks.map(([p,k,name,detail])=>{
      const pool=trackIds(p),complete=pool.filter(id=>status(id)==="ok").length;
      return link(p,'<span class="index-symbol">'+icon(k)+'</span><span class="index-text"><strong>'+name+'</strong><small>'+detail+'</small></span><span class="track-stat"><small>'+complete+' / '+pool.length+'</small><progress aria-label="'+name+' mastered" value="'+complete+'" max="'+pool.length+'"></progress></span>'+icon("next"),"index-row");
    }).join("");
    return '<div class="desk"><div class="trail-heading desk-heading"><h1>Practice desk</h1>'+trail.stats()+'</div>'+dayPanel(currentDay(),true)+
      '<div class="home-columns"><section><div class="section-title"><h2>Practice library</h2></div><div class="index-list">'+rows+'</div></section><section><div class="section-title"><h2>Review</h2></div><div class="review-list">'+resume+deck("mistakes","Retry mistakes","retry")+deck("flagged","Flagged","flag")+'</div></section></div></div>';
  }
  const weekPanels=new Map();
  function assignmentPage(){
    const weeks=new Map();
    for(const a of assignments){if(!weeks.has(a.week))weeks.set(a.week,[]);weeks.get(a.week).push(a);}
    return crumb("home","Practice desk")+'<div class="page-title"><h1>Assignments</h1><p>'+assignments.length+' assignments · '+counts.assignments+' questions</p></div><div class="weeks">'+[...weeks].map(([week,as],i)=>{
      const summary=as.length+' assignment'+(as.length===1?'':'s'),open=weekPanels.get(String(week))??(i===0);
      return '<details class="week" data-week="'+esc(week)+'" '+(open?'open':'')+'><summary><span>Week '+esc(week)+'</span><small>'+summary+'</small>'+icon("down")+'</summary><div class="week-sets">'+as.map(a=>{
        const count=track(a.id).sets.length;return link("track/"+a.id,'<span class="index-text"><strong>'+esc(a.title.replace(/^Week\s+\d+\s*[-:–]\s*/i,""))+'</strong><small>'+count+' set'+(count===1?'':'s')+' · '+a.questions.length+' questions</small></span>'+icon("next"),"index-row");
      }).join("")+'</div></details>';
    }).join("")+'</div>';
  }
  function catalog(k){
    const isPaper=k==="papers", title=isPaper?"Past papers":"Topics",ts=[...tracks.values()].filter(t=>t.parent===k);
    return crumb("home","Practice desk")+'<div class="page-title"><h1>'+title+'</h1><p>'+(isPaper?"Nine papers, newest first.":"Sixteen modules, each ending with a long problem.")+'</p></div><div class="catalog">'+ts.map(t=>{
      const ids=t.sets.flat(),pc=Math.round(ids.filter(id=>status(id)==="ok").length/ids.length*100);
      const breakdown=t.sets.length+' sets · '+ids.length+' questions · '+pc+'% mastery';
      return link("track/"+t.k,'<span class="catalog-code">'+(isPaper?icon("paper"):esc(t.k))+'</span><span class="index-text"><strong>'+esc(t.title)+'</strong><small>'+breakdown+'</small></span>'+icon("next"),"index-row");
    }).join("")+'</div>';
  }
  function trackPage(k){
    const t=track(k);if(!t)return home();const count=t.sets.flat().length;
    let extra="";
    if(k==="mock"){
      const s=state.sessions[state.activeMock],old=Object.values(state.sessions).filter(s=>s.timed&&s.done).at(-1);
      extra='<section class="mock-intro"><div>'+icon("clock")+'<h2>Timed paper</h2><p>25 questions in 90 minutes. Marking starts after you submit.</p></div><div class="actions">'+btn("mock-start",s&&!s.done?"Resume timed paper":"Start timed paper","primary")+(old?link("result/"+old.id,"Last marked script","button"):"")+'</div></section><h2 class="subhead">Untimed sets</h2>';
    }
    const removed=window.PAST_PAPERS_DEDUP?.[k]?.length,sets=filteredSets(t),filter=filterByTrack.get(k)||"All",shown=sets.flat().length,setCount=sets.filter(ids=>ids.length).length;
    const segments='<div class="filters" role="group" aria-label="Filter questions in sets">'+filters.map(f=>btn("filter",f,"filter",'aria-pressed="'+(f===filter)+'" data-filter="'+f+'"')).join("")+'</div>';
    return crumb(t.parent,t.parent==="papers"?"Past papers":t.parent==="topics"?"Topics":t.parent==="assignments"?"Assignments":t.parent.startsWith("track/")?track(t.parent.slice(6))?.title||"Topic":"Practice desk")+
      '<div class="page-title"><h1>'+esc(t.title)+'</h1><p>'+(t.parent==="topics"?esc(t.k)+' · ':"")+shown+(filter==="All"?'':' of '+count)+' question'+(count===1?'':'s')+' · '+setCount+' set'+(setCount===1?'':'s')+(removed?' · Repeated questions appear in the forenoon paper.':'')+'</p></div>'+extra+
      (count?segments+(sets.some(ids=>ids.length)?'<div class="set-list">'+sets.map((ids,i)=>{
        if(!ids.length)return "";
        const long=bank.get(ids[0]).type==="LONG";
        const score=k==="mistakes"||filter==="Mistakes"?'<span class="rating">To review</span>':dots(ids)+'<span class="rating" title="Set rating">'+rating(ids)+' / 3 marks</span>';
        return btn("begin",'<span class="set-no">'+pad(i+1)+'</span><span class="index-text"><strong>'+(long?'Long problem':'Set '+(i+1))+'</strong><small>'+ids.length+' question'+(ids.length===1?'':'s')+'</small></span>'+score+icon("next"),"index-row set-row",'data-k="'+esc(k)+'" data-i="'+i+'"');
      }).join("")+'</div>':'<div class="filter-empty"><p>No '+filter.toLowerCase()+' questions in this track.</p>'+btn("filter","Show all questions","quiet",'data-filter="All"')+'</div>'):emptyList(k==="flagged"?"Nothing flagged yet":"No mistakes to retry",k==="flagged"?"Flag a question on its exam sheet to keep it here.":"Questions you miss appear here until you solve them correctly."));
  }
  function scanSrc(src){
    // Reprocessing compressed exam JPEGs magnifies noise and loses thin lines.
    // Only high-resolution assignment captures have alternate study views.
    if(state.scans==="original"||!src.startsWith("assets/img/seek/"))return src;
    const key=src.replace(/^assets\/img\//,"").replace(/\.(png|jpe?g)$/i,"");
    if(!window.studyScans?.has(key))return src;
    return "assets/study/"+state.scans+"/"+key+".webp";
  }
  function scanImage(src,alt,cls=""){
    const chosen=scanSrc(src),variant=chosen!==src;
    const classes=[cls,src.startsWith("assets/img/seek/")?"seek-scan":"paper-scan",variant?"study-scan":""];
    return '<img class="'+classes.filter(Boolean).join(" ")+'" src="'+esc(chosen)+'" '+(variant?'data-fallback="'+esc(src)+'" ':"")+'alt="'+esc(alt)+'">';
  }
  const picture=(src,alt)=>'<div class="scan-window"><button class="image-button scan-plate" data-act="zoom" aria-label="'+esc("Enlarge: "+alt)+'">'+scanImage(src,alt)+'</button></div>';
  const hasPass=q=>q.images.length||q.passage||fig(q);
  function scanProse(text){
    // Keep the printed section heading and the answer line visually distinct.
    text=text.replace(/^(GAMES|AUTOMATED PLANNING) (?=Consider )/,"$1\n\n")
      .replace(/\. The minimax value is /,".\n\nThe minimax value is ").replace(/(_{3,}) +\./g,"$1.");
    return '<div class="prose">'+prose(text)+'</div>';
  }
  function transcript(text,label,open=false){
    return '<details class="transcript" '+(open?'open':'')+'><summary><span class="when-scan">Text<span class="sr"> — '+esc(label)+'</span></span><span class="when-text">Scan<span class="sr"> — view original '+(label.includes("passage")?'passage':'question')+'</span></span></summary>'+scanProse(text)+'</details>';
  }
  function passage(q,first){
    if(!hasPass(q))return "";
    const svg=fig(q),name=svg&&!q.images.length&&!q.passage?"Figure":"Passage", open=q.textPassage||window.matchMedia("(min-width:980px)").matches||first&&!q.images.length;
    const panel=q.images.length===1&&q.passage&&!svg&&!q.amendedPassage&&window.scanPanel(q.images[0]);
    if(panel){
      return '<details class="passage study-passage" open><summary><span>Passage</span>'+icon("down")+'</summary>'+
        '<div class="pass-content study-layout">'+scanProse(q.passage)+
        '<button class="image-button study-figure" data-act="zoom" aria-label="Enlarge passage figure" aria-haspopup="dialog" title="Enlarge figure or view original scan">'+
        '<span class="scan-frame panel" style="'+panel.style+'">'+scanImage(q.images[0],"Passage figure")+'</span></button></div></details>';
    }
    const body=(q.images.length?q.images.map((img,i)=>picture(img,(i===0?q.passage:"")||("Passage figure "+(i+1)))).join(""):"")+
      (q.images.length&&q.passage?(!q.textPassage&&(q.term==="2026T3Q2"||q.amendedPassage||window.STANDALONE?.[q.id]?.passage)?'<div class="prose scan-caption">'+prose(q.passage)+'</div>':transcript(q.passage,"Read passage as text",q.textPassage)):"")+
      (q.passage&&!q.images.length?'<div class="prose">'+prose(q.passage)+'</div>':"")+
      (svg?'<button class="image-button vector" data-act="zoom" aria-label="Enlarge question diagram">'+svg+'</button>':"");
    return '<details class="passage" '+(open?'open':'')+'><summary><span>'+name+'</span>'+icon("down")+'</summary><div class="pass-content '+(q.images.length?'scanned':'')+'">'+body+'</div></details>';
  }
  function references(q){
    if(q.extraFigure){
      const panel=window.scanPanel(q.extraFigure);
      if(panel)return '<div class="pass-content study-layout"><div class="prose">'+esc(q.figureLabel)+'</div>'+
        '<button class="image-button study-figure" data-act="zoom" aria-label="'+esc("Enlarge: "+q.figureLabel)+'" aria-haspopup="dialog">'+
        '<span class="scan-frame panel" style="'+panel.style+'">'+scanImage(q.extraFigure,q.figureLabel)+'</span></button></div>';
    }
    if(window.STANDALONE?.[q.id])return "";
    return [...new Set(list(window.SEEK_REFS?.[q.sourceId||q.id]))].filter(id=>id!==q.id&&bank.has(id)).map(id=>{
      const ref=bank.get(id),label="Reference: Q"+ref.num;
      // Never import marks/keys or a legacy portal scan that reveals them.
      const scan=ref.image&&ref.cleanScan?picture(ref.image,label+" — source question"):"";
      const context=ref.group!==q.group?(ref.cleanScan?ref.images.map((src,i)=>picture(src,label+" — passage figure "+(i+1))).join(""):"")+(ref.passage?'<div class="prose">'+prose(ref.passage)+'</div>':""):"";
      const text='<div class="prose">'+prose(ref.prompt)+'</div>';
      const options=ref.choices.length?'<ol type="A">'+ref.choices.map(c=>'<li>'+(c.text?rich(c.text):c.img?picture(c.img,label+" — option "+c.label):esc(c.label))+'</li>').join("")+'</ol>':"";
      return '<details class="reference"><summary>'+esc(label)+'</summary>'+context+scan+text+options+'</details>';
    }).join("");
  }
  function solutionLine(text){
    const label=text.match(/^(?:((?:=>|→)?\s*(?:final answer|official answer|answer):)|(Option [A-Z] (?:\((?:not )?selected\)):))\s*/i);
    if(!label)return renderedProse(text);
    return '<strong class="'+(label[1]?'result-label':'option-label')+'">'+esc(label[0].trim())+'</strong> '+renderedProse(text.slice(label[0].length));
  }
  function highlit(value,words){
    const box=document.createElement("div");box.innerHTML=revision.solutionList(value,renderedProse);
    const ws=words.filter(Boolean).map(String).sort((a,b)=>b.length-a.length);
    if(!ws.length)return box.innerHTML;
    const exact=new Set(ws.map(w=>norm(w)));
    for(const formula of box.querySelectorAll(".rt-math[data-rt-source]")){
      if(exact.has(norm(formula.dataset.rtSource))){const mark=document.createElement("mark");formula.replaceWith(mark);mark.append(formula);}
    }
    const regex=new RegExp("("+ws.map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")","ig");
    const walk=document.createTreeWalker(box,NodeFilter.SHOW_TEXT),nodes=[];while(walk.nextNode())nodes.push(walk.currentNode);
    for(const node of nodes){
      if(node.parentElement.closest(".rt-math,.katex,math,code"))continue;
      const bits=node.data.split(regex);if(bits.length<2)continue;
      node.replaceWith(...bits.map((bit,i)=>{if(i%2===0)return document.createTextNode(bit);const mark=document.createElement("mark");mark.textContent=bit;return mark;}));
    }
    return box.innerHTML;
  }
  function solution(q){
    // Keep authored step numbers and iteration names; unnumbered notes form one list.
    const groups=[];
    for(const raw of q.steps){
      const s=String(raw);
      const step=s.match(/^(?:(step\s*\d+(?:\s*\([^)]*\))?)\s*[:—–.-]\s*|(\d+)\.\s+)/i);
      if(step||!groups.length)groups.push({title:step?(step[1]||"Step "+step[2]):"",lines:[]});
      groups.at(-1).lines.push(step?s.slice(step[0].length):s);
    }
    const body=groups.map(({title,lines})=>{
      const points=revision.solutionList(lines,solutionLine);
      return title?'<div class="solution-step"><h4>'+esc(title)+'</h4>'+points+'</div>':points;
    }).join("");
    const table=q.table?.length?'<div class="table-scroll" tabindex="0" role="region" aria-label="Worked solution table"><table><thead><tr>'+q.headers.map(h=>'<th scope="col">'+rich(h)+'</th>').join("")+'</tr></thead><tbody>'+q.table.map(r=>'<tr>'+r.map(c=>'<td>'+rich(c)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>':"";
    const model=q.model?'<div class="model">'+(body?'<h4>Model answer</h4>':'')+highlit(q.model,q.keywords)+'</div>':"";
    const steps=body?'<div class="steps">'+body+'</div>':"";
    const fallback=!body&&!table&&!model&&keyOf(q)?revision.solutionList(keyOf(q),literal):"";
    return (q.steps.some(s=>/model answer below/i.test(s))?steps+model:model+steps)+table+fallback;
  }
  const labelAns=(q,v)=>Array.isArray(v)?v.map(letter).join(", "):String(v??"");
  function answerInput(q,value,locked,scope,mark,wrong=[]){
    const multi=q.type==="MSQ",field=scope+"answer",err=scope+"error",name=scope+"choice";
    let input="";
    if(q.choices.length){
      input='<fieldset class="options" aria-describedby="'+err+'"><legend>'+(multi?"Select all that apply":"Select one option")+'</legend>'+q.choices.map((c,i)=>{
        const chosen=list(value).includes(i),good=!!mark&&!q.noKey&&q.correct.includes(i),bad=!good&&(!!mark&&!q.noKey&&chosen||!multi&&wrong.includes(i));
        return '<div class="option '+(good?'is-good':bad?'is-bad':'')+'"><label><input type="'+(multi?'checkbox':'radio')+'" name="'+name+'" value="'+i+'" '+(chosen?'checked ':'')+(locked?'disabled ':'')+'><span class="opt-letter">'+letter(i)+'</span>'+(c.text?'<span>'+rich(c.text)+'</span>':c.img?scanImage(c.img,'Diagram for option '+letter(i),'option-image'):'')+(good||bad?'<span class="opt-mark">'+markIcon(good)+'<span class="sr">'+(good?'Correct option':'Incorrect selection')+'</span></span>':'')+'</label>'+(c.img?btn("zoom-option",icon("zoom"),"tool",'data-img="'+esc(c.img)+'" aria-label="Enlarge option '+letter(i)+'"'):'')+'</div>';
      }).join("")+'</fieldset>';
    }else{
      input='<label class="form-label" for="'+field+'">'+(q.type==="LONG"?"Your working":q.type==="CODE"?"Your code":"Your answer")+'</label>'+(writtenQ(q)?'<textarea id="'+field+'" '+(q.type==="CODE"?'class="code" spellcheck="false" ':'')+'rows="5" placeholder="'+literalAttr(q.type==="LONG"?'Show your working…':q.type==="CODE"?'Write your code…':'Write your answer…')+'" aria-describedby="'+err+'" '+(locked?'readonly':'')+'>\n'+literalAttr(value)+'</textarea>':'<input id="'+field+'" type="text" autocomplete="off" spellcheck="false" placeholder="'+literalAttr(q.format)+'" value="'+literalAttr(value)+'" aria-describedby="'+err+'" '+(locked?'readonly':'')+'>');
    }
    return input;
  }
  function answerArea(s,q,r){
    if(q.historical)return '<div class="feedback">'+markIcon(r.mark.ok)+'<span>'+esc(r.mark.grade)+'</span></div><p class="key-note">Marked on an earlier edition. Saved response: '+literal(labelAns(q,r.mark.answer))+'</p>';
    const input=answerInput(q,r.value,!!r.mark||!!r.compare||s.done,"",r.mark);
    const grade=r.mark;
    const partial=grade?.grade==="Partial";
    const message=partial?"Partially correct · "+grade.answer.length+" of "+q.correct.length+" selected":selfQ(q)?esc(grade?.grade||""):grade?.ok?"Correct":"Not quite";
    const feedback=grade?'<div class="feedback '+(partial?'partial':grade.ok?'correct':'incorrect')+'">'+(partial?icon("star"):markIcon(grade.ok))+'<span>'+message+
      (!selfQ(q)&&(!grade.ok||!q.choices.length)?(grade.ok||partial?' · Answer: ':': answer is ')+literal(keyOf(q)):'')+trail.credit(grade)+'</span>'+
      (!s.done&&!s.timed?btn("retry-now",icon("retry")+"Retry question","button retry-now"):"")+'</div>'+
      ((grade.reviewDue||partial)&&needsReview(q.id)?'<p class="key-note">Still in Wrong questions. Get it right in a fresh attempt to clear it.</p>':""):"";
    const compare=r.compare&&!grade,manual=q.noKey||q.type==="CODE";
    const rationale=q.noKey&&(compare||grade)&&q.caveat?.length?'<div class="key-note">'+q.caveat.map(s=>revision.solutionList(String(s).replace(/^step\s+\d+\s*[-:]\s*/i,""))).join("")+'</div>':"";
    const self=compare?'<section class="compare"><h3>'+(manual?(q.noKey?'No key: check it yourself':'Check your code'):q.type==="LONG"||q.steps.length?"Worked solution":"Model answer")+'</h3>'+(q.noKey?rationale:solution(q))+'<p>Compare your response, then mark it below.</p></section>':"";
    const prior=grade&&q.quizAnswer!=null?'<p class="key-note">In your quiz you answered: '+literal(q.quizAnswer)+(q.quizStatus?' ('+esc(q.quizStatus)+')':'')+'</p>':'';
    const dispute=q.keyDisputed?q.steps.find(line=>/\bliteral equality\b/i.test(line))||q.trap:"";
    const notes=grade?[dispute&&"Official key disputed: "+dispute.replace(/^step\s+\d+\s*[-:]\s*/i,""),q.noteAfter,q.takeaway].filter(Boolean).map(note=>'<div class="key-note">'+revision.solutionList(note)+'</div>').join(""):"";
    return (r.editionReset&&!grade?'<p class="key-note">This answer key changed. Enter a fresh response.</p>':'')+input+(q.unofficial?'<p class="key-note">Unofficial key'+(q.confidence==="low"?' · low confidence':'')+'</p>':'')+'<p id="error" class="error" role="alert"></p>'+feedback+notes+prior+self+(grade?rationale:"");
  }
  function guideContext(q){
    const g=state.guides[q.id],i=g.index,p=q.breakdown[i],part=g.parts[i]||=( {tries:0} );
    return {g,i,p,part};
  }
  function guideView(q){
    const {i,p,part}=guideContext(q),complete=part.ok||part.shown,locked=complete||part.tries>=2;
    const note=part.ok?'Correct':part.shown?'Not quite. Answer: '+keyOf(p):part.tries===2?'Not quite. Show the answer to continue.':part.tries?'Not quite. Try once more.':'';
    const action=complete?btn("part-next",i===q.breakdown.length-1?'Return to question':'Next part'+icon("right"),"primary"):part.tries>=2?btn("part-show","Show","primary"):btn("part-check","Check part","primary");
    return '<section class="guide" id="guide" aria-labelledby="part-heading"><header><h2 id="part-heading" tabindex="-1">'+esc(p.label||"Guided part")+'</h2><span aria-label="Step '+(i+1)+' of '+q.breakdown.length+'">'+(i+1)+' / '+q.breakdown.length+'</span></header><div class="prose">'+prose(p.prompt)+'</div>'+answerInput(p,part.value,locked,"part-",complete,part.wrong||[])+'<p class="error" id="part-error" role="alert"></p>'+(note?'<p class="part-note">'+markIcon(!!part.ok)+'<span>'+literal(note)+'</span></p>':'')+(complete&&p.takeaway?'<div class="takeaway">'+revision.solutionList(p.takeaway)+'</div>':'')+'<div class="part-actions">'+action+'</div></section>';
  }
  function controls(s,q,r,j){
    if(r.guideOpen&&state.guides[q.id]&&q.breakdown.length&&!s.timed)return "";
    const sealed=s.timed&&!s.done,compare=r.compare&&!r.mark,adv=sealed||r.mark||s.done&&!compare,last=j===s.ids.length-1;
    const prev=btn("prev",icon("back")+'<span>Previous</span>',"quiet prev",j===0?'disabled aria-label="Previous question"':'aria-label="Previous question"');
    const primary=adv?btn("next",last?(sealed?"Submit paper":s.done&&s.timed?"Marked script":track(s.k).parent==="plan"?"Finish chunk":"Finish set"):"Next"+icon("right"),"primary"):btn("check",q.noKey||q.type==="CODE"?"Self-mark answer":q.type==="LONG"?"Compare working":writtenQ(q)?"Reveal model answer":"Check answer","primary");
    const grades=q.noKey||q.type==="CODE"?["Got it","Missed"]:["Got it","Partly","Missed"];
    return '<footer class="sheet-foot">'+prev+'<div class="actions">'+(compare?grades.map((t,i)=>btn("grade",t,i?"button":"primary",'data-grade="'+t+'"')).join(""):(!adv?btn("next",last?(track(s.k).parent==="plan"?"Review chunk":"Review set"):"Next"+icon("right"),"button"):"")+primary)+'</div></footer>';
  }
  function assistance(s,q,r){
    if(s.timed&&!s.done)return "";
    const hintBtn=!r.mark&&!r.compare&&q.hint.length?btn("hint",r.hints?"Next hint":"Hint","quiet",'aria-controls="hints" aria-expanded="'+!!r.hints+'" '+(r.hints>=q.hint.length?'disabled':'') ):"";
    const solBtn=!r.compare&&(q.type!=="SUBJ"||r.mark)&&(q.steps.length||q.model||q.table?.length)?btn("solution","Worked solution","quiet",'aria-expanded="'+!!r.open+'" aria-controls="worked"'):"";
    const watchBtn=r.mark&&q.trap?btn("watch","Watch out","quiet",'aria-expanded="'+!!r.watch+'" aria-controls="watch"'):"";
    const portal=q.kind==="assignments"&&!q.cleanScan&&q.image?btn("portal",r.portal?"Hide review scan":"Review scan (includes key)","quiet",'aria-expanded="'+!!r.portal+'" aria-controls="portal"'):"";
    const open=q.breakdown.length&&r.guideOpen&&state.guides[q.id],guided=q.breakdown.length?btn("guide",open?"Close steps":r.mark&&!r.mark.ok?"Stuck? Break it down into "+q.breakdown.length+" steps":"Break it down","quiet",'aria-expanded="'+!!open+'" aria-controls="guided-parts"'):"";
    return '<aside class="assist"><div class="assist-actions">'+guided+hintBtn+solBtn+watchBtn+portal+btn("copy",icon("copy")+"Copy for GPT","quiet")+'</div><div id="guided-parts">'+(open?guideView(q):'')+'</div><div id="hints">'+(!r.mark&&r.hints?'<div class="hint"><strong>Hint '+r.hints+'</strong>'+revision.solutionList(q.hint[r.hints-1].replace(/^hint\s*\d+\s*:\s*/i,""))+'</div>':'')+'</div><div id="worked">'+(r.open?solution(q):'')+'</div><div id="watch">'+(r.watch&&r.mark?'<div class="watch">'+revision.solutionList(q.trap)+'</div>':'')+'</div><div id="portal">'+(r.portal&&!q.cleanScan?picture(q.image,"Portal review scan, including feedback"):'')+((r.portal||r.mark)&&q.priorAnswer!=null?'<p>Previous submission: '+literal(q.priorAnswer)+'</p>':'')+'</div></aside>';
  }
  function segs(s,j){
    const buttons=s.ids.map((id,k)=>{
      const saved=s.rows[id],r=(!s.done&&saved?.retry)||saved,mark=r?.mark;
      const status=mark?(mark.ok?"Correct":mark.grade==="Partial"?"Partially correct":"Incorrect"):hasAnswer(r?.value)?"Draft":"Not checked";
      const label="Question "+(k+1)+" · "+status;
      return btn("jump",String(k+1),"question-step"+(mark?(mark.ok?" ok":mark.grade==="Partial"?" partial":" bad"):hasAnswer(r?.value)?" draft":""),
        'data-j="'+k+'" title="'+label+'" aria-label="'+label+'"'+(k===j?' aria-current="step"':''));
    }).join("");
    return '<span class="segments" role="group" aria-label="Jump to question">'+buttons+'</span>';
  }
  const clockText=s=>{const n=Math.max(0,Math.ceil((s.deadline-Date.now())/1000));return pad(Math.floor(n/60))+":"+pad(n%60);};
  const paletteState=(s,id)=>[s.mockFlags?.[id]?"flagged":"",hasAnswer(s.rows[id]?.value)?"answered":""].join(" ").trim();
  function palette(s,j){
    return '<details class="palette" '+((s.paletteOpen??window.matchMedia("(min-width:701px)").matches)?'open':'')+'><summary class="palette-heading"><span class="palette-title">Question palette '+icon("down")+'</span><span id="clock">'+icon("clock")+'<b>'+clockText(s)+'</b></span></summary><div class="palette-body"><div class="numbers">'+s.ids.map((id,i)=>'<button class="'+paletteState(s,id)+'" data-act="jump" data-j="'+i+'" '+(i===j?'aria-current="step"':'')+' aria-label="Question '+(i+1)+', '+(s.mockFlags?.[id]?'flagged, ':'')+(hasAnswer(s.rows[id]?.value)?'answered':'not answered')+'">'+(i+1)+'</button>').join("")+'</div><div class="legend"><span><i></i>Not answered</span><span><i class="answered"></i>Answered</span><span><i class="flagged"></i>Flagged</span></div>'+(j!==s.ids.length-1?btn("submit-mock","Submit paper","button"):"")+'</div></details>';
  }
  const sourceLabels={
    PA:"PA", GA:"GA", BONUS:"Bonus assignment", assignments:"Assignment",
    pastPaper:"Past paper", practice:"Generated", long:"Generated",
    written:"Generated", mock:"Generated mock", traps:"Trap check"
  };
  function questionSource(q,showOriginalNumber){
    const kind=q.assignmentKind||q.kind;
    const number=showOriginalNumber&&q.num!=null?"Q"+q.num:"";
    let details;
    if(q.kind==="assignments"){
      const title=q.source.replace(/^Week \d+\s*-\s*/i,"")
        .replace(/^(?:Practice|Pratice) Assignment\s*/i,"")
        .replace(/^(\d+[A-Z]?)(?: -)?(?= |$)/,"Set $1").replace(/\s*-\s*Not Graded$/i,"");
      details=["Week "+q.week,kind==="GA"?"":title,number];
    }else if(q.kind==="pastPaper"){
      details=[q.source,number];
    }else if(q.kind==="mock"){
      details=["Predicted paper",number];
    }else{
      details=[q.module,q.category||({long:"Long problem",written:"Written practice"})[kind]];
    }
    const detail=details.filter(Boolean).map(esc).join(" · ");
    return '<div class="question-source"><span class="source-tag" data-source="'+esc(kind)+'">'+esc(sourceLabels[kind]||"Assignment")+'</span>'+
      (detail?'<span class="source-detail">'+detail+'</span>':'')+'</div>';
  }
  function solve(){
    const {s,j,q,r}=live();if(!s||!q)return home();s.index=j;state.last=s.id;save();
    const t=track(s.k),timed=s.timed&&!s.done,has=!!hasPass(q),first=!j||bank.get(s.ids[j-1]).group!==q.group,flag=timed?!!s.mockFlags?.[q.id]:!!state.flags[q.id];
    const assignment=q.kind==="assignments",image=q.image&&(!assignment||q.cleanScan);
    const needsScan=!q.images.length&&/\b(?:figure|diagram|table|graph|grid|network)\s+(?:shown|below|above)|\b(?:following|below)\s+(?:figure|diagram|graph|grid|network)\b/i.test(q.prompt);
    const sharpText=state.scans==="dark"&&!needsScan&&q.type!=="CODE"&&q.prompt.length>=15&&
      (assignment||/[?._]/.test(q.prompt))&&!/\b(diagram|depicted|pictured|figure below|image below)\b/i.test(q.prompt);
    const statement=image?picture(q.image,q.prompt||"Question scan")+(q.prompt?transcript(q.prompt,"Read question as text",q.amendedPrompt||sharpText):""):'<div class="prompt prose">'+(q.type==="CODE"?'<pre class="code-statement">'+literal(q.prompt)+'</pre>':questionProse(q))+'</div>';
    const also=q.alsoIn?.match(/^([\w]+)\s*·\s*(Q\d+)$/),paperMeta=[q.section?'Section '+q.section:'',also?'Also asked in '+(PAPER[also[1]]||also[1])+', '+also[2]:''].filter(Boolean);
    const section=t.parent==="recall"?"recall":t.parent==="retry"?"wrong":null;
    const day=t.parent==="plan"?t:plan[(section?t.number:trail.source(q.id))-1];
    const current=section??(t.parent==="plan"?s.i:s.timed?day.blocks.findIndex(b=>b.timed):-1);
    const caption=s.timed?"Question":t.parent==="recall"?"Recall · Day "+trail.source(q.id):
      (t.parent==="plan"?left(t)+" left · Chunk ":"Set ")+pad(s.i+1);
    const progress='<span>'+caption+'</span>'+(!s.timed?segs(s,j):"")+'<strong>'+(j+1)+' / '+s.ids.length+'</strong>';
    const control='<div class="set-progress">'+progress+'</div>';
    return trail.shell('<div class="solve-bar">'+crumb(s.done&&s.timed?"result/"+s.id:"track/"+s.k,s.done&&s.timed?"Marked script":t.title)+control+'</div>'+
      (timed?palette(s,j):"")+'<article class="sheet '+(has?'with-passage':'solo')+'"><header class="sheet-head"><div>'+questionSource(q,t.parent==="plan")+'<div class="q-heading"><h1>Question '+esc(t.parent==="plan"?j+1:q.num??j+1)+'</h1><span>'+esc(typeName(q))+(q.marks?' · '+esc(q.marks)+(/^\d+(?:\.\d+)?$/.test(q.marks)?(+q.marks===1?' mark':' marks'):''):'')+'</span>'+trail.tally(s)+'</div></div><div class="sheet-tools">'+btn("flag",icon("flag")+'<span>'+(flag?'Flagged':'Flag')+'</span>',"quiet flag",'aria-label="'+(flag?'Unflag question':'Flag question')+'" aria-pressed="'+flag+'"')+'</div></header>'+
      (paperMeta.length?'<p class="paper-meta">'+paperMeta.map(esc).join(' · ')+'</p>':'')+'<div class="sheet-grid'+(q.images.length?' scan-grid':'')+'">'+passage(q,first)+'<section class="question" aria-label="Question and answer">'+references(q)+'<div class="question-body question-text'+(image?' scanned':'')+'">'+statement+'</div>'+answerArea(s,q,r)+(q.historical?"":assistance(s,q,r))+'</section></div>'+controls(s,q,r,j)+'</article>',day,current);
  }
  function result(s){
    if(!available(s))return home();const t=track(s.k),bad=s.ids.filter(id=>!s.rows[id]?.mark?.ok),correct=s.ids.length-bad.length,partials=bad.filter(id=>s.rows[id]?.mark?.grade==="Partial").length,xp=roundXP(s.ids.reduce((n,id)=>n+(s.rows[id]?.mark?.xp||0)+(s.rows[id]?.priorXP||0),0)),pending=bad.filter(id=>s.rows[id]?.compare&&!s.rows[id]?.mark), nextSets=s.deck||t.sets;
    const review=s.ids.filter(id=>!pending.includes(id)&&(!s.rows[id]?.mark?.ok||s.rows[id]?.mark?.reviewDue&&needsReview(id)));
    const nextIndex=t.parent==="plan"?pendingBlock(t):-1;
    const sitting=t.sittings?.findIndex(indexes=>indexes.includes(s.i));
    const breakTime=nextIndex>=0&&sitting>=0&&t.sittings[sitting].every(i=>checked(t.sets[i])===t.sets[i].length)&&nextIndex>s.i;
    const onward=t.parent==="retry"?link("review/"+t.number+"/wrong","Back to review"+icon("right"),"primary"):
      t.parent==="recall"?link("track/day-"+t.number,"Back to Day "+t.number+icon("right"),"primary"):s.timed?link("track/"+plan.at(-1).k,"Back to Day "+plan.length+icon("right"),"primary"):
      t.parent==="plan"?(nextIndex>=0?studyBtn(t,nextIndex,blockTitle(t,nextIndex)+icon("right"),"primary"):
        link("track/"+t.k,"Day "+t.number+" complete"+icon("right"),"primary")):
      following(nextSets,s.i)>=0?btn("next-set","Next set"+icon("right"),"primary"):link("track/"+s.k,"Back to sets","button primary");
    const resultLine=id=>{const q=bank.get(id),j=s.ids.indexOf(id);return btn("result-q",'<span class="result-num">'+pad(j+1)+'</span><span class="line-question">'+rich(q.prompt||q.source)+'</span>'+icon("next"),"index-row",'data-j="'+j+'"');};
    return crumb("track/"+s.k,t.title)+'<article class="result-sheet"><div class="result-title"><div><p class="book-label">'+icon("trophy")+'Marked script</p><h1>'+(s.timed?'Mock paper':t.parent==='recall'?'Recall complete':(t.parent==="plan"?"Chunk ":"Set ")+pad(s.i+1))+'</h1><p>'+esc(t.title)+(t.parent==='plan'?' · '+questionsLeft(left(t)):'')+'</p></div><div class="stamp" aria-label="'+correct+' out of '+s.ids.length+'">'+correct+'<span>/</span>'+s.ids.length+'</div></div><div class="script-totals"><span>'+correct+' correct</span>'+(partials?'<span>'+partials+' partial</span>':'')+'<span>'+review.length+' to review</span>'+(pending.length?'<span>'+pending.length+' to self-mark</span>':'')+'<strong>+'+xp+' XP</strong></div>'+
      trail.summary(s,correct,pending.length)+
      (s.timed&&review.length?'<div class="mock-retry">'+btn("retry-result","Retry the ones I missed","primary")+'</div>':'')+(pending.length?'<section><h2>Self-mark written answers</h2>'+pending.map(resultLine).join("")+'</section>':'')+
      (review.length?'<section><h2>Questions to revisit</h2>'+review.map(resultLine).join("")+'</section>':'')+
      (breakTime?'<p class="session-break">Session '+(sitting+1)+' complete. Take a break. Your next chunk is saved.</p>':'')+
      '<div class="actions">'+onward+(!s.timed&&review.length?btn("retry-result","Retry mistakes","button"):"")+(s.timed?btn("result-q","Review script","button",'data-j="0"'):"")+'</div></article>';
  }
  let priorRoute="",toastTimer;
  const main=$("#main"), dlg=$("#dialog");
  function fitPassage(){
    const grid=main.querySelector(".scan-grid");if(!grid)return;
    if(grid.querySelector(".study-passage")){
      grid.style.setProperty("--natural-scan","100%");
      grid.classList.add("stack-scan");
      return;
    }
    const css=getComputedStyle(grid),width=grid.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight);
    const widest=Math.max(0,...[...grid.querySelectorAll(".passage img")].map(im=>im.naturalWidth/(im.classList.contains("seek-scan")?2:1)));
    grid.style.setProperty("--natural-scan",widest+"px");
    grid.classList.toggle("stack-scan",widest>(width-32)*.58);
  }
  new ResizeObserver(fitPassage).observe(main);
  main.addEventListener("load",e=>{
    if(e.target.matches(".study-figure img")&&!window.scanPanel(e.target.getAttribute("src"),e.target)){
      // A replacement scan with different dimensions must be shown in full.
      e.target.parentElement.replaceWith(e.target);
    }
    if(e.target.matches("img.seek-scan"))e.target.style.setProperty("--reading-width",e.target.naturalWidth/2+"px");
    if(e.target.matches(".passage img"))fitPassage();
  },true);
  const sidebarToggle=$("#sidebar-toggle"),sidebarKey=LS+"_sidebar_hidden";
  let sidebarHidden=false;
  try{sidebarHidden=localStorage.getItem(sidebarKey)==="1";}catch{}
  function syncSidebar(){
    main.classList.toggle("sidebar-hidden",sidebarHidden&&!sidebarToggle.hidden);
    sidebarToggle.setAttribute("aria-expanded",String(!sidebarHidden));
    sidebarToggle.title=sidebarToggle.ariaLabel=sidebarHidden?"Show sidebar":"Hide sidebar";
  }
  function render(focus=false){
    const [v,key]=path(),changed=priorRoute!==location.hash;priorRoute=location.hash;
    if(changed&&dlg.open)dlg.close();
    let html;
    if(v==="question"&&canonical.has(key)){openQ(key);return;}
    if(!v||v==="plan")html=planPage();
    else if(v==="achievements")html=rewards.page(trail,key);
    else if(v==="papers"||v==="topics")html=catalog(v);
    else if(v==="assignments")html=assignmentPage();
    else if(v==="review"&&plan[Number(key)-1])html=reviewPage(plan[Number(key)-1],path()[2]);
    else if(v==="track"&&trail.reviewTrack(key))html=reviewPage(plan[trail.reviewTrack(key).number-1],"recall");
    else if(v==="track"&&track(key)?.parent==="retry")html=reviewPage(plan[track(key).number-1],"wrong");
    else if(v==="track")html=track(key)?.parent==="plan"?dayPage(track(key)):trackPage(key);
    else if(v==="solve")html=solve();
    else if(v==="result")html=result(state.sessions[key]);
    else html=home();
    document.documentElement.dataset.scans=state.scans;
    const oldSide=main.querySelector(".trail-side");
    main.innerHTML=html;
    const side=main.querySelector(".trail-side");
    sidebarToggle.hidden=!main.querySelector(".sheet, .revision-page");
    if(side)side.id="study-sidebar";
    syncSidebar();
    trail.syncSound();
    trail.restoreSidebar(side,oldSide);
    limitControls();
    fitPassage();
    document.title=(main.querySelector("h1")?.textContent==="End-term practice"?"CS3003 · AI Search · End-Term Practice":(main.querySelector("h1")?.textContent||"Practice")+" · CS3003 AI Search");
    if(changed||focus){main.focus({preventScroll:true});window.scrollTo(0,0);}
  }
  function redraw(selector){
    const before=window.scrollY,opened=main.querySelector(".passage")?.open,scroll=main.querySelector(".passage")?.scrollTop,transcripts=[...main.querySelectorAll(".transcript,.reference")].map(el=>el.open);render();
    main.querySelectorAll(".transcript,.reference").forEach((el,i)=>{if(i<transcripts.length)el.open=transcripts[i];});
    const pass=main.querySelector(".passage");if(pass&&opened!==undefined){pass.open=opened;pass.scrollTop=scroll;}
    if(selector)main.querySelector(selector)?.focus({preventScroll:true});window.scrollTo(0,before);
  }
  function speak(msg){const el=$("#announce");el.textContent="";requestAnimationFrame(()=>el.textContent=msg);}
  function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2000);}
  function modal(title,html,cls=""){
    dlg.className=cls;dlg.innerHTML='<div class="dialog-head"><h2 id="dialog-title">'+esc(title)+'</h2>'+btn("close",icon("close"),"tool",'aria-label="Close dialog"')+'</div>'+html;
    if(!dlg.open)dlg.showModal();
    limitControls();
    (dlg.querySelector("[autofocus]")||dlg.querySelector("button")).focus({preventScroll:true});
  }
  const closeDialog=()=>{if(dlg.open)dlg.close();};
  function searchResults(){
    const term=$("#find").value.trim().toLowerCase(),el=$("#found");
    if(!term){el.innerHTML='<p class="muted">Search by question, passage, topic or question ID.</p>';return;}
    const full=modules.find(m=>m.title.toLowerCase()===term),words=term.split(/\s+/);
    const qs=full?[...new Set(tracks.get(full.id).sets.flat())].map(id=>bank.get(id)):[...bank.values()].filter(q=>{const hay=[q.id,q.sourceId,aliases.get(q.id),q.prompt,q.passage,q.module,tracks.get(q.module)?.title,q.source].join(" ").toLowerCase();return words.every(w=>hay.includes(w));});
    const shown=full?qs:qs.slice(0,45);
    el.innerHTML='<p class="muted" role="status">'+(qs.length?qs.length+' match'+(qs.length===1?'':'es')+(shown.length<qs.length?' · showing the first 45':''):'No matches. Try a shorter phrase.')+'</p>'+shown.map(q=>btn("open-q",'<small>'+esc(q.source)+' · '+esc(q.id)+'</small><span>'+rich(q.prompt)+'</span>',"find-result",'data-id="'+esc(q.id)+'"')).join("");
  }
  function keySheet(){
    modal("Keyboard shortcuts",'<dl class="keys">'+[["1–9","Choose an option"],["Enter","Check or continue"],["← / →","Previous / next question"],["H","Show a hint"],["S","Toggle the worked solution"],["F","Flag this question"],["C","Copy for GPT"],["?","Show shortcuts"],["Esc","Close this window"]].map(([k,v])=>'<div><dt><kbd>'+k+'</kbd></dt><dd>'+v+'</dd></div>').join("")+'</dl><p class="muted">Letter shortcuts pause while you type. Change them in Settings.</p>');
  }
  function copyPrompt(q,r){
    const lines=[];
    if(q.passage)lines.push("Passage: "+q.passage);
    else if(q.images.length)lines.push("Passage: see the original exam figure (not included in plain text).");
    lines.push("Question: "+q.prompt);
    if(fig(q)){const vec=document.createElement("div");vec.innerHTML=fig(q);const desc=vec.querySelector("desc")?.textContent||vec.querySelector("svg")?.getAttribute("aria-label")||vec.querySelector("title")?.textContent;
      const labels=[...vec.querySelectorAll("text")].map(el=>el.textContent.trim()).filter(Boolean);
      if(desc||labels.length)lines.push("Figure: "+(desc||"labels in the original diagram: "+labels.join(", ")));
    }
    if(q.choices.length)lines.push("Options:\n"+q.choices.map(c=>c.label+". "+(c.text||(c.img?"[figure option]":"[see original option "+c.label+"]"))).join("\n"));
    lines.push("My answer: "+(labelAns(q,r.value)||"(not answered)"),(q.noKey?"Answer key: ":q.unofficial?"Unofficial answer ("+q.confidence+" confidence): ":writtenQ(q)?"Model answer: ":"Official answer: ")+keyOf(q),"Explain how to solve this step by step.");return lines.join("\n\n");
  }
  async function copy(q,r){
    const text=copyPrompt(q,r);
    try{await navigator.clipboard.writeText(text);toast("Copied");}
    catch{const a=document.createElement("textarea"),prior=document.activeElement;a.value=text;a.className="clip-buffer";document.body.append(a);a.select();let ok=false;try{ok=document.execCommand("copy");}catch{}a.remove();prior?.focus({preventScroll:true});
      if(ok)toast("Copied");else modal("Copy for GPT",'<p>Copy the selected prompt.</p><textarea id="manual-copy" readonly>'+esc(text)+'</textarea>');$("#manual-copy")?.select();}
  }
  function error(msg){
    const e=$("#error");if(!e)return;e.textContent=msg;
    const field=$("#answer")||main.querySelector("input[name=choice]");field?.setAttribute("aria-invalid","true");field?.focus();
  }
  function showMark(selector){
    const el=main.querySelector(selector);if(!el)return;
    const margin=window.matchMedia("(max-width:700px)").matches?(main.querySelector(".sheet-foot")?.offsetHeight||0)+10:10;
    const box=el.getBoundingClientRect();
    if(box.top<0||box.bottom>innerHeight-margin)el.scrollIntoView({block:box.height>innerHeight-margin?"start":"nearest"});
  }
  function check(){
    const {s,q,r}=live();if(!s||r.mark||r.compare||s.done||s.timed)return;
    if(!hasAnswer(r.value))return error(q.choices.length?"Choose an option before checking.":"Write an answer first.");
    if(selfQ(q)){if(q.noKey)r.paSelf=true;r.compare=true;r.open=false;save();redraw('[data-act="grade"]');showMark(".compare");speak(q.noKey?"No key: check it yourself.":"Compare your answer, then grade it.");return;}
    record(s,q,r,autoGrade(q,r.value));redraw('[data-act="next"]');showMark(".feedback");speak(r.mark.ok?"Correct":r.mark.grade==="Partial"?"Partially correct. Saved for review. Answer: "+keyOf(q):"Not quite: answer is "+keyOf(q));
  }
  function finish(s){
    const missing=s.ids.findIndex(id=>!s.rows[id]?.mark);
    if(missing!==-1){
      const t=track(s.k),daily=t.parent==="plan",unit=daily?"chunk":"set";
      const sets=daily?t.sets:s.deck||t.sets,after=daily?sets.findIndex((ids,i)=>i>s.i&&checked(ids)<ids.length):following(sets,s.i);
      const leave=after<0?link("track/"+s.k,daily?"Back to day":"Back to sets","button"):
        daily?studyBtn(t,after,"Next chunk","button"):btn("leave-set","Next set","button",'data-i="'+after+'"');
      modal("Unfinished "+unit,'<p>'+s.ids.filter(id=>!s.rows[id]?.mark).length+' still to check. You can return to this '+unit+' later.</p><div class="actions">'+btn("go-unmarked","Go to unanswered question","primary",'data-j="'+missing+'"')+leave+'</div>');return;
    }
    s.done=true;state.last=s.id;save();go("result/"+s.id);trail.finished(s);
  }
  function next(){
    const {s,j}=live();if(!s)return;
    if(j<s.ids.length-1)position(s,j+1);
    else if(s.done)go("result/"+s.id);
    else if(s.timed)confirmMock(s);
    else finish(s);
  }
  function startMock(){
    const active=state.sessions[state.activeMock];if(active&&!active.done){position(active,active.index);return;}
    const s=newSession("mock",0,[mock.map(q=>q.id)],true);position(s,0);
  }
  function confirmMock(s){
    const answered=s.ids.filter(id=>hasAnswer(s.rows[id]?.value)).length;
    modal("Submit this paper?",'<p>'+answered+' of '+s.ids.length+' answered. You cannot change your answers after submitting.</p><div class="actions">'+btn("close","Keep working","button","autofocus")+btn("submit-now","Submit paper","primary")+'</div>');
  }
  function submit(s,expired=false){
    if(!s||s.done)return;s.done=true;
    for(const [id,flag] of Object.entries(s.mockFlags||{}))if(flag)state.flags[id]=true;
    for(const id of s.ids){
      const r=row(s,id),q=edition(id,r);
      if(writtenQ(q)&&hasAnswer(r.value)){r.compare=true;continue;}
      record(s,q,r,hasAnswer(r.value)&&autoGrade(q,r.value),hasAnswer(r.value)?undefined:"Not answered");
    }
    state.activeMock=null;state.last=s.id;save();closeDialog();go("result/"+s.id);trail.finished(s,rewards.refresh());
    if(expired)toast("Time is up. Your paper was submitted.");
  }
  function refreshClock(){
    if(readOnly)return;
    const s=state.sessions[state.activeMock];if(!s||s.done)return;
    if(s.deadline<=Date.now()){submit(s,true);return;}const el=$("#clock b");if(el)el.textContent=clockText(s);
  }
  function updatePalette(s,j){
    const el=main.querySelector('.numbers [data-j="'+j+'"]');if(!el)return;
    el.className=paletteState(s,s.ids[j]);el.setAttribute("aria-label","Question "+(j+1)+", "+(el.classList.contains("flagged")?"flagged, ":"")+(el.classList.contains("answered")?"answered":"not answered"));
  }
  function guideAction(a,s,q,r){
    if(!q.breakdown.length||s.timed&&!s.done)return;
    if(a==="guide"){
      const g=state.guides[q.id]||={index:0,parts:[],assisted:!latest(q.id),edition:q.guideEdition};
      r.guideOpen=!r.guideOpen;
      if(r.guideOpen&&g.finished){g.index=0;g.finished=false;}
      save();redraw(r.guideOpen?"#part-heading":'[data-act="guide"]');if(r.guideOpen)showMark("#part-heading");return;
    }
    if(!r.guideOpen||!state.guides[q.id])return;
    const {g,i,p,part}=guideContext(q);
    if(a==="part-check"&&!part.ok&&!part.shown&&part.tries<2){
      if(!hasAnswer(part.value)){const e=$("#part-error");e.textContent=p.choices.length?"Choose an option first.":"Write an answer first.";const field=$("#part-answer")||$('[name="part-choice"]');field.setAttribute("aria-invalid","true");field.focus();return;}
      part.tries++;part.ok=autoGrade(p,part.value);part.wrong=!part.ok&&Array.isArray(part.value)?part.value.slice():[];
      trail.chime(part.ok?"step":"review");
    }else if(a==="part-show"&&part.tries>=2&&!part.ok){part.shown=true;}
    else if(a==="part-next"&&(part.ok||part.shown)){
      if(i+1<q.breakdown.length){g.index++;save();redraw("#part-heading");showMark("#part-heading");return;}
      r.guideOpen=false;g.finished=true;
      if(r.mark&&!r.mark.ok&&!s.done)r.retry={};
      save();redraw('#answer, input[name="choice"]:not(:disabled), [data-act="guide"]');document.activeElement.scrollIntoView({block:"center"});speak("Steps complete. Back to the main question.");return;
    }else return;
    save();redraw(part.ok||part.shown?'[data-act="part-next"]':part.tries>=2?'[data-act="part-show"]':'#part-answer, [name="part-choice"]:checked');
    showMark(".part-actions");speak($(".part-note")?.textContent||"");
  }
  function answerChange(e){
    if(e.target.id==="find"){searchResults();return;}
    if(readOnly)return;
    if(e.target.id==="part-answer"||e.target.name==="part-choice"){
      const {q,r}=live();if(!r?.guideOpen)return;
      const {part,p}=guideContext(q);if(part.ok||part.shown||part.tries>=2)return;
      part.value=p.choices.length?[...main.querySelectorAll('input[name="part-choice"]:checked')].map(x=>+x.value):e.target.value;
      e.target.removeAttribute("aria-invalid");$("#part-error").textContent="";save();return;
    }
    if(e.target.id!=="answer"&&e.target.name!=="choice")return;
    const {s,q,r,j}=live();if(!s||s.done||r.mark||r.compare)return;
    r.value=q.choices.length?[...main.querySelectorAll("input[name=choice]:checked")].map(x=>+x.value):e.target.value;save();
    e.target.removeAttribute("aria-invalid");if($("#error"))$("#error").textContent="";if(s.timed)updatePalette(s,j);
    const step=main.querySelector(".question-step[aria-current]");
    if(step){
      const draft=hasAnswer(r.value);
      step.classList.toggle("draft",draft);
      step.title=step.ariaLabel="Question "+(j+1)+" · "+(draft?"Draft":"Not checked");
    }
  }
  let pendingImport=null;
  function setSound(enabled){
    state.sound=enabled;
    trail.syncSound();
    save();
    if(enabled)trail.chime("correct",3);
  }
  function settings(){
    modal("Settings",'<section class="progress-settings"><h3>Study progress</h3><div class="actions">'+
      btn("reset",icon("retry")+"Reset all progress","button danger")+btn("export","Export","button",'aria-label="Export progress"')+btn("import","Import","button",'aria-label="Import progress"')+
      '</div><input id="import-file" type="file" accept=".json,application/json" aria-label="Progress backup" hidden><p id="import-error" class="error" role="alert"></p></section>'+
      '<fieldset class="scan-setting"><legend>Assignment scans</legend>'+[["dark","Black"],["white","White"],["original","Original · no filters"]].map(([v,t])=>'<label><input type="radio" name="scans" value="'+v+'" '+(state.scans===v?'checked':'')+'> '+t+'</label>').join("")+'</fieldset><p class="muted">Past papers always use the original images.</p><div class="reward-options">'+
      '<label class="switch"><input type="checkbox" id="effects" '+(state.effects?'checked':'')+'> Reward animations</label>'+
      '<label class="switch"><input type="checkbox" id="sound" '+(state.sound?'checked':'')+'> Sound effects</label>'+
      '<div class="sound-samples"><select id="sample-cue" aria-label="Sound effect to preview">'+
      [["loading","Loading"],["elixir","Collect elixir"],["dark","Collect dark elixir"],["step","Guided step"],["correct","Collect gold"],["review","Wrong answer"],
       ["fixed","Mistake cleared"],["streak","Streak"],["complete","Set complete"],["perfect","Perfect set"],["level","Level up"],
       ["forward","Next"],["back","Previous"],["chunk","Choose chunk"],["pick","Select answer"],["flag","Flag question"],["hint","Hint"],["reveal","Show solution"],
       ["open","Open panel"],["close","Close panel"],["press","Button click"],["release","Deselect answer"],["unflag","Remove flag"],
       ["jump","Jump to question"],["settings","Settings"],["search","Search"],["start","Start set"],["zoom","Zoom in"],["shrink","Zoom out"],
       ["copy","Copy"]].map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join("")+'</select>'+
      btn("preview-sound","Preview","quiet",'id="preview-sound"'+(state.sound?"":" disabled"))+'</div>'+
      '<label class="switch"><input type="checkbox" id="shortcuts" '+(state.shortcuts?'checked':'')+'> Single-key shortcuts</label></div>'+
      '<details class="xp-guide"><summary>How XP works</summary><ul>'+
      '<li><b>15 XP maximum per question.</b> A retry pays only the increase over your best score.</li>'+
      '<li><b>MSQs:</b> Split 15 XP equally among the correct options. Select only correct options to earn a share. A wrong selection earns zero. Partial answers stay in Wrong questions for review.</li>'+
      '<li><b>10 XP</b> per theory card: 5 for the overview and 1 for each of the five detailed notes.</li>'+
      '<li><b>5 XP</b> per formulas card.</li>'+
      '</ul><p class="muted">Each item earns XP once. Skips and repeats earn no extra XP. Reading counts toward your streak, not your question target.</p></details>');

  }
  function exportProgress(){
    rewards.tick();
    const url=URL.createObjectURL(new Blob([JSON.stringify({format:LS,version:1,progress:state})],{type:"application/json"}));
    const a=document.createElement("a");a.href=url;a.download="cs3003-progress-"+day(new Date())+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function validateBackup(data){
    const obj=v=>v!==null&&typeof v==="object"&&!Array.isArray(v),all=(m,fn)=>obj(m)&&Object.entries(m).every(([k,v])=>fn(v,k));
    const idx=n=>Number.isSafeInteger(n)&&n>=0,bool=v=>typeof v==="boolean",str=v=>typeof v==="string",optional=(v,fn)=>v===undefined||fn(v);
    const known=id=>bank.has(id)||aliases.has(id), ids=a=>Array.isArray(a)&&a.every(known);
    const val=v=>str(v)||Array.isArray(v)&&v.every(idx),flagMap=m=>all(m,(v,k)=>known(k)&&bool(v));
    const mark=m=>obj(m)&&bool(m.ok)&&optional(m.reviewDue,bool)&&optional(m.recallDay,n=>idx(n)&&n>=2&&n<=plan.length)&&str(m.grade)&&Number.isFinite(m.xp)&&m.xp>=0&&Number.isFinite(m.at)&&val(m.answer);
    const responseOK=r=>obj(r)&&optional(r.value,val)&&optional(r.mark,mark)&&optional(r.hints,idx)&&["open","watch","seen","compare","paSelf","examTrap","rewrittenChoices","portal","guideOpen"].every(k=>optional(r[k],bool));
    const rowOK=r=>responseOK(r)&&optional(r.priorXP,n=>Number.isFinite(n)&&n>=0&&n<=correctXP)&&optional(r.retry,draft=>!!r.mark&&responseOK(draft)&&!draft.mark&&!draft.retry);
    const sess=(s,k)=>obj(s)&&s.id===k&&/^[\w-]+$/.test(k)&&!!track(s.k)&&idx(s.i)&&idx(s.index)&&ids(s.ids)&&s.ids.length>0&&s.index<s.ids.length&&all(s.rows,(v,id)=>s.ids.includes(id)&&rowOK(v))&&optional(s.deck,a=>Array.isArray(a)&&a.every(ids))&&optional(s.mockFlags,flagMap)&&optional(s.done,bool)&&optional(s.timed,bool)&&(!s.timed||Number.isFinite(s.deadline));
    const guide=(g,id)=>{const q=bank.get(id);return !!q&&obj(g)&&optional(g.edition,str)&&idx(g.index)&&Array.isArray(g.parts)&&(q.guideEdition!==g.edition||g.index<q.breakdown.length&&g.parts.length<=q.breakdown.length)&&g.parts.every(p=>obj(p)&&idx(p.tries)&&p.tries<=2&&optional(p.value,val)&&optional(p.ok,bool)&&optional(p.shown,bool)&&optional(p.wrong,a=>Array.isArray(a)&&a.every(idx)))&&optional(g.assisted,bool)&&optional(g.finished,bool);};
    const d=data?.progress;
    if(data?.format!==LS||data.version!==1||!obj(d)||!idx(d.serial)||!Number.isFinite(d.xp)||d.xp<0||!Array.isArray(d.days)||!d.days.every(v=>str(v)&&/^\d{4}-\d\d-\d\d$/.test(v))||!bool(d.shortcuts)||!["dark","white","original"].includes(d.scans)||!flagMap(d.flags)||!all(d.attempts,(a,id)=>known(id)&&Array.isArray(a)&&a.every(mark))||!all(d.sessions,sess)||![d.last,d.activeMock].every(id=>id===null||str(id)&&Object.hasOwn(d.sessions,id))||!optional(d.guides,m=>all(m,guide))||!optional(d.seen,flagMap))throw Error("Invalid backup");
    if(!optional(d.exposed,flagMap))throw Error("Invalid exposure history");
    if(!optional(d.activity,m=>all(m,(v,k)=>/^\d{4}-\d\d-\d\d$/.test(k)&&Number.isFinite(Date.parse(k))&&idx(v))))throw Error("Invalid activity history");
    if(!optional(d.reading,m=>all(m,(v,k)=>v===true&&revision.validNote(k))))throw Error("Invalid reading history");
    if(!optional(d.effects,bool)||!optional(d.sound,bool)||!optional(d.pin,n=>idx(n)&&n<=plan.length))throw Error("Invalid reward settings");
    const restored=Object.fromEntries(Object.entries(empty()).map(([key,v])=>[key,d[key]??v]));
    migrateExposure(restored);reconcileXP(restored);rewards.checkIn(restored);return restored;
  }
  async function readBackup(file){
    if(!file)return;const picker=$("#import-file");pendingImport=null;
    try{
      if(file.size>20*1024*1024)throw Error("Too large");
      const parsed=JSON.parse(await file.text(),(k,v)=>{if(["__proto__","constructor","prototype"].includes(k))throw Error("Invalid key");return v;});
      const candidate=validateBackup(parsed);if(!dlg.open||!picker.isConnected)return;
      pendingImport=candidate;
      modal("Import progress?",'<p>This backup has '+candidate.xp+' XP and '+Object.keys(candidate.attempts).length+' attempted questions. Importing replaces the progress on this device.</p><div class="actions">'+btn("settings","Cancel","button","autofocus")+btn("import-confirm","Replace progress","primary")+'</div>');
    }catch{if(picker.isConnected){picker.value="";$("#import-error").textContent="Could not import this file. Choose a valid CS3003 progress backup (up to 20 MB).";}}
  }
  async function doAction(a,el){
    if(a==="reload"){
      const q=live().q;
      if(q)history.replaceState(null,"","#question/"+encodeURIComponent(q.id));
      location.reload();return;
    }
    if(a==="toggle-sidebar"){
      sidebarHidden=!sidebarHidden;
      try{localStorage.setItem(sidebarKey,sidebarHidden?"1":"0");}catch{}
      syncSidebar();
      if(!sidebarHidden)main.querySelector(".trail-side .nav-chunk[aria-current]")?.scrollIntoView({block:"nearest"});
      fitPassage();
      return;
    }
    if(a==="next-note")return revision.next(el);
    if(readOnly&&!["begin","open-q","filter","keys","settings","close","search","zoom","zoom-option","prev","next","jump","result-q"].includes(a)){
      $("#stale-tab button").focus();return;
    }
    const {s,q,r,j}=live(), data=el?.dataset||{},sealed=s?.timed&&!s.done;
    if(a==="read-note")return readNote(el);
    if(a==="toggle-sound")return setSound(!state.sound);
    if(a==="preview-sound")return trail.chime($("#sample-cue").value);
    if(trail.act(a,data))return;
    if(a==="study"){closeDialog();return startBlock(track(data.k),+data.i);}
    if(a==="leave-set"&&s){closeDialog();return begin(s.k,+data.i,null,false,s.deck||track(s.k).sets);}
    if(a==="filter"){const k=path()[1];if(filters.includes(data.filter)){filterByTrack.set(k,data.filter);redraw('.filter[aria-pressed="true"]');}return;}
    if(a==="begin")return begin(data.k,+data.i,null,false,filteredSets(track(data.k)));
    if(a==="keys")return keySheet();
    if(a==="settings"){pendingImport=null;return settings();}
    if(a==="export")return exportProgress();
    if(a==="import")return $("#import-file").click();
    if(a==="import-confirm"&&pendingImport){const data=pendingImport;if(!await save(data)){if(!readOnly)modal("Import did not fit",'<p>Your existing progress is unchanged. Free up browser storage and try again.</p>'+btn("settings","Back to settings","button"));return;}state=data;rewards.restart();pendingImport=null;filterByTrack.clear();closeDialog();go("home");refreshClock();toast("Progress imported");return;}
    if(a==="reset")return modal("Reset all progress?",'<p>This clears answers, wrong questions, flags, reading, XP, resources, achievements, visit history, focus time, streaks and mock papers in this browser. Your settings stay the same.</p><p class="muted">This cannot be undone. Export your progress first if you want a backup.</p><div class="actions">'+btn("settings","Cancel","button","autofocus")+btn("reset-confirm","Reset all progress","button danger")+'</div>');
    if(a==="reset-confirm"){
      const {sound,effects,shortcuts,scans}=state;
      const fresh={...empty(),sound,effects,shortcuts,scans};
      rewards.checkIn(fresh);
      el.disabled=true;
      if(!await save(fresh)){
        if(!readOnly)modal("Reset failed",'<p>Your progress is unchanged. Check browser storage and try again.</p>'+btn("settings","Back to settings","button"));
        return;
      }
      state=fresh;rewards.restart();filterByTrack.clear();pendingImport=null;
      closeDialog();go("home");toast("Progress reset");return;
    }
    if(a==="close")return closeDialog();
    if(a==="search"){modal("Find a question",'<label class="sr" for="find">Search questions</label><input id="find" type="search" placeholder="Question, topic or ID" autofocus><div id="found"></div>');searchResults();return;}
    if(a==="open-q"){closeDialog();return openQ(data.id);}
    if(a==="mock-start")return startMock();
    if(a==="result-q"||a==="retry-result"||a==="next-set"){
      const rs=state.sessions[path()[1]];if(!rs)return;
      if(a==="result-q")return position(rs,+data.j);
      if(a==="next-set"){const sets=rs.deck||track(rs.k).sets;return begin(rs.k,following(sets,rs.i),0,true,sets);}
      if(rs.timed){const missed=rs.ids.filter(id=>rs.rows[id]?.mark?.ok===false);if(missed.length)return begin("mock",0,0,true,[missed]);return;}
      const retry=rs.ids.filter(id=>needsReview(id)&&(!rs.rows[id]?.mark?.ok||rs.rows[id]?.mark?.reviewDue));
      if(retry.length)return begin("mistakes",0,0,true,chunk(groupQs(retry.map(id=>bank.get(id)))));
      toast("These mistakes have already been cleared.");return;
    }
    if(!s)return;
    if(a==="zoom"||a==="zoom-option"){
      const img=el.querySelector("img"),svg=el.querySelector("svg:not(.icon)"),src=data.img||img?.getAttribute("src");
      const passage=el.closest(".pass-content")?.querySelector(":scope > .transcript .prose, :scope.study-layout > .prose");
      window.openScanViewer(dlg,modal,src?(img?.outerHTML||scanImage(src,"Option figure")):svg?.outerHTML,passage);
      return;
    }
    if(a==="prev"&&j>0)return position(s,j-1);
    if(a==="next")return next();
    if(a==="jump"&&+data.j===j)return;
    if(a==="jump"||a==="go-unmarked"){closeDialog();return position(s,+data.j);}
    if(a==="submit-mock"&&sealed)return confirmMock(s);
    if(a==="submit-now"&&sealed)return submit(s);
    if(a==="flag"){
      const flags=sealed?(s.mockFlags||(s.mockFlags={})):state.flags;flags[q.id]=!flags[q.id];save();redraw('[data-act="flag"]');speak(flags[q.id]?"Flagged":"Flag removed");return;
    }
    if(sealed)return;
    if(a==="guide"||a.startsWith("part-"))return guideAction(a,s,q,r);
    if(a==="watch"&&r.mark){r.watch=!r.watch;save();redraw('[data-act="watch"]');return;}
    if(a==="portal"&&q.kind==="assignments"){r.portal=!r.portal;if(r.portal&&!r.mark)expose(q,r);save();redraw('[data-act="portal"]');return;}
    if(a==="copy"){if(!r.mark&&!r.compare){expose(q,r);save();}return copy(q,r);}
    if(a==="retry-now"&&r.mark&&!s.done&&!s.timed&&!q.historical){
      r.retry={};
      redraw('#answer, input[name="choice"]:not(:disabled)');
      showMark('#answer, .options');
      speak(needsReview(q.id)?"Retry question. Still saved in Wrong questions.":"Retry question.");
      return;
    }
    if(a==="check")return check();
    if(a==="hint"&&!r.mark&&!r.compare&&(r.hints||0)<q.hint.length){
      r.hints=(r.hints||0)+1;save();redraw('[data-act="hint"]:not(:disabled), [data-act="solution"]');speak(q.hint[r.hints-1]);return;
    }
    if(a==="solution"&&q.type==="SUBJ"&&!r.mark)return check();
    if(a==="solution"&&(!r.compare||r.mark)&&(q.steps.length||q.model||q.table?.length)){
      r.open=!r.open;if(r.open&&!r.mark)expose(q,r);save();redraw('[data-act="solution"]');return;
    }
    if(a==="grade"&&r.compare&&!r.mark){record(s,q,r,data.grade==="Got it",data.grade);r.compare=false;redraw('[data-act="next"]');speak(data.grade);if(s.done&&s.timed)go("result/"+s.id);}
  }
  // Read toggle state before handlers redraw it. Synchronous rewards supersede the click.
  document.addEventListener("click",e=>{if(state.sound)window.studySounds?.click(e);},true);
  document.addEventListener("click",e=>{const el=e.target.closest("[data-act]");if(el&&!el.disabled)doAction(el.dataset.act,el);});
  document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();main.focus();});
  dlg.addEventListener("click",e=>{if(e.target.closest("a[href]"))closeDialog();if(e.target===dlg){const b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close();}});
  document.addEventListener("input",answerChange);
  document.addEventListener("toggle",e=>{if(e.target.matches(".passage[open]"))fitPassage();if(e.target.matches(".week")&&e.target.isConnected)weekPanels.set(e.target.dataset.week,e.target.open);if(e.target.matches(".palette")&&e.target.isConnected){const {s}=live();if(s&&s.paletteOpen!==e.target.open){s.paletteOpen=e.target.open;save();}}},true);
  document.addEventListener("change",e=>{
    if(readOnly)return;
    if(e.target.id==="import-file")return readBackup(e.target.files[0]);
    if(e.target.id==="sound"){
      setSound(e.target.checked);
      $("#preview-sound").disabled=!state.sound;
    }
    if(["shortcuts","effects"].includes(e.target.id)){state[e.target.id]=e.target.checked;save();}
    if(e.target.name==="scans"){state.scans=e.target.value;save();render();}
  });
  document.addEventListener("error",e=>{const img=e.target;if(img instanceof HTMLImageElement&&img.dataset.fallback){const src=img.dataset.fallback;delete img.dataset.fallback;img.classList.remove("study-scan");img.src=src;}},true);
  document.addEventListener("keydown",e=>{
    if(readOnly||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||dlg.open||$("#startup").open||e.repeat)return;
    const target=e.target,typing=target.matches("textarea,input:not([type=radio]):not([type=checkbox]),[contenteditable=true]"),{s,q,r,j}=live();
    if(target.closest(".trail-side"))return;
    if(/^Arrow/.test(e.key)&&target.closest("input,textarea,select,[role=radiogroup],[contenteditable=true]"))return;
    const pane=target.closest(".scan-window");if(pane&&pane.scrollWidth>pane.clientWidth&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();pane.scrollLeft+=(e.key==="ArrowLeft"?-1:1)*Math.round(pane.clientWidth*.65);return;}
    if(target.closest(".guide")){
      if(e.key==="Enter"&&!target.closest("button")){e.preventDefault();main.querySelector(".part-actions button")?.click();}
      if(state.shortcuts&&!typing&&/^[1-9]$/.test(e.key)){const input=main.querySelector('[name="part-choice"][value="'+(+e.key-1)+'"]');if(input&&!input.disabled){e.preventDefault();input.click();input.focus();}}
      return;
    }
    if(e.key==="Enter"&&s&&(!typing||target.id==="answer"&&target.tagName!=="TEXTAREA")&&!target.closest("a,button,summary")){
      e.preventDefault();if(s.timed||r.mark)next();else if(!r.compare)check();return;
    }
    if(typing||!state.shortcuts)return;
    if(e.key==="?"){e.preventDefault();keySheet();return;}
    if(!s)return;
    if(/^[1-9]$/.test(e.key)&&q.choices.length){const input=main.querySelector('input[name="choice"][value="'+(+e.key-1)+'"]');if(input&&!input.disabled){e.preventDefault();input.click();input.focus({preventScroll:true});}return;}
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();if(e.key==="ArrowLeft"){if(j>0)position(s,j-1);}else next();return;}
    const a={h:"hint",s:"solution",f:"flag",c:"copy"}[e.key.toLowerCase()];if(a){e.preventDefault();doAction(a);}
  });
  window.addEventListener("hashchange",()=>render(true));
  document.addEventListener("visibilitychange",refreshClock);
  window.addEventListener("pageshow",refreshClock);
  rewards.start();
  render();refreshClock();window.setInterval(refreshClock,1000);
  window.studyStartup?.ready(state);
  if(!storageOK)toast("Local progress storage is unavailable.");
})();
