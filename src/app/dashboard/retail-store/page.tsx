
import { Store } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const products = [
  { id: 'PROD-001', name: 'Classic T-Shirt', category: 'Apparel', price: '$25.00', stock: 150 },
  { id: 'PROD-002', name: 'Leather Wallet', category: 'Accessories', price: '$45.00', stock: 80 },
  { id: 'PROD-003', name: 'Coffee Mug', category: 'Homeware', price: '$15.00', stock: 200 },
  { id: 'PROD-004', name: 'Notebook', category: 'Stationery', price: '$12.00', stock: 300 },
];

export default function RetailStorePage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-md bg-primary/10">
                        <Store className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold font-headline">Retail Store Management</h1>
                        <p className="text-muted-foreground">
                            Manage your products, inventory, and sales for your retail business.
                        </p>
                    </div>
                </div>
                <Button>Add New Product</Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Product Inventory</CardTitle>
                    <CardDescription>
                        A list of all products in your retail store.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Stock</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell className="font-medium">{product.id}</TableCell>
                                    <TableCell>{product.name}</TableCell>
                                    <TableCell>{product.category}</TableCell>
                                    <TableCell>{product.price}</TableCell>
                                    <TableCell>{product.stock}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
