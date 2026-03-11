import {getProducts} from "../utils/storage.js"

export function Dashboard(){

const products = getProducts()

let totalQty = 0
let lowStock = 0

products.forEach(p=>{
 totalQty += Number(p.qty)

 if(Number(p.qty) <= 5){
  lowStock++
 }
})

return `

<div class="page">

<h2>Dashboard</h2>

<div class="stat-grid">

<div class="stat-card products">
<h3>Total Products</h3>
<p>${products.length}</p>
</div>

<div class="stat-card quantity">
<h3>Total Quantity</h3>
<p>${totalQty}</p>
</div>

<div class="stat-card lowstock">
<h3>Low Stock Items</h3>
<p>${lowStock}</p>
</div>

</div>

</div>

`

}