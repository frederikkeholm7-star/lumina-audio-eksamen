"use strict";
// Henter hero-billedet og farvevælgeren fra HTML //
const heroImage = document.getElementById("hero-image");
const colorSelector = document.getElementById("color-selector");
const heroProductArea = document.getElementById("hero-product-area");

// Objekt med højtalerens egenskaber//
const speaker = {
  name: "Lumina One",
  price: 1499,
  colors: [
    {
      id: "dusty-rose",
      name: "Dusty Rose",
      hex: "#e0c1c8",
      image: "assets/images/product-images/speaker-pink-front.png",
      glow: "#ef9abc",
      glowCore: "#f5c8dc",
    },
    {
      id: "sage-green",
      name: "Sage Green",
      hex: "#c8cec0",
      image: "assets/images/product-images/speaker-green-front.png",
      glow: "#a5ae98",
      glowCore: "#c8cec0",
    },
    {
      id: "lavender-mist",
      name: "Lavender Mist",
      hex: "#d9cadd",
      image: "assets/images/product-images/speaker-purple-front.png",
      glow: "#c2a9c9",
      glowCore: "#d9cadd",
    },
    {
      id: "moonlight-white",
      name: "Moonlight White",
      hex: "#FAFAFA",
      image: "assets/images/product-images/speaker-white-front.png",
      glow: "#bdbdbd",
      glowCore: "#e0e0e0",
    },
  ],
};

// Funktionen skifter hero-image til den valgte farve //
function changeColor(colorId) {
  for (const color of speaker.colors) {
    if (color.id === colorId) {
      heroImage.src = color.image;
      heroImage.alt = "LUMINA Audio speaker in " + color.name;
      heroProductArea.style.setProperty("--glow-color", color.glow);
      heroProductArea.styles.setProperty("--glow-core-color", color.glowCore);
    }
  }
}

// Lytter efter farvevalg og sender den valgte knaps value til funktionen //
colorSelector.addEventListener("change", function (event) {
  changeColor(event.target.value);
});

// Henter karrusellen, opslagene, og prikkerne i HTML //
const carousel = document.getElementById("carousel");

const instagramPost = document.querySelectorAll(".instagram-post");
const dots = document.querySelectorAll(".carousel-dot");

function showPost(index) {
  for (const post of instagramPost) {
    post.classList.remove("active");
  }
  for (const dot of dots) {
    dot.removeAttribute("aria-current");
  }
  instagramPost[index].classList.add("active");
  dots[index].setAttribute("aria-current", "true");
}

// Afstand mellem to opslag. kortets bredde (260px) + gap (64px) fra CSS //
const postDistance = 260 + 64;

// Scroller karrusellen hen til opslaget med det valgte nummer //
function scrollToPost(index) {
  carousel.scrollTo({ left: index * postDistance, behavior: "smooth" });
}

// Klik på en prik eller et opslag, scroller til det opslag //
for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", function () {
    scrollToPost(i);
  });
  instagramPost[i].addEventListener("click", function () {
    scrollToPost(i);
  });
}

// Når karrusellen scrolles, bliver opslaget i midten aktivt //
carousel.addEventListener("scroll", function () {
  const index = Math.round(carousel.scrollLeft / postDistance);
  showPost(index);
});
