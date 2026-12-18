const products = [
    {id:1, name:"Wireless mouse", price:650, inStock: true },
    {id:2, name:"Mechinical Keyboard", price:2400, inStock: true },
    {id:3, name:"USB Hub", price:900, inStock: false },
    {id:4, name:"Laptop Stand", price:1200, inStock: true }
]

let availableProducts = products.filter((items)=> items.inStock === true)
 .map((items)=>({
    ID: items.id,
    NAME: items.name,
    PRICE: items.price
 }))
let totalAvailablePrice = availableProducts.reduce((acc,items)=>acc + items.PRICE,0)

console.log(totalAvailablePrice);

// dono treeke se ho skta hek h aarow funtion dusra simple function chote kaam e liye arror function shi rhta h 

const getCartSummary = (count, total)=>
    `Available Items: ${count} | Total Price: ${total}`

const summary = getCartSummary(availableProducts.length, totalAvailablePrice)
console.log(summary);

//simple function

function result(count,total){
return `Available Products: ${count} | Total Price: ${total} `
}
let conclusion = result(availableProducts.length, totalAvailablePrice)
console.log(conclusion);

let sumry = document.querySelector("#summary")
sumry.innerHTML = conclusion
let itemshtml = availableProducts
.map((item)=> `<p>${item.NAME} - ₹${item.PRICE} </p>`)
.join("")
sumry.innerHTML = `<p>${conclusion}</p>${itemshtml}`
