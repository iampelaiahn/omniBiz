
import { UtensilsCrossed, TrendingUp, Users, DollarSign, Clock, Package, Bot, FileText, Star, Percent, ShoppingCart, Calendar, UserPlus, Soup } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import Image from 'next/image';

const recentOrders = [
  { id: 'ORD-501', customer: 'John Doe', items: 3, total: '$45.50', status: 'Delivered' },
  { id: 'ORD-502', customer: 'Jane Smith', items: 2, total: '$25.00', status: 'Preparing' },
  { id: 'ORD-503', customer: 'Alice Johnson', items: 5, total: '$82.10', status: 'Delivered' },
  { id: 'ORD-504', customer: 'Bob Brown', items: 1, total: '$12.75', status: 'New' },
  { id: 'ORD-505', customer: 'Charlie Davis', items: 4, total: '$55.20', status: 'Preparing' },
];

const advancedFeatures = [
    {
        title: "Kitchen Display System (KDS)",
        description: "Replaces paper tickets with a digital screen to show real-time orders and streamline cooking.",
        icon: Bot
    },
    {
        title: "Predictive Inventory",
        description: "AI forecasting analyzes sales data to predict future demand and minimize food waste.",
        icon: Package
    },
     {
        title: "Integrated Online Ordering",
        description: "A native online ordering platform to reduce third-party commission fees and own customer data.",
        icon: ShoppingCart
    },
    {
        title: "Self-Service Kiosks",
        description: "Allow customers to place and pay for orders themselves, reducing wait times and freeing up staff.",
        icon: UserPlus
    }
]

const kpis = [
    {
        title: "Food Cost %",
        value: "32%",
        description: "The cost of ingredients as a percentage of its selling price. A key profitability metric.",
        progress: 32
    },
    {
        title: "Average Check Size",
        value: "$35.70",
        description: "The average amount a customer spends per order. Key for gauging pricing and promotions.",
        progress: null
    },
     {
        title: "Table Turnover Rate",
        value: "45 mins",
        description: "The average number of times a table is occupied by new customers within a specific period.",
        progress: null
    },
     {
        title: "Order Accuracy Rate",
        value: "98.5%",
        description: "Percentage of orders prepared and delivered without errors, a key satisfaction metric.",
        progress: 98.5
    }
]

export default function FoodOutletPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-md bg-primary/10">
                        <UtensilsCrossed className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold font-headline">Food Outlet</h1>
                        <p className="text-muted-foreground">
                            Manage your restaurant, food truck, or cafe with specialized tools.
                        </p>
                    </div>
                </div>
                <Button>
                    <Soup className="mr-2 h-4 w-4" />
                    Add New Menu Item
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="relative w-full h-64 rounded-lg overflow-hidden">
                    <Image
                        src="https://picsum.photos/600/400"
                        alt="Modern restaurant interior"
                        fill
                        className="object-cover"
                        data-ai-hint="restaurant interior"
                    />
                </div>
                <div className="flex flex-col justify-center">
                    <h2 className="text-2xl font-bold">Your Digital Kitchen</h2>
                    <p className="text-muted-foreground mt-2">
                        From order to delivery, manage every aspect of your food business. Integrate front-of-house and back-of-house operations to maximize efficiency and delight your customers.
                    </p>
                    <Button variant="outline" className="mt-4 w-fit">Manage Menu</Button>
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
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>
                        A list of the most recent orders in your outlet.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Order ID</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Items</TableHead>
                                <TableHead>Total</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentOrders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell className="font-medium">{order.id}</TableCell>
                                    <TableCell>{order.customer}</TableCell>
                                    <TableCell>{order.items}</TableCell>
                                    <TableCell className="font-medium">{order.total}</TableCell>
                                    <TableCell>
                                        <Badge variant={order.status === 'Delivered' ? 'default' : order.status === 'Preparing' ? 'secondary' : 'outline'}>
                                            {order.status}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
