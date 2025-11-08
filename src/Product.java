/**
 * Base class representing a Product in the shopping system.
 * Demonstrates encapsulation with private attributes and public getters/setters.
 */
public abstract class Product {
    private int id;
    private String name;
    private double price;
    private String category;
    private int quantity;

    /**
     * Constructor for Product
     */
    public Product(int id, String name, double price, String category, int quantity) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
        this.quantity = quantity;
    }

    // Getters
    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public double getPrice() {
        return price;
    }

    public String getCategory() {
        return category;
    }

    public int getQuantity() {
        return quantity;
    }

    // Setters
    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    /**
     * Abstract method to display product details.
     * Demonstrates polymorphism - will be overridden in subclasses.
     */
    public abstract void displayDetails();

    /**
     * Method to get product info in a standard format
     */
    public String getProductInfo() {
        return String.format("[%d] %s - ₹%.2f (%s)", id, name, price, category);
    }
}
