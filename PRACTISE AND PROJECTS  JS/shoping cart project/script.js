// let Cart = document.getElementById('Cart')
// let btncart = document.querySelector(".btncart")

// let list = []
// function addcart(category){
// list = category
// list.push({list:list})
// let detail = list.map((item)=>`<li>${item.list}</li>`).join("")
// }

// Cart.addEventListener('click',function(){
// Cart.innerHTML = detail
// })


let CartBtn= document.getElementById("Cart")
let cartPanel = document.getElementById("cartPanel")
let cartList = document.getElementById("cartList")

let cartItems = []
let isCartOpen = false
cartList.style.display = "none"
function addcart(productName){
cartItems.push({id:Date.now(), name:productName})
renderCart()
}

function removeitem(id){
//cartItems.splice(index,1)
cartItems = cartItems.filter((item)=> item.id !==id)
renderCart()
}

function renderCart(){
    CartBtn.textContent = `CART (${cartItems.length})`
//     if(cartItems.length === 0){
//         cartList.innerHTML = "<li>Cart Khali Hai</li>"
//    return }
    cartList.innerHTML = cartItems.map((item, index)=>`<li>${item.name}<button onclick="removeitem(${item.id})">Remove</button></li>`).join("")
}

CartBtn.addEventListener('click',function(){
    isCartOpen = !isCartOpen
    cartList.style.display = isCartOpen ? "block" : "none"
   renderCart()
})
renderCart()