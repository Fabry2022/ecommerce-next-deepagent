import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function CartPage() {
    return (
        <div className="container px-4 md:px-6 py-12">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-4">
                    {/* Cart Item Placeholder */}
                    <div className="flex gap-4 border rounded-lg p-4">
                        <div className="w-24 h-24 bg-muted rounded-md flex items-center justify-center">
                            Img
                        </div>
                        <div className="flex-1">
                            <h3 className="font-semibold">High-end Headphones</h3>
                            <p className="text-sm text-muted-foreground">Electronics</p>
                            <div className="mt-2 text-lg font-bold">$299.99</div>
                        </div>
                        <div className="flex flex-col items-end justify-between">
                            <Button variant="ghost" size="icon" className="text-destructive">
                                <Trash2 className="w-4 h-4" />
                            </Button>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="icon" className="h-8 w-8">
                                    <Minus className="w-3 h-3" />
                                </Button>
                                <span className="w-4 text-center">1</span>
                                <Button variant="outline" size="icon" className="h-8 w-8">
                                    <Plus className="w-3 h-3" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 border rounded-lg p-4">
                        <div className="w-24 h-24 bg-muted rounded-md flex items-center justify-center">
                            Img
                        </div>
                        <div className="flex-1">
                            <h3 className="font-semibold">Mechanical Keyboard</h3>
                            <p className="text-sm text-muted-foreground">Electronics</p>
                            <div className="mt-2 text-lg font-bold">$150.00</div>
                        </div>
                        <div className="flex flex-col items-end justify-between">
                            <Button variant="ghost" size="icon" className="text-destructive">
                                <Trash2 className="w-4 h-4" />
                            </Button>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="icon" className="h-8 w-8">
                                    <Minus className="w-3 h-3" />
                                </Button>
                                <span className="w-4 text-center">1</span>
                                <Button variant="outline" size="icon" className="h-8 w-8">
                                    <Plus className="w-3 h-3" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="border rounded-lg p-6 space-y-4">
                        <h2 className="text-xl font-semibold">Order Summary</h2>
                        <Separator />
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>$449.99</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                            <span>Tax Estimate</span>
                            <span>$36.00</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>$485.99</span>
                        </div>
                        <Button className="w-full" asChild>
                            <Link href="/checkout">Proceed to Checkout</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
