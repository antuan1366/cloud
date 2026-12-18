const products = [
  {id:1,name:"Studio Headphones",category:"tech",label:"Bestseller",price:89,shape:"headphones",bg:"#d8d6c9",desc:"Quiet focus, clear sound."},
  {id:2,name:"Sculpt Table Lamp",category:"living",label:"New arrival",price:124,shape:"lamp",bg:"#e7d6c2",desc:"A softer kind of light."},
  {id:3,name:"Everyday Watch",category:"tech",label:"Considered design",price:145,shape:"watch",bg:"#d2d8cf",desc:"A simple daily companion."},
  {id:4,name:"Daytrip Carryall",category:"carry",label:"Everyday essential",price:68,shape:"bag",bg:"#d9c8b8",desc:"Room for what matters."},
  {id:5,name:"Sunday Ceramic Mug",category:"living",label:"Small batch",price:28,shape:"mug",bg:"#e5e0d5",desc:"Made for slower mornings."},
  {id:6,name:"Move Everyday Sneaker",category:"carry",label:"Staff pick",price:96,shape:"sneaker",bg:"#d5d6d0",desc:"Comfort, without compromise."}
];
const grid=document.querySelector("#product-grid");
const cart=new Map();
let activeFilter="all";
let toastTimer;
const money=value=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(value);
function productArt(product,extra=""){return `<div class="product-art ${extra}" style="--art-bg:${product.bg}"><span class="product-tag">${product.label}</span><div class="shape shape-${product.shape}"></div></div>`;}
function renderProducts(){
  let visible=products.filter(p=>activeFilter==="all"||p.category===activeFilter);
  const sort=document.querySelector("#sort-products").value;
  if(sort==="low")visible.sort((a,b)=>a.price-b.price);
  if(sort==="high")visible.sort((a,b)=>b.price-a.price);
  grid.innerHTML=visible.map(p=>`<article class="product-card">
    ${productArt(p)}
    <button class="quick-add" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button>
    <div class="product-meta"><div><h3 class="product-name">${p.name}</h3><p class="product-category">${p.desc}</p></div><span class="product-price">${money(p.price)}</span></div>
  </article>`).join("");
}
function cartQuantity(){return [...cart.values()].reduce((sum,item)=>sum+item.quantity,0);}
function cartTotal(){return [...cart.values()].reduce((sum,item)=>sum+item.product.price*item.quantity,0);}
function renderCart(){
  const count=cartQuantity();
  document.querySelector("#cart-count").textContent=count;
  document.querySelector("#drawer-count").textContent=`(${count})`;
  document.querySelector("#cart-subtotal").textContent=money(cartTotal());
  document.querySelector("#cart-empty").hidden=count!==0;
  document.querySelector("#cart-foot").hidden=count===0;
  document.querySelector("#cart-items").innerHTML=[...cart.values()].map(({product:p,quantity})=>`
    <div class="cart-row">
      <div class="cart-thumb" style="--art-bg:${p.bg}"><div class="shape shape-${p.shape}"></div></div>
      <div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="quantity"><button data-quantity="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${quantity}</span><button data-quantity="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div>
      <button class="remove-item" data-remove="${p.id}">Remove</button>
    </div>`).join("");
}
function showToast(message){
  const toast=document.querySelector("#toast");
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);
}
function addToCart(id){
  const product=products.find(p=>p.id===Number(id));if(!product)return;
  const current=cart.get(product.id);
  cart.set(product.id,{product,quantity:(current?.quantity||0)+1});
  renderCart();showToast(`${product.name} added to your bag`);
}
function openCart(){
  document.querySelector("#cart-drawer").classList.add("open");
  document.querySelector("#cart-drawer").setAttribute("aria-hidden","false");
  document.querySelector("#cart-overlay").hidden=false;
  document.body.style.overflow="hidden";
}
function closeCart(){
  document.querySelector("#cart-drawer").classList.remove("open");
  document.querySelector("#cart-drawer").setAttribute("aria-hidden","true");
  document.querySelector("#cart-overlay").hidden=true;
  document.body.style.overflow="";
}
document.querySelector(".filters").addEventListener("click",event=>{
  const button=event.target.closest("[data-filter]");if(!button)return;
  activeFilter=button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item=>item.classList.toggle("active",item===button));
  renderProducts();
});
document.querySelector("#sort-products").addEventListener("change",renderProducts);
grid.addEventListener("click",event=>{const button=event.target.closest("[data-add]");if(button)addToCart(button.dataset.add);});
document.querySelector("#cart-items").addEventListener("click",event=>{
  const remove=event.target.closest("[data-remove]");
  const change=event.target.closest("[data-quantity]");
  if(remove)cart.delete(Number(remove.dataset.remove));
  if(change){const id=Number(change.dataset.quantity),item=cart.get(id);if(item){item.quantity+=Number(change.dataset.change);if(item.quantity<=0)cart.delete(id);else cart.set(id,item);}}
  renderCart();
});
document.querySelector("#cart-open").addEventListener("click",openCart);
document.querySelector("#cart-close").addEventListener("click",closeCart);
document.querySelector("#cart-overlay").addEventListener("click",closeCart);
document.querySelector("#continue-shopping").addEventListener("click",closeCart);
document.querySelector("#checkout-button").addEventListener("click",()=>showToast("Demo storefront: payment checkout is not connected."));
document.querySelector("#newsletter-form").addEventListener("submit",event=>{
  event.preventDefault();
  const email=document.querySelector("#email");
  document.querySelector("#newsletter-message").textContent="Thanks — this demo form does not send or store email addresses.";
  email.value="";
});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeCart();});
renderProducts();renderCart();