const API = "https://fakestoreapi.com/products";

// GET Products
async function fetchProducts() {
  const res = await fetch(API);
  const data = await res.json();
  displayProducts(data);
}

// DISPLAY
function displayProducts(products) {
  const list = document.getElementById("productList");
  list.innerHTML = "";

  products.forEach(p => {
    list.innerHTML += `
      <div class="card">
        <h3>${p.title}</h3>
        <p>₹${p.price}</p>
        <button onclick="deleteProduct(${p.id})">Delete</button>
      </div>
    `;
  });
}

// ADD Product
async function addProduct() {
  const title = document.getElementById("title").value;
  const price = document.getElementById("price").value;

  const res = await fetch(API, {
    method: "POST",
    body: JSON.stringify({
      title,
      price
    }),
    headers: {
      "Content-Type": "application/json"
    }
  });

  alert("Product Added!");
  fetchProducts();
}

// DELETE Product
async function deleteProduct(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  alert("Product Deleted!");
  fetchProducts();
}

// LOAD DATA
fetchProducts();