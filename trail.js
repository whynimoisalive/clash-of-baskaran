// Lucide paths from github.com/lucide-icons/lucide; see assets/vendor/lucide-LICENSE.txt.
window.createTrail=({rewards,getState,icon,icons,esc,link,btn,streak,modal})=>{
  Object.assign(icons,{"trophy":"<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /><path d=\"M4 22h16\" /><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" />","flame":"<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />","gem":"<path d=\"M10.5 3 8 9l4 13 4-13-2.5-6\" /><path d=\"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z\" /><path d=\"M2 9h20\" />","map":"<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" /><path d=\"M15 5.764v15\" /><path d=\"M9 3.236v15\" />","compass":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" />","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /><path d=\"M20 2v4\" /><path d=\"M22 4h-4\" /><circle cx=\"4\" cy=\"20\" r=\"2\" />","crown":"<path d=\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\" /><path d=\"M5 21h14\" />","mountain":"<path d=\"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z\" />","tent":"<path d=\"M3.5 21 14 3\" /><path d=\"M20.5 21 10 3\" /><path d=\"M15.5 21 12 15l-3.5 6\" /><path d=\"M2 21h20\" />","rocket":"<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\" /><path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\" /><path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\" /><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\" />","brain":"<path d=\"M12 18V5\" /><path d=\"M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4\" /><path d=\"M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294\" /><path d=\"M17.996 5.125a4 4 0 0 1 2.526 5.77\" /><path d=\"M18 18a4 4 0 0 0 2-7.465\" /><path d=\"M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517\" /><path d=\"M6 18a4 4 0 0 1-2-7.465\" /><path d=\"M6.004 5.125a4 4 0 0 0-2.526 5.77\" />","zap":"<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />","shield":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />","orbit":"<path d=\"M20.341 6.484A10 10 0 0 1 10.266 21.85\" /><path d=\"M3.659 17.516A10 10 0 0 1 13.74 2.152\" /><circle cx=\"12\" cy=\"12\" r=\"3\" /><circle cx=\"19\" cy=\"5\" r=\"2\" /><circle cx=\"5\" cy=\"19\" r=\"2\" />","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /><path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />","backpack":"<path d=\"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\" /><path d=\"M8 10h8\" /><path d=\"M8 18h8\" /><path d=\"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6\" /><path d=\"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2\" />","medal":"<path d=\"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15\" /><path d=\"M11 12 5.12 2.2\" /><path d=\"m13 12 5.88-9.8\" /><path d=\"M8 7h8\" /><circle cx=\"12\" cy=\"17\" r=\"5\" /><path d=\"M12 18v-2h-.5\" />","target":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><circle cx=\"12\" cy=\"12\" r=\"6\" /><circle cx=\"12\" cy=\"12\" r=\"2\" />","swords":"<path d=\"m13 19 6-6\" /><path d=\"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5\" /><path d=\"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586\" /><path d=\"m16 16 4 4\" /><path d=\"m19 21 2-2\" /><path d=\"m5 14 4 4\" /><path d=\"m5 21-2-2\" /><path d=\"M7.5 16.5 4 20\" />","sailboat":"<path d=\"M10 2v15\" /><path d=\"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z\" /><path d=\"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z\" />","feather":"<path d=\"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z\" /><path d=\"M16 8 2 22\" /><path d=\"M17.488 15H9\" />","telescope":"<path d=\"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44\" /><path d=\"m13.56 11.747 4.332-.924\" /><path d=\"m16 21-3.105-6.21\" /><path d=\"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z\" /><path d=\"m6.158 8.633 1.114 4.456\" /><path d=\"m8 21 3.105-6.21\" /><circle cx=\"12\" cy=\"13\" r=\"2\" />","key-round":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\" /><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />"});
  const level=()=>1+Math.floor(getState().xp/250);
  function stats(){
    return '<div class="trail-stats"><span>'+icon("flame")+streak()+' day streak</span>'+link("achievements",icon("trophy")+"Achievements","loot-link")+'</div>';
  }
  function restoreSidebar(side,previous){
    if(side&&previous)side.scrollTop=previous.scrollTop;
  }
  function levelMeter(){
    const xp=Number((getState().xp%250).toFixed(2));
    return '<div class="trail-rank" role="group" aria-label="Level '+level()+'">'+
      '<div class="trail-level with-bolt">'+icon("zap")+'Level '+level()+' <span>'+getState().xp.toLocaleString("en-US")+' XP</span></div>'+
      '<small>'+Number((250-xp).toFixed(2))+' XP to Level '+(level()+1)+'</small>'+
      '<div class="level-track" style="--earned:'+xp/250*100+'%">'+
      '<progress aria-label="XP towards level '+(level()+1)+'" max="250" value="'+xp+'"></progress></div></div>';
  }
  function sidebar(){
    const items=[["home","compass","Practice desk"],["topics","topic","Topics"],["papers","paper","Past papers"],
      ["assignments","bookmark","Assignments"],["notes/theory","written","Theory"],["notes/formulas","topic","Formulas & rules"],
      ["track/mistakes","retry","Mistakes"],["track/flagged","flag","Flagged"],["achievements","trophy","Achievements"]];
    return '<aside class="trail-side"><nav aria-label="Practice navigation">'+items.map(([route,art,name])=>
      '<a href="#'+route+'"'+(location.hash==="#"+route?' aria-current="page"':'')+'>'+icon(art)+name+'</a>').join("")+'</nav></aside>';
  }
  function shell(html){
    return '<div class="trail-layout">'+sidebar()+'<div class="trail-content">'+btn("trail-menu",icon("map")+"Practice menu","button trail-menu",'aria-haspopup="dialog"')+html+'</div></div>';
  }
  function act(a){
    if(a!=="trail-menu")return false;
    modal("Practice menu",sidebar(),"nav-dialog");
    return true;
  }
  let timer;
  function chime(event,count=1){
    if(getState().sound)window.studySounds?.play(event,count);
  }
  function syncSound(){
    const button=document.querySelector("#reward-sound"),on=getState().sound;
    button.setAttribute("aria-pressed",String(on));
    button.setAttribute("aria-label","Sound effects");
    button.title=on?"Mute sound effects":"Enable sound effects";
    button.innerHTML=icon(on?"speaker":"muted")+'<span class="tool-word">Sound '+(on?"on":"off")+'</span>';
    if(!on)window.studySounds?.stop();
  }
  function credit(mark){
    if((!mark.ok&&mark.grade!=="Partial")||mark.grade==="Not answered")return "";
    const text=mark.xp?"+"+mark.xp+" XP":"XP already counted";
    return ' <small class="answer-xp">'+text+'</small>';
  }
  function celebrate(title,detail,big,art,event,count){
    const el=document.querySelector("#reward");
    clearTimeout(timer);
    el.className=big?"big":"";
    el.innerHTML=icon(art)+'<div><strong>'+esc(title)+'</strong><span>'+esc(detail)+'</span></div>';
    if(getState().effects){
      if(big&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
        for(let i=0;i<24;i++){
          const piece=document.createElement("i"),a=Math.PI*2*i/24;
          piece.style.setProperty("--x",Math.cos(a)*(90+Math.random()*90)+"px");
          piece.style.setProperty("--y",Math.sin(a)*95+24+"px");
          el.append(piece);
        }
      }
      if(event!=="review")el.classList.add("burst");
    }
    chime(event,count);
    timer=setTimeout(()=>{el.className="";el.replaceChildren();},big?2350:1400);
  }
  function readReward(id,xp,count,total,finished){
    const earned=getState().xp,levelUp=earned%250<xp;
    const title=finished?id+" reading complete":count===total?(total===1?"Formulas complete":"Theory complete"):"Checkpoint reached";
    const gain=rewards.refresh();
    celebrate(levelUp?"Level "+level()+" reached":title,"+"+xp+" XP · "+gain.detail+" · "+(finished?"All 7 checkpoints":count+" / "+total+" read"),
      levelUp||count===total,finished?"trophy":count===total?"star":"zap",gain.cue||"read");
  }
  function roundStats(s){
    const run=Object.values(s.rows).filter(r=>r.mark).map(r=>({...r.mark,xp:(r.priorXP||0)+r.mark.xp})).sort((a,b)=>b.at-a.at);
    const combo=run.findIndex(m=>!m.ok);
    return {count:combo<0?run.length:combo,done:run.length,earned:Number(run.reduce((sum,m)=>sum+m.xp,0).toFixed(2))};
  }
  function tally(s){
    if(s.timed)return "";
    const {count,done,earned}=roundStats(s);
    if(!done)return "";
    return '<div class="round-tally">'+
      (count>=2?'<strong>'+icon("flame")+count+' in a row</strong>':'<span>'+done+' / '+s.ids.length+' checked</span>')+
      (earned?'<b>'+icon("zap")+'+'+earned+' XP</b>':'')+'</div>';
  }
  function marked(s,q,mark,wasNew,fixed){
    if(s.timed&&!s.done)return;
    const gain=rewards.refresh();
    const xp=mark.xp;
    const {count,done}=roundStats(s);
    const progress=done+" / "+s.ids.length+" checked";
    if(mark.grade==="Partial")return celebrate("Partially correct",(xp?"+"+xp+" XP · ":"")+"Saved for review",false,"star","step");
    if(!mark.ok)return celebrate("Saved for review",progress,false,"bookmark","review");
    const levelUp=Math.floor((getState().xp-xp)/250)<level()-1;
    const title=levelUp?"Level "+level()+" reached":fixed?"Mistake cleared!":count>=2?count+" correct in a row":"Correct!";
    const detail=[xp?"+"+xp+" XP":gain.detail?"":"XP already counted",gain.detail,progress].filter(Boolean).join(" · ");
    const milestone=count>0&&count%5===0;
    const cue=gain.cue||(levelUp?"level":fixed?"fixed":milestone?"streak":"read");
    celebrate(title,detail,levelUp||fixed||milestone,fixed?"target":"zap",cue,count);
  }
  function finished(s,gain={}){
    const title=s.timed?"Mock submitted":"Set complete";
    const correct=s.ids.filter(id=>s.rows[id]?.mark?.ok).length;
    celebrate(title,correct+" / "+s.ids.length+" correct · "+(gain.detail||getState().xp+" XP total"),true,"trophy",gain.cue||(correct===s.ids.length?"perfect":"complete"));
  }
  function summary(s,correct,pending){
    const ratio=correct/s.ids.length;
    const stars=pending?0:1+Number(ratio>=.7)+Number(ratio===1);
    const label=pending?"Finish self-marking to earn stars":stars===3?"Perfect round":stars===2?"Strong round":"Round complete";
    const goal=stars===3?"Every answer correct":pending?"Your score is provisional.":"One star for finishing, two for 70%, three for 100%.";
    return '<div class="round-summary"><div class="star-row" role="img" aria-label="'+stars+' of 3 stars">'+
      [1,2,3].map(n=>'<span class="'+(n<=stars?'lit':'')+'">'+icon("star")+'</span>').join("")+'</div><div><strong>'+label+'</strong><p>'+goal+'</p></div></div>';
  }
  return {shell,restoreSidebar,levelMeter,stats,act,credit,chime,syncSound,tally,readReward,marked,finished,summary};
};
