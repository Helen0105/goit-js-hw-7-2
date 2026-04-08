
import{products} from "./data";
import template from "./products-template";
const list = document.querySelector(".list")
list.innerHTML = template({products})
