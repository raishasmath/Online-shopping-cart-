import java.util.ArrayList;

/**
 * Cart class manages all items in the shopping cart.
 * Uses ArrayList to store CartItems dynamically.
 * Demonstrates encapsulation and collection management.
 */
public class Cart {
    private ArrayList<CartItem> items;

    /**
     * Constructor for Cart
     */
    public Cart() {
        this.items = new ArrayList<>();
    }

    /**
     * Add a product to the cart
     */
    public void addItem(Product product, int quantity) {
        // Check if product already exists in cart
        for (CartItem item : items) {
            if (item.getProduct().getId() == product.getId()) {
                item.setQuantity(item.getQuantity() + quantity);
                System.out.println("✓ Quantity updated for: " + product.getName());
                return;
            }
        }
        // If product doesn't exist, add new item
        items.add(new CartItem(product, quantity));
        System.out.println("✓ Product added to cart: " + product.getName());
    }

    /**
     * Remove a product from the cart by product ID
     */
    public boolean removeItem(int productId) {
        for (CartItem item : items) {
            if (item.getProduct().getId() == productId) {
                items.remove(item);
                System.out.println("✓ Product removed from cart.");
                return true;
            }
        }
        System.out.println("✗ Product not found in cart.");
        return false;
    }

    /**
     * Update quantity of a product in the cart
     */
    public boolean updateQuantity(int productId, int newQuantity) {
        if (newQuantity <= 0) {
            System.out.println("✗ Quantity must be greater than 0.");
            return false;
        }
        for (CartItem item : items) {
            if (item.getProduct().getId() == productId) {
                item.setQuantity(newQuantity);
                System.out.println("✓ Quantity updated to: " + newQuantity);
                return true;
            }
        }
        System.out.println("✗ Product not found in cart.");
        return false;
    }

    /**
     * Display all items in the cart
     */
    public void viewCart() {
        if (items.isEmpty()) {
            System.out.println("\n📭 Your cart is empty.");
            return;
        }

        System.out.println("\n" + "=".repeat(50));
        System.out.println("YOUR CART");
        System.out.println("=".repeat(50));
        for (CartItem item : items) {
            item.displayItem();
        }
        System.out.println("=".repeat(50));
    }

    /**
     * Get total amount before discount and tax
     */
    public double getSubtotal() {
        double subtotal = 0;
        for (CartItem item : items) {
            subtotal += item.getTotal();
        }
        return subtotal;
    }

    /**
     * Get all items in cart
     */
    public ArrayList<CartItem> getItems() {
        return items;
    }

    /**
     * Check if cart is empty
     */
    public boolean isEmpty() {
        return items.isEmpty();
    }

    /**
     * Clear the cart
     */
    public void clear() {
        items.clear();
    }
}
