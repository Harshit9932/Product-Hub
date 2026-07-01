package com.ProjectManagementSystem.ProjectManagementSystem.Controller;

import com.ProjectManagementSystem.ProjectManagementSystem.Entity.Product;
import com.ProjectManagementSystem.ProjectManagementSystem.Service.ProductServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@CrossOrigin(origins = "http://localhost:5176", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS})
@RequestMapping("/api/v1/product")
@RestController
public class Controller {

    @Autowired
    private ProductServices productServices;

    @PostMapping("/saveProduct")
    public ResponseEntity<?> saveProduct(@RequestBody Product product){
        try {
            Product savedProduct = productServices.saveProduct(product);
            return new ResponseEntity<>(savedProduct, HttpStatus.CREATED);
        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        } catch (Exception e) {
            return new ResponseEntity<>("An error occurred while saving the product", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    @GetMapping("/productList")
    public ResponseEntity<List<Product>> getAllProducts(){
        List<Product> products = productServices.getAllProduct();
        return new ResponseEntity<>(products, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getProductById(@PathVariable Integer id){
        try {
            Product product = productServices.getProductById(id);
            return new ResponseEntity<>(product, HttpStatus.OK);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>("An error occurred while retrieving the product", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @DeleteMapping("/deleteProduct/{id}")
    public ResponseEntity<String> deleteProductById(@PathVariable Integer id){
        try {
            String result = productServices.deleteProductById(id);
            return new ResponseEntity<>(result, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("An error occurred while deleting the product", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/editProduct/{id}")
    public ResponseEntity<?> editProductById(@PathVariable Integer id, @RequestBody Product product){
        try {
            product.setId(id);
            Product updatedProduct = productServices.saveProduct(product);
            return new ResponseEntity<>(updatedProduct, HttpStatus.OK);
        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        } catch (Exception e) {
            return new ResponseEntity<>("An error occurred while updating the product", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
