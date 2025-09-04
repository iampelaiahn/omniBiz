
import { Truck, Package, Clock, PlusCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const kpis = [
  { title: 'Total Shipments', value: '1,234', icon: Package },
  { title: 'On-Time Deliveries', value: '98.2%', icon: Clock },
  { title: 'Avg. Delivery Time', value: '2.5 days', icon: Clock },
  { title: 'Active Vehicles', value: '58', icon: Truck },
];

const shipments = [
  { id: 'SHP-001', origin: 'New York, NY', destination: 'Los Angeles, CA', status: 'In Transit', date: '2024-10-26' },
  { id: 'SHP-002', origin: 'Chicago, IL', destination: 'Houston, TX', status: 'Delivered', date: '2024-10-25' },
  { id: 'SHP-003', origin: 'Miami, FL', destination: 'Seattle, WA', status: 'Pending', date: '2024-10-27' },
  { id: 'SHP-004', origin: 'Denver, CO', destination: 'Boston, MA', status: 'Delivered', date: '2024-10-24' },
  { id: 'SHP-005', origin: 'San Francisco, CA', destination: 'Phoenix, AZ', status: 'In Transit', date: '2024-10-26' },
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
                            Manage your shipments, vehicles, and drivers.
                        </p>
                    </div>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Shipment
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {kpis.map((kpi, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                            <kpi.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{kpi.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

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
