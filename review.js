// Independent reading checkpoints use the same module keys as existing backups.
window.createRevision=({getState,modules,cards,esc,rich,icon,btn,link})=>{
  const lessons=new Map(modules.map(m=>[m.id,m]));
  const sheets=new Map(cards.map(card=>[card.mod,card]));
  // The short revision cards omit some of the equations from the full lessons.
  const equations={
    M01:["BFS time and space: $O(b^d)$. Bidirectional BFS: $O(b^{d/2})$.",
      "DFS: $O(b^m)$ time, $O(bm)$ space. DFID: $O(b^d)$ time, $O(bd)$ space. Here d is goal depth, m is maximum depth and b is branching factor.",
      "Full tree through depth d: $1+b+\\cdots+b^d=(b^{d+1}-1)/(b-1)$ for $b>1$."],
    M02:["For n bits, flipping exactly one bit gives n neighbours out of $2^n$ states.",
      "With independent restarts and success probability p per run, success in r runs is $1-(1-p)^r$."],
    M03:["Geometric cooling: $T_k=T_0\\alpha^k$ with $0<\\alpha<1$.",
      "Ant selection: $w_i=\\tau_i^\\alpha\\eta_i^\\beta$. Divide each weight by the sum over allowed moves: $P_i=w_i/\\sum_j w_j$.",
      "Schema order counts fixed bits. Defining length = last fixed index − first fixed index."],
    M04:["A*: $f(n)=g(n)+h(n)$. Greedy: $f=h$. Uniform cost: $f=g$.",
      "Path cost: $g(v)=g(u)+k(u,v)$ along an edge. With a valid lower bound, prune when $f\\geq U$ if only a strictly better solution matters."],
    M05:["Outgoing-edge bound: $\\sum_i\\min_{j\\ne i} c_{ij}$. Matrix reduction: add row minima, then column minima of the reduced matrix.",
      "1-tree bound: MST on all cities except one, plus the two cheapest distinct edges incident to the omitted city."],
    M06:["Weighted A*: $(1-w)g+wh$ ranks nodes like $g+Wh$ for $W=w/(1-w)$ when $0\\leq w<1$.",
      "RBFS child limit = min(parent limit, second-best backed-up cost)."],
    M07:["Alignment with gap cost g: $D_{i,0}=ig$, $D_{0,j}=jg$. Take the minimum of:",
      "Diagonal $D_{i-1,j-1}+c(x_i,y_j)$, up $D_{i-1,j}+g$, left $D_{i,j-1}+g$.",
      "For k sequences sum the $k(k-1)/2$ pairwise suffix costs for the sum-of-pairs heuristic."],
    M08:["At MAX: $\\alpha\\leftarrow\\max(\\alpha,v)$. At MIN: $\\beta\\leftarrow\\min(\\beta,v)$.",
      "Full binary tree of depth k: $2^k$ leaves, $2^{k+1}-1$ nodes. A MAX strategy count sums child counts at MAX and multiplies them at MIN."],
    M09:["A cluster keeps every MAX branch and one MIN branch. At a leaf, $h'=\\min(h,\\mathrm{eval}(n))$."],
    M10:["Progression: $S'=(S\\setminus Del)\\cup Add$ if $Pre\\subseteq S$.",
      "Regression: $G'=(G\\setminus Add)\\cup Pre$. Check relevance, no deleted goal, and consistency."],
    M11:["For unit actions, finish time = 1 + latest predecessor finish time. Start at 0 and exclude dummy actions."],
    M12:["Level-off requires both $P_k=P_{k-1}$ and $Mutex_k=Mutex_{k-1}$ for proposition layers."],
    M13:["For connector C, sum the child costs: $Q(C)=\\sum_{u\\in C}(k(n,u)+h(u))$. Back up $h(n)=\\min_C Q(C)$."],
    M14:["For a join on a shared key, count matching pairs by key: $\\sum_v L_v R_v$, where L and R are left and right counts before extra tests."],
    M15:["Possible assignments: $\\prod_i |D_i|$, or $d^n$ for equal domain sizes. A binary relation on two size-d domains has $2^{d^2}$ possible subsets."],
    M16:["Tree CSP: $O(nd^2)$. Conditioning on a cutset of size c: $O(d^c(n-c)d^2)$.",
      "Backjump to the deepest earlier variable h in the conflict set of i. Merge: $C_h\\leftarrow C_h\\cup(C_i\\setminus\\{h\\})$."]
  };
  // A checkpoint belongs to its lesson, not to the day it was revisited.
  const parts={formulas:["rules"],theory:["brief","explanation","concepts","code","lecture","traps"]};
  // One overview (5) and five details (1 each) make a 10 XP theory card.
  const points=key=>key.endsWith(":brief")||key.endsWith(":rules")?5:1;
  const keys=(id,section)=>parts[section].map(part=>id+":"+part);
  const allNotes=new Set([...lessons.keys()].flatMap(id=>Object.keys(parts).flatMap(section=>keys(id,section))));
  const validNote=key=>allNotes.has(key);
  const read=key=>getState().reading[key]===true;
  function countLabel(notes){
    const n=notes.filter(read).length;
    return n===notes.length?"✓ Read":n+" / "+notes.length;
  }
  function meter(id,section){
    const notes=keys(id,section),n=notes.filter(read).length;
    const sum=items=>items.reduce((total,key)=>total+points(key),0);
    return '<div class="reading-track" aria-hidden="true">'+notes.map(key=>'<i class="'+(read(key)?"filled":"")+'"></i>').join("")+'</div>'+
      '<span>'+(n===notes.length?'✓ Read':n+' / '+notes.length+' read')+'</span>'+
      '<strong>'+icon("zap")+sum(notes.filter(read))+' / '+sum(notes)+' XP</strong>'+
      (n&&n<notes.length?btn("next-note","Continue"+icon("next"),"quiet"):"");
  }
  function checkpoint(id,part){
    const key=id+":"+part;
    return '<div class="checkpoint" data-note="'+key+'">'+checkpointContent(key)+'</div>';
  }
  function checkpointContent(key){
    if(!read(key))return btn("read-note",'Mark as read <strong>'+icon("zap")+'+'+points(key)+' XP</strong>',"read-button",'data-note="'+key+'"');
    return '<strong>✓ Read</strong>'+btn("next-note","Continue"+icon("right"),"quiet");
  }
  function next(el){
    const root=el.closest(".revision-module"),{module:id,section}=root.dataset;
    const order=[id];
    for(const lesson of order){
      const pending=keys(lesson,section).find(k=>!read(k));
      if(!pending)continue;
      const module=document.querySelector('.revision-module[data-module="'+lesson+'"]');
      module.open=true;
      fillModule(module);
      const group=module.querySelector('.checkpoint[data-note="'+pending+'"]').closest(".note-group");
      if(group)group.open=true;
      const target=(group||module).querySelector("summary");
      target.focus({preventScroll:true});
      target.scrollIntoView({block:"start"});
      return;
    }
    const other=section==="theory"?"formulas":"theory";
    if(order.some(m=>keys(m,other).some(k=>!read(k)))){
      const tab=document.querySelector(".revision-tabs ."+other);
      // Keep the selected module open after switching tabs.
      window.addEventListener("hashchange",()=>requestAnimationFrame(()=>{
        const lesson=order.find(m=>keys(m,other).some(k=>!read(k)));
        const module=document.querySelector('.revision-module[data-module="'+lesson+'"]');
        if(module){module.open=true;fillModule(module);next(module);}
      }),{once:true});
      tab.click();
    }else{
      document.querySelector(".trail-content>.crumb")?.click();
    }
  }
  function complete(el,trail){
    const root=el.closest(".revision-module"),{module:id,section}=root.dataset;
    const box=el.closest(".checkpoint");
    box.innerHTML=checkpointContent(el.dataset.note);
    box.querySelector("button").focus({preventScroll:true});
    if(getState().effects)box.classList.add("just-read");
    const group=box.closest(".note-group");
    if(group){
      group.classList.add("read");
      group.querySelector(".note-reward").textContent="✓ Read";
    }
    root.querySelector(".reading-meter").innerHTML=meter(id,section);
    const notes=keys(id,section);
    root.querySelector(".read-count").textContent=countLabel(notes);
    const finished=Object.keys(parts).every(k=>keys(id,k).every(read));
    trail.readReward(id,points(el.dataset.note),notes.filter(read).length,notes.length,finished);
  }
  // Each outer item is a complete point. Keep dependent clauses in the
  // same list item, but give long examples and qualifications a separate line.
  function noteLines(text,solution=false){
    const points=[];
    for(const row of text.trim().split(/\n+/)){
      const s=row.trim().replace(solution?/^•(?:\s+|$)/:/^(?:•|\d+\.)\s+/,"");
      let start=0,depth=0,math=false,breaks=[];
      function emit(end){
        if(!s.slice(start,end).trim())return;
        const parts=[];
        function wrap(a,b){
          if(b-a>(solution?112:136)){
            const middle=(a+b)/2;
            const best=breaks.filter(([i])=>i-a>=28&&b-i>=24).sort(([i,p],[j,q])=>
              p-q||Math.abs(i-middle)-Math.abs(j-middle))[0];
            if(best){wrap(a,best[0]);wrap(best[0],b);return;}
          }
          parts.push(s.slice(a,b).trim());
        }
        wrap(start,end);
        points.push(parts);
        start=end;
        breaks=[];
      }
      for(let i=0;i<s.length;i++){
        const c=s[i];
        if(c==="$")math=!math;
        if(math)continue;
        if("([{".includes(c))depth++;
        if(")]}".includes(c))depth=Math.max(0,depth-1);
        if(c!==" "&&c!=="—")continue;
        if(depth){
          // A long aside can continue on a new line, never inside a tuple or a formula.
          if(solution&&depth===1&&s[i-1]===";")breaks.push([i,3]);
          continue;
        }
        const tail=s.slice(i),head=s.slice(start,i);
        // Ignore abbreviations, decimals, tuple commas and equation punctuation.
        if((solution&&!/(?:=>|→)$/.test(head)&&/^ (?:(?:=>|→) )?(?:final|official) answer\s*:/i.test(tail)) ||
          (solution?/(?:[:,;]|->|→)$/.test(head)&&/^ (?:and |or )?\([1-9]\d?\) /.test(tail):
            /^ (?:and |or )?\([1-9]\) /.test(tail)&&!/^ (and|or)$/.test(head)) ||
          (/^ [A-Z0-9αβΓ("'‘“]/.test(tail) && !(solution&&(/^ \(#\d/.test(tail)||/^\s*\d+\.$/.test(head))) && /[.!?]['"’”]?$/.test(head) &&
          !/\b(?:Prof|Dr|Mr|Ms|vs|e\.g|i\.e)\.$/.test(head))){
          emit(i);
        }else if(/;$/.test(head)&&(solution||head.length>30&&tail.length>24))emit(i);
        else if(solution&&/[:,]$/.test(head)&&/^ ACTION-\d+ =/.test(tail))emit(i);
        else if(solution&&/\]$/.test(head)&&/^ \+ [A-Z]\d/.test(tail))breaks.push([i,0]);
        else if(/[:;]$/.test(head)||c==="—")breaks.push([i,0]);
        else if(/,$/.test(head)&&/^ (?:whereas|while|but|so|which|where|because|with|using|and|or|then|since|allowing|yielding|making|meaning|even|instead|when|if)\b/i.test(tail))breaks.push([i,1]);
        else if(/,$/.test(head)||/^ \([A-Za-z]/.test(tail))breaks.push([i,2]);
        else if(solution&&/^ (?:because|when|while|where|which|whose|until|since|so|but|then|and|or|if|that|with|without|using|containing|instead|before|after)\b/i.test(tail))breaks.push([i,3]);
        else if(solution&&/^ (?:by|from|for|to|rather than|succeeds in)\b/i.test(tail)&&!/\b(?:down|up|back|equal|due)$/i.test(head))breaks.push([i,4]);
      }
      emit(s.length);
    }
    return points;
  }
  function list(items,cls="note-points",render=rich){
    return '<ul class="'+cls+'">'+items.map(parts=>'<li>'+parts.map(part=>'<span class="point-line">'+render(part)+'</span>').join(" ")+'</li>').join("")+'</ul>';
  }
  function solutionList(text,render=rich){
    const points=(Array.isArray(text)?text:[text]).flatMap(line=>{
      const parts=noteLines(String(line??""),true);
      // Keep qualifications grouped with the option they explain.
      return parts.length>1&&/^Option [A-Z] \((?:not )?selected\):/i.test(parts[0][0])?[parts.flat()]:parts;
    });
    return points.length?list(points,"note-points solution-points",render):"";
  }
  function pointers({idea,terms,task,steps,trap}){
    return '<div class="theory-brief">'+list(noteLines(idea),"theory-idea",esc)+
      '<h2>Key ideas</h2>'+terms.map(([label,point])=>
        '<h3>'+esc(label)+'</h3>'+list(noteLines(point),"note-points",esc)).join("")+
      '<h2>'+esc(task)+'</h2><ol>'+steps.map(step=>'<li>'+esc(step)+'</li>').join("")+'</ol>'+
      '<div class="theory-trap"><h3>Exam trap</h3>'+list(noteLines(trap),"note-points",esc)+'</div></div>';
  }
  function theory(m){
    const {l0,lectureGems,l2}=m;
    const group=(part,title,content)=>{
      const key=m.id+":"+part,done=read(key);
      return '<details class="note-group'+(done?" read":"")+'"><summary>'+icon("down")+'<span>'+esc(title)+'</span>'+
        '<span class="note-reward">'+(done?"✓ Read":"+"+points(key)+" XP")+'</span></summary>'+content+checkpoint(m.id,part)+'</details>';
    };
    const explanation=window.lessonOutlines[m.id].map(([title,...items])=>
      '<h3>'+esc(title)+'</h3>'+list(items.map(item=>[item]))).join("");
    const notes=(rows,title,body)=>rows.map(row=>{
      const edited=window.lessonExamples[row[title]];
      const items=edited?edited.map(item=>[item]):noteLines(row[body]);
      return '<details class="note-entry"><summary>'+esc(row[title])+'</summary>'+list(items)+'</details>';
    }).join("");
    return '<div class="module-notes">'+pointers(window.theoryPointers[m.id])+checkpoint(m.id,"brief")+
      '<h2>Detailed notes</h2>'+group("explanation","Full explanation",explanation)+
      group("concepts","Key concepts · "+l0.concepts.length,notes(l0.concepts,"term","body"))+
      group("code",l0.pseudocodeTitle,'<pre><code>'+esc(l0.pseudocode)+'</code></pre>')+
      group("lecture","Lecture notes · "+lectureGems.length,notes(lectureGems,"title","insight"))+
      group("traps","Common traps · "+l2.traps.length,notes(l2.traps,"title","rule"))+'</div>';
  }
  function moduleBody(id,key){
    const progress='<div class="reading-meter">'+meter(id,key)+'</div>';
    if(key==="theory")return progress+theory(lessons.get(id));
    const bullets=[...equations[id],...sheets.get(id).bullets];
    return progress+list(bullets.flatMap(noteLines),"formula-list")+checkpoint(id,"rules");
  }
  // Typeset only open modules, especially on the larger theory pages.
  function fillModule(el){
    if(el.children.length===1)el.insertAdjacentHTML("beforeend",moduleBody(el.dataset.module,el.dataset.section));
  }
  document.addEventListener("toggle",e=>{
    const el=e.target;
    if(el.isConnected&&el.matches(".revision-module[open]"))fillModule(el);
  },true);
  function page(section,trail){
    const key=section==="theory"?"theory":"formulas";
    const tabs=[["formulas","Formulas & rules","topic"],["theory","Theory","written"]].map(([value,label,art])=>
      '<a href="#notes/'+value+'" class="revision-link '+value+'"'+(key===value?' aria-current="page"':'')+'>'+icon(art)+label+'</a>').join("");
    const body=modules.map(({id},i)=>
      '<details class="revision-module" data-module="'+id+'" data-section="'+key+'"'+(i===0?' open':'')+'><summary>'+
      '<span>'+id+' <small class="read-count">'+countLabel(keys(id,key))+'</small></span><strong>'+esc(sheets.get(id).title)+'</strong>'+icon("down")+'</summary>'+
      (i===0?moduleBody(id,key):'')+'</details>').join("");
    return trail.shell(link("home",icon("back")+"Practice desk","crumb")+
      '<section class="revision-page"><div class="revision-head"><h1>Study notes</h1></div>'+
      '<nav class="revision-tabs" aria-label="Study notes">'+tabs+'</nav>'+body+'</section>');
  }
  return {page,validNote,points,complete,next,solutionList};
};
