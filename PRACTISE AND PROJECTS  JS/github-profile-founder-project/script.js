// const username =  document.querySelector("#username")
// const searchBtn = document.querySelector("#searchBtn")
// const statu = document.querySelector("#status")
// const  result = document.querySelector("#result")

// searchBtn.addEventListener("click",async function(){
//     const namevalue = username.value.trim()
// if(namevalue === ""){
//     statu.innerHTML = "WARNING: Your input value is blank"
// } else{
//     statu.innerHTML = 'Loading...'
//     searchBtn.disabled = true
//     result.innerHTML = ""
// }
// try {let response = await fetch("https://api.github.com/users")
//     if(!response.ok){
//        if(response.statu === 404){
//             'User not found 404'
//         }`HTTP error: ${response.statu}`
//     }const data = await response.json()
//     console.log(data);
    
//     result.innerHTML = `
//       <img src="${data.avatar_url}" alt="${data.login}" width="100" />
//       <h3>${data.name || data.login}</h3>
//       <p>Repos: ${data.public_repos} | Followers: ${data.followers}</p>
//     `
//     statu.innerHTML = ""
// } catch (err) {
//     console.error("GitHub fetch error:", err)
//     statu.innerHTML = `Error: ${err.message}`
// }finally {
//     searchBtn.disabled = false
//   }
// })



const username = document.querySelector("#username")
const searchBtn = document.querySelector("#searchBtn")
const statu = document.querySelector("#status")
const result = document.querySelector("#result")

searchBtn.addEventListener("click", async function () {
  const namevalue = username.value.trim()

  if (namevalue === "") {
    statu.innerHTML = "WARNING: Your input value is blank"
    return
  }

  statu.innerHTML = "Loading..."
  searchBtn.disabled = true
  result.innerHTML = ""

  try {
    const url = "https://api.github.com/users/" + namevalue
    const response = await fetch(url)

    if (response.ok === false && response.status === 404) {
      throw new Error("User not found (404)")
    } else if (response.ok === false) {
      throw new Error("HTTP error: " + response.status)
    }

    const data = await response.json()

    const avatar = data.avatar_url || ""
    const displayName = data.name || data.login || "No name"
    const repos = data.public_repos ?? 0
    const followers = data.followers ?? 0

    // result.innerHTML =
    //   '<img src="' + avatar + '" alt="' + displayName + '" width="100" />' +
    //   "<h3>" + displayName + "</h3>" +
    //   "<p>Repos: " + repos + " | Followers: " + followers + "</p>"
     result.innerHTML = `
       <img src="${data.avatar_url}" alt="${data.login}" width="100" />
      <h3>${data.name || data.login}</h3>
      <p>Repos: ${data.public_repos} | Followers: ${data.followers}</p>
     `

    statu.innerHTML = ""
  } catch (err) {
    console.error(err)
    statu.innerHTML = "Error: " + err.message
  } finally {
    searchBtn.disabled = false
  }
})