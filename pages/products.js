import {getProducts, saveProducts} from "../utils/storage.js"

export function Products(){

const products = getProducts()

let rows=""

products.forEach((p,index)=>{

rows+=`

<tr>

<td>${p.name}</td>
<td>${p.sku}</td>
<td>${p.qty}</td>

<td>
<button onclick="deleteProduct(${index})">Delete</button>
</td>

</tr>

`

})

setTimeout(()=>{

window.deleteProduct = function(index){

const products = getProducts()

if(confirm("Are you sure you want to delete this product?")){

products.splice(index,1)

saveProducts(products)

location.reload()

}

}

})

return`

<div class="page">

<h2>Products</h2>

<table>

<tr>
<th>Name</th>
<th>SKU</th>
<th>Quantity</th>
<th>Action</th>
</tr>

${rows}

</table>

</div>

`

}