document.addEventListener('DOMContentLoaded', () => {
  // === LEFT SIDEBAR ===
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  const sidebarClose = document.getElementById('sidebar-close');

  sidebarToggle?.addEventListener('click', () => {
    sidebar.classList.add('open');
  });

  sidebarClose?.addEventListener('click', () => {
    sidebar.classList.remove('open');
  });

  document.addEventListener('click', (e) => {
    if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  });

  // === CATEGORIES DROPDOWN ===
  const categoriesBtn = document.getElementById('categories-btn');
  const dropdown = document.getElementById('categories-dropdown');

  categoriesBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('show');
  });

  document.addEventListener('click', () => {
    dropdown.classList.remove('show');
  });

  // NEW PRODUCT DROPDOWN
  const newProductBtn = document.getElementById('new-product-btn');
  const newProductMenu = document.getElementById('new-product-menu');
  const newProductIcon = document.getElementById('new-product-icon');

  // Toggle dropdown
  newProductBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = newProductMenu.classList.contains('show');
    
    // Close all other dropdowns (if any)
    document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
      menu.classList.remove('show');
    });
    document.querySelectorAll('.ri-arrow-down-s-line').forEach(icon => {
      icon.classList.remove('rotate-180');
    });

    // Toggle current
    if (!isOpen) {
      newProductMenu.classList.add('show');
      newProductIcon.classList.add('rotate-180');
    } else {
      newProductMenu.classList.remove('show');
      newProductIcon.classList.remove('rotate-180');
    }
  });

  // Close when clicking outside
  document.addEventListener('click', () => {
    newProductMenu.classList.remove('show');
    newProductIcon.classList.remove('rotate-180');
  });

  // Prevent menu from closing when clicking inside
  newProductMenu.addEventListener('click', (e) => {
    e.stopPropagation();
  });
  // === CART SIDEBAR ===
  const cartBtn = document.getElementById('cart-btn');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartClose = document.getElementById('cart-close');
  const cartItems = document.getElementById('cart-items');

  let cart = [];

  cartBtn?.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    renderCart();
  });

  cartClose?.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
  });

  function renderCart() {
    if (cart.length === 0) {
      cartItems.innerHTML = '<p class="text-sm text-gray-500">Cart is empty</p>';
      return;
    }
    cartItems.innerHTML = cart.map(item => `
      <div class="flex justify-between border-b pb-2">
        <div>
          <p class="font-medium">${item.name}</p>
          <p class="text-sm text-gray-600">$${item.price}</p>
        </div>
        <button class="text-red-600 text-xs remove-item" data-id="${item.id}">Remove</button>
      </div>
    `).join('');
  }

  // Add to cart from EXPLORE buttons
  document.querySelectorAll('button').forEach(btn => {
    if (btn.textContent.trim() === 'EXPLORE') {
      btn.addEventListener('click', () => {
        const card = btn.closest('.relative');
        const name = card.querySelector('p')?.textContent || 'Hoodie Item';
        const price = '29.99';
        const id = Date.now();
        cart.push({ id, name, price });
        alert(`${name} added!`);
      });
    }
  });

  cartItems.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-item')) {
      const id = e.target.dataset.id;
      cart = cart.filter(item => item.id != id);
      renderCart();
    }
  });

  // === PROFILE & NAVBAR LINKS ===
  document.getElementById('profile-btn')?.addEventListener('click', () => {
    location.href = 'auth.html';
  });

  document.querySelectorAll('.rnav button').forEach(btn => {
    const text = btn.textContent.trim();
    const pages = { 'MEN': 'men.html', 'WOMEN': 'women.html', 'CHILDREN': 'children.html', 'POPULAR': 'popular.html' };
    if (pages[text]) {
      btn.addEventListener('click', () => location.href = pages[text]);
    }
  });
});

// -----------------------------------------------
// WISHLIST SYSTEM
// -----------------------------------------------
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Open Sidebar
document.getElementById("wishlist-btn").addEventListener("click", () => {
  document.getElementById("wishlist-sidebar").classList.add("open");
  renderWishlist();
});

// Close Sidebar
document.getElementById("wishlist-close").addEventListener("click", () => {
  document.getElementById("wishlist-sidebar").classList.remove("open");
});

// Get product info
function getWishlistProduct(btn) {
  const card = btn.closest(".product-card");
  return {
    id: btn.dataset.id,
    name: card.querySelector(".title").textContent,
    price: card.querySelector(".current-price").textContent.replace("Rs. ", ""),
    image: card.querySelector(".product-img").src
  };
}

// Add to Wishlist buttons
document.querySelectorAll(".wishlist-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const product = getWishlistProduct(btn);

    const exists = wishlist.some(item => item.id === product.id);

    if (exists) {
      wishlist = wishlist.filter(item => item.id !== product.id);
      alert("Removed From Wishlist");
    } else {
      wishlist.push(product);
      alert("Added To Wishlist");
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    renderWishlist();
  });
});

// Render Wishlist Sidebar
function renderWishlist() {
  const box = document.getElementById("wishlist-items");

  if (wishlist.length === 0) {
    box.innerHTML = "<p class='text-gray-500 text-sm'>Your wishlist is empty.</p>";
    return;
  }

  box.innerHTML = wishlist.map(item => `
    <div class="wishlist-item">
      <img src="${item.image}">
      <div style="flex:1; margin-left: 10px;">
        <p class="font-medium">${item.name}</p>
        <p class="text-sm text-gray-600">Rs. ${item.price}</p>
      </div>
      <span class="remove-wish" data-id="${item.id}">✕</span>
    </div>
  `).join("");
}



// Remove From Wishlist
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-wish")) {
    const id = e.target.dataset.id;
    wishlist = wishlist.filter(item => item.id !== id);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    renderWishlist();
  }
});

// Auto Render On Load
renderWishlist();
