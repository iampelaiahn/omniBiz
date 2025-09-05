
'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Switch } from '../ui/switch';

const addProductSchema = z.object({
  name: z.string().min(2, "Product name must be at least 2 characters."),
  price: z.preprocess(
    (val) => parseFloat(String(val)),
    z.number({ invalid_type_error: "Price must be a number." }).positive("Price must be a positive number.")
  ),
  category: z.string().min(2, "Category is required."),
  sku: z.string().optional(),
  trackStock: z.boolean().default(false),
  stockQuantity: z.preprocess(
      (val) => val === '' ? undefined : parseInt(String(val), 10),
      z.number({ invalid_type_error: "Stock must be a number." }).int("Stock must be a whole number.").optional()
  ),
}).refine(data => {
    if (data.trackStock && (data.stockQuantity === undefined || isNaN(data.stockQuantity))) {
        return false;
    }
    return true;
}, {
    message: "Stock quantity is required when tracking stock.",
    path: ["stockQuantity"],
});

type AddProductFormValues = z.infer<typeof addProductSchema>;

interface AddProductFormProps {
    setOpen: (open: boolean) => void;
}

export default function AddProductForm({ setOpen }: AddProductFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<AddProductFormValues>({
    resolver: zodResolver(addProductSchema),
    defaultValues: {
      name: '',
      price: 0,
      category: '',
      sku: '',
      trackStock: false,
    },
  });

  const trackStock = form.watch("trackStock");

  async function onSubmit(values: AddProductFormValues) {
    setIsLoading(true);
    console.log("Adding new product:", values);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: 'Product Added!',
      description: `${values.name} has been added to your catalog.`,
    });
    setIsLoading(false);
    setOpen(false);
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Product Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Espresso" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 3.00" {...field} onChange={e => field.onChange(e.target.valueAsNumber || '')} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Hot Drinks" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="sku"
          render={({ field }) => (
            <FormItem>
              <FormLabel>SKU / Barcode (Optional)</FormLabel>
              <FormControl>
                <Input placeholder="e.g., SKU-12345" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="trackStock"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
              <div className="space-y-0.5">
                <FormLabel>Track Stock</FormLabel>
                <FormDescription>
                  Enable to manage inventory for this product.
                </FormDescription>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />
        {trackStock && (
            <FormField
              control={form.control}
              name="stockQuantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Initial Stock Quantity</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 100" {...field} onChange={e => field.onChange(e.target.value === '' ? '' : e.target.valueAsNumber)} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        )}
        <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Add Product
            </Button>
        </div>
      </form>
    </Form>
  );
}
