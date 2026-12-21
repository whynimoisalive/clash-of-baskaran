(() => {
  "use strict";
  // Full-width panels in the local 2x SEEK captures: [source height, top, bottom).
  // Only use a panel with its matching transcript and original dimensions.
  const panels={
    "W02-GA2/Q05":[2037,313,1279],
    "W02-PA05/C01":[4113,2206,3810],
    "W02-PA09/C01":[5242,2806,4828],
    "W03-PA03/C01":[1738,220,1684],
    "W05-PA03/C01":[5106,2494,4868],
    "W05-PA03/C02":[5150,2494,4868],
    "W05-PA03/C03":[5126,2470,4844],
    "W05-PA03/C04":[5126,2470,4844],
    "W05-PA03/C05":[5195,2470,4844],
    "W05-PA03/C06":[5126,2470,4844],
    "W02-PA14/Q06":[1966,267,1391],
    "W02-PA15/Q06":[1531,267,911],
    "W08-GA8/Q16":[2631,314,2044],
    "W08-PA03/Q01":[1361,222,914],
    "W08-PA03/Q05":[2063,224,1364],
    "W08-PA03/Q11":[2607,223,1781],
    "W08-PA03/Q13":[2481,224,1780],
    "W11-PA01/Q01":[1680,272,908],
    "W11-PA04/Q06":[1347,268,1292],
    "W02-GA2/C02":[2293,354,2148],
    "W02-GA2/C03":[2294,444,2238],
    "W02-PA04/C01":[2018,666,1962,1926],
    "W02-PA09/C03":[2656,354,2376],
    "W02-PA10/C01":[1582,444,1348],
    "W02-PA12/C01":[2214,354,2024],
    "W02-PA13/C01":[2214,354,2024],
    "W02-PA14/C01":[2214,354,2024],
    "W02-PA15/C01":[2214,354,2024],
    "W03-GA3/C01":[2155,532,1966],
    "W03-PA01/C01":[1583,264,1528],
    "W03-PA04/C01":[1574,360,1442],
    "W03-PA05/C01":[2934,264,2878],
    "W03-PA05B/C01":[2934,264,2878],
    "W03-PA06/C01":[1092,488,948],
    "W03-PA07/C02":[3111,221,3055],
    "W03-PA08/C01":[2428,532,2104],
    "W04-GA4/C01":[1522,130,1466],
    "W04-GA4/C02":[1149,85,1049],
    "W04-PA02/C01":[1600,174,1544],
    "W05-GA5/C02":[2436,220,1798],
    "W05-GA5/C03":[1977,176,1608],
    "W05-PA01/C01":[2028,354,1838],
    "W05-PA01B/C01":[2171,354,1936],
    "W06-GA6/C01":[2379,219,1653],
    "W06-PA01/C01":[2118,308,1794],
    "W06-PA01B/C01":[2126,264,1848],
    "W06-PA02/C01":[2252,220,1704],
    "W06-PA02B/C01":[2440,308,1892],
    "W06-PA03B/C01":[2350,220,1802],
    "W07-GA7/C01":[1398,265,1297],
    "W07-GA7/C02":[1523,533,1423],
    "W07-PA01/C01":[2007,578,1906],
    "W08-PA01A/C01":[1829,40,1640],
    "W08-PA01B/C01":[1946,40,1756],
    "W08-PA01C/C01":[3328,40,3004],
    "W08-PA01D/C01":[1704,40,1470],
    "W09-GA9/C02":[1920,443,1685],
    "W09-GA9/C03":[1965,444,1686],
    "W09-PA02/C01":[3108,488,2784],
    "W09-PA02/C02":[3154,489,2785],
    "W10-GA10/C03":[2322,176,1460],
    "W10-PA01/C01":[3276,308,2280],
    "W11-PA04/C01":[2027,308,1524]
  };

  // Both the question and the viewer use the same crop, scaled to their own width.
  window.scanPanel=function(src,media){
    const key=src?.match(/^assets\/(?:img|study\/(?:white|dark))\/seek\/(.+)\.(?:png|webp)$/)?.[1];
    const bounds=panels[key];
    if(!bounds||media&&(media.naturalWidth!==2120||media.naturalHeight!==bounds[0]))return null;
    const width=bounds[3]||2038,height=bounds[2]-bounds[1];
    return {width,height,style:"aspect-ratio:"+width+"/"+height+
      ";--crop-width:"+100*2120/width+"%;--crop-left:"+(-100*48/width)+"%;--crop-top:"+(-100*bounds[1]/height)+"%"};
  };

  window.openScanViewer=function(dlg,modal,source,passage){
    const vector=source?.trimStart().startsWith("<svg");
    modal(vector?"Question diagram":"Exam scan",`
      <div class="scan-tools">
        <div class="scan-modes" role="group" aria-label="View" hidden>
          <button data-view="study">Study</button><button data-view="original">Original</button>
        </div>
        <div class="scan-scale" role="group" aria-label="Zoom controls">
          <button data-size="fit" title="Fit entire image (0)">Fit</button>
          <button data-size="width" title="Fit to width">Width</button>
          <button data-size="out" aria-label="Zoom out" title="Zoom out (−)">−</button>
          <output aria-label="Zoom relative to fit">100%</output>
          <button data-size="in" aria-label="Zoom in" title="Zoom in (+)">+</button>
        </div>
      </div>
      <div class="scan-layout">
        <div class="scan-copy" tabindex="0" role="region" aria-label="Passage" hidden></div>
        <div class="scan-stage" tabindex="0" role="region" aria-label="Enlarged figure" aria-describedby="scan-help">
          <div class="scan-frame ${vector?"vector":"scan-plate"}" hidden>${source||""}</div>
          <span role="status">Loading scan…</span>
        </div>
      </div>
      <p id="scan-help">Click or pinch to zoom · Drag to move · 0 to fit</p>`,"zoom-dialog");
    const find=s=>dlg.querySelector(s),stage=find(".scan-stage"),frame=find(".scan-frame"),
      media=frame.firstElementChild,copy=find(".scan-copy"),modes=find(".scan-modes"),
      controls=find(".scan-tools"),status=find(".scan-stage [role=status]");
    find(".dialog-head").insertBefore(controls,find(".dialog-head .tool"));
    const life=new AbortController(),listen=(el,type,fn)=>el.addEventListener(type,fn,{signal:life.signal});
    const observer=new ResizeObserver(()=>size(mode));
    dlg.addEventListener("close",()=>{life.abort();observer.disconnect();},{once:true});
    const fingers=new Map();
    let width,height,panel,mode="fit",scale=1,fit=1,moved=false;
    const center=()=>({x:stage.clientWidth/2,y:stage.clientHeight/2});
    // Anchor zoom to the point under the cursor, even while crossing a centered margin.
    function size(next,ratio=scale,from=center(),to=from){
      if(!width||!height||!stage.clientWidth||!stage.clientHeight)return;
      const w=stage.clientWidth,h=stage.clientHeight;
      const x=(stage.scrollLeft+from.x-Math.max(0,(w-width*scale)/2))/scale;
      const y=(stage.scrollTop+from.y-Math.max(0,(h-height*scale)/2))/scale;
      fit=Math.min(w/width,h/height,vector?Infinity:1.8);
      const limit=Math.max(6*fit,w/width,1);
      scale=next==="fit"?fit:next==="width"?w/width:Math.max(fit,Math.min(limit,ratio));
      mode=scale===fit?"fit":next;
      frame.style.width=width*scale+"px";
      frame.style.height=height*scale+"px";
      stage.scrollLeft=next==="custom"?x*scale-to.x:0;
      stage.scrollTop=next==="custom"?y*scale-to.y:0;
      stage.classList.toggle("magnified",scale>fit);
      controls.querySelector("output").textContent=Math.round(100*scale/fit)+"%";
      for(const b of controls.querySelectorAll("[data-size]")){
        const key=b.dataset.size;
        if(key==="fit"||key==="width")b.setAttribute("aria-pressed",String(mode===key));
        else b.disabled=key==="out"?scale===fit:scale>=limit;
      }
    }
    function view(study){
      const box=vector?media.viewBox.baseVal:null;
      width=vector?(box.width||media.width.baseVal.value||800):media.naturalWidth;
      height=vector?(box.height||media.height.baseVal.value||600):media.naturalHeight;
      copy.hidden=!study;
      frame.classList.toggle("panel",study);
      frame.style.cssText=study?panel.style:"";
      if(study){width=panel.width;height=panel.height;}
      for(const b of modes.children)b.setAttribute("aria-pressed",String((b.dataset.view==="study")===study));
      size("fit");
    }
    function ready(){
      panel=passage&&window.scanPanel(media.getAttribute("src"),media);
      if(panel){
        copy.append(passage.cloneNode(true));
        modes.hidden=false;
      }
      status.hidden=true;
      frame.hidden=false;
      controls.hidden=false;
      view(!!panel);
      observer.observe(stage);
    }
    function failed(){
      if(media?.dataset.fallback)return;
      status.textContent="This image could not be loaded. Close the viewer and try the text version.";
      find("#scan-help").hidden=true;
    }
    controls.hidden=true;
    if(!media)return failed();
    if(vector||media.naturalWidth)ready();
    else{
      listen(media,"load",ready);
      listen(media,"error",failed);
      if(media.complete)failed();
    }
    function adjust(key){
      if(key==="in"||key==="out")size("custom",scale*(key==="in"?1.35:1/1.35));
      else size(key);
    }
    listen(controls,"click",e=>{
      const b=e.target.closest("button");
      if(b?.dataset.view)view(b.dataset.view==="study");
      if(b?.dataset.size)adjust(b.dataset.size);
    });
    listen(dlg,"keydown",e=>{
      if(e.ctrlKey||e.metaKey||e.altKey||!width)return;
      const key={"+":"in","=":"in","-":"out","0":"fit"}[e.key];
      if(key){e.preventDefault();adjust(key);}
      if(!copy.contains(e.target)&&e.key.startsWith("Arrow")){
        e.preventDefault();
        stage.scrollBy(({ArrowRight:72,ArrowLeft:-72})[e.key]||0,({ArrowDown:72,ArrowUp:-72})[e.key]||0);
      }
    });
    const point=e=>{
      const r=stage.getBoundingClientRect();
      return {x:e.clientX-r.left,y:e.clientY-r.top};
    };
    const gesture=()=>{
      const [a,b]=fingers.values();
      return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}:a;
    };
    let start;
    listen(stage,"pointerdown",e=>{
      if(e.button!==0||!width||fingers.size>=2)return;
      stage.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId,point(e));
      start=gesture();moved=fingers.size>1;
    });
    listen(stage,"pointermove",e=>{
      if(!fingers.has(e.pointerId))return;
      const before=gesture();
      fingers.set(e.pointerId,point(e));
      const after=gesture();
      if(!moved&&Math.hypot(after.x-start.x,after.y-start.y)<5)return;
      moved=true;
      if(before.d)size("custom",scale*after.d/before.d,before,after);
      else stage.scrollBy(before.x-after.x,before.y-after.y);
    });
    listen(stage,"pointerup",e=>{
      if(!fingers.delete(e.pointerId)||moved)return;
      if(scale>fit)size("fit");
      else size("custom",fit*2.25,point(e),center());
    });
    listen(stage,"lostpointercapture",e=>fingers.delete(e.pointerId));
    listen(stage,"wheel",e=>{
      if(!width||e.metaKey||e.ctrlKey&&!e.deltaY)return;
      e.preventDefault();
      const delta=e.deltaY*(e.deltaMode===1?16:1);
      size("custom",scale*Math.exp(-Math.max(-0.5,Math.min(0.5,delta*0.0025))),point(e));
    });
  };
})();
