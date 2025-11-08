/**
 * ClothingProduct class extending Product.
 * Demonstrates inheritance and polymorphism.
 */
public class ClothingProduct extends Product {
    private String size;

    public ClothingProduct(int id, String name, double price, int quantity, String size) {
        super(id, name, price, "Clothing", quantity);
        this.size = size;
    }

    public String getSize() {
        return size;
    }

    /**
     * Overridden method to display clothing-specific details.
     * Demonstrates polymorphism.
     */
    @Override
    public void displayDetails() {
        System.out.printf("👕 [%d] %s - ₹%.2f | Size: %s | Stock: %d%n",
                getId(), getName(), getPrice(), size, getQuantity());
    }
}
