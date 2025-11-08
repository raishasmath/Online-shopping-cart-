/**
 * ElectronicsProduct class extending Product.
 * Demonstrates inheritance and polymorphism.
 */
public class ElectronicsProduct extends Product {
    private String warranty;

    public ElectronicsProduct(int id, String name, double price, int quantity, String warranty) {
        super(id, name, price, "Electronics", quantity);
        this.warranty = warranty;
    }

    public String getWarranty() {
        return warranty;
    }

    /**
     * Overridden method to display electronics-specific details.
     * Demonstrates polymorphism.
     */
    @Override
    public void displayDetails() {
        System.out.printf("🔌 [%d] %s - ₹%.2f | Warranty: %s | Stock: %d%n",
                getId(), getName(), getPrice(), warranty, getQuantity());
    }
}
