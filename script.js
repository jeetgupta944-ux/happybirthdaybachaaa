alert("Happy Birthday Bachaa!!!");
// alert("There is an audio button on the right side; please turn it on, and turn it off when you play any video. THANK YOU!")

let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls //
function changeSlide(n) {
  showSlides(slideIndex += n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("slide");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slides[slideIndex-1].style.display = "block";
}

// AUDIO //

 const audio = document.getElementById("bgAudio");
  const btn = document.getElementById("audioToggle");

  // Start audio on first interaction (browser policy)
  document.body.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(() => {});
    }
  }, { once: true });

  let isMuted = false;

  btn.addEventListener("click", () => {
    if (isMuted) {
      audio.muted = false;
      btn.textContent = "🔊";
    } else {
      audio.muted = true;
      btn.textContent = "🔇";
    }
    isMuted = !isMuted;
  });

  // FLIP //

  function flip() {
    var card= document.querySelector('.flip-box-inner');
    card.classList.toggle('is-flipped');
  }