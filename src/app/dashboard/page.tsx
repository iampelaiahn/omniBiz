
'use client';
import { useSearchParams } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { businessTypes } from '@/lib/business-types';
import { Users, DollarSign, Activity } from 'lucide-react';
import { BarChart as BarChartIcon } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, ResponsiveContainer, LineChart, Line } from 'recharts';

const barChartData = [
  { month: 'January', revenue: 18600 },
  { month: 'February', revenue: 30500 },
  { month: 'March', revenue: 23700 },
  { month: 'April', revenue: 17300 },
  { month: 'May', revenue: 20900 },
  { month: 'June', revenue: 21400 },
];

const barChartConfig = {
  revenue: {
    label: 'Revenue',
    color: 'hsl(var(--primary))',
  },
};
const lineChartData = [
  { date: '2024-01', newCustomers: 400 },
  { date: '2024-02', newCustomers: 300 },
  { date: '2024-03', newCustomers: 500 },
  { date: '2024-04', newCustomers: 450 },
  { date: '2024-05', newCustomers: 600 },
  { date: '2024-06', newCustomers: 550 },
];

const lineChartConfig = {
    newCustomers: {
        label: 'New Customers',
        color: 'hsl(var(--accent))',
    }
}


export default function DashboardPage() {
    const searchParams = useSearchParams();
    const businessesParam = searchParams.get('businesses');
    const selectedBusinesses = businessesParam ? businessesParam.split(',') : [];

    const businessesToShow = businessTypes.filter(bt => selectedBusinesses.includes(bt.id));

    return (
        <div className="space-y-6">
            <h1 className="text-2xl md:text-3xl font-bold font-headline">Unified Dashboard</h1>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$45,231.89</div>
                        <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">New Customers</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+2350</div>
                        <p className="text-xs text-muted-foreground">+180.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Sales</CardTitle>
                        <BarChartIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+12,234</div>
                        <p className="text-xs text-muted-foreground">+19% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Now</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+573</div>
                        <p className="text-xs text-muted-foreground">+201 since last hour</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Sales Overview</CardTitle>
                        <CardDescription>A summary of your revenue over the last 6 months.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={barChartConfig} className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={barChartData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                                    <CartesianGrid vertical={false} />
                                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                                    <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `$${Number(value) / 1000}k`} />
                                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                                    <Bar dataKey="revenue" fill="var(--color-revenue)" radius={8} />
                                </BarChart>
                            </ResponsiveContainer>
                        </ChartContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Customer Growth</CardTitle>
                         <CardDescription>A summary of new customer acquisition over the last 6 months.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={lineChartConfig} className="h-[300px] w-full">
                          <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={lineChartData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
                                  <CartesianGrid vertical={false} />
                                  <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                                  <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                                  <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                                  <Line type="monotone" dataKey="newCustomers" stroke="var(--color-newCustomers)" strokeWidth={2} dot={{fill: "var(--color-newCustomers)", r: 4}} activeDot={{r: 6}} />
                              </LineChart>
                          </ResponsiveContainer>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>

            {businessesToShow.length > 0 && (
                <div>
                    <h2 className="text-xl md:text-2xl font-bold font-headline mb-4">Business-Specific KPIs</h2>
                    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {businessesToShow.map((business) => (
                            <Card key={business.id}>
                                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                                    <div className="p-3 rounded-md bg-accent/10"><business.icon className="w-6 h-6 text-accent" /></div>
                                    <CardTitle className="text-lg md:text-xl">{business.name}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex justify-between text-sm"><span>Key Metric 1</span><span className="font-semibold">1,234</span></div>
                                    <div className="flex justify-between text-sm"><span>Key Metric 2</span><span className="font-semibold">87%</span></div>
                                    <div className="flex justify-between text-sm"><span>Key Metric 3</span><span className="font-semibold text-foreground">+12%</span></div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
