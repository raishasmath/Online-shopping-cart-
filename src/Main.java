import java.util.ArrayList;
import java.util.Scanner;

/**
 * Main class - Entry point of the Online Shopping Cart System.
 * Manages user interaction and menu navigation.
 * Demonstrates exception handling and console-based UI.
 */
public class Main {
    private static ArrayList<Product> productList;
    private static Cart cart;
    private static Scanner scanner;

    public static void main(String[] args) {
        scanner = new Scanner(System.in);
        cart = new Cart();
        initializeProducts();

        int choice;
        boolean isRunning = true;

        while (isRunning) {
            displayMenu();
            try {
                choice = Integer.parseInt(scanner.nextLine().trim());

                switch (choice) {
                    case 1:
                        viewAvailableProducts();
                        break;
                    case 2:
                        addProductToCart();
                        break;
                    case 3:
                        cart.viewCart();
                        break;
                    case 4:
                        updateProductQuantity();
                        break;
                    case 5:
                        removeProduct();
                        break;
                    case 6:
                        Billing.generateBill(cart);
                        cart.clear();
                        break;
                    case 7:
                        System.out.println("\n👋 Thank you for using Online Shopping System. Goodbye!");
                        isRunning = false;
                        break;
                    default:
                        System.out.println("✗ Invalid choice. Please enter a number between 1 and 7.");
                }
            } catch (NumberFormatException e) {
                System.out.println("✗ Invalid input. Please enter a valid number.");
            }
        }

        scanner.close();
    }

    /**
     * Initialize sample products in the system
     */
    private static void initializeProducts() {
        productList = new ArrayList<>();

        // Electronics
        productList.add(new ElectronicsProduct(1, "Laptop", 60000, 5, "2 years"));
        productList.add(new ElectronicsProduct(2, "Smartphone", 25000, 10, "1 year"));
        productList.add(new ElectronicsProduct(3, "Headphones", 5000, 15, "6 months"));

        // Clothing
        productList.add(new ClothingProduct(4, "T-Shirt", 799, 20, "M"));
        productList.add(new ClothingProduct(5, "Jeans", 1999, 15, "L"));
        productList.add(new ClothingProduct(6, "Jacket", 4999, 8, "XL"));

        // Groceries
        productList.add(new GroceryProduct(7, "Rice (5kg)", 450, 30, "2025-12-31"));
        productList.add(new GroceryProduct(8, "Milk (1L)", 60, 50, "2025-11-15"));
    }

    /**
     * Display main menu
     */
    private static void displayMenu() {
        System.out.println("\n" + "=".repeat(50));
        System.out.println("  ONLINE SHOPPING SYSTEM");
        System.out.println("=".repeat(50));
        System.out.println("1. View Available Products");
        System.out.println("2. Add Product to Cart");
        System.out.println("3. View Cart");
        System.out.println("4. Update Product Quantity");
        System.out.println("5. Remove Product");
        System.out.println("6. Checkout");
        System.out.println("7. Exit");
        System.out.println("=".repeat(50));
        System.out.print("Enter your choice: ");
    }

    /**
     * Display all available products with polymorphic display
     */
    private static void viewAvailableProducts() {
        System.out.println("\n" + "=".repeat(50));
        System.out.println("AVAILABLE PRODUCTS");
        System.out.println("=".repeat(50));

        for (Product product : productList) {
            product.displayDetails();
        }
    }

    /**
     * Add a product to the cart
     */
    private static void addProductToCart() {
        viewAvailableProducts();

        try {
            System.out.print("\nEnter Product ID to add: ");
            int productId = Integer.parseInt(scanner.nextLine().trim());

            System.out.print("Enter Quantity: ");
            int quantity = Integer.parseInt(scanner.nextLine().trim());

            if (quantity <= 0) {
                System.out.println("✗ Quantity must be greater than 0.");
                return;
            }

            Product product = findProductById(productId);
            if (product == null) {
                System.out.println("✗ Product not found.");
                return;
            }

            if (quantity > product.getQuantity()) {
                System.out.printf("✗ Only %d units available.%n", product.getQuantity());
                return;
            }

            cart.addItem(product, quantity);

        } catch (NumberFormatException e) {
            System.out.println("✗ Invalid input. Please enter valid numbers.");
        }
    }

    /**
     * Update product quantity in cart
     */
    private static void updateProductQuantity() {
        cart.viewCart();

        try {
            System.out.print("Enter Product ID to update: ");
            int productId = Integer.parseInt(scanner.nextLine().trim());

            System.out.print("Enter new quantity: ");
            int newQuantity = Integer.parseInt(scanner.nextLine().trim());

            cart.updateQuantity(productId, newQuantity);

        } catch (NumberFormatException e) {
            System.out.println("✗ Invalid input. Please enter valid numbers.");
        }
    }

    /**
     * Remove product from cart
     */
    private static void removeProduct() {
        cart.viewCart();

        try {
            System.out.print("Enter Product ID to remove: ");
            int productId = Integer.parseInt(scanner.nextLine().trim());

            cart.removeItem(productId);

        } catch (NumberFormatException e) {
            System.out.println("✗ Invalid input. Please enter a valid product ID.");
        }
    }

    /**
     * Find a product by ID
     */
    private static Product findProductById(int id) {
        for (Product product : productList) {
            if (product.getId() == id) {
                return product;
            }
        }
        return null;
    }
}
