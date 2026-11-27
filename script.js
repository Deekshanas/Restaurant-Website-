
function addToCart(item) {
    let cart = document.getElementById("cart-items");

    if (cart.innerHTML === "Your cart is empty.") {
        cart.innerHTML = "";
    }

    let itemElement = document.createElement("p");
    itemElement.innerHTML = item + " added to cart";

    cart.appendChild(itemElement);
}
