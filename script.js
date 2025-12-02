const products = [
  {
    id: 1,
    name: "Smartphone",
    price: 35000,
    image: "smartphone.jpeg"
  },
  {
    id: 2,
    name: "Wireless Earbuds",
    price: 4999,
    image: "wireless buds.jpeg"
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 6999,
    image: "smart watch.jpeg"
  },
  {
    id: 4,
    name: "Sun Glasses",
    price: 3999,
    image: "Glasses.jpeg"
  },
  {
    id: 5,
    name: "Couple Watch",
    price: 4999,
    image: "couple watch.jpeg"
  },
  {
    id: 6,
    name: "Body Spray",
    price: 699,
    image: "fogg.jpeg"
  },
  {
    id: 7,
    name: "Shoes for Man",
    price: 4999,
    image: "Shoes for men.jpeg"
  },
  {
    id: 8,
    name: "Shoes for Women",
    price: 1999,
    image: "shoes for women.jpeg"
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";
  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <h3>${product.name}</h3>
      <p><strong>Rs. ${product.price}</strong></p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  cart.push(product);
  updateCartCount();
  const continueShopping = confirm(`${product.name} added to cart!\n\nDo you want to continue shopping?`);
  if (!continueShopping) {
    window.location.href = "checkout.html";
  }
}

renderProducts();
updateCartCount();
