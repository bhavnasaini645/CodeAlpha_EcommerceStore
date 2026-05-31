const products = [

{
id:1,
name:"Laptop",
price:50000,
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
},

{
id:2,
name:"Smart Phone",
price:20000,
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
},

{
id:3,
name:"Headphones",
price:3000,
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
},

{
id:4,
name:"Smart Watch",
price:5000,
image:"https://images.unsplash.com/photo-1546868871-7041f2a55e12"
}

];

const productsDiv =
document.getElementById("products");

function displayProducts(items){

productsDiv.innerHTML="";

items.forEach(product=>{

productsDiv.innerHTML += `

<div class="card">

<img src="${product.image}">

<div class="info">

<h3>${product.name}</h3>

<p class="price">₹${product.price}</p>

<p>⭐⭐⭐⭐⭐</p>

<button onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>

</div>

`;

});

}

displayProducts(products);

function addToCart(id){

const product =
products.find(p=>p.id===id);

let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];

cart.push(product);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

document.getElementById("count").innerText =
cart.length;

alert("Added To Cart");

}

let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];

document.getElementById("count").innerText =
cart.length;

document.getElementById("search")
.addEventListener("keyup",function(){

const value =
this.value.toLowerCase();

const filtered =
products.filter(product=>
product.name
.toLowerCase()
.includes(value)
);

displayProducts(filtered);

});