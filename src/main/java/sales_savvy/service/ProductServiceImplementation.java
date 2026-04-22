package sales_savvy.service;

import java.util.List;

import org.springframework.stereotype.Service;

import sales_savvy.dto.ProductRequestDto;
import sales_savvy.entity.Product;
import sales_savvy.repository.ProductRepo;

@Service
public class ProductServiceImplementation implements ProductService {
	
	ProductRepo repo;
	public ProductServiceImplementation(ProductRepo repo) {
		super();
		this.repo = repo;
	}

	@Override
	public String addProduct(ProductRequestDto prod) {
		Product p = new Product();                         /// Dto
		p.setName(prod.getName());
		p.setDescription(prod.getDescription());
		p.setPrice(prod.getPrice());                     // Dto
		p.setPhotoUrl(prod.getPhotoUrl());
		repo.save(p);
		return "Product added Successfully";
	}

	@Override
	public String updateProduct(Product prod) {
		repo.save(prod);
		return "Product updated Successfully";
	}

	@Override
	public String deleteProduct(Long prodId) {
		repo.deleteById(prodId);
		return "Product deleted Successfully";
	}

	@Override
	public Product viewProduct(Long prodId) {
		return repo.findById(prodId).get();
	}

	@Override
	public List<Product> viewAllProducts() {
		return repo.findAll();
	}
}
