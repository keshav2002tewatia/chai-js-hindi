const tickets = [
  { id: "T-101", issue: "Payment gateway timeout", severity: "Critical", isResolved: false },
  { id: "T-102", issue: "Navbar logo alignment on mobile", severity: "Low", isResolved: true },
  { id: "T-103", issue: "Session expiry redirect loop", severity: "High", isResolved: false },
  { id: "T-104", issue: "Export CSV button spelling", severity: "Low", isResolved: true },
  { id: "T-105", issue: "Search filter case mismatch", severity: "High", isResolved: false }
];

let openTickets = tickets.filter((item)=>!item.isResolved)
.map((item)=>({
    ID: item.id,
    ISSUE: item.issue
}))
//console.log(openTickets);

let urgentCount = tickets.reduce((acc, item)=>item.severity === "Critical" ||item.severity === "High" ? acc + 1: acc,0)
//console.log(urgentCount)


let add  = (openCount, urgentCount)=>
    `Open Tickets Count: ${openCount} | Urgent Tickets Count: ${urgentCount}`

let result = add(openTickets.length, urgentCount)
console.log(result);

let conclusion = openTickets
.map((item)=>`<p>${item.ID}- ${item.ISSUE}</p>`)
.join("")

 let sumry = document.querySelector("#summary")
sumry.innerHTML = `<p>${result}</p>${conclusion}`


