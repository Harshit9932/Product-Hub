package com.ProjectManagementSystem.ProjectManagementSystem.Service;

import com.ProjectManagementSystem.ProjectManagementSystem.Entity.Product;
import com.ProjectManagementSystem.ProjectManagementSystem.Repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class ProductServicesImpl implements ProductServices{

   @Autowired
   private ProductRepository productRepository;

    @Override
    public Product saveProduct(Product product) {
        if (product.getProductName() == null || product.getProductName().trim().isEmpty()) {
            throw new IllegalArgumentException("Product name cannot be null or empty");
        }
        return productRepository.save(product);
    }

    @Override
    public List<Product> getAllProduct() {

        return productRepository.findAll();
    }

    @Override
    public Product getProductById(Integer id) {
        return productRepository.findById(id).orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
    }

    @Override
    public String deleteProductById(Integer id) {
        if(productRepository.existsById(id)){
            productRepository.deleteById(id);
            return "Delete Successfully";
        }
        return "Product not found";
    }
}