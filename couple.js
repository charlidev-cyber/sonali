const photos = ["photo.jpg"];
const captions = [
  "Dev ❤️ Sonali — perfect moments 💞",
  "Sonali ra smile, Deba ra favourite ❤️",
  "Amara kahani, sabu dina nua ✨",
  "Sabu bele khali ama ra kahani 🌸",
  "Tame achha ta mote au kichhi darkar nahi 💫"
];
const slide = document.getElementById("slide");
const captionEl = document.getElementById("caption");
let idx = 0;
const music = document.getElementById("music");
let audioStarted = false;
function startAudio(){ if(audioStarted) return; audioStarted = true; music.play().catch(()=>{}); }
window.addEventListener("click", startAudio, {once:true});
window.addEventListener("touchstart", startAudio, {once:true});
function render(){
  slide.src = photos[idx % photos.length];
  captionEl.textContent = captions[idx % captions.length];
}
render();
document.getElementById("prev").addEventListener("click", ()=>{
  idx = (idx - 1 + photos.length) % photos.length;
  render();
});
document.getElementById("next").addEventListener("click", ()=>{
  idx = (idx + 1) % photos.length;
  render();
});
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
document.getElementById("love").addEventListener("click", ()=>{
  hearts(40);
});
