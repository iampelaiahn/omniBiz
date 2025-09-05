
import { Briefcase, PlusCircle, TrendingUp, Clock, FileCheck, DollarSign, Timer, Users, HardHat, Link as LinkIcon, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

const projects = [
  { id: 'PROJ-001', name: 'Website Redesign', client: 'Innovate Corp', status: 'In-Progress', budget: '$15,000' },
  { id: 'PROJ-002', name: 'SEO Audit', client: 'Quantum Solutions', status: 'Completed', budget: '$5,000' },
  { id: 'PROJ-003', name: 'Social Media Campaign', client: 'Apex Retail', status: 'Booked', budget: '$7,500' },
  { id: 'PROJ-004', name: 'Brand Identity', client: 'Starlight Studios', status: 'Invoiced', budget: '$10,000' },
  { id: 'PROJ-005', name: 'Mobile App Consulting', client: 'NextGen Apps', status: 'Lead/Quote', budget: '$20,000' },
];

const advancedFeatures = [
    {
        title: "Integrated Time Tracking",
        description: "A simple start/stop timer linked to projects and tasks. Automatically compile billable hours for invoicing.",
        icon: Timer
    },
    {
        title: "Client Portal",
        description: "A secure, branded portal for clients to view progress, approve quotes, and pay invoices.",
        icon: Users
    },
     {
        title: "Task Management & Collaboration",
        description: "Break down complex projects into tasks, assign them to team members, and set deadlines.",
        icon: HardHat
    },
    {
        title: "Recurring Billing & Retainers",
        description: "Automate invoicing for clients on monthly or annual retainers to ensure consistent cash flow.",
        icon: LinkIcon
    }
];

const kpis = [
    {
        title: "Billable Utilization Rate",
        value: "82%",
        description: "The percentage of an employee's total logged hours that are billable. A key efficiency metric.",
        progress: 82
    },
    {
        title: "Quote Conversion Rate",
        value: "45%",
        description: "The percentage of sent quotes that are approved and converted into active projects.",
        progress: 45
    },
     {
        title: "Average Project Value",
        value: "$11,500",
        description: "The average invoiced amount across all completed projects.",
        progress: null
    },
     {
        title: "Project Profitability",
        value: "35%",
        description: "The average profit margin across all projects, considering all costs.",
        progress: 35
    }
];

export default function ServiceProviderPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-md bg-primary/10">
                        <Briefcase className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold font-headline">Service Provider</h1>
                        <p className="text-muted-foreground">
                            Manage clients, projects, and billing for your service-based business.
                        </p>
                    </div>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Project
                </Button>
            </div>
            
            <Tabs defaultValue="projects">
                <TabsList className="grid w-full grid-cols-2 max-w-lg">
                    <TabsTrigger value="projects">Projects</TabsTrigger>
                    <TabsTrigger value="kpis">Performance</TabsTrigger>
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
                <TabsContent value="projects">
                     <Card className="mt-4">
                        <CardHeader>
                            <CardTitle>Project Pipeline</CardTitle>
                            <CardDescription>A list of all current and potential projects.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Project ID</TableHead>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Client</TableHead>
                                        <TableHead>Budget</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {projects.map((project) => (
                                        <TableRow key={project.id}>
                                            <TableCell className="font-medium">{project.id}</TableCell>
                                            <TableCell>{project.name}</TableCell>
                                            <TableCell>{project.client}</TableCell>
                                            <TableCell className="font-medium">{project.budget}</TableCell>
                                            <TableCell>
                                                <Badge variant={project.status === 'Completed' ? 'default' : project.status === 'In-Progress' ? 'secondary' : 'outline'}>
                                                    {project.status}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                         <CardFooter className="justify-end">
                            <Button variant="outline">View All Projects <ArrowRight className="ml-2 h-4 w-4" /></Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
            </Tabs>
            
            <Card>
                <CardHeader>
                    <CardTitle>Advanced Features</CardTitle>
                    <CardDescription>Tools to scale your service business and improve efficiency.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
                </CardContent>
            </Card>
        </div>
    );
}
