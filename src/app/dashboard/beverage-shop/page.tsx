
import { GlassWater, TrendingUp, Users, DollarSign, Clock, Package, Bot, FileText, Star, Percent, ShoppingCart, Calendar, UserPlus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import Image from 'next/image';

const topProducts = [
  { id: 'PROD-101', name: 'Iced Caramel Latte', category: 'Coffee', sales: 520, revenue: '$2,340.00' },
  { id: 'PROD-102', name: 'Strawberry Acai Refresher', category: 'Juice', sales: 450, revenue: '$2,025.00' },
  { id: 'PROD-103', name: 'Classic Cappuccino', category: 'Coffee', sales: 380, revenue: '$1,330.00' },
  { id: 'PROD-104', name: 'Green Detox Smoothie', category: 'Smoothie', sales: 310, revenue: '$2,170.00' },
  { id: 'PROD-105', name: 'Chocolate Croissant', category: 'Pastry', sales: 280, revenue: '$840.00' },
];

const advancedFeatures = [
    {
        title: "Smart POS System",
        description: "Ingredient-level tracking, dynamic menus, and upselling prompts to increase efficiency and revenue.",
        icon: Bot
    },
    {
        title: "Predictive Inventory",
        description: "AI-powered forecasting to analyze sales data and predict future demand, minimizing waste.",
        icon: Package
    },
     {
        title: "Integrated CRM",
        description: "Manage loyalty programs and customer profiles to offer personalized service and track favorites.",
        icon: Users
    },
    {
        title: "Automated Staff Scheduling",
        description: "Optimize staff schedules based on demand forecasts to control labor costs and improve service.",
        icon: Calendar
    }
]

const kpis = [
    {
        title: "Beverage Cost %",
        value: "24%",
        description: "The cost of ingredients as a percentage of its selling price. A critical profitability metric.",
        progress: 24
    },
    {
        title: "Average Check Size",
        value: "$8.50",
        description: "The average amount a customer spends per visit. Key for gauging pricing and upselling.",
        progress: null
    },
     {
        title: "Revenue Per Seat Hour",
        value: "$12.75",
        description: "Measures how efficiently each seat is generating revenue in your café or bar space.",
        progress: null
    },
     {
        title: "Customer Retention Rate",
        value: "68%",
        description: "Percentage of customers who return within a specific period, indicating loyalty.",
        progress: 68
    }
]

export default function BeverageShopPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-md bg-primary/10">
                        <GlassWater className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold font-headline">Beverage Shop</h1>
                        <p className="text-muted-foreground">
                            Manage your coffee shop, juice bar, or food outlet with specialized tools.
                        </p>
                    </div>
                </div>
                <Button>
                    <UserPlus className="mr-2 h-4 w-4" />
                    New Customer
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="relative w-full h-64 rounded-lg overflow-hidden">
                    <Image
                        src="https://picsum.photos/600/400"
                        alt="Modern coffee shop interior"
                        fill
                        className="object-cover"
                        data-ai-hint="coffee shop"
                    />
                </div>
                <div className="flex flex-col justify-center">
                    <h2 className="text-2xl font-bold">Your Digital Coffeehouse</h2>
                    <p className="text-muted-foreground mt-2">
                        From bean to cup, manage every aspect of your beverage business. Track real-time sales, manage inventory down to the last syrup pump, and engage with your loyal customers.
                    </p>
                    <Button variant="outline" className="mt-4 w-fit">Update Menu</Button>
                </div>
            </div>

            <Tabs defaultValue="kpis">
                <TabsList className="grid w-full grid-cols-2 max-w-lg">
                    <TabsTrigger value="kpis">Key Performance Indicators</TabsTrigger>
                    <TabsTrigger value="tools">Advanced Features</TabsTrigger>
                </TabsList>
                <TabsContent value="kpis">
                     <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-4">
                        {kpis.map((kpi, index) => (
                            <Card key={index}>
                                <CardHeader>
                                    <CardTitle className="text-lg">{kpi.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-3xl font-bold">{kpi.value}</p>
                                    <p className="text-xs text-muted-foreground mt-1">{kpi.description}</p>
                                </CardContent>
                                {kpi.progress !== null && (
                                    <CardFooter>
                                        <Progress value={kpi.progress} className="h-2" />
                                    </CardFooter>
                                )}
                            </Card>
                        ))}
                    </div>
                </TabsContent>
                <TabsContent value="tools">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-4">
                        {advancedFeatures.map((tool, index) => (
                            <Card key={index} className="flex flex-col">
                                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                                     <CardTitle className="text-base font-semibold">{tool.title}</CardTitle>
                                     <div className="p-2 bg-primary/10 rounded-lg">
                                        <tool.icon className="h-5 w-5 text-primary" />
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <p className="text-sm text-muted-foreground">{tool.description}</p>
                                </CardContent>
                                <CardFooter>
                                    <Button variant="outline" size="sm">Explore</Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>

            <Card>
                <CardHeader>
                    <CardTitle>Top Selling Products</CardTitle>
                    <CardDescription>
                        A list of your most popular items this month.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Units Sold</TableHead>
                                <TableHead>Total Revenue</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {topProducts.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell className="font-medium">{product.id}</TableCell>
                                    <TableCell>{product.name}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{product.category}</Badge>
                                    </TableCell>
                                    <TableCell>{product.sales}</TableCell>
                                    <TableCell className="font-medium">{product.revenue}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}

