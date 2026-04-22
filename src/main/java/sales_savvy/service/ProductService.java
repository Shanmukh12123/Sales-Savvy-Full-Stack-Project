package sales_savvy.service;

import java.util.List;

import sales_savvy.dto.ProductRequestDto;
import sales_savvy.entity.Product;

public interface ProductService {
	
	String addProduct(ProductRequestDto prod);
	String updateProduct(Product prod);
	String deleteProduct(Long prodId);
	Product viewProduct(Long prodId);
	List<Product> viewAllProducts();
}
