
var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});



const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector(".close-btn");
const cardList = document.querySelector(".card-list");
const cartList = document.querySelector(".cart-list");
const cartTotal = document.querySelector(".cart-total");
const cartValue = document.querySelector(".cart-value");
const hamburger = document.querySelector(".hamburger");
const mobileMenu=document.querySelector('.mobile-menu');


cartIcon.addEventListener("click", (e) => {
  e.preventDefault();
  cartTab.classList.toggle('cart-tab-active');
})
closeBtn.addEventListener("click", (e) => {
  cartTab.classList.toggle("cart-tab-active");
})

hamburger.addEventListener("click",()=>{
  mobileMenu.classList.toggle("mobile-menu-active")
})


let productList = [];

let cartproduct=[];

const updateTotal=()=>{
  let totalPrice=0;
  let totalQuantity=0;

  document.querySelectorAll('.item').forEach((item)=>{

    const quantity=parseInt(item.querySelector('.quantity-value').textContent);

    const price =parseFloat(item.querySelector('.item-total').textContent.replace('$',''));
    totalPrice +=price;
    totalQuantity +=quantity;
  })

  cartTotal.textContent=`$${totalPrice.toFixed(2)}`;

  cartValue.textContent=totalQuantity;
}

const showCard = () => {
  productList.forEach(product => {
    const orderCard = document.createElement("div");
    orderCard.classList.add('order-card');
    orderCard.innerHTML = 
                        `<div class="card-image">
                            <img src="${product.image}">
                        </div>
                        <h4>${product.name}</h4>
                        <h4 class="price">${product.price}</h4>
                        <a href="#" class="btn  card-btn">Add to Cart</a>`;
    
    cardList.appendChild(orderCard);

    const cardBtn=orderCard.querySelector(".card-btn");
    cardBtn.addEventListener("click",(e)=>{
      e.preventDefault();
      // alert("Item Added to Cart")
      addToCart(product);
    });
  });
}

const addToCart=(product)=>{

  // const existingproduct=cartproduct.find((item)=>{
  //   return item.id===product.id;
  // });

  const existingproduct=cartproduct.some((item)=>{ return product.id===item.id});

  if(existingproduct){
    alert("Item already in your cart");
    return;
  }

  cartproduct.push(product);

  let quantity=1;
  let price=parseFloat(product.price.replace('$',''))

    const cartItem=document.createElement("div");
    cartItem.classList.add("item");

    cartItem.innerHTML=`<div class="item-image">
                                <img src="${product.image}">
                        </div>
                        <div class="detail">
                                <h4>${product.name}</h4>
                                <h4 class="item-total">${product.price}</h4>
                        </div>  
                        <div class="flex"> 
                                <a href="#" class="quantity-btn minus">
                                    <i class="fa-solid fa-minus"></i>
                                </a>
                                <h4 class="quantity-value">${quantity}</h4>
                                <a href="#" class="quantity-btn plus">
                                    <i class="fa-solid fa-plus"></i>
                                </a>
                        </div>`;

    cartList.appendChild(cartItem);
    updateTotal();

    const plusbtn= cartItem.querySelector(".plus");

    const quantityvalue=cartItem.querySelector('.quantity-value');

    const itemTotal=cartItem.querySelector('.item-total');
    
    const minusBtn=cartItem.querySelector('.minus');

    plusbtn.addEventListener("click",(e)=>{
      e.preventDefault();
      quantity++;
      quantityvalue.textContent=quantity;
      itemTotal.textContent=`$${(price*quantity).toFixed(2)}`
      updateTotal();
    });


    minusBtn.addEventListener("click",(e)=>{
      e.preventDefault();
      if(quantity===1){
        cartItem.classList.add('slide-out')
       
        setTimeout(()=>{
          cartItem.remove();
        cartproduct=cartproduct.filter((ele)=>{
          return ele.id !== product.id;
        });
        updateTotal();
        },300)
        return;
      }
      quantity--;
       quantityvalue.textContent=quantity;
      itemTotal.textContent=`$${(price*quantity).toFixed(2)}`
      updateTotal();
    })


};



const initApp = () => {
  fetch('product.json')
    .then((response) => {
      return response.json()
    })
    .then((data) => {
      productList = data;
      showCard();
    })
}
initApp();
