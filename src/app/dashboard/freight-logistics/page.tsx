
import { Truck, Package, Clock, PlusCircle, Bot, Route,FileText, BarChart2, Star, ShieldCheck, Thermometer, Users, Warehouse, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const shipments = [
  { id: 'SHP-001', origin: 'New York, NY', destination: 'Los Angeles, CA', status: 'In Transit', date: '2024-10-26' },
  { id: 'SHP-002', origin: 'Chicago, IL', destination: 'Houston, TX', status: 'Delivered', date: '2024-10-25' },
  { id: 'SHP-003', origin: 'Miami, FL', destination: 'Seattle, WA', status: 'Pending', date: '2024-10-27' },
  { id: 'SHP-004', origin: 'Denver, CO', destination: 'Boston, MA', status: 'Delivered', date: '2024-10-24' },
  { id: 'SHP-005', origin: 'San Francisco, CA', destination: 'Phoenix, AZ', status: 'In Transit', date: '2024-10-26' },
];

const advancedTools = [
    {
        title: "AI-Powered Route Optimization",
        description: "Calculates the most efficient routes by analyzing traffic, weather, and delivery windows in real-time.",
        icon: Bot
    },
    {
        title: "Real-Time Shipment & IoT Tracking",
        description: "Monitor location, temperature, and humidity with integrated IoT sensors for sensitive goods.",
        icon: Thermometer
    },
     {
        title: "Automated Document Management",
        description: "Generate and manage bills of lading, customs forms, and invoices automatically to reduce errors.",
        icon: FileText
    },
    {
        title: "Predictive Analytics & Risk Management",
        description: "Forecast potential delays and disruptions, allowing for proactive issue resolution.",
        icon: ShieldCheck
    }
]

const kpis = [
    {
        title: "On-Time Delivery Rate",
        value: "98.2%",
        description: "A key indicator of reliability and customer satisfaction.",
        progress: 98.2
    },
    {
        title: "Freight Cost per Mile",
        value: "$1.75",
        description: "The fundamental metric for measuring transportation costs.",
        progress: null
    },
     {
        title: "Capacity Utilization",
        value: "85%",
        description: "Measures how efficiently you are using your available vehicle space.",
        progress: 85
    },
     {
        title: "Perfect Order Rate",
        value: "96.5%",
        description: "Orders delivered on-time, in-full, without damage, and with correct documentation.",
        progress: 96.5
    }
]

export default function FreightLogisticsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-md bg-primary/10">
                        <Truck className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold font-headline">Freight & Logistics</h1>
                        <p className="text-muted-foreground">
                            Manage shipments, vehicles, and drivers with advanced tools and KPIs.
                        </p>
                    </div>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Shipment
                </Button>
            </div>

            <Carousel className="w-full relative group">
                <CarouselContent>
                    <CarouselItem>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                            <div className="relative w-full h-[300px] rounded-lg overflow-hidden">
                                <Image
                                    src="https://picsum.photos/600/400"
                                    alt="Freight truck on a highway"
                                    fill
                                    className="object-cover"
                                    data-ai-hint="freight truck"
                                />
                             </div>
                            <div className="grid grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Total Shipments</CardTitle>
                                        <Package className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">1,254</div>
                                        <p className="text-xs text-muted-foreground">+12% from last month</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Vehicles In-Transit</CardTitle>
                                        <Truck className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">32</div>
                                        <p className="text-xs text-muted-foreground">28 active, 4 idle</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Average Delivery Time</CardTitle>
                                        <Clock className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">2.5 days</div>
                                        <p className="text-xs text-muted-foreground">-5% from last month</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Active Drivers</CardTitle>
                                        <Users className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">45</div>
                                        <p className="text-xs text-muted-foreground">3 new drivers this month</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </CarouselItem>
                    <CarouselItem>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                             <div className="relative w-full h-[300px] rounded-lg overflow-hidden">
                                <Image
                                    src="https://picsum.photos/600/400?a=2"
                                    alt="Warehouse with packages"
                                    fill
                                    className="object-cover"
                                    data-ai-hint="warehouse packages"
                                />
                             </div>
                            <div className="grid grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Total Inventory</CardTitle>
                                        <Warehouse className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">12,500</div>
                                        <p className="text-xs text-muted-foreground">units across 3 warehouses</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Inbound Shipments</CardTitle>
                                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">120</div>
                                        <p className="text-xs text-muted-foreground">scheduled for today</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Outbound Shipments</CardTitle>
                                        <Truck className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">85</div>
                                        <p className="text-xs text-muted-foreground">dispatched today</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Storage Capacity</CardTitle>
                                        <BarChart2 className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">92%</div>
                                        <p className="text-xs text-muted-foreground">utilization rate</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity" />
                <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Carousel>

            <Tabs defaultValue="kpis">
                <TabsList className="grid w-full grid-cols-2 max-w-lg">
                    <TabsTrigger value="kpis">Key Performance Indicators</TabsTrigger>
                    <TabsTrigger value="tools">Advanced Tools</TabsTrigger>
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
                        {advancedTools.map((tool, index) => (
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
                                    <Button variant="outline" size="sm">Learn More</Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Shipments</CardTitle>
                    <CardDescription>
                        A list of the most recent shipments.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Shipment ID</TableHead>
                                <TableHead>Origin</TableHead>
                                <TableHead>Destination</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {shipments.map((shipment) => (
                                <TableRow key={shipment.id}>
                                    <TableCell className="font-medium">{shipment.id}</TableCell>
                                    <TableCell>{shipment.origin}</TableCell>
                                    <TableCell>{shipment.destination}</TableCell>
                                    <TableCell>
                                        <Badge variant={shipment.status === 'Delivered' ? 'default' : shipment.status === 'In Transit' ? 'secondary' : 'outline'}>
                                            {shipment.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{shipment.date}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
