// Offline effects from the supplied CoC pack. Cache clips on first use.
window.studySounds=(()=>{
  let ctx;
  const buffers=new Map(),rate=22050;
  const clips=window.studyClips||{};
  function bufferFor(kind){
    if(!buffers.has(kind)){
      const bytes=atob(clips[kind].pcm);
      const buffer=ctx.createBuffer(1,bytes.length/2,rate);
      const data=buffer.getChannelData(0);
      for(let i=0;i<data.length;i++){
        const lo=bytes.charCodeAt(2*i),hi=bytes.charCodeAt(2*i+1);
        const sample=(hi>=128?hi-256:hi)*256+lo;
        // Taper just the last 8 ms in case a source ends mid-wave.
        data[i]=sample/32768*Math.min(1,(data.length-i-1)/(rate*.008));
      }
      buffers.set(kind,buffer);
    }
    return buffers.get(kind);
  }
  // Keep rapid navigation from clipping an earned reward.
  const clicks={request:0},rewards={request:0};
  function fade(channel){
    channel.request++;
    const old=channel.output;
    if(!old)return;
    channel.output=null;
    old.gain.setTargetAtTime(0,ctx.currentTime,.005);
    old.source.stop(ctx.currentTime+.035);
  }
  function stop(){fade(clicks);fade(rewards);}
  async function play(kind,count=1,channel=rewards){
    if(!clips[kind])return false;
    if(channel===rewards)fade(clicks);
    fade(channel);
    const id=channel.request;
    try{
      ctx??=new AudioContext();
      if(ctx.state!=="running")await ctx.resume();
      // Ignore a request superseded while the audio device was waking up.
      if(id!==channel.request||ctx.state!=="running"||document.hidden)return false;
      const source=ctx.createBufferSource(),bus=ctx.createGain();
      source.buffer=bufferFor(kind);
      bus.gain.value=clips[kind].gain;
      if(channel===clicks)source.playbackRate.value=1+((count%7)-3)*.015;
      if(kind==="correct")source.playbackRate.value=1+Math.min(4,Math.max(0,count-1))*.035;
      source.connect(bus).connect(ctx.destination);
      channel.output={source,gain:bus.gain};
      source.onended=()=>{
        source.disconnect();
        bus.disconnect();
        if(channel.output?.source===source)channel.output=null;
      };
      source.start();
      return true;
    }catch{return false;}
  }
  const actions={
    next:"forward","next-note":"forward","part-next":"forward","next-set":"forward",
    prev:"back",close:"close",jump:"jump","go-unmarked":"jump","result-q":"jump",
    study:"chunk",begin:"start",recall:"start","mock-start":"start","retry-result":"start","retry-now":"back",
    "leave-set":"forward","open-q":"forward",settings:"settings",keys:"open",search:"search",
    "trail-menu":"open","submit-mock":"open",reset:"open",badge:"open",
    hint:"hint","part-show":"hint",solution:"reveal",pin:"flag",copy:"copy",filter:"pick",
    zoom:"zoom","zoom-option":"zoom"
  };
  function click(event){
    const el=event.target.closest('button,a[href],summary,input[type=radio],input[type=checkbox]');
    if(!el||el.matches(':disabled,[aria-disabled=true],#sound')||el.closest("#startup"))return;
    const {act,size,view,j,i,filter}=el.dataset;
    if(act==="toggle-sound"||act==="preview-sound")return;
    let cue=actions[act]||"press";
    if(el.matches(".nav-chunk"))cue="chunk";
    else if(el.matches("summary"))cue=el.parentElement.open?"close":"open";
    else if(el.matches("input"))cue=el.checked?"pick":"release";
    else if(act!=="hint"&&el.hasAttribute("aria-expanded"))cue=el.ariaExpanded==="true"?"close":(actions[act]||"open");
    else if(act==="flag")cue=el.ariaPressed==="true"?"unflag":"flag";
    else if(size)cue=size==="in"?"zoom":"shrink";
    else if(view)cue="pick";
    else if(el.matches("a"))cue=el.matches(".crumb,.brand,[href='#home']")?"back":"forward";
    // Same control, same pitch. Neighbouring choices and jumps vary subtly.
    const key=act||size||view||el.getAttribute("href")||el.className||el.name||"";
    const variant=Number(j??i??el.value??0)||0;
    const seed=Array.from(key+(filter||"")).reduce((n,c)=>(n*31+c.charCodeAt(0))%7,0);
    if(["check","part-check","grade","read-note","submit-now","next"].includes(act)){
      // Let grading choose the reward first. Only tap for a non-scoring action.
      const before=rewards.request;
      setTimeout(()=>{if(before===rewards.request)play(cue,variant+seed,clicks);},0);
    }else play(cue,variant+seed,clicks);
  }
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();});
  return {play,stop,click};
})();
