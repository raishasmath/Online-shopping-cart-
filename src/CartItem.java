/**
 * CartItem class representing a single item in the shopping cart.
 * Contains a Product and the quantity user wants to purchase.
 */
public class CartItem {
    private Product product;
    private int quantity;

    /**
     * Constructor for CartItem
     */
    public CartItem(Product product, int quantity) {
        this.product = product;
        this.quantity = quantity;
    }

    // Getters and Setters
    public Product getProduct() {
        return product;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    /**
     * Calculate total price for this cart item
     */
    public double getTotal() {
        return product.getPrice() * quantity;
    }

    /**
     * Display cart item details
     */
    public void displayItem() {
        System.out.printf("%s x %d = ₹%.2f%n",
                product.getName(), quantity, getTotal());
    }
}
