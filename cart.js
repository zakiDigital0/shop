// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cartItems");
const totalEl = document.getElementById("totalPrice");

// Render cart
function renderCart() {
  container.innerHTML = "";
  let total = 0;
  let orderText = "";

  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;

    orderText += `
${index + 1}) ${item.name}
Size: ${item.size}
Color: ${item.color}
Qty: ${item.qty}
Subtotal: ${subtotal} DA
--------------------
`;

    container.innerHTML += `
      <div class="cart-item">
        <div>
          <b>${item.name}</b><br>
          Size: ${item.size} | Color: ${item.color}<br>
          ${item.price} DA
        </div>
        <div class="cart-actions">
          <button onclick="changeQty(${index}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${index}, 1)">+</button>
          <span class="remove" onclick="removeItem(${index})">✖️</span>
        </div>
      </div>
    `;
  });

  totalEl.innerText = total;

  // Save data globally for checkout
  window.orderText = orderText;
  window.orderTotal = total;

  localStorage.setItem("cart", JSON.stringify(cart));
}

// Change quantity
function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty < 1) cart[index].qty = 1;
  renderCart();
}

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

// Initial render
renderCart();

// Checkout form submit
document.getElementById("checkoutForm").addEventListener("submit", function (e) {
  e.preventDefault();

  if (cart.length === 0) {
    alert("Cart is empty ❌");
    return;
  }

  const data = {
    order: window.orderText,
    total: window.orderTotal,
    firstName: this.firstName.value.trim(),
    lastName: this.lastName.value.trim(),
    phone: this.phone.value.trim(),
    address: this.address.value.trim()
  };

  fetch("/api/send-email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(() => {
      alert("Order sent successfully ✅");
      localStorage.removeItem("cart");
      window.location.href = "index.html";
    })
    .catch(() => {
      alert("❌ Order not sent");
    });
});
