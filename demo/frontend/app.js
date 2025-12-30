// Menu items
const foodItems = [
  {name:"Pizza", price:300, img:"https://i.imgur.com/eTmWoAN.pnghttps://tse3.mm.bing.net/th/id/OIP.ZZsn6lD6PCjoczx1tuu1QHaEo?pid=Api&P=0&h=180"},
  {name:"Burger", price:150, img:"https://i.imgur.com/3ZQ3ZyG.pnghttps://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?cs=srgb&dl=pexels-valeria-boltneva-1639557.jpg&fm=jpg"},
  {name:"Pasta", price:200, img:"https://i.imgur.com/v0JXau2https://images.slurrp.com/prodarticles/7s8lw7w5xps.webp?impolicy=slurrp-20210601&width=1200&height=900&q=75.png"},
  {name:"Fried Chicken", price:250, img:"https://i.imgur.com/QZhttps://tse1.mm.bing.net/th/id/OIP.jNSWBquZBUquz48qdfEsYgHaHa?pid=Api&P=0&h=180pQFZC.png"}
];

let cart = [];

// Load menu dynamically
function loadMenu(){
  let menu = document.getElementById("menu");

  foodItems.forEach((item,index)=>{
    let card = document.createElement("div");
    card.className="card";

    card.innerHTML = `
      <img src="${item.img}">
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
      <button onclick="addToCart(${index})">Add to Cart</button>
    `;
    menu.appendChild(card);
  });
}

loadMenu();

function addToCart(index){
  cart.push({...foodItems[index]});
  updateCart();
}

// Update Cart UI
function updateCart(){
  let cartList = document.getElementById("cartList");
  let totalPrice = document.getElementById("totalPrice");

  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    let li = document.createElement("li");

    li.innerHTML = `
      ${item.name} - ₹${item.price}
      <button style="margin-left:10px;background:red" onclick="removeFromCart(${i})">
        Remove
      </button>
    `;

    cartList.appendChild(li);
    total += item.price;
  });

  totalPrice.innerText = total;
}

// Remove item from cart
function removeFromCart(index){
  cart.splice(index,1);
  updateCart();
}

// -------- Place Order (Call Backend) ----------
function placeOrder(){
  fetch("http://localhost:8080/order/place",{
    method:"POST"
  })
  .then(res=>res.text())
  .then(data=>{
    alert(data);
    document.getElementById("orderStatus").innerText = "Order Placed! Waiting for delivery...";
  })
  .catch(err=>{
    alert("Backend Not Running 😥");
  });
}

// -------- Check Delivery Status ----------
function checkStatus(){
  fetch("http://localhost:8080/order/status")
  .then(res=>res.text())
  .then(data=>{
    document.getElementById("orderStatus").innerText = data;
  });
}
// -------- Google Login -----------
function googleLogin(){
  window.location.href = "http://localhost:8080/auth/google";
  document.getElementById("loginStatus").innerText = "Logging in with Google...";
}

// -------- Facebook Login ---------
function facebookLogin(){
  window.location.href = "http://localhost:8080/auth/facebook";
  document.getElementById("loginStatus").innerText = "Logging in with Facebook...";
}

// -------- Username Password Login --------
function loginWithCredentials(){
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if(username === "" || password === ""){
    alert("Please enter username and password");
    return;
  }

  fetch("http://localhost:8080/auth/login", {
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body: JSON.stringify({
      username: username,
      password: password
    })
  })
  .then(res => res.text())
  .then(data => {
    document.getElementById("loginStatus").innerText = data;
    alert(data);
  })
  .catch(err => {
    alert("Backend Not Running 😥");
  });
}
let map;
let deliveryMarker;

// Initialize Google Map
function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    zoom: 15,
    center: { lat: 20.2961, lng: 85.8245 }   // Your city default (Bhubaneswar here)
  });

  deliveryMarker = new google.maps.Marker({
    position: { lat: 20.2961, lng: 85.8245 },
    map: map,
    title: "Delivery Boy",
  });
}

// Track Order Button
function trackOrder() {
  document.getElementById("orderStatus").innerText = "Delivery on the way...";

  initMap();

  // Simulate live delivery movement
  let path = [
    { lat: 20.2961, lng: 85.8245 },
    { lat: 20.2970, lng: 85.8260 },
    { lat: 20.2985, lng: 85.8280 },
    { lat: 20.3000, lng: 85.8300 }
  ];

  let index = 0;

  let interval = setInterval(() => {
    if (index >= path.length) {
      clearInterval(interval);
      document.getElementById("orderStatus").innerText = "Order Delivered ✅";
      alert("Order Delivered Successfully 🎉");
      return;
    }

    deliveryMarker.setPosition(path[index]);
    map.panTo(path[index]);
    index++;
  }, 2000);
}
function checkStatus(){
  fetch("http://localhost:8080/order/status")
  .then(res=>res.text())
  .then(data=>{
    document.getElementById("orderStatus").innerText = data;

    if(data.includes("Out for Delivery")){
        trackOrder();
    }
  });
}
