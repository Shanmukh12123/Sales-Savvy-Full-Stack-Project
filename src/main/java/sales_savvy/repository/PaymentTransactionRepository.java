package sales_savvy.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import sales_savvy.entity.PaymentTransaction;


public interface PaymentTransactionRepository extends JpaRepository<PaymentTransaction, Long> {
}