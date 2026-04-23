package sales_savvy.dto;

import java.math.BigDecimal;

public class ProductRequestDto {

    private String name;
    private String description;
    private BigDecimal price;
    private Integer stock;      
    private String category;
    private String photoUrl;

    public ProductRequestDto() {}

    public ProductRequestDto(String name, String description, BigDecimal price,
                             Integer stock, String category, String photoUrl) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.stock = stock;
        this.category = category;
        this.photoUrl = photoUrl;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public Integer getStock() { return stock; }     
    public void setStock(Integer stock) { this.stock = stock; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getPhotoUrl() { return photoUrl; }
    public void setPhotoUrl(String photoUrl) { this.photoUrl = photoUrl; }

    @Override
    public String toString() {
        return "ProductRequestDto [name=" + name +
                ", description=" + description +
                ", price=" + price +
                ", stock=" + stock +
                ", category=" + category +
                ", photoUrl=" + photoUrl + "]";
    }
}