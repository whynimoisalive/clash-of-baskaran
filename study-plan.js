// Ordered references to the library, not copies of questions or their answers.
window.buildStudyPlan = ({assignments,mock,register,bank,groupQs,chunk}) => {
  const days=[];
  const questions=(m,...numbers)=>numbers.map(n=>"M"+String(m).padStart(2,"0")+"-"+(typeof n==="number"?"Q"+n:n));
  const pa=id=>assignments.find(a=>a.id===id).questions.map(q=>q.qid);
  const paper=(term,...numbers)=>numbers.map(n=>"ai-2026"+term+"FN-"+n);
  const traps=(...numbers)=>numbers.map(n=>"trap-"+n);
  const block=(label,minutes,ids)=>({label,minutes,ids});
  function add(name,guide,blocks){
    days.push({name,guide,blocks,number:days.length+1});
  }
  function lesson(m,name,guide,trace,test,second){
    const basics=n=>questions(n,1,2,...(second?[]:["EX02"]));
    const drills=n=>questions(n,3,4,5);
    add(name,guide,[
      block("Check the definitions",10,[...basics(m),...(second?basics(second):[])]),
      block(trace,second?30:20,[...drills(m),...(second?drills(second):questions(m,"EX03"))]),
      test
    ]);
  }
  lesson(1,"State spaces, BFS & DFS",
    "Draw a water-jug state as three numbers. List every legal pour, then trace BFS and DFS by hand. Keep OPEN and CLOSED separate.",
    "Trace BFS, DFS and a jug puzzle",block("Apply MoveGen · Week 2 PA",15,pa("W02-PA07")));
  lesson(2,"Local & stochastic search",
    "Draw the neighbours of one state. Compare what hill climbing, beam search and simulated annealing would keep.",
    "Compare moves and probabilities",block("Check the search rules",15,traps(7,8,10,11)),3);
  lesson(4,"A* & branch-and-bound",
    "Write g, h and f beside each node. Compare the estimated cost with the cheapest real path before deciding if h is admissible.",
    "Trace A* and branch-and-bound",block("Read a new graph · May 2026",20,paper("T2",3,4,5,6)));
  lesson(5,"TSP lower bounds",
    "Circle the two cheapest allowed edges at each city. Halve the sum. Now exclude an edge and recompute the bound, not the tour.",
    "Compute bounds and refine a tour",block("Test the bound under new rules",20,[...traps(12,13),...questions(5,"EX01")]));
  lesson(6,"Memory-bounded search",
    "Trace one threshold change in IDA*. Then sketch the boundary and kernel of a search graph. Which nodes can you discard?",
    "Trace IDA*, RBFS and SMGS",block("Vary the weight · Week 6 PA",20,pa("W06-PA01")),7);
  lesson(8,"Minimax & alpha-beta",
    "Label MAX and MIN first. Update the interval after each child, including the last one. Record cutoffs separately from skipped leaves.",
    "Back up values and count cutoffs",block("Solve a game tree · Jan 2026",20,paper("T1",8,9,10,11)));
  lesson(9,"SSS* and strategy clusters",
    "Write each OPEN entry as node, status and bound. When a SOLVED entry reaches the front, record what gets removed.",
    "Trace the OPEN list",block("Resume mid-search · 2026 papers",20,[...paper("T1",12,13),...paper("T2",10)]));
  lesson(10,"STRIPS & goal stacks",
    "Make three columns: preconditions, additions and deletions. Trace a stack by hand and recheck the compound goal.",
    "Work forward and backward",block("Read a goal stack · May 2026",15,[...paper("T2",16,17),...traps(19)]));
  lesson(11,"Partial-order planning",
    "Mark every unsupported precondition. Draw causal links separately from ordering constraints, then check for threats and count real steps.",
    "Find open goals and threats",block("Repair a plan · Week 8 PA",25,pa("W08-PA01D")));
  lesson(12,"GraphPlan & parallel actions",
    "Start at P0. Draw A1 with persistence actions, then P1. Compare both propositions and mutex pairs before declaring level-off.",
    "Build layers and mark mutexes",block("Extend a plan · May 2026",25,paper("T2",18,19,20,21,22)));
  lesson(13,"AO* on AND–OR graphs",
    "Mark expanded nodes on the graph. When a shared child changes, trace the update through every parent already discovered.",
    "Update costs in trees and DAGs",block("Trace an exam graph · Jan 2026",20,paper("T1",14,15,16)));
  lesson(14,"Rules & Rete networks",
    "Match the rules directly against working memory first. Use that conflict set to check your Rete trace before resolving ties.",
    "Match, resolve and execute",block("Resolve a conflict · May 2026",20,paper("T2",13,14,15)));
  lesson(15,"Constraint satisfaction",
    "Draw a column for each variable and connect compatible values. Check support in both directions before moving to path consistency.",
    "Prune domains and check paths",block("Count solutions · Jan 2026",25,paper("T1",30,31,32,33,34)));
  lesson(16,"Waltz labelling & lookahead",
    "Use the printed junction catalogue. Start with a junction that has few choices and propagate each label before guessing again.",
    "Label junctions and backtrack",block("Test the junction rules",20,[...traps(27,28,29),...paper("T2",27)]));
  const quiz=(start,n)=>Array.from({length:n},(_,i)=>"2026T3Q2-Q"+(start+i));
  add("Quiz 2 & timed mock","Rebuild the Quiz 2 solutions from a blank sheet. Finish with the 25-question mock. Allow 90 uninterrupted minutes: the timer keeps running if you leave.",[
    block("Separate edge costs from h",20,quiz(1,5)),
    block("Rebuild the TSP bound",20,quiz(11,4)),
    block("Repair the partial plan",25,quiz(15,6))
  ]);
  const exam={...block("Timed mock paper",90,mock.map(q=>q.id)),timed:true};
  const reserved=new Set([...days.flatMap(d=>d.blocks.flatMap(b=>b.ids)),...exam.ids]);
  const topics=["State spaces & BFS/DFS","Local search","Stochastic search","A* & bounds","TSP","IDA* & RBFS","SMGS","Minimax","SSS*","Goal stacks","Partial orders","GraphPlan","AO*","Rete","CSP","Waltz"];
  const lessonDay=[1,2,2,3,4,5,5,6,7,8,9,10,11,12,13,14];
  const moduleIndex=q=>Number(q.module.slice(1))-1;
  // Assign whole passages to one day. Start with the current lesson, then
  // draw from earlier lessons for spaced practice, never from a future one.
  const groups=groupQs([...bank.values()].filter(q=>!reserved.has(q.id)));
  const due=g=>lessonDay[moduleIndex(g[0])];
  const priority=g=>g[0].kind==="assignments"?2:g[0].kind==="pastPaper"?1:0;
  const average=Math.floor(bank.size/days.length);
  return days.map(day=>{
    const {number,blocks,name}=day,last=number===days.length;
    const target=average+Number(number<=bank.size%days.length);
    const room=target-blocks.flatMap(b=>b.ids).length-(last?exam.ids.length:0);
    groups.sort((a,b)=>Number(due(a)!==number)-Number(due(b)!==number)||due(a)-due(b)||priority(a)-priority(b));
    // Keep alternatives for each subtotal so an awkward tail never splits a passage.
    const fit=[[]];
    for(const group of groups){
      if(due(group)>number)continue;
      for(let n=room;n>=group.length;n--){
        if(!fit[n]&&fit[n-group.length])fit[n]=[...fit[n-group.length],group];
      }
      if(fit[room])break;
    }
    const picked=fit[room];
    if(!picked)throw Error("Cannot fill day "+number+" with intact passages");
    for(const group of picked)groups.splice(groups.indexOf(group),1);
    // Long assignment passages retain the same reference in both halves.
    const parts=picked.flatMap(g=>g.length<=8?[g]:[g.slice(0,Math.ceil(g.length/2)),g.slice(Math.ceil(g.length/2))]);
    for(const ids of chunk(parts,8)){
      const qs=ids.map(id=>bank.get(id)),q=qs[0];
      const topic=topics[moduleIndex(q)];
      const sources=new Set(qs.map(x=>x.source));
      const kind=qs.every(x=>x.kind===q.kind)?q.kind:"mixed";
      const label=kind==="assignments"?(sources.size===1?q.id.split("-Q")[0]:"Assignments")+" · "+topic:
        kind==="pastPaper"?(sources.size===1?q.source:"Past papers")+" · "+topic:
        (new Set(qs.map(moduleIndex)).size===1?topic:"Mixed practice")+" · "+(kind==="practice"?"Drills":"Application");
      const minutes=qs.reduce((sum,x)=>sum+(x.type==="LONG"?12:["SUBJ","CODE"].includes(x.type)?6:3),0);
      blocks.push(block(label,minutes,ids));
    }
    if(last)blocks.push(exam);
    // Four sittings, with breaks near quarter marks and the mock on its own.
    const sittings=[[]];
    let assigned=0;
    blocks.forEach((b,i)=>{
      const n=sittings.length;
      if(n<4&&assigned+b.ids.length/2>=target*n/4)sittings.push([]);
      sittings.at(-1).push(i);
      assigned+=b.ids.length;
    });
    const t=register("day-"+number,"Day "+number+" · "+name,blocks.map(b=>b.ids),"plan");
    const lessonModules=lessonDay.flatMap((d,i)=>d===number?["M"+String(i+1).padStart(2,"0")]:[]);
    return Object.assign(t,day,{lessonModules,sittings,minutes:blocks.reduce((sum,b)=>sum+b.minutes,0)});
  });
};
