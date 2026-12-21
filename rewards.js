// Resources and medals are computed from durable study history. No parallel
// wallet to drift out of sync with imports, retries or old question aliases.
window.createRewards=({getState,plan,day,bank,familyIds,earnsXP,hasAnswer,revision,save,readOnly,icon,link,esc,toast,currentDay})=>{
  const fmt=n=>n.toLocaleString("en-US"),today=()=>day(new Date());
  const dateAt=offset=>{const d=new Date();d.setDate(d.getDate()+offset);return d;};
  function runs(dates){
    const ordered=[...new Set(dates)].sort();
    let last,best=0,run=0;
    for(const date of ordered){
      const t=Date.parse(date);
      run=t-last===86400000?run+1:1;
      best=Math.max(run,best);last=t;
    }
    return {best,now:ordered.at(-1)>=day(dateAt(-1))?run:0};
  }
  const lessons=new Map(plan.flatMap(t=>t.lessonModules.map(id=>[id,t])));
  const readingValue=key=>1300/lessons.get(key.split(":")[0]).lessonModules.length;
  const daysLabel=n=>n+(n===1?" day":" days");
  // Day 15 is review-only for Session 0, so its 14 recall slots take
  // the reading budget. Other days split 9,100 across their new notes.
  const recallValue=n=>plan[n-1].lessonModules.length?40:650;
  const money=["Gold","Elixir","Dark elixir"];
  const idOf=id=>familyIds(id).sort()[0];
  function totals(){
    const s=getState(),marks=[],cleared=new Set(),misses=new Set(),wins=new Set(),recalls=new Set(),opened=new Set();
    let combo=0,best=0,first=0,papers=0,pa=0,ga=0,generated=0,formulas=0,elixir=0;
    function creditRecall(n,id){
      const key=n+":"+idOf(id);
      if(recalls.has(key))return;
      recalls.add(key);elixir+=recallValue(n);
    }
    for(const [id,list] of Object.entries(s.attempts))for(const mark of list)marks.push({id,mark});
    marks.sort((a,b)=>a.mark.at-b.mark.at);
    const daily=new Map();
    for(const {id,mark} of marks){
      const key=idOf(id);
      if(!earnsXP(mark)){
        combo=0;
        if(!mark.ok&&hasAnswer(mark.answer)){misses.add(key);opened.add(key);}
        continue;
      }
      if(mark.recallDay)creditRecall(mark.recallDay,id);
      if(!opened.has(key))first++;
      opened.add(key);
      if(misses.has(key)&&!mark.reviewDue)cleared.add(key);
      if(wins.has(key))continue;
      wins.add(key);
      best=Math.max(best,++combo);
      const date=day(new Date(mark.at));
      daily.set(date,(daily.get(date)||0)+1);
      const q=bank.get(id)||bank.get(familyIds(id)[1]);
      if(q.kind==="pastPaper")papers++;
      else if(q.assignmentKind==="PA")pa++;
      else if(q.assignmentKind==="GA")ga++;
      else if(q.kind!=="assignments")generated++;
    }
    const notes=Object.keys(s.reading).filter(k=>s.reading[k]&&revision.validNote(k));
    for(const key of notes){elixir+=readingValue(key);if(key.endsWith(":rules"))formulas++;}
    for(const session of Object.values(s.sessions)){
      if(!/^recall-([2-9]|1[0-5])$/.test(session.k))continue;
      const n=Number(session.k.slice(7));
      for(const [id,r] of Object.entries(session.rows)){
        // Legacy attempts predate recallDay. Recover them from the saved round.
        if(r.mark&&earnsXP(r.mark))creditRecall(n,id);
      }
    }
    const visits=Object.keys(s.activity),millis=Object.values(s.activity).reduce((a,b)=>a+b,0);
    return {amount:[wins.size*100,elixir,cleared.size*10],wins:wins.size,best,first,papers,pa,ga,generated,
      fixed:cleared.size,notes:notes.length,formulas,recall:recalls.size,peak:Math.max(0,...daily.values()),
      visits:visits.length,login:runs(visits),study:runs(s.days),minutes:Math.floor(millis/60000),millis,xp:s.xp};
  }
  const families=[
    ["Practice","Pathfinder","target","wins","Get different questions right",[1,5,10,25,50,100,200,350,500,750,1000,1200,bank.size]],
    ["Practice","Clean shot","star","first","Solve on the first try",[1,5,20,50,100,250,500,750,1000]],
    ["Practice","Hot streak","flame","best","New solves in a row without a miss",[3,5,10,15,20,30,50,75,100]],
    ["Practice","Power day","zap","peak","New solves in one calendar day",[5,15,30,50,75,89,100,125,150]],
    ["Practice","Paper trail","map","papers","Solve past-paper questions",[1,10,25,50,75,100,150]],
    ["Practice","Field work","backpack","pa","Solve PA questions",[1,10,25,50,100,200,300]],
    ["Practice","Honor roll","medal","ga","Solve GA questions",[1,10,25,50,75,100]],
    ["Practice","Beyond the syllabus","rocket","generated","Solve generated questions",[1,10,25,50,100,200,300,400]],
    ["Review","Comeback","retry","fixed","Clear different mistakes in fresh attempts",[1,3,5,10,20,35,50,75,100,150]],
    ["Review","Total recall","brain","recall","Answer recall slots correctly",[1,5,10,20,35,50,75,100,110]],
    ["Review","Bookworm","feather","notes","Finish reading checkpoints",[1,3,7,14,25,42,56,70,90,112]],
    ["Review","Formula keeper","key-round","formulas","Read formula cards",[1,2,4,6,8,10,12,14,16]],
    ["Habits","Roll call","compass","visits","Visit on different days",[2,3,5,7,10,14,15,17,21,30,60]],
    ["Habits","Regular","orbit","login","Visit on consecutive days",[2,3,5,7,10,14,15,17,21,30]],
    ["Habits","Steady flame","flame","study","Study on consecutive days",[1,2,3,5,7,10,14,15,17,21,30]],
    ["Habits","Deep focus","clock","minutes","Active study minutes",[5,15,30,60,120,180,300,450,600,900,1200,1800,2400,3000,3600]],
    ["Treasure","Level climber","mountain","xp","Earn XP",[15,100,250,500,1000,2500,5000,7500,10000,15000,20000]],
    ["Treasure","Gold vault","crown",0,"Collect gold",[100,1000,5000,10000,25000,50000,75000,100000,125000]],
    ["Treasure","Potion master","sparkles",1,"Collect elixir",[500,1500,5000,10000,25000,50000,75000,100000,125000]],
    ["Treasure","Midnight stash","gem",2,"Collect dark elixir",[10,50,100,250,500,750,1000,1500]]
  ];
  function rows(stats){
    return families.map(([group,name,art,key,task,goals])=>{
      const value=typeof key==="number"?stats.amount[key]:stats[key].best??stats[key];
      const earned=goals.filter(n=>n<=value).length;
      return {group,name,art,task,goals,value,earned,target:goals[earned]||goals.at(-1)};
    });
  }
  const count=series=>series.reduce((n,r)=>n+r.earned,0);
  const duration=ms=>ms<60000?Math.floor(ms/1000)+"s":(ms>=3600000?Math.floor(ms/3600000)+"h ":"")+Math.floor(ms/60000)%60+"m";
  function digits(amount){
    return fmt(amount).split("").map(n=>n===","?'<b></b>':'<i class="loot-d'+n+'"></i>').join("");
  }
  function meters(stats=totals()){
    const meters=stats.amount.map((n,i)=>{
      let cap=i===2?50:1000;
      while(n>cap)cap*=2;
      const label=money[i]+": "+fmt(n)+" / "+fmt(cap);
      return '<span class="loot-row loot-'+i+'" title="'+label+'"><span class="sr">'+label+'</span>'+
        '<span class="loot-track" aria-hidden="true"><span style="--fill:'+n/cap+'"></span></span>'+
        '<span class="loot-digits" aria-hidden="true">'+digits(n)+'</span><span class="loot-icon"></span></span>';
    }).join("");
    return '<a href="#achievements" class="wallet" title="View resources and achievements">'+meters+'<span class="sr">Achievements</span></a>';
  }
  function seriesCard(r){
    const {art,task,goals,value,name,earned,target}=r,done=earned===goals.length;
    return '<section class="quest-card'+(done?' mastered':'')+'"><header><span class="sigil">'+icon(art)+'</span>'+
      '<div><h3>'+name+'</h3><p>'+task+'</p></div><strong>'+earned+' / '+goals.length+'</strong></header>'+
      '<div class="quest-track"><progress aria-label="'+name+'" value="'+Math.min(value,target)+'" max="'+target+'"></progress>'+
      '<b>'+(done?'Complete':fmt(value)+' / '+fmt(target))+'</b></div>'+
      '<ol>'+goals.map((goal,j)=>'<li class="'+(j<earned?'won':j===earned?'next-goal':'')+'"><span class="sr">'+(j<earned?'Earned: ':j===earned?'Up next: ':'Locked: ')+'</span>'+fmt(goal)+'</li>').join("")+'</ol></section>';
  }
  function calendar(s){
    return Array.from({length:14},(_,j)=>{
      const date=dateAt(j-13),key=day(date),studied=s.days.includes(key),visited=Object.hasOwn(s.activity,key);
      const label=key+": "+(studied?"Studied":visited?"Visited":"No visit recorded")+(visited?" · "+duration(s.activity[key]):"");
      return '<span class="'+(studied?'studied':visited?'visited':'')+'" title="'+label+'" aria-label="'+label+'" role="img">'+
        '<small>'+date.toLocaleDateString("en-US",{weekday:"short"})+'</small><b>'+date.getDate()+'</b></span>';
    }).join("");
  }
  let unlockedDays=0;
  function page(trail,filter){
    const s=getState(),stats=totals(),series=rows(stats),all=series.reduce((n,r)=>n+r.goals.length,plan.length);
    unlockedDays=trail.unlocked();
    const earned=count(series)+unlockedDays,groups=["All",...new Set(series.map(r=>r.group))];
    if(!groups.includes(filter))filter="All";
    const card=(a,b)=>'<div><strong>'+a+'</strong><span>'+b+'</span></div>';
    const top='<section class="vault"><div><p class="vault-label">'+icon("trophy")+'<span>'+earned+' / '+all+' unlocked</span><small>Day '+currentDay().number+' of '+plan.length+'</small></p>'+
      '<h1>Achievements</h1>'+trail.levelMeter()+'</div></section>';
    const daily='<section class="checkins"><div class="check-stats">'+card(daysLabel(stats.login.now),'Visit streak')+
      card(daysLabel(stats.study.now),'Study streak')+card('<span data-time="day">'+duration(s.activity[today()]||0)+'</span>','Active today')+
      card('<span data-time="total">'+duration(stats.millis)+'</span>','Total focus')+'</div><div class="check-grid">'+calendar(s)+'</div>'+
      '<p><i></i>Visited <i></i>Studied <span>'+daysLabel(stats.visits)+' visited · Best study streak: '+stats.study.best+'</span></p></section>';
    const info='<details class="loot-info"><summary>How to earn resources</summary><ul>'+
      '<li><b>Gold</b> · 100 for each new correct answer, including your first successful retry.</li>'+
      '<li><b>Elixir</b> · 1,300 per reading checkpoint (650 on two-module days). Correct recall answers pay 40 per slot, or 650 on Day 15.</li>'+
      '<li><b>Dark elixir</b> · 10 the first time you clear each real mistake in a fresh attempt. An instant retry keeps it in review.</li>'+
      '</ul><p>Stores grow automatically. Each reward pays once. Focus time pauses during the intro, in the background and after three idle minutes. Visits and progress stay in this browser. Use Settings → Export to back them up.</p></details>';
    const nav='<nav class="quest-filter" aria-label="Achievement categories">'+groups.map(g=>'<a href="#achievements/'+g+'" '+(filter===g?'aria-current="page"':'')+'>'+g+'</a>').join("")+'</nav>';
    const body=groups.slice(1).filter(g=>filter==="All"||filter===g).map(g=>{
      const subset=series.filter(r=>r.group===g);
      return '<section class="quest-group '+g+'"><h2>'+g+' <small>'+count(subset)+' / '+subset.reduce((n,r)=>n+r.goals.length,0)+'</small></h2><div class="quest-grid">'+subset.map(seriesCard).join("")+'</div></section>';
    }).join("");
    return trail.shell('<div class="achievements">'+top+daily+info+nav+body+(filter==="All"||filter==="Practice"?trail.shelf():"")+'</div>');
  }
  let previous,last=Date.now(),interaction=last,active=false;
  function refresh(silent=false){
    const stats=totals(),before=previous;
    previous=stats;
    if(!before||silent)return {};
    const gains=stats.amount.map((n,i)=>n-before.amount[i]);
    const detail=gains.map((n,i)=>n>0?"+"+fmt(n)+" "+money[i].toLowerCase():"").filter(Boolean).join(" · ");
    const cue=gains[2]?"dark":gains[0]?"correct":gains[1]?"elixir":null;
    const old=rows(before),newRows=rows(stats).filter((r,i)=>r.earned>old[i].earned);
    if(newRows.length){
      const r=newRows[0];
      toast("Unlocked: "+r.name+" · "+fmt(r.goals[r.earned-1])+(newRows.length>1?"  +"+(newRows.length-1)+" more":""));
    }
    if(detail){
      document.querySelectorAll("a.wallet").forEach(node=>node.outerHTML=meters(stats));
      if(getState().effects&&!matchMedia("(prefers-reduced-motion: reduce)").matches)requestAnimationFrame(()=>{
        gains.forEach((gain,i)=>{
          if(!gain)return;
          document.querySelectorAll(".loot-"+i).forEach(el=>{
            el.querySelector(".loot-icon").animate([{transform:"scale(1)"},{transform:"scale(1.2)"},{transform:"scale(1)"}],350);
            const bar=el.querySelector(".loot-track span");
            let cap=i===2?50:1000;while(stats.amount[i]>cap)cap*=2;
            bar.animate([{transform:"scaleX("+before.amount[i]/cap+")"},{transform:"scaleX("+stats.amount[i]/cap+")"}],{duration:460,easing:"ease-out"});
          });
        });
      });
    }
    return {cue,detail};
  }
  function checkIn(s){
    if(!s.activity||typeof s.activity!=="object"||Array.isArray(s.activity))s.activity={};
    // Older backups contain study dates but no elapsed-time measurements.
    for(const date of s.days)s.activity[date]??=0;
    s.activity[today()]??=0;
    for(const session of Object.values(s.sessions)){
      if(!/^recall-([2-9]|1[0-5])$/.test(session.k))continue;
      for(const [id,r] of Object.entries(session.rows)){
        if(!r.mark||!earnsXP(r.mark))continue;
        const mark=s.attempts[id]?.find(a=>a.at===r.mark.at&&earnsXP(a));
        if(mark)mark.recallDay=Number(session.k.slice(7));
      }
    }
  }
  function tick(){
    const s=getState(),now=Date.now(),date=today(),oldDate=day(new Date(last));
    const elapsed=active?Math.max(0,Math.min(now-last,interaction+180000-last,20000)):0;
    last=now;
    active=!document.hidden&&document.hasFocus()&&!document.querySelector("#startup[open],#boot")&&!readOnly();
    if(readOnly()||(!elapsed&&!active))return;
    const newDay=!Object.hasOwn(s.activity,date);
    if(!elapsed&&!newDay)return;
    const midnight=new Date(now);midnight.setHours(0,0,0,0);
    const current=Math.min(elapsed,now-midnight);
    s.activity[date]=(s.activity[date]||0)+current;
    if(elapsed>current)s.activity[oldDate]=(s.activity[oldDate]||0)+elapsed-current;
    save();
    const minutes=previous?.minutes;
    const ms=Object.values(s.activity).reduce((a,b)=>a+b,0);
    if(minutes!==Math.floor(ms/60000)||newDay){
      refresh();
      const page=document.querySelector(".achievements");
      if(page){
        const series=rows(previous),focus=series.find(r=>r.name==="Deep focus");
        const holder=page.querySelector(".Habits .quest-grid");
        if(holder){
          holder.lastElementChild.outerHTML=seriesCard(focus);
          const habits=series.filter(r=>r.group==="Habits");
          page.querySelector(".Habits h2 small").textContent=count(habits)+" / "+habits.reduce((n,r)=>n+r.goals.length,0);
        }
        const max=series.reduce((n,r)=>n+r.goals.length,plan.length);
        page.querySelector(".vault-label span").textContent=(count(series)+unlockedDays)+" / "+max+" unlocked";
        if(newDay)page.querySelector(".check-grid").innerHTML=calendar(s);
      }
    }
    document.querySelectorAll("[data-time]").forEach(el=>el.textContent=duration(el.dataset.time==="day"?s.activity[date]:ms));
  }
  function restart(){
    interaction=last=Date.now();active=false;
    refresh(true);
  }
  function start(){
    restart();
    const resume=()=>{tick();interaction=Date.now();};
    window.addEventListener("focus",resume);
    window.addEventListener("blur",tick);
    window.addEventListener("pagehide",tick,{capture:true});
    document.addEventListener("visibilitychange",resume);
    document.querySelector("#startup")?.addEventListener("close",resume);
    for(const name of ["pointerdown","keydown","scroll","pointermove"]){
      document.addEventListener(name,()=>{
        if(Date.now()-interaction>180000||!active)tick();
        interaction=Date.now();
      },{passive:true,capture:true});
    }
    setInterval(tick,10000);
  }
  return {checkIn,meters,page,refresh,start,restart,tick};
};
