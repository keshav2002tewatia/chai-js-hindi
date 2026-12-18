

const products = [
  { id: 1, name: "Wireless Mouse", category: "Electronics", price: 799 },
  { id: 2, name: "Cotton T-Shirt", category: "Clothing", price: 499 },
  { id: 3, name: "JavaScript Handbook", category: "Books", price: 650 },
  { id: 4, name: "Mechanical Keyboard", category: "Electronics", price: 2499 },
  { id: 5, name: "Hoodie Jacket", category: "Clothing", price: 1299 }
];

// let list = document.getElementById("product-list")


//  let productCardsHTML= products.map((item)=>{
//   return  `<p>${item.id} - ${item.name} - ${item.category} - ${item.price}</p>`
//  })
// .join("")

// list.innerHTML = productCardsHTML


// const Electronics = products.filter((item)=>item.category === "Electronics")
// .map((item)=>{
//     return `<p>${item.id} - ${item.name} - ${item.category} - ${item.price}</p>`
// })
// .join('')
// list.innerHTML = Electronics




//  let productList = document.getElementById("product-list")
// let category = document.getElementById("category-select")

// function renderProducts(){
//      const selectCategory = category.value
//      const filteredProducts = products.filter((item)=>{
//         if(selectCategory === "All"){
//             return true
//         }
//         return item.category === selectCategory
//      })
//      const Mapp = filteredProducts.map((item)=> {
//         return `<p>${item.name} - ${item.category} - ${item.price}</p>`
//      })
//      .join("")
//      productList.innerHTML = Mapp
// }
// renderProducts()

// category.addEventListener("change",renderProducts)


  
// const productList = document.getElementById("product-list")
// const categorySelect = document.getElementById("category-select")

// const searchInput = document.getElementById("search-input");

// function renderProducts() {
//   const selectedCategory = categorySelect.value;
//   const searchText = searchInput.value.trim().toLowerCase();

//   const filteredProducts = products.filter((item) => {
//     const matchesCategory =
//       selectedCategory === "All" || item.category === selectedCategory;

//     const matchesSearch = item.name.toLowerCase().includes(searchText);

//     return matchesCategory && matchesSearch;
//   });

//   const productCardsHTML = filteredProducts
//     .map((item) => {
//       return `<p>${item.name} - ${item.category} - ₹${item.price}</p>`;
//     })
//     .join("");

//   productList.innerHTML = productCardsHTML;
// }

// renderProducts();

// categorySelect.addEventListener("change", renderProducts);
// searchInput.addEventListener("input", renderProducts);




// const cities = ["palwal","faridabad","noida","gurugram"]

// let cityList = document.getElementById("city-list")
// let citiesName = cities.map((item)=>{
//   return `<li>${item}</li>`
// })
// .join("")

// cityList.innerHTML = citiesName



// const courses = [
//   { id: 1, title: "HTML & CSS", duration: "2 weeks" },
//   { id: 2, title: "JavaScript", duration: "4 weeks" },
//   { id: 3, title: "React", duration: "3 weeks" }
// ];

// let courseBox = document.getElementById("course-box")

// let result = courses.forEach((item)=>{
//   let li =document.createElement("li")
//   li.textContent = `${item.title}- ${item.duration}`
//   courseBox.appendChild(li)
  
// })


// const conclusion = courses.map((item)=>`<li>${item.title} - ${item.duration}</li>`).join("")
// courseBox.innerHTML = conclusion





const students = [
  { name: "Amit", passed: true },
  { name: "Neha", passed: false },
  { name: "Ravi", passed: true }
];

let studentlist = document.getElementById("student-list")

let resultlist = students.map((item)=>{
  if(item.passed === true){
    return `<p>${item.name}-${item.passed}</p>`
  }else{
    return  `${item.name}-${item.passed}`
  }
}).join("")
studentlist.innerHTML = resultlist


// const studentList = document.getElementById("student-list");

// studentList.innerHTML = students
//   .map((student) => {
//     const status = student.passed ? "Pass" : "Fail";
//     return `<p>${student.name} - ${status}</p>`;
//   })
//   .join("");

const passedStudents = students.filter((item)=> item.passed)
.map((item)=>`<p>${item.name}-${item.passed}</p>`).join("")
studentlist.innerHTML = passedStudents
