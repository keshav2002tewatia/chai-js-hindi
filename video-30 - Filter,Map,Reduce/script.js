/* FILTER , MAP , REDUCE , */ 

// const myNums = [1,2,3,4,5,6,7]
//  const newNums  = myNums.filter( (num)=> num > 4)
//  console.log(newNums);
// const myNums = [1,2,3,4,5,6,7]
//  const newNums  = myNums.filter( (num)=> {
//     return num > 4
//  })
//  //console.log(newNums);
 

//  const number  = []
//  myNums.forEach( (num)=>{
//     if(num> 3){
//         number.push(num)
//     }
//  })
//  console.log(number);
 

// const myNumber = [1,2,3,4,5,6,7,8,9]
//  const secNumber = myNumber.map( (num)=> num + 10)
// console.log(secNumber);

//chaining ( do teen method ek sath use r skte h)

const myNumber = [1,2,3,4,5,6,7,8,9]
const secNumber = myNumber.map( (num)=> num * 10 )
                          .map((num)=>num + 1)
                          .filter( (num)=> num >= 40)
console.log(secNumber);


// REDUCE //

const myNumber1 = [1,2,3,4]
// const myTotal = myNumber1.reduce( function(acc, curntvalue) {
//     console.log(acc, curntvalue);
    
//     return acc + curntvalue
// },0)
// console.log(myTotal);

const myTotal = myNumber1.reduce( (acc, curr)=> acc + curr,0)
console.log(myTotal);

let shopingCart = [
    {itemName: " js cource",
        price: 2999
    },
    {itemName: " python cource",
        price: 1999
    },
    {itemName: " dev cource",
        price: 3999
    },
]

const newTotal = shopingCart.reduce( (acc,item)=> acc + item.price,0)
console.log(newTotal);

//practise// 
const mobiles = [
    {brand: "samsung",
        name: "samsung s24",
        price: 80000
    },
    {brand: "redmi",
        name: "redmi ultra",
        price: 30000
    },
    {brand: "Iphone",
        name: "18pro max",
        price: 250000
    },
    {brand: "vivo",
        name: "vivo s24",
        price: 50000
    },
]

let totalBill = mobiles.reduce( (acc , item)=> acc + item.price,0)
let discountAmount= totalBill * 0.20;
let finalBill = totalBill - discountAmount



console.log(totalBill);
console.log(discountAmount);
console.log(finalBill);
