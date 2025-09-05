
'use client';

import { HeartPulse, PlusCircle, AlertTriangle, Syringe, Users, TrendingUp, DollarSign, BarChart, ArrowRight, Bot, BookOpen, GitCompareArrows, LineChart } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import Image from 'next/image';

const animalRecords = [
  { id: 'Z001', earTag: 'A001', species: 'Cattle', breed: 'Mashona', sex: 'Female', status: 'Active', age: '3 years' },
  { id: 'Z002', earTag: 'A002', species: 'Cattle', breed: 'Brahman', sex: 'Male', status: 'For Sale', age: '4 years' },
  { id: 'G015', earTag: 'B003', species: 'Goat', breed: 'Boer', sex: 'Female', status: 'Active', age: '2 years' },
  { id: 'Z004', earTag: 'A004', species: 'Cattle', breed: 'Mashona', sex: 'Female', status: 'Sold', age: '5 years' },
  { id: 'G016', earTag: 'B004', species: 'Goat', breed: 'Kalahari Red', sex: 'Male', status: 'Active', age: '1.5 years' },
];

const advancedTools = [
    {
        title: "Animal Records Management",
        description: "A unique, detailed profile for every animal, creating a complete and easily searchable 'Digital Herd Book'.",
        icon: BookOpen
    },
    {
        title: "Breeding Management",
        description: "Track and optimize breeding programs with progeny tracking and inbreeding alerts to improve genetics.",
        icon: GitCompareArrows
    },
     {
        title: "Health & Medical Records",
        description: "Log all treatments and set vaccination schedules with reminders to maintain a healthy herd.",
        icon: Syringe
    },
    {
        title: "Performance & Genetics Tracking",
        description: "Monitor key metrics like Weaning Weight and Average Daily Gain to select the best animals for breeding.",
        icon: LineChart
    }
]

const kpis = [
    {
        title: "Herd Growth Rate",
        value: "12%",
        description: "The net percentage increase in herd size over the last 12 months.",
        progress: 12
    },
    {
        title: "Reproductive Efficiency",
        value: "88%",
        description: "Percentage of breeding-age females that successfully gave birth this season.",
        progress: 88
    },
     {
        title: "Average Daily Gain (ADG)",
        value: "1.2 kg",
        description: "Average weight gained per animal per day. A key indicator of feed efficiency.",
        progress: null
    },
     {
        title: "Cost per Head",
        value: "$250.75",
        description: "The total cost (feed, medical) divided by the number of animals.",
        progress: null
    }
];

const alerts = [
    { title: "5 Animals Due for Vaccination", severity: "medium", icon: Syringe },
    { title: "Low Stock: Tick Grease", severity: "high", icon: AlertTriangle },
    { title: "Inbreeding risk detected for Dam #Z012", severity: "high", icon: AlertTriangle },
    { title: "3 Heifers ready for breeding", severity: "low", icon: GitCompareArrows },
];


export default function LivestockManagementPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-md bg-primary/10">
                        <HeartPulse className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold font-headline">Livestock Management</h1>
                        <p className="text-muted-foreground">
                            Manage breeding, health tracking, and sales for your livestock business.
                        </p>
                    </div>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Animal
                </Button>
            </div>
            
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Animals</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">152</div>
                        <p className="text-xs text-muted-foreground">+5 from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Herd Health Score</CardTitle>
                        <HeartPulse className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">98%</div>
                        <p className="text-xs text-muted-foreground">Overall wellness of the herd</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">For Sale</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">15</div>
                         <p className="text-xs text-muted-foreground">+3 added this week</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Estimated Herd Value</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$125,800</div>
                         <p className="text-xs text-muted-foreground">Based on current market prices</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Tabs defaultValue="kpis">
                        <TabsList className="grid w-full grid-cols-2 max-w-lg">
                            <TabsTrigger value="kpis">Key Performance Indicators</TabsTrigger>
                            <TabsTrigger value="tools">Advanced Tools</TabsTrigger>
                        </TabsList>
                        <TabsContent value="kpis">
                             <div className="grid gap-4 md:grid-cols-2 mt-4">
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
                            <div className="grid gap-4 md:grid-cols-2 mt-4">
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
                </div>
                 <Card>
                    <CardHeader>
                        <CardTitle>Actionable Alerts</CardTitle>
                        <CardDescription>Urgent tasks and warnings for your attention.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {alerts.map((alert, index) => {
                            let badgeVariant: "default" | "secondary" | "destructive" = "secondary";
                            if (alert.severity === 'high') badgeVariant = 'destructive';
                            if (alert.severity === 'medium') badgeVariant = 'default';

                            return (
                                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                                    <div className={`p-2 rounded-full ${alert.severity === 'high' ? 'bg-destructive/10' : 'bg-primary/10'}`}>
                                      <alert.icon className={`w-5 h-5 ${alert.severity === 'high' ? 'text-destructive' : 'text-primary'}`} />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">{alert.title}</p>
                                        <Badge variant={badgeVariant} className="mt-1 capitalize">{alert.severity} priority</Badge>
                                    </div>
                                </div>
                            )
                        })}
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Animal Records</CardTitle>
                    <CardDescription>
                        A searchable log of all animals in your herd.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>System ID</TableHead>
                                <TableHead>Ear Tag</TableHead>
                                <TableHead>Species</TableHead>
                                <TableHead>Breed</TableHead>
                                <TableHead>Sex</TableHead>
                                <TableHead>Age</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {animalRecords.map((animal) => (
                                <TableRow key={animal.id}>
                                    <TableCell className="font-medium">{animal.id}</TableCell>
                                    <TableCell>{animal.earTag}</TableCell>
                                    <TableCell>{animal.species}</TableCell>
                                    <TableCell>{animal.breed}</TableCell>
                                    <TableCell>{animal.sex}</TableCell>
                                    <TableCell>{animal.age}</TableCell>
                                    <TableCell>
                                        <Badge variant={animal.status === 'Active' ? 'default' : animal.status === 'For Sale' ? 'secondary' : 'outline'}>
                                            {animal.status}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
                 <CardFooter className="justify-end">
                    <Button variant="outline">View All Animals <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </CardFooter>
            </Card>
        </div>
    );
}
