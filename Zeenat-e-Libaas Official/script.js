// script.js

// Wait until the page content is fully loaded
document.addEventListener("DOMContentLoaded", () => {

  // Form submission confirmation for order.html
  const orderForm = document.querySelector("form");
  if (orderForm) {
    orderForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.querySelector("#name").value.trim();
      const address = document.querySelector("#address").value.trim();
      const phone = document.querySelector("#phone").value.trim();
      const method = document.querySelector("#payment").value;

      if (!name || !address || !phone || !method) {
        alert("Please fill out all fields before submitting.");
        return;
      }

      alert("Thank you, " + name + "! Your order has been placed.");
      orderForm.reset();
    });
  }

  // Mobile menu toggle (Optional - include only if using responsive nav)
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // Add-to-cart placeholder (for future use if JS cart is added)
  const addToCartButtons = document.querySelectorAll(".add-to-cart");
  addToCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
      alert("This feature is coming soon!");
    });
  });

});
// script.js

document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll("nav ul li a");

  navLinks.forEach(link => {
    link.addEventListener("click", function () {
      navLinks.forEach(l => l.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Simple smooth scroll for anchor tags
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
});
document.getElementById("orderForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const whatsapp = document.getElementById("whatsapp").value;
  const address = document.getElementById("address").value;
  const product = document.getElementById("product").value;
  const payment = document.getElementById("payment").value;

  const adminNumber = "923001234567"; // Your WhatsApp number here

  const message = `*New Order Received!*\n\n👤 Name: ${name}\n📧 Email: ${email}\n📞 Phone: ${phone}\n📱 Customer WhatsApp: ${whatsapp}\n🏠 Address: ${address}\n🛍️ Product: ${product}\n💳 Payment: ${payment}`;

  const url = `https://wa.me/${adminNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

function cancelOrder() {
  alert("Your order has been cancelled.");
  document.getElementById("orderForm").reset();
}
<script>
  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("reviewForm");
    const reviewsContainer = document.getElementById("reviewsContainer");

    // Load existing reviews
    const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    reviews.forEach(showReview);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("reviewName").value;
      const text = document.getElementById("reviewText").value;

      const review = { name, text };
      reviews.push(review);
      localStorage.setItem("reviews", JSON.stringify(reviews));

      showReview(review);

      form.reset();
      alert("Thank you for your review!");
    });

    function showReview(review) {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${review.name}:</strong> ${review.text}`;
      reviewsContainer.appendChild(li);
    }
  });
</script>

<script>
  function closeBanner() {
    document.getElementById('stitchingBanner').style.display = 'none';
  }
</script>
