const products = [

{
id:1,
name:"Gaming Laptop",
price:79999,
category:"Electronics",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900"
},

{
id:2,
name:"Premium Watch",
price:8999,
category:"Accessories",
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900"
},

{
id:3,
name:"Smartphone",
price:34999,
category:"Electronics",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900"
},

{
id:4,
name:"Sneakers",
price:4999,
category:"Fashion",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900"
}

];

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

let currentProducts = [...products];

function renderProducts(data){

document.getElementById("products").innerHTML =
data.map(p=>`

<div class="card">

<div class="badge">HOT</div>

<img src="${p.image}">

<div class="content">

<h3>${p.name}</h3>

<p>⭐⭐⭐⭐⭐</p>

<p>
<span class="old">₹${Math.round(p.price*1.2)}</span>
<span class="price">₹${p.price}</span>
</p>

<div class="actions">

<button class="cartBtn"
onclick="addToCart(${p.id})">
Add
</button>

<button class="wishBtn"
onclick="toggleWishlist(${p.id})">
❤
</button>

<button class="viewBtn"
onclick="quickView(${p.id})">
View
</button>

</div>

</div>

</div>

`).join("");
}

function addToCart(id){

const p = products.find(x=>x.id===id);

const item =
cart.find(x=>x.id===id);

if(item){
item.qty++;
}else{
cart.push({...p,qty:1});
}

saveCart();
renderCart();

toast("Added to Cart");
}

function renderCart(){

let total=0;

document.getElementById("cartItems").innerHTML =
cart.map(item=>{

total += item.price * item.qty;

return `
<div class="cartItem">

<div>
${item.name}
</div>

<div class="qty">

<button onclick="changeQty(${item.id},-1)">-</button>

${item.qty}

<button onclick="changeQty(${item.id},1)">+</button>

</div>

</div>
`;

}).join("");

document.getElementById("cartTotal").innerText = total;
document.getElementById("total").innerText = total;
}

function changeQty(id,val){

const item =
cart.find(x=>x.id===id);

if(!item) return;

item.qty += val;

if(item.qty<=0){
cart = cart.filter(x=>x.id!==id);
}

saveCart();
renderCart();
}

function saveCart(){
localStorage.setItem(
"cart",
JSON.stringify(cart)
);
}

function toggleWishlist(id){

if(wishlist.includes(id)){
wishlist = wishlist.filter(x=>x!==id);
}else{
wishlist.push(id);
}

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

document.getElementById("wishCount")
.innerText = wishlist.length;

toast("Wishlist Updated");
}

function quickView(id){

const p =
products.find(x=>x.id===id);

document.getElementById("modal")
.style.display="flex";

document.getElementById("modalContent")
.innerHTML = `
<img src="${p.image}">
<h2>${p.name}</h2>
<p>Category: ${p.category}</p>
<h3>₹${p.price}</h3>
`;
}

function closeModal(){
document.getElementById("modal")
.style.display="none";
}

function toggleCart(){
document.getElementById("drawer")
.classList.toggle("open");
}

function searchProducts(){

const q =
document.getElementById("search")
.value.toLowerCase();

const filtered =
products.filter(p =>
p.name.toLowerCase().includes(q)
);

renderProducts(filtered);
}

function filterCategory(cat){

if(cat==="all"){
renderProducts(products);
return;
}

renderProducts(
products.filter(
p=>p.category===cat
)
);
}

function checkout(){

if(cart.length===0){
toast("Cart Empty");
return;
}

alert(
"Order Placed Successfully!\nOrder #" +
Date.now()
);

cart=[];
saveCart();
renderCart();
}

function toast(msg){

const div =
document.createElement("div");

div.className="toast";
div.innerText=msg;

document.body.appendChild(div);

setTimeout(()=>{
div.remove();
},2500);
}

document.getElementById("wishCount")
.innerText = wishlist.length;

renderProducts(products);
renderCart();