document.addEventListener("DOMContentLoaded", () => {
 const sections=[...document.querySelectorAll(".page-section")], links=[...document.querySelectorAll(".nav-link")];
 const wipe=document.getElementById("goldWipe"), nav=document.getElementById("mainNav"), menu=document.getElementById("menuToggle");
 let current="home", busy=false;
 function show(id,animate=true){
  if(!sections.some(s=>s.id===id))return;
  if(id===current){nav.classList.remove("open");return;}
  const apply=()=>{sections.forEach(s=>s.classList.toggle("active-section",s.id===id));links.forEach(a=>a.classList.toggle("active",a.hash==="#"+id));current=id;nav.classList.remove("open");menu.setAttribute("aria-expanded","false");window.scrollTo(0,0);busy=false;};
  if(!animate){apply();return;} if(busy)return;busy=true;wipe.classList.remove("play");void wipe.offsetWidth;wipe.classList.add("play");setTimeout(apply,360);setTimeout(()=>wipe.classList.remove("play"),800);
 }
 function go(id){if(!sections.some(s=>s.id===id))return;history.pushState({section:id},"","#"+id);show(id,true);}
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const id=a.hash.slice(1);if(sections.some(s=>s.id===id)){e.preventDefault();go(id);}}));
 window.addEventListener("popstate",()=>show(location.hash.slice(1)||"home",true));
 menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
 const initial=location.hash.slice(1);if(initial&&sections.some(s=>s.id===initial))show(initial,false);

 const bg=document.getElementById("backgroundMusic"), enter=document.getElementById("enterButton");
 const toggle=document.getElementById("musicToggle"), status=document.getElementById("musicStatus");
 const volume=document.getElementById("musicVolume"), progress=document.getElementById("musicProgress");
 enter.addEventListener("click",async()=>{document.getElementById("welcomeOverlay").classList.add("is-hidden");try{await bg.play();toggle.textContent="Ⅱ";status.textContent="Background music";}catch(e){status.textContent="Add media/background-music.mp3";toggle.textContent="▶";}});
 toggle.addEventListener("click",async()=>{if(bg.paused){try{await bg.play();toggle.textContent="Ⅱ";status.textContent="Background music";}catch(e){status.textContent="Music file not found";}}else{bg.pause();toggle.textContent="▶";status.textContent="Music paused";}});
 volume.addEventListener("click",()=>{bg.muted=!bg.muted;volume.textContent=bg.muted?"MUTED":"VOL";});
 bg.addEventListener("timeupdate",()=>{if(bg.duration)progress.style.width=(bg.currentTime/bg.duration*100)+"%";});
 bg.addEventListener("error",()=>{status.textContent="Add media/background-music.mp3";});

 const buttons=[...document.querySelectorAll(".song-play")], songs=[document.getElementById("songOne"),document.getElementById("songTwo")];
 buttons.forEach(btn=>btn.addEventListener("click",async()=>{const chosen=document.getElementById(btn.dataset.audio),playing=!chosen.paused;songs.forEach(s=>{s.pause();s.currentTime=0;});buttons.forEach(b=>b.textContent="▶");if(!playing){try{await chosen.play();btn.textContent="Ⅱ";status.textContent="Favourite song";}catch(e){status.textContent="Add your favourite song file";}}}));
 songs.forEach((song,i)=>song.addEventListener("ended",()=>buttons[i].textContent="▶"));
});
