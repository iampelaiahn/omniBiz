
'use client';

import { Truck, Package, Clock, PlusCircle, Bot, Route,FileText, BarChart2, Star, ShieldCheck, Thermometer, Users, Warehouse, ArrowRight, Award, Wrench, Smile, Banknote, Calendar, Fuel, CheckCircle, Gauge, CircleDollarSign, History } from 'lucide-react';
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
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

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
];

const expenseData = [
    { name: 'Fuel', value: 210.15, color: 'hsl(var(--primary))' },
    { name: 'Maintenance', value: 90.10, color: 'hsl(var(--accent))' },
    { name: 'Other', value: 50, color: 'hsl(var(--muted-foreground))' },
];

const recentActivity = [
    { date: '08 Sep 2025', description: 'Fuel Expense: $50.00', icon: Fuel },
    { date: '06 Sep 2025', description: 'Trip Completed: #SH-1098', icon: CheckCircle },
    { date: '02 Sep 2025', description: 'Tyre Puncture Repair: $5.00', icon: Wrench },
    { date: '29 Aug 2025', description: 'Engine Service Logged', icon: Wrench },
];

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
            </div>

            <Carousel className="w-full relative group">
                <CarouselContent>
                    <CarouselItem>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                             <div className="relative w-full h-[300px] rounded-lg overflow-hidden">
                                <Image
                                    src="https://picsum.photos/600/400?a=6"
                                    alt="Vehicle financial analysis"
                                    fill
                                    className="object-cover"
                                    data-ai-hint="financial charts"
                                />
                             </div>
                            <div className="grid grid-cols-2 gap-4">
                                <Card className="col-span-2">
                                    <CardHeader>
                                        <CardTitle className="text-base flex items-center gap-2"><CircleDollarSign className="w-5 h-5 text-primary"/> Cost Analysis</CardTitle>
                                    </CardHeader>
                                    <CardContent className="flex gap-4 items-center">
                                        <div className="w-24 h-24">
                                             <ResponsiveContainer width="100%" height="100%">
                                                <PieChart>
                                                    <Pie data={expenseData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={25} outerRadius={40} paddingAngle={2}>
                                                        {expenseData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                                    </Pie>
                                                     <Tooltip
                                                        content={({ active, payload }) => {
                                                          if (active && payload && payload.length) {
                                                            return (
                                                              <div className="bg-background p-2 border rounded-lg shadow-lg">
                                                                <p className="text-sm font-bold">{`${payload[0].name}: $${payload[0].value?.toLocaleString()}`}</p>
                                                              </div>
                                                            );
                                                          }
                                                          return null;
                                                        }}
                                                    />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-2xl font-bold">$0.25/km</p>
                                            <p className="text-xs text-muted-foreground">Cost per Kilometer</p>
                                            <p className="text-lg font-semibold mt-2">$350.25</p>
                                            <p className="text-xs text-muted-foreground">Total Expenses (This Month)</p>
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-sm flex items-center gap-2"><Gauge className="w-4 h-4" /> Operational Status</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-xl font-bold">145,890 km</p>
                                        <p className="text-xs text-muted-foreground">Current Odometer</p>
                                        <p className="text-md font-semibold mt-2">2,150 km</p>
                                        <p className="text-xs text-muted-foreground">Distance (This Month)</p>
                                        <p className="text-xs text-muted-foreground mt-2">Next Service Due: in 1,250 km</p>
                                        <Progress value={(10000-1250)/10000 * 100} className="h-2 mt-1" />
                                    </CardContent>
                                </Card>
                                 <Card>
                                    <CardHeader>
                                        <CardTitle className="text-sm flex items-center gap-2"><Calendar className="w-4 h-4" /> Upcoming Deadlines</CardTitle>
                                    </CardHeader>
                                    <CardContent className="text-xs space-y-2">
                                        <div className="flex items-center justify-between p-1 bg-muted/50 rounded-md">
                                            <span className="font-medium flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-yellow-500" /> Insurance Renewal</span>
                                            <span>in 25 days</span>
                                        </div>
                                        <div className="flex items-center justify-between p-1 bg-muted/50 rounded-md">
                                            <span className="font-medium flex items-center gap-2"><FileText className="w-4 h-4 text-yellow-500"/> Licensing Expires</span>
                                            <span>in 40 days</span>
                                        </div>
                                    </CardContent>
                                </Card>
                                 <Card className="col-span-2">
                                    <CardHeader>
                                        <CardTitle className="text-sm flex items-center gap-2"><History className="w-4 h-4" /> Recent Activity Log</CardTitle>
                                    </CardHeader>
                                    <CardContent className="text-xs space-y-2">
                                        {recentActivity.map((activity, index) => (
                                            <div key={index} className="flex items-center justify-between p-1 bg-muted/50 rounded-md">
                                                <span className="font-medium flex items-center gap-2"><activity.icon className="w-3 h-3" /> {activity.description}</span>
                                                <span>{activity.date}</span>
                                            </div>
                                        ))}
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
                    <CarouselItem>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                            <div className="relative w-full h-[300px] rounded-lg overflow-hidden">
                                <Image
                                    src="https://picsum.photos/600/400?a=3"
                                    alt="Truck driver in cabin"
                                    fill
                                    className="object-cover"
                                    data-ai-hint="truck driver"
                                />
                             </div>
                            <div className="grid grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Top Driver</CardTitle>
                                        <Award className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">John D.</div>
                                        <p className="text-xs text-muted-foreground">99.8% on-time rate</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Avg. Driver Rating</CardTitle>
                                        <Star className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">4.8/5</div>
                                        <p className="text-xs text-muted-foreground">Based on 250 reviews</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Hours Driven (Week)</CardTitle>
                                        <Clock className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">1,850</div>
                                        <p className="text-xs text-muted-foreground">Across all drivers</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Available Drivers</CardTitle>
                                        <Users className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">8</div>
                                        <p className="text-xs text-muted-foreground">Ready for dispatch</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </CarouselItem>
                    <CarouselItem>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                            <div className="relative w-full h-[300px] rounded-lg overflow-hidden">
                                <Image
                                    src="https://picsum.photos/600/400?a=4"
                                    alt="Mechanic working on a truck engine"
                                    fill
                                    className="object-cover"
                                    data-ai-hint="truck maintenance"
                                />
                             </div>
                            <div className="grid grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Vehicles Servicing</CardTitle>
                                        <Wrench className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">3</div>
                                        <p className="text-xs text-muted-foreground">Currently in maintenance</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Upcoming Service</CardTitle>
                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">5</div>
                                        <p className="text-xs text-muted-foreground">Due in next 7 days</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Avg. Vehicle Uptime</CardTitle>
                                        <Clock className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">99.5%</div>
                                        <p className="text-xs text-muted-foreground">Industry-leading reliability</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Maintenance Cost</CardTitle>
                                        <Banknote className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">$2,150</div>
                                        <p className="text-xs text-muted-foreground">This month to date</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </CarouselItem>
                     <CarouselItem>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                            <div className="relative w-full h-[300px] rounded-lg overflow-hidden">
                                <Image
                                    src="https://picsum.photos/600/400?a=5"
                                    alt="Customer signing for a delivery"
                                    fill
                                    className="object-cover"
                                    data-ai-hint="customer delivery"
                                />
                             </div>
                            <div className="grid grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Customer Rating</CardTitle>
                                        <Smile className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">4.9/5</div>
                                        <p className="text-xs text-muted-foreground">Avg. from all clients</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">New Clients</CardTitle>
                                        <Users className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">12</div>
                                        <p className="text-xs text-muted-foreground">This month</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Support Tickets</CardTitle>
                                        <FileText className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">2</div>
                                        <p className="text-xs text-muted-foreground">Open tickets</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Client Retention</CardTitle>
                                        <BarChart2 className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">92%</div>
                                        <p className="text-xs text-muted-foreground">Year-over-year</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </CarouselItem>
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
                                    src="https://picsum.photos/600/400?a=7"
                                    alt="Compliance documents and checklist"
                                    fill
                                    className="object-cover"
                                    data-ai-hint="compliance documents"
                                />
                             </div>
                            <div className="grid grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Compliance Score</CardTitle>
                                        <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">100%</div>
                                        <p className="text-xs text-muted-foreground">All regulations met</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">License Renewals</CardTitle>
                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">3</div>
                                        <p className="text-xs text-muted-foreground">Due in next 90 days</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Incident Rate</CardTitle>
                                        <BarChart2 className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">0.1%</div>
                                        <p className="text-xs text-muted-foreground">Per 1,000 shipments</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm font-medium">Safety Rating</CardTitle>
                                        <Star className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">Excellent</div>
                                        <p className="text-xs text-muted-foreground">DOT safety rating</p>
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
                <CardFooter className="justify-end">
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Shipment
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
    
    

    