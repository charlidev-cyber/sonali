const music = document.getElementById("music");
window.onload = () => music.play().catch(()=>{});
document.addEventListener("click",()=>music.play(),{once:true});
document.addEventListener("touchstart",()=>music.play(),{once:true});
const toggleBtn = document.getElementById("toggleMusic");
const muteBtn = document.getElementById("toggleMute");
function updateMusicButtons(){
  toggleBtn.textContent = music.paused ? "Play Music ▶️" : "Pause Music ⏸️";
  muteBtn.textContent = music.muted ? "Unmute 🔊" : "Mute 🔇";
}
toggleBtn.addEventListener("click", ()=>{
  if (music.paused) { music.play().catch(()=>{}); } else { music.pause(); }
  updateMusicButtons();
});
muteBtn.addEventListener("click", ()=>{
  music.muted = !music.muted;
  updateMusicButtons();
});
music.addEventListener("play", updateMusicButtons);
music.addEventListener("pause", updateMusicButtons);
music.addEventListener("volumechange", updateMusicButtons);
updateMusicButtons();

const compliments = [
 "Tume bohut beautiful 💖",
 "Tuma smile re pura din bright hei jaye ☀️",
 "Mu lucky je tume mora life re achha ❤️",
 "Tume mora peace, mora happiness 🌸",
 "Ei duniya re tuma jaga alaga ✨",
 "Tuma hasi sabuthu best feeling 😊"
];

function newCompliment(){
  document.getElementById("compliment").innerText =
    compliments[Math.floor(Math.random()*compliments.length)];
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduceMotion){
  setInterval(()=>{
    const h = document.createElement("div");
    h.className="heart-float";
    h.innerText="❤️";
    h.style.left=Math.random()*100+"vw";
    h.style.animationDuration=(4+Math.random()*4)+"s";
    document.body.appendChild(h);
    setTimeout(()=>h.remove(),8000);
  },700);
}
