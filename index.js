const products = [
  { name: "Дэвтэр", price: 2500 },
  { name: "Бал", price: 800 },
  { name: "Харандаа", price: 500 },
  { name: "Баллуур", price: 300 },
  { name: "Шугам", price: 1200 },
  { name: "Будаг", price: 6000 },
];
const productList = document.querySelector("#productList");
const count = document.querySelector("#count");
const total = document.querySelector("#total");
// Барааны тоо
count.textContent = products.length + "";
// Нийт үнэ
let sum = 0;

for (let i = 0; i < products.length; i++) {
  sum += products[i].price;
}
total.textContent = "Нийт: " + sum + "₮";
// Cart
for (let i = 0; i < products.length; i++) {
  const cart = document.createElement("div");
  cart.classList.add("cart");

  const h2 = document.createElement("h2");
  h2.classList.add("h2");
  h2.textContent = products[i].name;

  const p = document.createElement("p");
  p.classList.add("p");
  p.textContent = products[i].price + "₮";

  const list = document.createElement("div");
  list.classList.add("list");

  cart.appendChild(h2);
  cart.appendChild(list);
  cart.appendChild(p);
  productList.appendChild(cart);
}
