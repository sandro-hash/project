(function() {
  var CART_KEY = 'annesie-cart';

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch(e) {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }

  window.getCart = getCart;

  window.showNotification = showNotification;

  window.removeFromCart = function(id) {
    var items = getCart();
    var remaining = [];
    for (var i = 0; i < items.length; i++) {
      if (items[i].id !== id) {
        remaining.push(items[i]);
      }
    }
    saveCart(remaining);
    updateCartCount();
  };

  window.clearCart = function() {
    saveCart([]);
    updateCartCount();
  };

  window.addToCart = function(product) {
    var items = getCart();
    var existing = null;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === product.id) {
        existing = items[i];
        break;
      }
    }
    if (existing) {
      existing.quantity += product.quantity || 1;
    } else {
      items.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: product.quantity || 1 });
    }
    saveCart(items);
    updateCartCount();
    showNotification(product.name + ' added to cart!');
  };

  function updateCartCount() {
    var items = getCart();
    var count = 0;
    for (var i = 0; i < items.length; i++) {
      count += items[i].quantity || 1;
    }
    var els = document.querySelectorAll('.cart-count');
    for (var j = 0; j < els.length; j++) {
      els[j].textContent = count;
    }
  }

  function showNotification(msg) {
    var existing = document.querySelector('.cart-toast');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.className = 'cart-toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(function() {
      if (toast.parentNode) toast.remove();
    }, 2000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateCartCount);
  } else {
    updateCartCount();
  }
})();
