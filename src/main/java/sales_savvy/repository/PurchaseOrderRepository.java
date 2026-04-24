package sales_savvy.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import sales_savvy.entity.PurchaseOrder;
import sales_savvy.entity.User;


public interface PurchaseOrderRepository extends JpaRepository<PurchaseOrder, Long> {
    Optional<PurchaseOrder> findByIdAndUser(Long id, User user);
}