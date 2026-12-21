(()=>{
  const screen=document.getElementById("startup");
  const boot=document.getElementById("boot");
  if(!screen.showModal){boot.remove();return;}
  const start=document.getElementById("startup-start");
  const skip=document.getElementById("startup-skip");
  const audio=document.getElementById("startup-audio");
  // The original loading jingle starts here in the combined recording.
  const loadingAt=2.029;
  audio.volume=.27; // Match the level of the other effects.
  let sceneTimer,exitTimer,closeTimer,frame,preferences,started=false;
  function close(){
    clearTimeout(sceneTimer);
    clearTimeout(exitTimer);
    clearTimeout(closeTimer);
    cancelAnimationFrame(frame);
    if(!screen.open)return;
    audio.pause();
    screen.close();
    document.getElementById("main")?.focus({preventScroll:true});
  }
  screen.addEventListener("cancel",event=>{event.preventDefault();close();});
  document.addEventListener("visibilitychange",()=>{if(started&&document.hidden)close();});
  // Count only clicks after start, even if the artwork changes mid-gesture.
  let skipClicks=0,lastSkipAt=0;
  function requestSkip(event){
    if(event.detail===0)return close(); // Keyboard or assistive activation.
    if(event.timeStamp-lastSkipAt>450)skipClicks=0;
    lastSkipAt=event.timeStamp;
    if(++skipClicks===3)close();
  }
  skip.addEventListener("click",requestSkip);
  screen.addEventListener("keydown",event=>{
    if(event.key==="Tab")screen.classList.add("keyboard");
    if(event.repeat&&(event.key==="Enter"||event.key===" "))event.preventDefault();
  });
  // Keep the noninteractive message up while deferred scripts and artwork load.
  const artwork=Promise.allSettled([start,skip].map(button=>button.querySelector("img").decode?.()));
  const soundReady=new Promise(resolve=>{
    if(audio.readyState>=3||audio.error)return resolve();
    audio.addEventListener("canplay",resolve,{once:true});
    audio.addEventListener("error",resolve,{once:true});
  });
  async function ready(state){
    preferences=state;
    boot.dataset.initialized="true";
    if(state.activeMock){boot.remove();return;}
    boot.advance(90);
    await artwork;
    boot.advance(95);
    // Some mobile browsers won't buffer audio before a gesture.
    if(state.sound!==false&&audio.readyState<3)await Promise.race([soundReady,new Promise(r=>setTimeout(r,1800))]);
    await boot.complete();
    screen.showModal();
    boot.remove();
    try{localStorage.setItem("cs3003_resources_ready","1");}catch{}
  }
  function showLoading(fillMs){
    screen.style.setProperty("--fill-time",Math.max(1,fillMs)+"ms");
    start.hidden=true;
    skip.hidden=false;
    screen.querySelector(".startup-status").textContent="Loading Clash of Baskaran…";
    skip.focus({preventScroll:true});
  }
  function silentLoading(){
    if(!screen.open)return;
    cancelAnimationFrame(frame);
    audio.pause();
    clearTimeout(closeTimer);
    const still=screen.classList.contains("still"),duration=still?600:1800;
    sceneTimer=setTimeout(()=>{
      screen.classList.add("handoff");
      sceneTimer=setTimeout(()=>{
        showLoading(duration-420);
        exitTimer=setTimeout(()=>screen.classList.add("leaving"),duration-320);
        closeTimer=setTimeout(close,duration);
      },still?0:260);
    },still?500:1050);
  }
  function syncIntro(){
    // Follow the media clock, including any delay in starting Chrome's output.
    const time=audio.currentTime,remaining=(audio.duration-time)*1000;
    // Fade through black in the quiet gap. The bar starts on the first note.
    const lead=screen.classList.contains("still")?0:.16;
    if(time>=loadingAt-lead-.26)screen.classList.add("handoff");
    if(!start.hidden&&time>=loadingAt-lead)showLoading(remaining-700-lead*1000);
    if(remaining<=320)screen.classList.add("leaving");
    else frame=requestAnimationFrame(syncIntro);
  }
  start.addEventListener("click",event=>{
    if(started)return requestSkip(event);
    started=true;
    const still=preferences?.effects===false||matchMedia("(prefers-reduced-motion: reduce)").matches;
    screen.classList.toggle("still",still);
    start.setAttribute("aria-label","Skip startup intro");
    screen.classList.add("started");
    start.querySelector("img").hidden=false;
    screen.querySelector(".startup-status").textContent="Wanna play?";
    if(preferences?.sound===false||audio.error)return silentLoading();
    // One play gesture, one uninterrupted file. Keep the quiet lead-in intact.
    audio.addEventListener("ended",close,{once:true});
    closeTimer=setTimeout(close,8500); // Failsafe for a stalled device.
    audio.play().then(()=>{if(screen.open)syncIntro();},silentLoading);
  });
  window.studyStartup={ready};
})();
