import {Sidebar} from "../components/sidebar.js"
import {Navbar} from "../components/navbar.js"
import {Router} from "./router.js"

if(!localStorage.getItem("loggedIn")){

window.location="login.html"

}

function render(){

document.getElementById("sidebar").innerHTML=Sidebar()

document.getElementById("navbar").innerHTML=Navbar()

document.getElementById("app").innerHTML=Router()

}

window.addEventListener("hashchange",render)

render()