// ==========================
// LOADING SCREEN
// ==========================

window.addEventListener("load", function () {

    setTimeout(function () {

        document.getElementById("loader").style.display = "none";

        document.getElementById("welcome").classList.add("active");

    }, 2000);

});

// ==========================
// PAGE CHANGE FUNCTION
// ==========================

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function (page) {

        page.classList.remove("active");

    });

    document.getElementById(pageId).classList.add("active");

}

// ==========================
// CONFETTI
// ==========================

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

const confetti = [];

for (let i = 0; i < 180; i++) {

    confetti.push({

        x: Math.random() * canvas.width,

        y: Math.random() * canvas.height - canvas.height,

        r: Math.random() * 6 + 2,

        d: Math.random() * 180,

        color: `hsl(${Math.random() * 360},100%,70%)`,

        tilt: Math.random() * 10 - 10,

        speed: Math.random() * 3 + 2

    });

}

function drawConfetti() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confetti.forEach(function (c) {

        ctx.beginPath();

        ctx.fillStyle = c.color;

        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);

        ctx.fill();

    });

}

function updateConfetti() {

    confetti.forEach(function (c) {

        c.y += c.speed;

        c.x += Math.sin(c.d * 0.02);

        if (c.y > canvas.height) {

            c.y = -20;

            c.x = Math.random() * canvas.width;

        }

    });

}

function animateConfetti() {

    drawConfetti();

    updateConfetti();

    requestAnimationFrame(animateConfetti);

}

animateConfetti();

// ==========================
// OPTIONAL BACKGROUND MUSIC
// ==========================

// Agar HTML me ye element add karoge:
//
// <audio id="bgMusic" loop>
//     <source src="music/song.mp3" type="audio/mpeg">
// </audio>
//
// to ye code "Open Surprise" ke baad music play karega.

const music = document.getElementById("bgMusic");

function playMusic() {

    if (music) {

        music.volume = 0.4;

music.play().catch(()=>{

console.log("User interaction required");

});

    }

}

// Original showPage ko extend karte hain
const originalShowPage = showPage;

showPage = function (pageId) {

    originalShowPage(pageId);

    if (pageId === "photo1") {

        playMusic();

    }

};
// ==========================
// MUSIC BUTTON
// ==========================


const musicBtn = document.getElementById("musicBtn");

if (musicBtn && music) {

    musicBtn.addEventListener("click", function () {

        if (music.paused) {
            music.play();

            // Mobile icon ON
            musicBtn.classList.remove("off");

            // Desktop text
            if (window.innerWidth > 768) {
                musicBtn.innerHTML = "🔊 Music";
            }

        } else {
            music.pause();

            // Mobile icon OFF
            musicBtn.classList.add("off");

            // Desktop text
            if (window.innerWidth > 768) {
                musicBtn.innerHTML = "🔇 Pause";
            }

        }

    });

}

// ==========================
// PROGRESS BAR
// ==========================

const progress=document.getElementById("progressBar");

const progressValue={

welcome:0,

open:10,

photo1:25,

photo2:45,

photo3:65,

photo4:80,

letter:90,

final:100

};

const oldShow=showPage;

showPage=function(page){

oldShow(page);

if(progress){

progress.style.width=progressValue[page]+"%";

}

}
// ==========================
// SECRET LETTER OPEN
// ==========================


const letterText = `Dear Khushi ❤️

Thank you for being such an amazing friend.

Every laugh, every conversation,
and every memory with you is special.

You always support me and make life happier.

I hope our friendship always stays strong.

Keep smiling and keep shining.

Thank you for being my best friend. ❤️`;



function openLetter(){

    document.querySelector(".envelope").style.display="none";

    document.getElementById("secretLetter").style.display="block";


    let i=0;

    let text=document.getElementById("typingText");


    function typing(){

        if(i < letterText.length){

            text.innerHTML += letterText.charAt(i);

            i++;

            setTimeout(typing,50);

        }

    }


    typing();

}



// ==========================
// SPARKLE EFFECT
// ==========================


function createSparkle(){

    let sparkle=document.createElement("div");

    sparkle.className="sparkle";

    sparkle.innerHTML="✨";

    sparkle.style.left=Math.random()*100+"%";

    sparkle.style.bottom="0px";


    document.body.appendChild(sparkle);


    setTimeout(()=>{

        sparkle.remove();

    },3000);

}


setInterval(createSparkle,500);
