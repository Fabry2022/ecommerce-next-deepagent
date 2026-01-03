"use client"

import Link from "next/link"
import { ShoppingBag, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
// Note: I haven't created ThemeToggle yet, I should create it or inline it. 
// I'll create a simple one or just skip it for now and add it later. 
// Let's create it inline or separate. Better separate.

export function Navbar() {
    return (
        <nav className="border-b bg-background sticky top-0 z-40 w-full">
            <div className="container flex items-center justify-between h-16 px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                    <ShoppingBag className="w-6 h-6" />
                    <span>ModernShop</span>
                </Link>
                <div className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="/" className="transition-colors hover:text-primary">
                        Home
                    </Link>
                    <Link href="/products" className="transition-colors hover:text-primary">
                        Products
                    </Link>
                    <Link href="/categories" className="transition-colors hover:text-primary">
                        Categories
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Menu className="w-5 h-5" />
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href="/auth/login">Login</Link>
                    </Button>
                    <Button asChild>
                        <Link href="/cart">
                            Cart (0)
                        </Link>
                    </Button>
                </div>
            </div>
        </nav>
    )
}
