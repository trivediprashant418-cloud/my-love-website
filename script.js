/* ================= INTRO LOGIC ================= */

let clickCount = 0;

function wrongAnswer(btn){
  btn.innerText = "❌ Wrong";
  btn.disabled = true;
  clickCount++;

  if(clickCount === 3){
    document.getElementById("result").innerHTML =
      "<span class='glow'>Because the most beautiful in this universe is... YOU ❤️✨</span>";

    document.getElementById("revealBtn").style.display = "inline-block";

    heartExplosion();
  }
}

function startLove(){
  document.querySelector(".intro").style.display = "none";
  document.querySelector(".wrapper").style.display = "block";

  document.getElementById("bgMusic").play();
}


/* ================= HEART EXPLOSION ================= */

function heartExplosion(){
  const container = document.getElementById("heartContainer");

  for(let i=0; i<20; i++){
    let heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = (2 + Math.random()*2) + "s";
    container.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 4000);
  }
}


/* ================= LOVE PAGES LOGIC ================= */

let sections = document.querySelectorAll(".section");
let current = 0;

function nextPage(){
  sections[current].classList.remove("active");
  current++;

  if(current >= sections.length){
    alert("My love never ends ❤️");
    current = sections.length - 1;
  }

  sections[current].classList.add("active");
}