function signup(){

const email=document.getElementById("email").value
const password=document.getElementById("password").value

const user={email,password}

localStorage.setItem("user",JSON.stringify(user))

alert("Account created!")

window.location="login.html"

}

function login(){

const email=document.getElementById("email").value
const password=document.getElementById("password").value

const user=JSON.parse(localStorage.getItem("user"))

if(!user){

alert("No user found")

return

}

if(user.email===email && user.password===password){

localStorage.setItem("loggedIn",true)

window.location="index.html"

}else{

alert("Invalid login")

}

}

function logout(){

localStorage.removeItem("loggedIn")

window.location="login.html"

}