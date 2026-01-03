import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
    return (
        <div className="flex flex-col min-h-[calc(100vh-4rem)]">
            <section className="flex flex-col items-center justify-center space-y-4 py-24 text-center bg-muted/50">
                <div className="container px-4 md:px-6">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                            Welcome to ModernShop
                        </h1>
                        <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                            The best products at the best prices. Handpicked just for you.
                        </p>
                    </div>
                    <div className="space-x-4 mt-6">
                        <Button asChild size="lg">
                            <Link href="/products">Shop Now</Link>
                        </Button>
                        <Button variant="outline" size="lg" asChild>
                            <Link href="/categories">View Categories</Link>
                        </Button>
                    </div>
                </div>
            </section>

            <section className="container py-12 px-4 md:px-6">
                <h2 className="text-2xl font-bold tracking-tight mb-6">Featured Products</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Placeholder for Product Cards */}
                    <div className="border rounded-lg p-4 h-64 flex items-center justify-center bg-muted/20">
                        Product Placeholder 1
                    </div>
                    <div className="border rounded-lg p-4 h-64 flex items-center justify-center bg-muted/20">
                        Product Placeholder 2
                    </div>
                    <div className="border rounded-lg p-4 h-64 flex items-center justify-center bg-muted/20">
                        Product Placeholder 3
                    </div>
                    <div className="border rounded-lg p-4 h-64 flex items-center justify-center bg-muted/20">
                        Product Placeholder 4
                    </div>
                </div>
            </section>
        </div>
    );
}
