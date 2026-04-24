package sales_savvy.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import sales_savvy.entity.OrderItem;


public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
}