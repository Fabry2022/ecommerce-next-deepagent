import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
    return (
        <div className="container px-4 md:px-6 py-12">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
                {/* Gallery */}
                <div className="space-y-4">
                    <div className="aspect-square bg-muted rounded-lg flex items-center justify-center text-muted-foreground text-2xl">
                        Main Image
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        <div className="aspect-square bg-muted rounded-md flex items-center justify-center text-xs">Img 1</div>
                        <div className="aspect-square bg-muted rounded-md flex items-center justify-center text-xs">Img 2</div>
                        <div className="aspect-square bg-muted rounded-md flex items-center justify-center text-xs">Img 3</div>
                    </div>
                </div>

                {/* Details */}
                <div className="space-y-6">
                    <div>
                        <Badge className="mb-2">In Stock</Badge>
                        <h1 className="text-3xl font-bold">Product Name Placeholder</h1>
                        <p className="text-muted-foreground mt-2">Electronics</p>
                    </div>

                    <div className="text-4xl font-bold">$299.99</div>

                    <div className="prose dark:prose-invert">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <Button size="lg" className="w-full md:w-auto">Add to Cart</Button>
                        <Button size="lg" variant="secondary">Add to Wishlist</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
