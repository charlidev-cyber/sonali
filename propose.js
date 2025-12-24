const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const music = document.getElementById("music");
let started = false;
function startAudio(){ if(started) return; started = true; music.play().catch(()=>{}); }
window.addEventListener("click", startAudio, {once:true});
window.addEventListener("touchstart", startAudio, {once:true});

const l1 = "ସୋନାଲି, ତୁମେ ମୋର ସବୁଠୁ ପ୍ରିୟ ଅଭ୍ୟାସ ।";
const l2 = "ଦେବ୍‌ର ହୃଦୟ କେବଳ ତୁମ ପାଇଁ ସ୍ପନ୍ଦିତ ହୁଏ ।";
function typeLine(el, text, delay = 95){
  el.textContent = "";
  let i = 0;
  const timer = setInterval(()=>{
    el.textContent += text[i++];
    if(i >= text.length) clearInterval(timer);
  }, delay);
}
const line1El = document.getElementById("line1");
const line2El = document.getElementById("line2");
typeLine(line1El, l1, 95);
setTimeout(()=> typeLine(line2El, l2, 110), 3200);

function spawnHearts(count = 30){
  if(reduceMotion) return;
  for(let i=0;i<count;i++){
    const h = document.createElement("div");
    h.className = "confetti-heart";
    h.textContent = ["❤️","💖","💕","💘"][Math.floor(Math.random()*4)];
    h.style.left = Math.random()*100 + "vw";
    h.style.animationDuration = (3 + Math.random()*3) + "s";
    document.body.appendChild(h);
    setTimeout(()=> h.remove(), 6000);
  }
}

const yesBtn = document.getElementById("yesBtn");
const alwaysBtn = document.getElementById("alwaysBtn");
const title = document.querySelector(".title");
yesBtn.addEventListener("click", ()=>{
  spawnHearts(40);
  title.textContent = "You said YES! 💞";
  startAudio();
});
alwaysBtn.addEventListener("click", ()=>{
  spawnHearts(40);
  title.textContent = "Forever and Always ❤️";
  startAudio();
});
