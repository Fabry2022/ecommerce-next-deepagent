"use client"

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function NewProductPage() {
    return (
        <div className="max-w-4xl mx-auto w-full">
            <div className="flex items-center gap-4 mb-6">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/admin/products">
                        <ChevronLeft className="w-4 h-4" />
                    </Link>
                </Button>
                <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
                    New Product
                </h1>
            </div>

            <form className="grid gap-8 mb-10">
                <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
                    <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Product Details</CardTitle>
                                <CardDescription>
                                    Enter the core information for the product.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-6">
                                    <div className="grid gap-3">
                                        <Label htmlFor="name">Name</Label>
                                        <Input
                                            id="name"
                                            type="text"
                                            className="w-full"
                                            placeholder="Gamer Gear Pro"
                                        />
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="description">Description</Label>
                                        <Textarea
                                            id="description"
                                            className="min-h-32"
                                            placeholder="Lorem ipsum dolor sit amet..."
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Images</CardTitle>
                                <CardDescription>Upload product images.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg">
                                    <p className="text-sm text-muted-foreground">Image Upload Placeholder</p>
                                    <p className="text-xs text-muted-foreground">Cloudinary Integration Here</p>
                                </div>
                            </CardContent>
                        </Card>

                    </div>

                    <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Status</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-6">
                                    <div className="grid gap-3">
                                        <Label htmlFor="status">Product Status</Label>
                                        {/* Select Component placeholder */}
                                        <div className="border rounded-md p-2 text-sm text-muted-foreground">Active</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Pricing & Stock</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-6">
                                    <div className="grid gap-3">
                                        <Label htmlFor="price">Price</Label>
                                        <Input id="price" type="number" placeholder="99.99" />
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="stock">Stock</Label>
                                        <Input id="stock" type="number" placeholder="10" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Category</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-6">
                                    <div className="grid gap-3">
                                        <Label htmlFor="category">Category</Label>
                                        {/* Select Component placeholder */}
                                        <div className="border rounded-md p-2 text-sm text-muted-foreground">Select Category...</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-2 md:hidden">
                    <Button variant="outline" size="sm">Discard</Button>
                    <Button size="sm">Save Product</Button>
                </div>
                <div className="hidden items-center justify-end gap-2 md:flex">
                    <Button variant="outline">Discard</Button>
                    <Button>Save Product</Button>
                </div>
            </form>
        </div>
    );
}
