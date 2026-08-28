// NORDLOFT navigation + shopping cart
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    navigation.classList.toggle('active');
    menuButton.textContent = navigation.classList.contains('active') ? '×' : '☰';
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('active'); menuButton.textContent = '☰';
  }));
}

function getCart(){ try { return JSON.parse(localStorage.getItem('nordloftCart')) || []; } catch(e) { return []; } }
function saveCart(cart){ localStorage.setItem('nordloftCart', JSON.stringify(cart)); updateCartCount(); }
function updateCartCount(){
  const count = getCart().reduce((sum,item)=>sum+item.quantity,0);
  document.querySelectorAll('.cart-count').forEach(el=>el.textContent=count);
}
function addToCart(item){
  const cart=getCart();
  const existing=cart.find(x=>x.id===item.id && x.size===item.size);
  if(existing) existing.quantity += item.quantity;
  else cart.push(item);
  saveCart(cart);
}

const detail=document.querySelector('.product-detail');
if(detail){
  let quantity=1;
  const quantityEl=document.querySelector('.quantity');
  document.querySelector('.qty-minus').addEventListener('click',()=>{ quantity=Math.max(1,quantity-1); quantityEl.textContent=quantity; });
  document.querySelector('.qty-plus').addEventListener('click',()=>{ quantity++; quantityEl.textContent=quantity; });
  document.querySelector('.add-to-cart').addEventListener('click',()=>{
    addToCart({id:detail.dataset.id,name:detail.dataset.name,price:Number(detail.dataset.price),image:detail.dataset.image,size:document.querySelector('.size-select').value,quantity});
    const msg=document.querySelector('.added-message'); msg.textContent='Added to your cart.'; setTimeout(()=>msg.textContent='',2200);
  });
}

const cartItems=document.querySelector('#cart-items');
if(cartItems){
  function renderCart(){
    const cart=getCart();
    if(!cart.length){
      cartItems.innerHTML='<div class="empty-cart"><h2>Your cart is empty.</h2><p>Find something you like and add it to your bag.</p><a class="button" href="shop.html">Shop the collection <span>↗</span></a></div>';
      document.querySelector('#cart-total').textContent='0 SEK'; return;
    }
    cartItems.innerHTML=cart.map((item,index)=>`<article class="cart-item"><img src="${item.image}" alt="${item.name}"><div class="cart-item-info"><div><h3>${item.name}</h3><p>${item.size} · ${item.price} SEK</p></div><div class="cart-controls"><button data-action="minus" data-index="${index}">−</button><span>${item.quantity}</span><button data-action="plus" data-index="${index}">+</button><button class="remove" data-action="remove" data-index="${index}">Remove</button></div></div><strong>${item.price*item.quantity} SEK</strong></article>`).join('');
    const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0); document.querySelector('#cart-total').textContent=total+' SEK';
    cartItems.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{
      const cart=getCart(), i=Number(btn.dataset.index), action=btn.dataset.action;
      if(action==='plus') cart[i].quantity++;
      if(action==='minus') cart[i].quantity=Math.max(1,cart[i].quantity-1);
      if(action==='remove') cart.splice(i,1);
      saveCart(cart); renderCart();
    }));
  }
  renderCart();
  document.querySelector('#checkout-button').addEventListener('click',()=>alert('Demo checkout: connect this button to your payment/checkout service when the project is ready for production.'));
}

const filters=document.querySelectorAll('.filter');
if(filters.length){
  const cards=document.querySelectorAll('.shop-product');
  filters.forEach(filter=>filter.addEventListener('click',()=>{
    filters.forEach(f=>f.classList.remove('active')); filter.classList.add('active');
    const value=filter.dataset.filter;
    cards.forEach(card=>card.style.display=(value==='all'||card.dataset.category===value)?'block':'none');
  }));
}

updateCartCount();
