import axios from "axios";

const API_URL = "http://localhost:8080/api/v1/product";

class ProductService {     // ProductService class me humne 5 methods banaye hai jo backend ke endpoints ko call karenge  
   
   // axios = data bhejne aur lane ka tool
    saveProduct(product) {
       return axios.post("http://localhost:8080/api/v1/product/saveProduct", product)    //v1 version ke liye h ye compuslary nhi h
    }

    getProductList() {
        return axios.get(API_URL+"/productList");
    }
    getProductById(id) {
        return axios.get(API_URL+"/product/"+id);
    }
    deleteProductById(id) {
        return axios.delete(API_URL+"/deleteProduct/"+id);
    }
    editProductById(id, product) {
        return axios.put(API_URL+"/editProduct/"+id, product);
    }
}
export default ProductService;