
'use client';

import { ArrowUpRight, DollarSign, Users, CreditCard, Activity, Calendar as CalendarIcon, Download, TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  AreaChart,
  Area,
} from 'recharts';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';


const salesData = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 5000 },
    { name: 'Apr', revenue: 4500 },
    { name: 'May', revenue: 6000 },
    { name: 'Jun', revenue: 5500 },
];

const customerData = [
  { month: '2024-01', customers: 200 },
  { month: '2024-02', customers: 250 },
  { month: '2024-03', customers: 300 },
  { month: '2024-04', customers: 350 },
  { month: '2024-05', customers: 400 },
  { month: '2024-06', customers: 600 },
];

const recentSales = [
    { name: 'Olivia Martin', email: 'olivia.martin@email.com', amount: '+$1,999.00', avatar: 'https://picsum.photos/40/40?a=1' },
    { name: 'Jackson Lee', email: 'jackson.lee@email.com', amount: '+$39.00', avatar: 'https://picsum.photos/40/40?a=2' },
    { name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', amount: '+$299.00', avatar: 'https://picsum.photos/40/40?a=3' },
    { name: 'William Kim', email: 'will@email.com', amount: '+$99.00', avatar: 'https://picsum.photos/40/40?a=4' },
    { name: 'Sofia Davis', email: 'sofia.davis@email.com', amount: '+$39.00', avatar: 'https://picsum.photos/40/40?a=5' },
];

const kpiData = [
  {
    title: "Avg monthly growing",
    value: "3.21%",
    icon: TrendingUp,
  },
  {
    title: "Increase in client numbers",
    value: "2.20%",
    icon: Users,
  },
  {
    title: "Increase in success cases",
    value: "97.5%",
    icon: Activity,
  },
  {
    title: "Return client growth",
    value: "62.1%",
    icon: CreditCard,
  },
];

const profitData = [
    { name: 'Jan', profit: 1500 },
    { name: 'Feb', profit: 2800 },
    { name: 'Mar', profit: 2200 },
    { name: 'Apr', profit: 4000 },
    { name: 'May', profit: 3800 },
    { name: 'Jun', profit: 5500 },
    { name: 'Jul', profit: 4800 },
    { name: 'Aug', profit: 6200 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Unified Dashboard</h1>
         <div className="flex items-center gap-4">
            <Button>
                <Download className="mr-2 h-4 w-4" />
                Download Report
            </Button>
        </div>
      </div>

       <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                    <CardTitle className="text-lg font-medium text-primary">Total Profit</CardTitle>
                    <Button variant="outline" size="sm" className="mt-2 text-sm h-8">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        12 September 2024 - 12 October 2024
                    </Button>
                </div>
                 <Button variant="ghost" size="icon">
                    <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
                </Button>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                    <div>
                        <p className="text-5xl font-bold text-primary">$102,524.20</p>
                        <div className="flex items-center gap-2 mt-2">
                            <span className="flex items-center gap-1 text-sm text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                                <TrendingUp className="w-4 h-4"/>
                                +20%
                            </span>
                        </div>
                    </div>
                    <div className="h-40 -mb-4 -mr-6">
                         <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={profitData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <Tooltip
                                    cursor={false}
                                    content={({ active, payload }) => {
                                      if (active && payload && payload.length) {
                                        return (
                                          <div className="bg-background p-2 border rounded-lg shadow-lg">
                                            <p className="text-sm font-bold">{`$${payload[0].value?.toLocaleString()}`}</p>
                                          </div>
                                        );
                                      }
                                      return null;
                                    }}
                                />
                                <Area type="monotone" dataKey="profit" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorProfit)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-8">
                {kpiData.map((kpi, index) => (
                    <Card key={index} className="bg-card/60 backdrop-blur-sm border-border/50">
                    <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                            <div className="flex flex-col space-y-1">
                                <p className="text-xs text-muted-foreground uppercase tracking-wider">{kpi.title}</p>
                                <p className="text-3xl font-bold">{kpi.value}</p>
                            </div>
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <kpi.icon className="w-5 h-5 text-primary" />
                            </div>
                        </div>
                    </CardContent>
                    </Card>
                ))}
                </div>
          </CardContent>
        </Card>

      <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Sales Overview</CardTitle>
            <CardDescription>A summary of your revenue over the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
                <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`}/>
                    <Tooltip
                        cursor={{ fill: 'hsl(var(--muted))' }}
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-background p-2 border rounded-lg shadow-lg">
                                <p className="text-sm font-bold">{`$${payload[0].value?.toLocaleString()}`}</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                    />
                    <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Customer Growth</CardTitle>
            <CardDescription>A summary of new customer acquisition over the last 6 months.</CardDescription>
          </CardHeader>
           <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={customerData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => value.substring(5)}/>
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                    cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: "3 3" }}
                     content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-background p-2 border rounded-lg shadow-lg">
                            <p className="text-sm font-bold">{`${payload[0].value} new customers`}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                 />
                <Line type="monotone" dataKey="customers" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 8, fill: 'hsl(var(--primary))' }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Recent Sales</CardTitle>
          <CardDescription>
            You made 265 sales this month.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {recentSales.map((sale, index) => (
                    <TableRow key={index}>
                        <TableCell>
                            <div className="flex items-center gap-4">
                                <Avatar className="h-9 w-9">
                                    <AvatarImage src={sale.avatar} alt="Avatar" />
                                    <AvatarFallback>{sale.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="font-medium">{sale.name}</div>
                                    <div className="text-sm text-muted-foreground">{sale.email}</div>
                                </div>
                            </div>
                        </TableCell>
                        <TableCell className="text-right font-medium">{sale.amount}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>

    </div>
  );
}


    