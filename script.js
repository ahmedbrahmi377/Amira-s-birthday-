const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const sections = ["hero","birthday","message","memories","gifts","final"];

function goTo(id){
  document.getElementById(id).scrollIntoView({behavior:"smooth", block:"start"});
}

function burst(count=28){
  const symbols = ["♥","♡","✦","✧","•"];
  for(let i=0;i<count;i++){
    const el=document.createElement("span");
    el.className="particle";
    el.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left=(10+Math.random()*80)+"vw";
    el.style.top=(55+Math.random()*35)+"vh";
    el.style.fontSize=(10+Math.random()*18)+"px";
    el.style.animationDuration=(2.2+Math.random()*2.2)+"s";
    el.style.animationDelay=(Math.random()*.5)+"s";
    el.style.color=Math.random()>.5 ? "#d69bb9" : "#b9a8d8";
    $("#particles").appendChild(el);
    setTimeout(()=>el.remove(),5000);
  }
}

let heroTyped=false;
$("#openSurprise").addEventListener("click",()=>{
  burst(34);
  goTo("birthday");
});

$("#blowCandles").addEventListener("click",()=>{
  $$(".candles").forEach(x=>x.classList.add("off"));
  burst(18);
  $("#wishBox").classList.remove("hidden");
  $("#blowCandles").disabled=true;
  $("#blowCandles").style.opacity=".65";
});

const letterLines=[
"يمكن ما نقدرش نعطيك العالم كامل،",
"أما نقدر نتمنى لك سنة أجمل من كل اللي فات.",
"نتمنى كل يوم فيها يعطيك سبب جديد باش تفرحي،",
"وكل لحظة صعبة تعدي بسرعة،",
"وكل حلم عندك يقرب أكثر للحقيقة.",
"عيد ميلاد سعيد 🤍",
"وتبقى ضحكتك أحلى حاجة في يومك."
];

let letterStarted=false;
function startLetter(){
  if(letterStarted)return;
  letterStarted=true;
  const box=$("#letterText");
  letterLines.forEach((line,i)=>{
    const span=document.createElement("span");
    span.className="letter-line";
    span.textContent=line;
    span.style.animationDelay=(i*.42)+"s";
    box.appendChild(span);
  });
  setTimeout(()=>$("#toMemories").classList.remove("hidden"),letterLines.length*420+600);
}

$("#toMessage").addEventListener("click",()=>{goTo("message");startLetter()});
$("#toMemories").addEventListener("click",()=>goTo("memories"));
$("#toGifts").addEventListener("click",()=>goTo("gifts"));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.querySelectorAll?.(".polaroid").forEach((p,i)=>{
        p.style.animationDelay=(i*.1)+"s";
        p.classList.add("show");
      });
    }
  });
},{threshold:.18});
observer.observe($("#memories"));

$$(".gift").forEach(gift=>{
  gift.addEventListener("click",()=>{
    $$(".gift").forEach(g=>g.classList.remove("opened"));
    gift.classList.add("opened");
    $("#giftReveal").textContent=gift.dataset.message;
    $("#giftReveal").classList.remove("hidden");
    $("#toFinal").classList.remove("hidden");
    burst(12);
  });
});

$("#toFinal").addEventListener("click",()=>{
  goTo("final");
  setTimeout(()=>$("#finalTwo").classList.remove("hidden"),1100);
  setTimeout(()=>$("#finalBtn").classList.remove("hidden"),2100);
});

$("#finalBtn").addEventListener("click",()=>{
  burst(80);
  $("#finalOne").classList.add("hidden");
  $("#finalTwo").classList.add("hidden");
  $("#finalBtn").classList.add("hidden");
  $("#finalMessage").classList.remove("hidden");
});

$("#restart").addEventListener("click",()=>{
  location.reload();
});

const music=$("#music");
const musicBtn=$("#musicBtn");
musicBtn.addEventListener("click",async()=>{
  try{
    if(music.paused){
      await music.play();
      musicBtn.firstChild.textContent="⏸️ ";
    }else{
      music.pause();
      musicBtn.firstChild.textContent="🎵 ";
    }
  }catch(e){
    alert("أضيفي ملف music.mp3 داخل مجلد assets أولًا 🎵");
  }
});

setInterval(()=>{
  const el=document.createElement("span");
  el.className="particle";
  el.textContent=Math.random()>.5?"♡":"✦";
  el.style.left=Math.random()*100+"vw";
  el.style.top="105vh";
  el.style.fontSize=(9+Math.random()*14)+"px";
  el.style.animationDuration=(6+Math.random()*5)+"s";
  el.style.color=Math.random()>.5?"#dfabc4":"#c9bce2";
  $("#particles").appendChild(el);
  setTimeout(()=>el.remove(),12000);
},700);
