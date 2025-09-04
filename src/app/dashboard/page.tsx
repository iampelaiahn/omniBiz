
'use client';

import { ArrowUpRight, Calendar as CalendarIcon, MoreHorizontal, Users, Briefcase, Smile, TrendingUp, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, CartesianGrid } from 'recharts';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const totalProfitData = [
  { name: 'Jan', profit: 2000 },
  { name: 'Feb', profit: 2500 },
  { name: 'Mar', profit: 3000 },
  { name: 'Apr', profit: 2800 },
  { name: 'May', profit: 3500 },
  { name: 'Jun', profit: 4000 },
  { name: 'Jul', profit: 4200 },
  { name: 'Aug', profit: 4500 },
  { name: 'Sep', profit: 4800 },
  { name: 'Oct', profit: 5200 },
  { name: 'Nov', profit: 5500 },
  { name: 'Dec', profit: 6000 },
];

const topClientsData = [
  { name: 'PIMMS Ltd', progress: [4, 6, 8, 5, 7], value: '$2k' },
  { name: 'Hilton Hotel', progress: [3, 5, 6, 4, 6], value: '$1.5k' },
  { name: 'HIND Construction', progress: [2, 4, 5, 3, 5], value: '$900k' },
  { name: 'Keystone Construction', progress: [1, 3, 4, 2, 4], value: '$700k' },
];

const clientsInProgress = [
    { client: 'PIMMS Ltd', matter: 'PIMMS Acquisition Company', type: 'General', billable: 'USD 320/h' },
    { client: 'Keystone Construction', matter: 'Construction Permits', type: 'General', billable: 'USD 300/h' },
    { client: 'HIND Construction', matter: 'General Consulting & Advice', type: 'General', billable: 'USD 150/h' },
    { client: 'Volga', matter: 'Insurance Consultant', type: 'General', billable: 'USD 250/h' },
    { client: 'TD Warehouse', matter: 'Consulting', type: 'General', billable: 'USD 300/h' },
];

const progressCases = [
    {
        client: 'Hilton Hotels',
        title: 'Consulting & Advice',
        consultant: 'Christopher Langford',
        status: 'Waiting Document',
        priority: 'High'
    },
    {
        client: 'Paris Client',
        title: 'Criminal Cases',
        consultant: 'Emily Johnson',
        status: 'In Progress',
        priority: 'Low'
    }
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Company Overview</h1>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Total Profit Card */}
        <Card className="lg:col-span-2 bg-gradient-to-br from-primary/20 to-card">
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <span>Total profit</span>
              <Button variant="outline" size="sm">
                <CalendarIcon className="mr-2 h-4 w-4" />
                12 Sep 2024 - 12 Oct 2024
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-4">
                <p className="text-4xl font-bold">$102,524.20</p>
                <span className="text-sm text-green-500 flex items-center">
                    <ArrowUpRight className="h-4 w-4" />
                    +20%
                </span>
            </div>
            <div className="h-[120px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={totalProfitData} margin={{ top: 30, right: 0, left: 0, bottom: 0 }}>
                  <Tooltip
                    cursor={{ fill: 'transparent' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-background p-2 border rounded-lg shadow-lg">
                            <p className="text-sm font-bold">{`$${payload[0].value}`}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <defs>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Bar dataKey="profit" fill="url(#colorProfit)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                <div className="flex items-start gap-2">
                    <div className="p-2 rounded-md bg-primary/10"><TrendingUp className="w-5 h-5 text-primary" /></div>
                    <div>
                        <p className="text-muted-foreground">Avg. monthly growing</p>
                        <p className="font-bold text-lg">3.21%</p>
                    </div>
                </div>
                 <div className="flex items-start gap-2">
                    <div className="p-2 rounded-md bg-primary/10"><Users className="w-5 h-5 text-primary" /></div>
                    <div>
                        <p className="text-muted-foreground">Increase in client numbers</p>
                        <p className="font-bold text-lg">2.20%</p>
                    </div>
                </div>
                 <div className="flex items-start gap-2">
                    <div className="p-2 rounded-md bg-primary/10"><Briefcase className="w-5 h-5 text-primary" /></div>
                    <div>
                        <p className="text-muted-foreground">Increase in success cases</p>
                        <p className="font-bold text-lg">97.5%</p>
                    </div>
                </div>
                 <div className="flex items-start gap-2">
                    <div className="p-2 rounded-md bg-primary/10"><Smile className="w-5 h-5 text-primary" /></div>
                    <div>
                        <p className="text-muted-foreground">Return client growth</p>
                        <p className="font-bold text-lg">62.1%</p>
                    </div>
                </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Clients Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <div>
                <p>Top Clients</p>
                <p className="text-sm font-normal text-muted-foreground">Top Clients by Billable Hours</p>
              </div>
              <MoreHorizontal className="text-muted-foreground" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topClientsData.map((client) => (
                <div key={client.name} className="flex items-center">
                  <span className="w-1/3 text-sm font-medium">{client.name}</span>
                  <div className="flex-1 flex items-center gap-1">
                    {client.progress.map((p, i) => (
                      <div key={i} className="h-6 flex-1 rounded-sm" style={{ backgroundColor: `hsl(var(--primary) / ${p / 10})`}}></div>
                    ))}
                  </div>
                  <span className="ml-4 text-sm font-semibold">{client.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Client in progress Card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <span>Client in progress</span>
              <MoreHorizontal className="text-muted-foreground" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>CLIENT</TableHead>
                  <TableHead>MATTER</TableHead>
                  <TableHead>TYPE</TableHead>
                  <TableHead>BILLABLE</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clientsInProgress.map((client, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{client.client}</TableCell>
                    <TableCell>{client.matter}</TableCell>
                    <TableCell>{client.type}</TableCell>
                    <TableCell className="font-semibold">{client.billable}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Progress Case Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <span>Progress Case</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">This Week</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>This Month</DropdownMenuItem>
                  <DropdownMenuItem>This Year</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {progressCases.map((pCase, i) => (
                <div key={i} className="p-4 border rounded-lg space-y-2">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-bold text-primary">{pCase.client}</p>
                            <p className="font-semibold">{pCase.title}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                <Image src="https://picsum.photos/24/24" alt="consultant" width={24} height={24} className="rounded-full" data-ai-hint="person face" />
                                <span>{pCase.consultant}</span>
                            </div>
                        </div>
                        <Badge variant={pCase.priority === 'High' ? 'destructive' : 'secondary'} className={pCase.priority === 'Low' ? "bg-green-100 text-green-800" : ""}>{pCase.priority}</Badge>
                    </div>
                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-semibold">Status:</span>
                        <span>{pCase.status}</span>
                    </div>
                </div>
            ))}
            <Button className="w-full" variant="outline">View All</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
