const gallery = document.getElementById("gallery");

let selectedColor = "Black";
let selectedSize = "s";

const images = {
  Black: [
    "black1.png",
    "black2.png",
    "black3.png"
  ],
  white: [
    "white1.png",
    "white2.png",
    "white3.png"
  ],
  Grey: [
    "grey1.png",
    "grey2.png",
    "grey3.png"
  ]
};

function loadImages(color) {
  gallery.innerHTML = "";
  images[color].forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    gallery.appendChild(img);
  });
}

loadImages(selectedColor);

/* COLORS */
document.querySelectorAll(".color").forEach(c => {
  c.addEventListener("click", () => {
    document.querySelectorAll(".color").forEach(x => x.classList.remove("active"));
    c.classList.add("active");

    selectedColor = c.dataset.color;
    loadImages(selectedColor);
  });
});

/* SIZES */
document.querySelectorAll(".sizes button").forEach(b => {
  b.addEventListener("click", () => {
    document.querySelectorAll(".sizes button").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    selectedSize = b.innerText;
  });
});

/* ADD TO CART */
document.getElementById("addToCart").addEventListener("click", () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(
    item => item.color === selectedColor && item.size === selectedSize
  );

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      name: "Menpo Hardshell Jacket",
      price: 2500,
      color: selectedColor,
      size: selectedSize,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart ✅");
});
 

