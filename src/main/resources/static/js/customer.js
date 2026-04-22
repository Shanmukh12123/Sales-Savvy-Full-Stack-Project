function ensureCustomer() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username");

  if (!token || (role !== "USER" && role !== "ADMIN")) {
    window.location.href = "/login.html";
    return;
  }

  document.getElementById("welcomeText").innerText =
    `Welcome, ${username}`;
}


async function loadProducts() {
  const res = await fetch("/viewAllProducts");
  const data = await res.json();

  let rows = "";

  data.forEach(p => {
    rows += `
      <tr>
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td>${p.price}</td>
        <td>
          <button onclick="viewProduct(${p.id})">View</button>
          <button onclick="addToCart(${p.id})">Add to Cart</button>
          <button onclick="buyProduct(${p.id})">Buy</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("productTable").innerHTML = `
    <table border="1" width="100%">
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Price</th>
        <th>Action</th>
      </tr>
      ${rows}
    </table>
  `;
}

function viewProduct(id) {
  window.location.href = "/view_product.html?id=" + id;
}

function addToCart(id) {
  alert("Add to Cart clicked for product " + id);
}

function buyProduct(id) {
  alert("Buy clicked for product " + id);
}

function logout() {
  localStorage.clear();
  window.location.href = "/index.html";
}

document.addEventListener("DOMContentLoaded", ensureCustomer);