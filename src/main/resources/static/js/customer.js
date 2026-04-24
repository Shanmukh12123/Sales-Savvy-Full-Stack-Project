function ensureCustomer() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username");

  if (!token || (role !== "USER" && role !== "ADMIN")) {
    window.location.href = "/login.html";
    return;
  }

  const welcome = document.getElementById("welcomeText");
  if (welcome) {
    welcome.innerText = `Welcome, ${username}`;
  }
}


async function loadProducts() {
  try {
    const res = await fetch("/viewAllProducts");

    if (!res.ok) {
      alert("Failed to load products");
      return;
    }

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
            <button onclick="buyProduct()">Buy</button>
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

  } catch (err) {
    console.error(err);
    alert("Error loading products");
  }
}


function viewProduct(id) {
  window.location.href = "/view_product.html?id=" + id;
}


async function addToCart(productId) {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch("/customer/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({
        productId: productId,
        quantity: 1
      })
    });

    const result = await response.json();

    if (!response.ok) {
      alert(result.message || "Failed to add to cart");
      return;
    }

    alert(result.message);

  } catch (err) {
    console.error(err);
    alert("Error adding to cart");
  }
}


async function buyProduct() {

    const token = localStorage.getItem("token");

    const res = await fetch("/customer/payment/create-order", {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const order = await res.json();

    const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Sales Savvy",
        description: "Product Purchase",
        order_id: order.razorpayOrderId,

        handler: async function (response) {

            //Verify Payment
            const verifyRes = await fetch("/customer/payment/verify", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify({
                    localOrderId: order.localOrderId,
                    razorpayPaymentId: response.razorpay_payment_id,
                    razorpayOrderId: response.razorpay_order_id,
                    razorpaySignature: response.razorpay_signature
                })
            });

            const result = await verifyRes.text();

            alert(result);

            window.location.reload();
        },

        theme: {
            color: "#3b82f6"
        }
    };

    const rzp = new Razorpay(options);
    rzp.open();
}


function goToCart() {
  window.location.href = "/view-cart.html";
}


function logout() {
  localStorage.clear();
  window.location.href = "/index.html";
}


document.addEventListener("DOMContentLoaded", ensureCustomer);