import {Dashboard} from "../pages/dashboard.js"
import {Products} from "../pages/products.js"
import {AddProduct} from "../pages/addProduct.js"
import {Settings} from "../pages/settings.js"

export function Router(){

const route = location.hash

switch(route){

case "#/products":
return Products()

case "#/add-product":
return AddProduct()

case "#/settings":
return Settings()

default:
return Dashboard()

}

}