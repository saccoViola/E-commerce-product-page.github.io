// Galleria principale (miniature su desktop, frecce su mobile)
const mainPicture = document.getElementById("main-picture");
const productGallery = createGallery({
  mainImage: mainPicture,
  thumbnails: document.querySelectorAll(".small-picture"),
  previousButton: document.getElementById("main-previous"),
  nextButton: document.getElementById("main-next"),
});

// Menu mobile (hamburger)
const menuOpenButton = document.getElementById("menu-open");
const menuCloseButton = document.getElementById("menu-close");
const selectMenu = document.getElementById("select-menu");
const menuOverlay = document.getElementById("menu-overlay");

function setMenuOpen(isOpen) {
  selectMenu.classList.toggle("is-open", isOpen);
  menuOverlay.hidden = !isOpen;
  menuOpenButton.setAttribute("aria-expanded", String(isOpen));
}

menuOpenButton.addEventListener("click", () => setMenuOpen(true));
menuOpenButton.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    setMenuOpen(true);
  }
});
menuCloseButton.addEventListener("click", () => setMenuOpen(false));
menuOverlay.addEventListener("click", () => setMenuOpen(false));
desktopQuery.addEventListener("change", () => setMenuOpen(false));

// Carrello
const cartIcon = document.getElementById("cart");
const cartBox = document.getElementById("cart-box");
const cartEmpty = document.getElementById("cart-empty");
const cartProducts = document.getElementById("cart-products");
const cartProductName = document.getElementById("cart-product-name");
const cartProductPrice = document.getElementById("product-price");
const cartTotal = document.getElementById("price-and-quantity");
const cartBadge = document.getElementById("cart-product-number");
const checkoutButton = document.getElementById("checkout-button");
const deleteButton = document.getElementById("delete-product");

const productName = document.getElementById("product-name").textContent;
const productPrice = Number(document.getElementById("price").textContent);

cartIcon.addEventListener("click", () => cartBox.classList.toggle("hidden"));

document.addEventListener("click", (e) => {
  if (!cartBox.contains(e.target) && !cartIcon.contains(e.target)) {
    cartBox.classList.add("hidden");
  }
});

function formatPrice(value) {
  return "$" + value.toFixed(2);
}

function showCart(cartQuantity) {
  const isEmpty = cartQuantity === 0;

  cartEmpty.classList.toggle("hidden", !isEmpty);
  cartProducts.classList.toggle("hidden", isEmpty);
  checkoutButton.classList.toggle("hidden", isEmpty);
  cartBadge.classList.toggle("hidden", isEmpty);

  if (!isEmpty) {
    cartProductName.textContent = productName;
    cartProductPrice.textContent = `${formatPrice(productPrice)} x ${cartQuantity}`;
    cartTotal.textContent = formatPrice(productPrice * cartQuantity);
    cartBadge.textContent = cartQuantity;
  }
}

// Selettore quantità
const minusButton = document.getElementById("minus");
const plusButton = document.getElementById("plus");
const quantityLabel = document.getElementById("total-quantity");
let quantity = 0;

function setQuantity(value) {
  quantity = Math.max(0, value); // niente quantità negative
  quantityLabel.textContent = quantity;
}

plusButton.addEventListener("click", () => setQuantity(quantity + 1));
minusButton.addEventListener("click", () => setQuantity(quantity - 1));

document.getElementById("add-to-cart").addEventListener("click", () => {
  if (quantity > 0) {
    showCart(quantity);
  }
});

deleteButton.addEventListener("click", () => {
  setQuantity(0);
  showCart(0);
});

showCart(0);
