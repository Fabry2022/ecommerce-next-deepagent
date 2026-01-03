export function Footer() {
    return (
        <footer className="border-t bg-background">
            <div className="container py-8 px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-bold text-lg mb-4">ModernShop</h3>
                        <p className="text-muted-foreground text-sm">
                            Your one-stop shop for everything modern.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Shop</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>All Products</li>
                            <li>Categories</li>
                            <li>New Arrivals</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Support</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>Contact Us</li>
                            <li>FAQs</li>
                            <li>Shipping Policy</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>Privacy Policy</li>
                            <li>Terms of Service</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} ModernShop. All rights reserved.
                </div>
            </div>
        </footer>
    )
}
