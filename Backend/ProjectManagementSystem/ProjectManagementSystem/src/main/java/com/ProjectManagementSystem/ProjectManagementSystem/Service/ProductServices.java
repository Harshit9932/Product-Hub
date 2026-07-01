package com.ProjectManagementSystem.ProjectManagementSystem.Service;

import com.ProjectManagementSystem.ProjectManagementSystem.Entity.Product;

import java.util.List;

public interface ProductServices  {

    public Product saveProduct(Product product);
    public List<Product> getAllProduct();
    public Product getProductById(Integer id);
    public String deleteProductById(Integer id);
}
