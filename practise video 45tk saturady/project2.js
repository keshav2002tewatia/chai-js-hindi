const courses = [
  { id: 101, courseName: "JavaScript Mastery", fee: 1499, isEnrolled: true },
  { id: 102, courseName: "React & State", fee: 1999, isEnrolled: true },
  { id: 103, courseName: "Docker Basics", fee: 999, isEnrolled: false },
  { id: 104, courseName: "Node & APIs", fee: 1799, isEnrolled: true }
];

let enrolledCourses = courses.filter((data)=>data.isEnrolled)
.map((data)=>({
    courseName: data.courseName,
    fee: data.fee
}))
let fees = enrolledCourses.reduce((acc,data)=>acc + data.fee,0)
console.log(fees);

console.log(enrolledCourses);

const result = (naam,fee)=>
    `Name: ${naam} | Fees: ${fee}`

let final = result (enrolledCourses.length, fees)
console.log(final);

let finalResult  = enrolledCourses
.map((data)=>`<p>${data.courseName} - ${data.fee}</p>`)
.join("")

let sumry = document.querySelector("#summary")
sumry.innerHTML = `<p>${final}</p>${finalResult}`
