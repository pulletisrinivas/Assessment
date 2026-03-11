import {getProducts,saveProducts} from "../utils/storage.js"

export function AddProduct(){

setTimeout(()=>{

document.getElementById("saveBtn").onclick=()=>{

const name=document.getElementById("name").value
const sku=document.getElementById("sku").value
const qty=document.getElementById("qty").value

const products=getProducts()

products.push({name,sku,qty})

saveProducts(products)

location.hash="#/products"

}

})

return`

<div class="page">

<h2>Add Product</h2>

<input id="name" placeholder="Name"><br><br>

<input id="sku" placeholder="SKU"><br><br>

<input id="qty" type="number" placeholder="Quantity"><br><br>

<button id="saveBtn">Save Product</button>

</div>

`

}