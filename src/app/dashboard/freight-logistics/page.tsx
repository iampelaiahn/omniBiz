

'use client';

import { Truck, Package, Clock, PlusCircle, Bot, Route,FileText, BarChart2, Star, ShieldCheck, Thermometer, Users, Warehouse, ArrowRight, Award, Wrench, Smile, Banknote, Calendar, Fuel, CheckCircle, Gauge, CircleDollarSign, History, Utensils, SprayCan } from 'lucide-react';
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
  type CarouselApi,
} from "@/components/ui/carousel"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { type LucideIcon } from 'lucide-react';
import React from 'react';
import FeatureModal from '@/components/dashboard/feature-modal';
import AllExpensesModal from '@/components/dashboard/all-expenses-modal';
import NewShipmentModal from '@/components/dashboard/new-shipment-modal';

const shipments = [
  { id: 'SHP-001', origin: 'New York, NY', destination: 'Los Angeles, CA', status: 'In Transit', date: '2024-10-26' },
  { id: 'SHP-002', origin: 'Chicago, IL', destination: 'Houston, TX', status: 'Delivered', date: '2024-10-25' },
  { id: 'SHP-003', origin: 'Miami, FL', destination: 'Seattle, WA', status: 'Pending', date: '2-24-10-27' },
  { id: 'SHP-004', origin: 'Denver, CO', destination: 'Boston, MA', status: 'Delivered', date: '2024-10-24' },
  { id: 'SHP-005', origin: 'San Francisco, CA', destination: 'Phoenix, AZ', status: 'In Transit', date: '2024-10-26' },
];

type AdvancedTool = {
    title: string;
    description: string;
    icon: LucideIcon;
    longDescription?: string;
};


const advancedTools: AdvancedTool[] = [
    {
        title: "AI-Powered Route Optimization",
        description: "Calculates the most efficient routes by analyzing traffic, weather, and delivery windows in real-time.",
        icon: Bot,
        longDescription: "Our advanced AI algorithms analyze multiple data points including real-time traffic from Google Maps, weather forecasts, and historical delivery data to suggest the optimal route for each shipment. This not only reduces fuel costs but also improves on-time delivery rates and driver satisfaction by avoiding unnecessary delays."
    },
    {
        title: "Real-Time Shipment & IoT Tracking",
        description: "Monitor location, temperature, and humidity with integrated IoT sensors for sensitive goods.",
        icon: Thermometer,
        longDescription: "For high-value or perishable goods, our IoT integration provides peace of mind. Small, battery-powered sensors placed in your shipments stream data to your dashboard, giving you live updates on location, internal temperature, humidity levels, and even shock detection. Set custom alerts to be notified instantly if conditions go outside your desired range."
    },
     {
        title: "Automated Document Management",
        description: "Generate and manage bills of lading, customs forms, and invoices automatically to reduce errors.",
        icon: FileText,
        longDescription: "Say goodbye to manual paperwork. OmniBiz automatically generates all necessary shipping documents based on shipment data. Bills of lading, commercial invoices, and customs declarations are created in a standardized format, minimizing the risk of costly errors and delays at borders. All documents are stored digitally and are easily accessible."
    },
    {
        title: "Predictive Analytics & Risk Management",
        description: "Forecast potential delays and disruptions, allowing for proactive issue resolution.",
        icon: ShieldCheck,
        longDescription: "Our system uses machine learning to identify potential risks before they become problems. By analyzing historical data and current trends, it can predict the likelihood of delays due to weather, port congestion, or vehicle maintenance issues. This allows your team to proactively communicate with customers and reroute shipments to mitigate impact."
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

export type Activity = { icon: LucideIcon; description: string; date: string };

type Deadline = { title: string, icon: LucideIcon, dueText: string, iconColor: string };

type VehicleDataType = {
  image: { src: string; alt: string; hint: string };
  cost: { perKm: number; total: number; breakdown: { name: string; value: number; color: string }[] };
  status: { odometer: number; distance: number; serviceDue: number; serviceInterval: number };
  deadlines: Deadline[];
  activity: Activity[];
};

const vehicleData: VehicleDataType[] = [
  {
    image: { src: "https://picsum.photos/seed/1/600/400", alt: "Vehicle financial analysis", hint: "financial charts" },
    cost: { perKm: 0.25, total: 350.25, breakdown: [{ name: 'Fuel', value: 210.15, color: 'hsl(var(--primary))' }, { name: 'Maintenance', value: 90.10, color: 'hsl(var(--accent))' }, { name: 'Other', value: 50, color: 'hsl(var(--muted-foreground))' }] },
    status: { odometer: 145890, distance: 2150, serviceDue: 1250, serviceInterval: 10000 },
    deadlines: [
      { title: "Insurance Renewal", icon: ShieldCheck, dueText: "in 25 days", iconColor: "text-yellow-500" },
      { title: "Licensing Expires", icon: FileText, dueText: "in 40 days", iconColor: "text-yellow-500" }
    ],
    activity: [
      { icon: Fuel, description: "Fuel Expense: $50.00", date: "08 Sep 2025" },
      { icon: CheckCircle, description: "Trip Completed: #SH-1098", date: "06 Sep 2025" },
      { icon: Wrench, description: "Tyre Puncture Repair: $5.00", date: "02 Sep 2025" },
      { icon: Banknote, description: "Toll Fee: $12.50", date: "01 Sep 2025" },
      { icon: Wrench, description: "Engine Service Logged", date: "29 Aug 2025" }
    ]
  },
  {
    image: { src: "https://picsum.photos/seed/2/600/400", alt: "Warehouse with packages", hint: "warehouse packages" },
    cost: { perKm: 0.30, total: 420.50, breakdown: [{ name: 'Fuel', value: 250.00, color: 'hsl(var(--primary))' }, { name: 'Maintenance', value: 120.50, color: 'hsl(var(--accent))' }, { name: 'Other', value: 50, color: 'hsl(var(--muted-foreground))' }] },
    status: { odometer: 88210, distance: 1800, serviceDue: 5200, serviceInterval: 10000 },
    deadlines: [
      { title: "Tax Payment Due", icon: Banknote, dueText: "in 15 days", iconColor: "text-red-500" },
      { title: "Lease Agreement", icon: FileText, dueText: "in 60 days", iconColor: "text-yellow-500" }
    ],
    activity: [
      { icon: Fuel, description: "Fuel Expense: $70.00", date: "10 Sep 2025" },
      { icon: CheckCircle, description: "Trip Completed: #SH-1102", date: "09 Sep 2025" },
      { icon: Wrench, description: "Oil Change Service: $45.00", date: "05 Sep 2025" },
      { icon: Wrench, description: "Brake Pad Replacement: $150.00", date: "01 Sep 2025" }
    ]
  },
  {
    image: { src: "https://picsum.photos/seed/3/600/400", alt: "Truck driver in cabin", hint: "truck driver" },
    cost: { perKm: 0.22, total: 310.80, breakdown: [{ name: 'Fuel', value: 180.30, color: 'hsl(var(--primary))' }, { name: 'Maintenance', value: 80.50, color: 'hsl(var(--accent))' }, { name: 'Other', value: 50, color: 'hsl(var(--muted-foreground))' }] },
    status: { odometer: 205120, distance: 3200, serviceDue: 8800, serviceInterval: 15000 },
    deadlines: [
      { title: "Driver License", icon: Users, dueText: "in 90 days", iconColor: "text-green-500" },
      { title: "Medical Check-up", icon: ShieldCheck, dueText: "in 120 days", iconColor: "text-green-500" }
    ],
    activity: [
        { icon: Award, description: "Safety Bonus Awarded: $100.00", date: "11 Sep 2025" },
        { icon: CheckCircle, description: "Trip Completed: #SH-1105", date: "10 Sep 2025" },
        { icon: Fuel, description: "Fuel Expense: $65.00", date: "08 Sep 2025" },
        { icon: Utensils, description: "Driver Meal Allowance: $25.00", date: "08 Sep 2025" },
        { icon: Smile, description: "Positive Customer Feedback", date: "07 Sep 2025" }
    ]
  },
  {
    image: { src: "https://picsum.photos/seed/4/600/400", alt: "Mechanic working on a truck engine", hint: "truck maintenance" },
    cost: { perKm: 0.28, total: 390.00, breakdown: [{ name: 'Fuel', value: 220.00, color: 'hsl(var(--primary))' }, { name: 'Maintenance', value: 150.00, color: 'hsl(var(--accent))' }, { name: 'Other', value: 20, color: 'hsl(var(--muted-foreground))' }] },
    status: { odometer: 175300, distance: 2500, serviceDue: 500, serviceInterval: 7500 },
    deadlines: [
      { title: "Road Tax", icon: Banknote, dueText: "due in 7 days", iconColor: "text-red-500" },
      { title: "Parts Warranty", icon: Wrench, dueText: "expires in 10 days", iconColor: "text-red-500" },
      { title: "Service Plan", icon: FileText, dueText: "renews in 45 days", iconColor: "text-yellow-500" }
    ],
    activity: [
        { icon: Wrench, description: "Engine Overhaul: $1200.00", date: "12 Sep 2025" },
        { icon: Wrench, description: "Transmission Fluid Change: $150.00", date: "10 Sep 2025" },
        { icon: Fuel, description: "Fuel Expense: $40.00", date: "05 Sep 2025" },
        { icon: CheckCircle, description: "Maintenance Test Passed", date: "01 Sep 2025" }
    ]
  },
  {
    image: { src: "https://picsum.photos/seed/5/600/400", alt: "Customer signing for a delivery", hint: "customer delivery" },
    cost: { perKm: 0.26, total: 360.75, breakdown: [{ name: 'Fuel', value: 200.25, color: 'hsl(var(--primary))' }, { name: 'Maintenance', value: 100.50, color: 'hsl(var(--accent))' }, { name: 'Other', value: 60, color: 'hsl(var(--muted-foreground))' }] },
    status: { odometer: 95400, distance: 2800, serviceDue: 3200, serviceInterval: 10000 },
    deadlines: [
        { title: "Service Contract", icon: FileText, dueText: "renews in 50 days", iconColor: "text-yellow-500" },
        { title: "Feedback Survey", icon: Smile, dueText: "send by 20th", iconColor: "text-green-500" }
    ],
    activity: [
        { icon: Star, description: "5-Star Delivery Rating", date: "14 Sep 2025" },
        { icon: CheckCircle, description: "Delivery Confirmed: #CUST-056", date: "13 Sep 2025" },
        { icon: Fuel, description: "Fuel Expense: $55.00", date: "11 Sep 2025" },
        { icon: Banknote, description: "Parking Fee: $15.00", date: "11 Sep 2025" },
        { icon: CheckCircle, description: "Trip Completed: #SH-1110", date: "10 Sep 2025" }
    ]
  },
  {
    image: { src: "https://picsum.photos/seed/6/600/400", alt: "Freight truck on a highway", hint: "freight truck" },
    cost: { perKm: 0.24, total: 330.00, breakdown: [{ name: 'Fuel', value: 200.00, color: 'hsl(var(--primary))' }, { name: 'Maintenance', value: 80.00, color: 'hsl(var(--accent))' }, { name: 'Other', value: 50, color: 'hsl(var(--muted-foreground))' }] },
    status: { odometer: 120500, distance: 2200, serviceDue: 4500, serviceInterval: 10000 },
    deadlines: [
        { title: "Road Tax", icon: Banknote, dueText: "due in 5 days", iconColor: "text-red-500" },
        { title: "Fleet Inspection", icon: ShieldCheck, dueText: "in 35 days", iconColor: "text-yellow-500" }
    ],
    activity: [
        { icon: Route, description: "New Route Assigned", date: "15 Sep 2025" },
        { icon: CheckCircle, description: "Trip Completed: #SH-1112", date: "14 Sep 2025" },
        { icon: Fuel, description: "Fuel Expense: $60.00", date: "12 Sep 2025" },
        { icon: Wrench, description: "Tyre Rotation: $40.00", date: "09 Sep 2025" }
    ]
  },
  {
    image: { src: "https://picsum.photos/seed/7/600/400", alt: "Compliance documents and checklist", hint: "compliance documents" },
    cost: { perKm: 0.27, total: 375.20, breakdown: [{ name: 'Fuel', value: 215.20, color: 'hsl(var(--primary))' }, { name: 'Maintenance', value: 95.00, color: 'hsl(var(--accent))' }, { name: 'Other', value: 65.00, color: 'hsl(var(--muted-foreground))' }] },
    status: { odometer: 198600, distance: 2900, serviceDue: 7100, serviceInterval: 12000 },
    deadlines: [
        { title: "Road Tax", icon: Banknote, dueText: "due in 3 days", iconColor: "text-red-500" },
        { title: "Safety Audit", icon: ShieldCheck, dueText: "in 20 days", iconColor: "text-yellow-500" },
        { title: "Logbook Submission", icon: FileText, dueText: "due Friday", iconColor: "text-red-500" }
    ],
    activity: [
        { icon: FileText, description: "Customs Paperwork Filed", date: "16 Sep 2025" },
        { icon: CheckCircle, description: "Border Crossing Successful", date: "15 Sep 2025" },
        { icon: Fuel, description: "Fuel Expense: $75.00", date: "14 Sep 2025" },
        { icon: SprayCan, description: "Vehicle Cleaning: $25.00", date: "13 Sep 2025" },
        { icon: CheckCircle, description: "Trip Completed: #SH-1115", date: "13 Sep 2025" }
    ]
  }
];

// Function to get dynamic deadlines including service alerts
const getDynamicDeadlines = (vehicle: VehicleDataType): Deadline[] => {
    const deadlines = [...vehicle.deadlines];
    const serviceDueKm = vehicle.status.serviceDue;

    if (serviceDueKm <= 2000) {
        let iconColor = "text-yellow-500";
        if (serviceDueKm <= 1000) {
            iconColor = "text-red-500";
        }
        deadlines.unshift({
            title: "Vehicle Service",
            icon: Wrench,
            dueText: `in ${serviceDueKm.toLocaleString()} km`,
            iconColor: iconColor
        });
    }
    return deadlines;
};


export default function FreightLogisticsPage() {
    const [selectedFeature, setSelectedFeature] = React.useState<AdvancedTool | null>(null);
    const [isExpensesModalOpen, setIsExpensesModalOpen] = React.useState(false);
    const [isNewShipmentModalOpen, setIsNewShipmentModalOpen] = React.useState(false);
    const [api, setApi] = React.useState<CarouselApi>()
    const [current, setCurrent] = React.useState(0)
 
    React.useEffect(() => {
        if (!api) {
        return
        }
    
        setCurrent(api.selectedScrollSnap())
    
        const onSelect = () => {
             setCurrent(api.selectedScrollSnap())
        }
    
        api.on("select", onSelect)
    
        return () => {
            api.off("select", onSelect)
        }
    }, [api])

    const currentVehicleData = vehicleData[current];

    return (
        <>
        <FeatureModal
            feature={selectedFeature}
            open={!!selectedFeature}
            onOpenChange={(isOpen) => !isOpen && setSelectedFeature(null)}
        />
        <AllExpensesModal
            open={isExpensesModalOpen}
            onOpenChange={setIsExpensesModalOpen}
            activities={currentVehicleData.activity}
        />
        <NewShipmentModal
            open={isNewShipmentModalOpen}
            onOpenChange={setIsNewShipmentModalOpen}
        />
        <div className="space-y-6">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-md bg-primary/10">
                        <Truck className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold font-headline">Freight &amp; Logistics</h1>
                        <p className="text-muted-foreground">
                            Manage shipments, vehicles, and drivers with advanced tools and KPIs.
                        </p>
                    </div>
                </div>
            </div>

            <Carousel setApi={setApi} className="w-full relative group">
                <CarouselContent>
                    {vehicleData.map((vehicle, i) => (
                        <CarouselItem key={i}>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                                <div className="relative w-full h-full min-h-[520px] rounded-lg overflow-hidden lg:col-span-1">
                                    <Image
                                        src={vehicle.image.src}
                                        alt={vehicle.image.alt}
                                        fill
                                        className="object-cover"
                                        data-ai-hint={vehicle.image.hint}
                                    />
                                </div>
                                <div className="lg:col-span-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Card className="flex flex-col">
                                        <CardHeader>
                                            <CardTitle className="text-base flex items-center gap-2"><CircleDollarSign className="w-5 h-5 text-primary"/> Cost Analysis</CardTitle>
                                        </CardHeader>
                                        <CardContent className="flex-grow flex flex-col justify-center gap-4 items-center">
                                            <div className="w-24 h-24">
                                                 <ResponsiveContainer width="100%" height="100%">
                                                    <PieChart>
                                                        <Pie data={vehicle.cost.breakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={25} outerRadius={40} paddingAngle={2}>
                                                            {vehicle.cost.breakdown.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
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
                                            <div className="flex-1 text-center">
                                                <p className="text-2xl font-bold">${vehicle.cost.perKm.toFixed(2)}/km</p>
                                                <p className="text-xs text-muted-foreground">Cost per Kilometer</p>
                                                <p className="text-lg font-semibold mt-2">${vehicle.cost.total.toFixed(2)}</p>
                                                <p className="text-xs text-muted-foreground">Total Expenses (This Month)</p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                    <Card className="flex flex-col">
                                        <CardHeader>
                                            <CardTitle className="text-sm flex items-center gap-2"><Gauge className="w-4 h-4" /> Operational Status</CardTitle>
                                        </CardHeader>
                                        <CardContent className="flex-grow flex flex-col justify-center">
                                            <div>
                                                <p className="text-3xl font-bold">{vehicle.status.odometer.toLocaleString()} km</p>
                                                <p className="text-xs text-muted-foreground">Current Odometer</p>
                                            </div>
                                            <div className="mt-4">
                                                <p className="text-xl font-semibold">{vehicle.status.distance.toLocaleString()} km</p>
                                                <p className="text-xs text-muted-foreground">Distance (This Month)</p>
                                            </div>
                                            <div className="mt-4">
                                                <p className="text-xs text-muted-foreground">Next Service Due: in {vehicle.status.serviceDue.toLocaleString()} km</p>
                                                <Progress value={((vehicle.status.serviceInterval - vehicle.status.serviceDue) / vehicle.status.serviceInterval) * 100} className="h-2 mt-1" />
                                            </div>
                                        </CardContent>
                                    </Card>
                                     <Card>
                                        <CardHeader>
                                            <CardTitle className="text-sm flex items-center gap-2"><Calendar className="w-4 h-4" /> Upcoming Deadlines</CardTitle>
                                        </CardHeader>
                                        <CardContent className="text-sm space-y-2">
                                            {getDynamicDeadlines(vehicle).slice(0, 3).map((deadline, j) => (
                                                <div key={j} className="flex items-center justify-between p-2 bg-muted/50 rounded-md transition-colors hover:bg-muted/80">
                                                    <span className={`font-medium flex items-center gap-2`}><deadline.icon className={`w-4 h-4 ${deadline.iconColor}`} /> {deadline.title}</span>
                                                    <span>{deadline.dueText}</span>
                                                </div>
                                            ))}
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="text-sm flex items-center gap-2"><History className="w-4 h-4" /> Recent Activity</CardTitle>
                                        </CardHeader>
                                        <CardContent className="text-sm space-y-2">
                                            {vehicle.activity.slice(0, 3).map((act, k) => (
                                                <div key={k} className="flex items-start justify-between p-2 bg-muted/50 rounded-md gap-2 transition-colors hover:bg-muted/80">
                                                    <div className="font-medium flex items-center gap-2">
                                                        <act.icon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                                                        <span className="flex-1">{act.description}</span>
                                                    </div>
                                                    <span className="text-muted-foreground text-xs whitespace-nowrap">{act.date}</span>
                                                </div>
                                            ))}
                                        </CardContent>
                                         <CardFooter className="justify-end !p-2">
                                            <Button variant="outline" size="sm" onClick={() => setIsExpensesModalOpen(true)}>
                                                View All Expenses
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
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
                                    <Button variant="outline" size="sm" onClick={() => setSelectedFeature(tool)}>Learn More</Button>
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
                    <Button onClick={() => setIsNewShipmentModalOpen(true)}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Shipment
                    </Button>
                </CardFooter>
            </Card>
        </div>
        </>
    );
}
