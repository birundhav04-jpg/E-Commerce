let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCart();

/* ADD TO CART */

function addToCart(name, price){

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCart();

    alert(name + " added to cart!");
}

/* UPDATE CART */

function updateCart(){

    const cartItems =
    document.getElementById("cart-items");

    const cartCount =
    document.getElementById("cart-count");

    const total =
    document.getElementById("total");

    if(!cartItems) return;

    cartItems.innerHTML = "";

    let totalPrice = 0;

    cart.forEach((item,index)=>{

        totalPrice += item.price;

        let li =
        document.createElement("li");

        li.innerHTML = `
        ${item.name} - ₹${item.price}
        <button onclick="removeItem(${index})">
        Remove
        </button>
        `;

        cartItems.appendChild(li);

    });

    cartCount.innerText =
    cart.length;

    total.innerText =
    "Total : ₹" + totalPrice;
}

/* REMOVE ITEM */

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCart();
}

/* SEARCH PRODUCTS */

function searchProducts(){

    let input =
    document.getElementById("searchInput")
    .value.toUpperCase();

    let products =
    document.querySelectorAll(".product-card");

    products.forEach(product=>{

        let title =
        product.querySelector("h3")
        .innerText.toUpperCase();

        if(title.indexOf(input) > -1){

            product.style.display="block";

        }else{

            product.style.display="none";

        }

    });
}

/* CHECKOUT */

function checkout(){

    if(cart.length === 0){

        alert("Cart is empty!");

        return;
    }

    alert(
    "Order placed successfully!"
    );

    cart=[];

    localStorage.setItem(
    "cart",
    JSON.stringify(cart)
    );

    updateCart();
}

/* CONTACT FORM */

const form =
document.querySelector("form");

if(form){

form.addEventListener("submit",
function(e){

e.preventDefault();

alert(
"Message sent successfully!"
);

form.reset();

});
}

/* HEADER SHADOW */

window.addEventListener("scroll",()=>{

const header =
document.querySelector(".header");

if(window.scrollY > 50){

header.style.boxShadow =
"0 5px 15px rgba(0,0,0,.2)";

}else{

header.style.boxShadow =
"0 3px 10px rgba(0,0,0,.15)";

}

});

/* SMOOTH PRODUCT ANIMATION */

const cards =
document.querySelectorAll(
".product-card"
);

cards.forEach(card=>{

card.addEventListener(
"mouseenter",
()=>{

card.style.transform =
"translateY(-10px)";

});

card.addEventListener(
"mouseleave",
()=>{

card.style.transform =
"translateY(0px)";

});

});

/* INITIAL LOAD */

document.addEventListener(
"DOMContentLoaded",
()=>{

updateCart();

});