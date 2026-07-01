package com.ProjectManagementSystem.ProjectManagementSystem.Repository;

import com.ProjectManagementSystem.ProjectManagementSystem.Entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product,Integer> {
}
