const bg = document.getElementById("bg");

for (let i = 0; i < 40; i++) {
  const span = document.createElement("span");
  const size = Math.random() * 60;

  span.style.width = 20 + size + "px";
  span.style.height = 20 + size + "px";
  span.style.left = Math.random() * 100 + "%";
  span.style.animationDelay = Math.random() * 5 + "s";
  span.style.animationDuration = 15 + Math.random() * 20 + "s";

  bg.appendChild(span);
}