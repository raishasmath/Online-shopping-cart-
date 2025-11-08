import java.util.ArrayList;

/**
 * Billing class handles all billing calculations.
 * Applies discount rules and tax calculations.
 * Demonstrates advanced business logic implementation.
 */
public class Billing {
    private static final double TAX_RATE = 0.05; // 5% tax
    private static final double ELECTRONICS_DISCOUNT_THRESHOLD = 5000;
    private static final double ELECTRONICS_DISCOUNT_RATE = 0.10; // 10%
    private static final double CLOTHING_DISCOUNT_THRESHOLD = 3000;
    private static final double CLOTHING_DISCOUNT_RATE = 0.05; // 5%

    /**
     * Calculate discount based on product category and amount
     */
    private static double calculateDiscount(ArrayList<CartItem> items) {
        double electronicsTotal = 0;
        double clothingTotal = 0;

        // Separate totals by category
        for (CartItem item : items) {
            if (item.getProduct().getCategory().equals("Electronics")) {
                electronicsTotal += item.getTotal();
            } else if (item.getProduct().getCategory().equals("Clothing")) {
                clothingTotal += item.getTotal();
            }
        }

        double discount = 0;

        // Apply Electronics discount
        if (electronicsTotal > ELECTRONICS_DISCOUNT_THRESHOLD) {
            discount += electronicsTotal * ELECTRONICS_DISCOUNT_RATE;
        }

        // Apply Clothing discount
        if (clothingTotal > CLOTHING_DISCOUNT_THRESHOLD) {
            discount += clothingTotal * CLOTHING_DISCOUNT_RATE;
        }

        return discount;
    }

    /**
     * Generate and display the final bill
     */
    public static void generateBill(Cart cart) {
        if (cart.isEmpty()) {
            System.out.println("✗ Cannot generate bill for an empty cart.");
            return;
        }

        double subtotal = cart.getSubtotal();
        double discount = calculateDiscount(cart.getItems());
        double taxableAmount = subtotal - discount;
        double tax = taxableAmount * TAX_RATE;
        double total = taxableAmount + tax;

        System.out.println("\n" + "=".repeat(50));
        System.out.println("FINAL BILL");
        System.out.println("=".repeat(50));

        // Display each item
        for (CartItem item : cart.getItems()) {
            System.out.printf("%s x %d ........... ₹%.2f%n",
                    item.getProduct().getName(),
                    item.getQuantity(),
                    item.getTotal());
        }

        System.out.println("-".repeat(50));
        System.out.printf("Subtotal ..................... ₹%.2f%n", subtotal);

        if (discount > 0) {
            System.out.printf("Discount (-) .................. ₹%.2f%n", discount);
        }

        System.out.printf("Tax (5%%) ....................... ₹%.2f%n", tax);
        System.out.println("=".repeat(50));
        System.out.printf("TOTAL PAYABLE ................. ₹%.2f%n", total);
        System.out.println("=".repeat(50));
        System.out.println("\n✓ Thank you for shopping! 🎉");
    }
}
