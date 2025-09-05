
'use client';

import { TabletSmartphone, LayoutGrid, Package, Settings, Palette, CheckCircle, PlusCircle, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useState } from 'react';
import AddProductModal from '@/components/dashboard/add-product-modal';
import VendorAppSettingsModal from '@/components/dashboard/vendor-app-settings-modal';

const productExamples = [
  { name: 'Espresso', price: '$3.00', stock: 150, status: 'Active' },
  { name: 'Croissant', price: '$4.50', stock: 80, status: 'Active' },
  { name: 'Orange Juice', price: '$5.00', stock: 0, status: 'Inactive' },
];

const stockExamples = [
    { product: 'Milk (1L)', status: 'green', days: '> 30 days' },
    { product: 'Fresh Sandwiches', status: 'yellow', days: '< 30 days' },
    { product: 'Yogurt Cups', status: 'red', days: '< 7 days' },
];


export default function VendorAppPage() {
    const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
    const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

    return (
        <>
            <AddProductModal open={isAddProductModalOpen} onOpenChange={setIsAddProductModalOpen} />
            <VendorAppSettingsModal open={isSettingsModalOpen} onOpenChange={setIsSettingsModalOpen} />
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <div className="p-3 rounded-md bg-primary/10">
                            <TabletSmartphone className="w-8 h-8 text-primary" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold font-headline">Vendor App POS Manager</h1>
                            <p className="text-muted-foreground max-w-2xl">
                                The central hub within your OmniBiz app to remotely control products, pricing, inventory, and staff permissions on all cashier-facing devices.
                            </p>
                        </div>
                    </div>
                    <Button onClick={() => setIsSettingsModalOpen(true)}>
                        <Settings className="mr-2 h-4 w-4" />
                        App Settings
                    </Button>
                </div>
                
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Package className="w-6 h-6" />
                            Product & Catalog Management
                        </CardTitle>
                        <CardDescription>
                            This is the master editor for your entire product catalog. Any change made here is flagged as a "pending update" for all connected Vendor Apps.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="md:col-span-2">
                                <h4 className="font-semibold mb-2">Product List</h4>
                                <div className="border rounded-lg">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Product Name</TableHead>
                                                <TableHead>Price</TableHead>
                                                <TableHead>Stock</TableHead>
                                                <TableHead>Status</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {productExamples.map((product) => (
                                                <TableRow key={product.name}>
                                                    <TableCell className="font-medium">{product.name}</TableCell>
                                                    <TableCell>{product.price}</TableCell>
                                                    <TableCell>{product.stock}</TableCell>
                                                    <TableCell>
                                                        <Badge variant={product.status === 'Active' ? 'default' : 'outline'}>{product.status}</Badge>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>
                            <div className="bg-muted/50 p-4 rounded-lg">
                                 <h4 className="font-semibold mb-4 text-center">Key Actions</h4>
                                 <div className="space-y-3">
                                     <Button className="w-full justify-start" onClick={() => setIsAddProductModalOpen(true)}>
                                        <PlusCircle className="mr-2 h-4 w-4" /> Add New Product
                                     </Button>
                                     <p className="text-xs text-muted-foreground p-2">
                                        Use the "Add New Product" button to open a form for name, price, category, SKU, and stock tracking options. Edits here sync automatically.
                                     </p>
                                 </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <LayoutGrid className="w-6 h-6" />
                               Inventory & Stock Control
                            </CardTitle>
                            <CardDescription>
                               Manage the quantity and lifecycle of your stock with detailed logs and expiry tracking.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <h4 className="font-semibold mb-2">Stock Ledger View</h4>
                                <p className="text-sm text-muted-foreground">
                                    A detailed log of all stock movements (initial stock, sales, new stock additions, wastage) will be shown here.
                                </p>
                                 <Button variant="outline" size="sm" className="mt-2">
                                    View Stock Ledger
                                 </Button>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">Expiry Date Dashboard</h4>
                                <div className="space-y-2">
                                    {stockExamples.map(item => {
                                        let colorClass = '';
                                        if (item.status === 'red') colorClass = 'border-red-500 bg-red-500/10';
                                        else if (item.status === 'yellow') colorClass = 'border-yellow-500 bg-yellow-500/10';
                                        else colorClass = 'border-green-500 bg-green-500/10';

                                        return (
                                            <div key={item.product} className={`flex items-center justify-between p-2 rounded-md border ${colorClass}`}>
                                                <span className="font-medium text-sm">{item.product}</span>
                                                <Badge variant="secondary">{item.days}</Badge>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>

                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Palette className="w-6 h-6" />
                                Vendor App UI Customization
                            </CardTitle>
                            <CardDescription>
                               Control the layout of the sales screen on the Vendor App to optimize it for your specific business.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="p-4 border-2 border-dashed rounded-lg bg-muted/30">
                                <div className="flex justify-center items-center mb-4">
                                    <LayoutGrid className="w-12 h-12 text-muted-foreground" />
                                </div>
                                <p className="text-center text-sm text-muted-foreground">
                                    A simple drag-and-drop interface will be available here, allowing you to arrange product categories for the cashier's screen to ensure frequently sold items are easily accessible.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
