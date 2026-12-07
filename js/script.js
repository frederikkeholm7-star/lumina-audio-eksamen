"use strict";
// Henter hero-billedet og farvevælgeren fra HTML //
const heroImage = document.getElementById("hero-image");
const colorSelector = document.getElementById("color-selector");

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
    },
    {
      id: "sage-green",
      name: "Sage Green",
      hex: "#c8cec0",
      image: "assets/images/product-images/speaker-green-front.png",
    },
    {
      id: "lavender-mist",
      name: "Lavender Mist",
      hex: "#d9cadd",
      image: "assets/images/product-images/speaker-purple-front.png",
    },
    {
      id: "moonlight-white",
      name: "Moonlight White",
      hex: "#FAFAFA",
      image: "assets/images/product-images/speaker-white-front.png",
    },
  ],
};

// Funktionen skifter hero-image til den valgte farve //
function changeColor(colorId) {
  for (const color of speaker.colors) {
    if (color.id === colorId) {
      heroImage.src = color.image;
      heroImage.alt = "LUMINA Audio speaker in " + color.name;
    }
  }
}

// Lytter efter farvevalg og sender den valgte knaps value til funktionen //
colorSelector.addEventListener("change", function (event) {
  changeColor(event.target.value);
});

// Henter karrusellen, opslagene, og prikkerne i HTML //
const carousel = document.getElementById("carousel");
const instagramPost = document.getElementById("instagram-post");
const dots = document.getElementById("carousel-dot");
