import { z } from "zod";

export const productSchema = z.object({
    name: z.string().min(1, "Name is required"),
    description: z.string().min(1, "Description is required"),
    price: z.coerce.number().min(0.01, "Price must be greater than 0"),
    stock: z.coerce.number().min(0, "Stock cannot be negative"),
    categoryId: z.string().min(1, "Category is required"),
    isFeatured: z.boolean().default(false),
    images: z.array(z.string().url()).min(1, "At least one image is required"),
});

export type ProductFormValues = z.infer<typeof productSchema>;
