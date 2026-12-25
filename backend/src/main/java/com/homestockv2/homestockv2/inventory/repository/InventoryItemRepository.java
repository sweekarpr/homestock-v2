package com.homestockv2.homestockv2.inventory.repository;

import com.homestockv2.homestockv2.inventory.entity.InventoryItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;
import java.util.List;
import java.math.BigDecimal;



@Repository
public interface InventoryItemRepository
        extends JpaRepository<InventoryItem, UUID> {

    List<InventoryItem> findByName(String name);

    List<InventoryItem> findByLocation(String location);

    List<InventoryItem> findByQuantityLessThan(BigDecimal quantity);

    List<InventoryItem> findByNameContainingIgnoreCase(String name);

    List<InventoryItem> findByLocationAndQuantityLessThan(String location, BigDecimal quantity);

}