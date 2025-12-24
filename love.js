const music = document.getElementById("music");
let audioStarted = false;
function startAudio(){ if(audioStarted) return; audioStarted = true; music.play().catch(()=>{}); }
window.addEventListener("click", startAudio, {once:true});
window.addEventListener("touchstart", startAudio, {once:true});

const lines = [
  "ସୋନାଲି, ତୁମେ ମୋର ସବୁଠୁ ପ୍ରିୟ ଅଭ୍ୟାସ ।💖",
  "ତୁମ ହସରେ ମୋ ଦିନଟା ଆଲୋକିତ ହୋଇଯାଏ । ✨",
  "ଦେବ୍‌ର ହୃଦୟ କେବଳ ତୁମ ପାଇଁ ସ୍ପନ୍ଦିତ ହୁଏ ।❤️",
  "ପ୍ରତିଟି ମୁହୂର୍ତ୍ତରେ କେବଳ ତୁମେ ହିଁ ଅଛ, ସୋନାଲି । 🌸",
  "ତୁମେ ଅଛ ତ ସବୁ କିଛି ସୁନ୍ଦର ଲାଗୁଛି 💫",
  "ତୁମେ ହିଁ ମୋ ଦୁନିଆ — 'ହଁ' କହିଦିଅ ! 💍",
  "ସବୁଦିନ ପାଇଁ: ଦେବ୍ ❤️ ସୋନାଲି",
  "ମୁଁ ତୁମକୁ ବହୁତ ଭଲ ପାଏ । 💞"
];
const loveLine = document.getElementById("loveLine");
let li = 0;
function type(text, delay=95){
  loveLine.textContent = "";
  let i = 0;
  const t = setInterval(()=>{
    loveLine.textContent += text[i++];
    if(i >= text.length) clearInterval(t);
  }, delay);
}
type(lines[li]);
setInterval(()=>{
  li = (li + 1) % lines.length;
  type(lines[li]);
}, 5000);

function hearts(n=30){
  for(let i=0;i<n;i++){
    const h = document.createElement("div");
    h.className="confetti-heart";
    h.textContent=["❤️","💖","💕","💘"][Math.floor(Math.random()*4)];
    h.style.left=Math.random()*100+"vw";
    h.style.animationDuration=(3+Math.random()*3)+"s";
    document.body.appendChild(h);
    setTimeout(()=>h.remove(),6000);
  }
}

document.getElementById("loveYes").addEventListener("click", ()=>{
  hearts(40);
  startAudio();
  setTimeout(()=> window.location.href = "propose.html", 800);
});

const noBtn = document.getElementById("loveNo");
function moveNo(){
  const maxX = Math.max(0, window.innerWidth - noBtn.offsetWidth);
  const maxY = Math.max(0, window.innerHeight - noBtn.offsetHeight);
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;
  noBtn.style.position = "fixed";
  noBtn.style.zIndex = "9999";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}
noBtn.addEventListener("mouseenter", moveNo);
noBtn.addEventListener("click", moveNo);
noBtn.addEventListener("touchstart", (e)=>{ e.preventDefault(); moveNo(); }, {passive:false});

document.addEventListener("mousemove", (e)=>{
  const r = noBtn.getBoundingClientRect();
  const cx = r.left + r.width/2;
  const cy = r.top + r.height/2;
  const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
  if(dist < 110) moveNo();
});
