"use client"

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function CheckoutPage() {
    return (
        <div className="container px-4 md:px-6 py-12 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>
            <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Shipping Information</CardTitle>
                            <CardDescription>Enter your delivery details.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" placeholder="John Doe" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input id="address" placeholder="123 Main St" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="city">City</Label>
                                        <Input id="city" placeholder="New York" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="zip">Postal Code</Label>
                                        <Input id="zip" placeholder="10001" />
                                    </div>
                                </div>
                            </form>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Payment Details</CardTitle>
                            <CardDescription>Secure payment via Stripe.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="p-4 border rounded-md bg-muted/50 text-center text-muted-foreground">
                                Stripe Elements Placeholder
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 bg-muted rounded-md" />
                                    <div>
                                        <p className="font-medium">Product Name</p>
                                        <p className="text-xs text-muted-foreground">Qty: 1</p>
                                    </div>
                                </div>
                                <div className="font-medium">$299.99</div>
                            </div>
                            <Separator />
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>$299.99</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between text-muted-foreground">
                                <span>Tax</span>
                                <span>$24.00</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>$323.99</span>
                            </div>
                            <Button className="w-full mt-4" size="lg">Pay Now</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
