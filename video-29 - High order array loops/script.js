        //  ( array specific loops h ye , normal bhi use kr skt h )

          // for of

let arr = [1,2,3,4,5]

for (const i of arr) {
    console.log(i);
    
}

let world = "hello world"
for (const ai of world) {
    console.log(ai);
    
}

// Maps

const map = new Map()
map.set(`IN`, "India")
map.set(`USA`, "America")
console.log(map);

// object pr forof loop kaam nhi aata 


// forin loop

const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: 'ruby'
}
for (const key in myObject) {
   console.log(myObject[key]);  
}


//object pr for in lga lo array pr for of   , 


// foreach loop // 

const codeing = ["jjs", "js", "java", "cpp"]
// codeing.forEach( function(item){          // simplwe function not arraw =>
//     console.log(item);
    
// })
// codeing.forEach((item)=>{      // arrow function
//     console.log(item);
    
// })
// codeing.forEach((item, index, arr)=>{
//     console.log(item, index, arr);
    
// })


const coding = [
    { name: "java",
        fileName: "sava"
    },
    {name: "python",
        fileName: "py"
    }
]
coding.forEach((item)=>{
console.log(item.name);

})