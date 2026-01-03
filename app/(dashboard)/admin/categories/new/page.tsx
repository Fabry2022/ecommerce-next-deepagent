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
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function NewCategoryPage() {
    return (
        <div className="max-w-xl mx-auto w-full">
            <div className="flex items-center gap-4 mb-6">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/admin/categories">
                        <ChevronLeft className="w-4 h-4" />
                    </Link>
                </Button>
                <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
                    New Category
                </h1>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Category Details</CardTitle>
                    <CardDescription>
                        Create a new category for your products.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="grid gap-6">
                        <div className="grid gap-3">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                type="text"
                                placeholder="Electronics"
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="slug">Slug</Label>
                            <Input
                                id="slug"
                                type="text"
                                placeholder="electronics"
                            />
                        </div>
                        <div className="flex items-center justify-end gap-2">
                            <Button variant="outline" type="button" asChild>
                                <Link href="/admin/categories">Cancel</Link>
                            </Button>
                            <Button type="submit">Create Category</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
