package com.homestockv2.homestockv2.inventory.repository;

import com.homestockv2.homestockv2.inventory.entity.InventoryItem;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.transaction.annotation.Transactional;

import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.postgresql.PostgreSQLContainer;

import java.math.BigDecimal;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;
import org.springframework.dao.DataIntegrityViolationException;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.MethodSource;
import java.util.stream.Stream;


@SpringBootTest
@Testcontainers
@Transactional
public class InventoryItemRepositoryTest {
    
    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:17-alpine");

    @Autowired
    private InventoryItemRepository repository;

    private InventoryItem createItem(String name, String quantity, String location) {

        InventoryItem item = new InventoryItem();

        item.setName(name);
        item.setQuantity(new BigDecimal(quantity));
        item.setLocation(location);

        return item;
    }

    static Stream<String> invalidItemNames() {
        return Stream.of(
            "",
            "    ",
            "A".repeat(101)
        );
    }
    @Test
    void shouldSaveInventoryItem() {

        // Arrange
        InventoryItem item = new InventoryItem();
        item.setName("Milk");
        item.setQuantity(new BigDecimal("2.5"));
        item.setUnit("Liters");
        item.setLocation("Kitchen");


        // Act
        InventoryItem savedItem = repository.saveAndFlush(item);

        // Assert
        assertNotNull(savedItem.getId());
        assertEquals("Milk", savedItem.getName());
        assertEquals("Liters", savedItem.getUnit());
        assertEquals("Kitchen", savedItem.getLocation());
        assertNotNull(savedItem.getCreatedAt());
        assertNotNull(savedItem.getUpdatedAt());
        assertEquals(0, new BigDecimal("2.5").compareTo(savedItem.getQuantity()));
        assertTrue(repository.existsById(savedItem.getId()));
        
    }

    @Test
    void shouldFindItemsByLocation() {
        
        // Arrange
        InventoryItem milk = createItem("Milk", "2", "Kitchen");
        InventoryItem eggs = createItem("Eggs", "12", "Kitchen");
        InventoryItem soap = createItem("Soap", "1", "Bathroom");

        repository.saveAllAndFlush(List.of(milk, eggs, soap));

        // Act
        List<InventoryItem> results = repository.findByLocation("Kitchen");

        // Assert
        assertEquals(2, results.size());
        assertTrue(results.stream().allMatch(item -> item.getLocation().equals("Kitchen")));
    }

    @Test
    void shouldFindItemsByName() {

        // Arrange
        InventoryItem milk = createItem("Milk", "2", "Kitchen");
        InventoryItem eggs = createItem("Eggs", "12", "Kitchen");
        InventoryItem soap = createItem("Soap", "1", "Bathroom");
        InventoryItem almondMilk = createItem("Almond Milk", "2", "Kitchen");
        InventoryItem goatMilk = createItem("Goat Milk", "5", "Garage");

        repository.saveAllAndFlush(List.of(milk, eggs, soap, almondMilk, goatMilk));

        // Act
        List<InventoryItem> results = repository.findByName("Milk");

        // Assert
        assertEquals(1, results.size());
        assertEquals("Milk", results.get(0).getName());

    }

    @Test
    void shouldFindItemsBelowQuantityThreshold() {

        // Arrange
        InventoryItem milk = createItem("Milk", "2", "Kitchen");
        InventoryItem eggs = createItem("Eggs", "12", "Kitchen");
        InventoryItem soap = createItem("Soap", "1", "Bathroom");
        InventoryItem bread = createItem("Bread", "2", "Kitchen");
        InventoryItem rice = createItem("Rice", "8", "Garage");

        repository.saveAllAndFlush(List.of(milk, eggs, soap, bread, rice));
        BigDecimal threshold = new BigDecimal("3");

        // Act
        List<InventoryItem> results = repository.findByQuantityLessThan(new BigDecimal("3"));

        // Assert
        assertEquals(3, results.size());
        assertTrue(results.stream().allMatch(item -> item.getQuantity().compareTo(threshold) < 0));
    }

    @Test
    void shouldFindItemsByNameContainingIgnoreCase() {

        // Arrange
        InventoryItem wholeMilk = createItem("Whole Milk", "2", "Kitchen");
        InventoryItem almondMilk = createItem("Almond Milk", "12", "Kitchen");
        InventoryItem milkChocolate = createItem("MILK Chocolate", "1", "Bathroom");
        InventoryItem toothpaste = createItem("toothpaste", "2", "Kitchen");
        InventoryItem milkshake = createItem("MilkShake", "8", "Garage");

        repository.saveAllAndFlush(List.of(wholeMilk, almondMilk, milkChocolate, toothpaste, milkshake));

        // Act
        List<InventoryItem> results = repository.findByNameContainingIgnoreCase("milk");

        //Assert
        assertEquals(4, results.size());
        assertTrue(results.stream().allMatch(item -> item.getName()
        .toLowerCase(java.util.Locale.ROOT).contains("milk"))); 
    }

    @Test
    void shouldFindLowStockItemsByLocation() {

        // Arrange
        InventoryItem milk = createItem("Milk", "2", "Kitchen");
        InventoryItem eggs = createItem("Eggs", "12", "Kitchen");
        InventoryItem soap = createItem("Soap", "1", "Bathroom");
        InventoryItem bread = createItem("Bread", "3", "Kitchen");
        InventoryItem rice = createItem("Rice", "1", "Kitchen");

        repository.saveAllAndFlush(
            List.of(milk, eggs, soap, bread, rice)
        );

        BigDecimal threshold = new BigDecimal("3");

        // Act
        List<InventoryItem> results = repository.findByLocationAndQuantityLessThan("Kitchen", threshold);

        // Assert
        assertEquals(2, results.size());

        assertTrue(results.stream().allMatch(item ->
            "Kitchen".equals(item.getLocation()) &&
            item.getQuantity().compareTo(threshold) < 0));
    }

    @Test
    void shouldRejectNegativeQuantity() {
        
        // Arrange
        InventoryItem item = createItem("Milk", "-1", "Kitchen");

        // Act & Assert

        assertThrows(DataIntegrityViolationException.class, () -> {
            repository.saveAndFlush(item);
        });
    }

    @Test
    void shouldRejectEmptyName() {

        // Arrange
        InventoryItem item = createItem("", "2", "Kitchen");

        // Act & Assert
        assertThrows(DataIntegrityViolationException.class, () -> {
            repository.saveAndFlush(item);
        });
        
    }

    @Test
    void shouldRejectWhitespaceOnlyName() {
        
        // Arrange
        InventoryItem item = createItem("    ", "5", "Kitchen");

        // Act & Assert
        assertThrows(DataIntegrityViolationException.class, () -> {
            repository.saveAndFlush(item);
        });
    }

    @Test
    void shouldRejectNamesExceedingMaxLength() {
        
        // Arrange
        String longName = "A".repeat(101);
        InventoryItem item = createItem(longName, "2", "Kitchen");

        // Act & Assert
        assertThrows(DataIntegrityViolationException.class, () -> {
            repository.saveAndFlush(item);
        });
    
    }

    @Test
    void shouldAcceptNameAtMaxLength() {

        // Arrange
        String name = "A".repeat(100);
        InventoryItem item = createItem(name, "5", "Garage");

        // Act
        InventoryItem savedItem = repository.saveAndFlush(item);

        // Assert
        assertNotNull(savedItem.getId());
        assertEquals(name, savedItem.getName());
        assertEquals(100, savedItem.getName().length());
        assertTrue(repository.existsById(savedItem.getId()));
    }

    @Test
    void shouldAcceptZeroQuantity() {

        // Arrange
        InventoryItem item = createItem("Milk", "0", "Kitchen");

        // Act
        InventoryItem savedItem = repository.saveAndFlush(item);

        // Assert
        assertNotNull(savedItem.getId());
        assertEquals(0, BigDecimal.ZERO.compareTo(savedItem.getQuantity()));
        assertTrue(repository.existsById(savedItem.getId()));
    }

    @ParameterizedTest
    @MethodSource("invalidItemNames")
    void shouldRejectInvalidItemNames(String name) {

        // Arrange
        InventoryItem item = createItem(name, "2", "Kitchen");

        // Act & Assert
        assertThrows(DataIntegrityViolationException.class, () -> {
            repository.saveAndFlush(item);
        });
    }
}
