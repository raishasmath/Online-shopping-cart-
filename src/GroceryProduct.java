/**
 * GroceryProduct class extending Product.
 * Demonstrates inheritance and polymorphism.
 */
public class GroceryProduct extends Product {
    private String expiryDate;

    public GroceryProduct(int id, String name, double price, int quantity, String expiryDate) {
        super(id, name, price, "Groceries", quantity);
        this.expiryDate = expiryDate;
    }

    public String getExpiryDate() {
        return expiryDate;
    }

    /**
     * Overridden method to display grocery-specific details.
     * Demonstrates polymorphism.
     */
    @Override
    public void displayDetails() {
        System.out.printf("🛒 [%d] %s - ₹%.2f | Expires: %s | Stock: %d%n",
                getId(), getName(), getPrice(), expiryDate, getQuantity());
    }
}
