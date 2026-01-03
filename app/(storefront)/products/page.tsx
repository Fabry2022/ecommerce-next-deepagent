import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
} from "@/components/ui/card";
import Link from "next/link";

export default function ProductsPage() {
    return (
        <div className="container px-4 md:px-6 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters */}
                <div className="w-full md:w-64 space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-2">Categories</h3>
                        <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                                <input type="checkbox" id="cat1" className="rounded border-gray-300" />
                                <label htmlFor="cat1" className="text-sm">Electronics</label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <input type="checkbox" id="cat2" className="rounded border-gray-300" />
                                <label htmlFor="cat2" className="text-sm">Clothing</label>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-2">Price Range</h3>
                        {/* Price Slider Placeholder */}
                        <div className="h-2 bg-gray-200 rounded-full w-full"></div>
                        <div className="flex justify-between text-xs text-muted-foreground mt-2">
                            <span>$0</span>
                            <span>$1000</span>
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-2xl font-bold">All Products</h1>
                        <select className="border rounded-md p-1 text-sm bg-background">
                            <option>Sort by: Featured</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Product Card 1 */}
                        <Card>
                            <div className="aspect-square relative bg-muted rounded-t-lg">
                                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                                    Image
                                </div>
                            </div>
                            <CardContent className="p-4">
                                <h3 className="font-semibold text-lg">High-end Headphones</h3>
                                <p className="text-sm text-muted-foreground">Electronics</p>
                                <div className="mt-2 font-bold">$299.99</div>
                            </CardContent>
                            <CardFooter className="p-4 pt-0">
                                <Button className="w-full" asChild>
                                    <Link href="/products/high-end-headphones">View Details</Link>
                                </Button>
                            </CardFooter>
                        </Card>

                        {/* Product Card 2 */}
                        <Card>
                            <div className="aspect-square relative bg-muted rounded-t-lg">
                                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                                    Image
                                </div>
                            </div>
                            <CardContent className="p-4">
                                <h3 className="font-semibold text-lg">Mechanical Keyboard</h3>
                                <p className="text-sm text-muted-foreground">Electronics</p>
                                <div className="mt-2 font-bold">$150.00</div>
                            </CardContent>
                            <CardFooter className="p-4 pt-0">
                                <Button className="w-full" asChild>
                                    <Link href="/products/mechanical-keyboard">View Details</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
