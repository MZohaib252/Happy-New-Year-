$(document).ready(function () {

    function reveal() {
        $(".moment-card,.friend-box,.info-box").each(function () {
            var h = $(window).height();
            var t = $(this).offset().top;
            var s = $(window).scrollTop();
            if (t < s + h - 100) { $(this).addClass("show") }
        });
    }
    $(window).on("scroll", reveal);
    reveal();

    $(window).scroll(function () {
        $(this).scrollTop() > 300 ? $("#scrollTop").fadeIn() : $("#scrollTop").fadeOut();
    });
    $("#scrollTop").click(function () {
        $("html,body").animate({ scrollTop: 0 }, 800);
    });

    const text = "Tum se milna meri zindagi ka sab se khoobsurat lamha tha. Tum meri dua ho, meri aadat ho aur mera future bhi. Happy Valentine ❤️";
    let i = 0;
    function type() {
        if (document.getElementById("loveText") && i < text.length) {
            loveText.innerHTML += text.charAt(i);
            i++; setTimeout(type, 50);
        }
    }
    type();

});

function shareLove() {
    navigator.clipboard.writeText(location.href);
    alert("Link copied ❤️");
}
$(window).on("scroll", function () {
    $(".next-love-btn").each(function () {
        var h = $(window).height();
        var t = $(this).offset().top;
        var s = $(window).scrollTop();
        if (t < s + h - 80) {
            $(this).addClass("show");
        }
    });
});
/* ❤️ HEARTS RAIN */
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 2 + Math.random() * 3 + "s";
    document.getElementById("hearts-container").appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 300);

/* 🎆 SIMPLE FIREWORKS */
const canvas = document.getElementById("fireworks");
if (canvas) {
    const ctx = canvas.getContext("2d");
    canvas.width = innerWidth;
    canvas.height = innerHeight;

    function firework() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < 40; i++) {
            ctx.beginPath();
            ctx.arc(
                canvas.width / 2 + Math.random() * 200 - 100,
                canvas.height / 2 + Math.random() * 200 - 100,
                2, 0, Math.PI * 2
            );
            ctx.fillStyle = `hsl(${Math.random() * 360},100%,60%)`;
            ctx.fill();
        }
    }
    setInterval(firework, 800);
}
let startX = 0;

document.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
});

document.addEventListener("touchend", e => {
    let endX = e.changedTouches[0].clientX;
    if (startX - endX > 80) {
        const next = document.querySelector(".swipe-next");
        if (next) { window.location.href = next.getAttribute("href"); }
    }
});
const links = document.querySelectorAll(".nav-link");
links.forEach(link => {
    if (link.href === location.href) {
        link.classList.add("active");
    }
});
/* ❤️ POETRY TYPING */
const poetryLines = [
 "تم سے ملنا مقدر کی سب سے خوبصورت لکیر تھی",
 "جو دل پر نہیں، روح پر نقش ہو گئی",
 "محبت یہ نہیں کہ لفظوں میں کہی جائے",
 "محبت وہ ہے جو خاموشی میں محسوس ہو",
 "تم میری وہ دعا ہو",
 "جو ہر سانس کے ساتھ مانگی جاتی ہے",
 "کچھ لوگ وقت کے ساتھ خاص ہو جاتے ہیں",
 "اور کچھ خاص ہو کر وقت بن جاتے ہیں",
 "تمہارا ساتھ ہی میری سب سے بڑی دولت ہے",
 "ورنہ دنیا میں رکھا ہی کیا ہے"
];

let lineIndex = 0;
let charIndex = 0;
const poetryElement = document.querySelector(".poetry-line");

function typePoetry() {
  if (!poetryElement) return;

  if (charIndex < poetryLines[lineIndex].length) {
    poetryElement.innerHTML += poetryLines[lineIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typePoetry, 50);
  } else {
    poetryElement.innerHTML += " <span class='heart-pulse'>❤️</span><br>";
    charIndex = 0;
    lineIndex++;
    if (lineIndex < poetryLines.length) {
      setTimeout(typePoetry, 800);
    }
  }
}

typePoetry();
/* 🌸 Petals */
function createPetal(){
  const p=document.createElement("div");
  p.className="petal";
  p.style.left=Math.random()*100+"vw";
  p.style.animationDuration=5+Math.random()*5+"s";
  document.getElementById("petals-container").appendChild(p);
  setTimeout(()=>p.remove(),10000);
}
setInterval(createPetal,500);
/* 💌 Auto Popup */
setTimeout(()=>{ 
  const p=document.getElementById("love-popup");
  if(p) p.style.display="flex";
}, 4000);

function closePopup(){
  document.getElementById("love-popup").style.display="none";
}

