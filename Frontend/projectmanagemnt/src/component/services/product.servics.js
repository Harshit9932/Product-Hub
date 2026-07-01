import axios from "axios";

const API_URL = "http://localhost:8080/api/v1/product";

class ProductService {

    saveProduct(product) {
       return axios.post("http://localhost:8080/api/v1/product/saveProduct", product)
    }

    getProductList() {
        return axios.get(API_URL+"/productList");
    }
    getProductById(id) {
        return axios.get(API_URL+"/product/"+id);
    }
    deleteProductById(id) {
        return axios.delete(API_URL+"/"+id);
    }
    editProductById(id, product) {
        return axios.put(API_URL+"/editProduct/"+id, product);
    }
}
export default ProductService;