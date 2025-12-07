import { Navbar } from "@/components/layout/navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { ArrowUpRight, TrendingUp, AlertCircle, ShoppingBag, Users, Activity, Download } from "lucide-react";
import { useState } from "react";

// Mock Data
const trendData = [
  { day: 'Mon', social: 4000, sales: 2400 },
  { day: 'Tue', social: 3000, sales: 1398 },
  { day: 'Wed', social: 9800, sales: 2000 }, // Social Spike
  { day: 'Thu', social: 8780, sales: 3908 },
  { day: 'Fri', social: 12890, sales: 4800 }, // Sales catching up
  { day: 'Sat', social: 11390, sales: 8800 },
  { day: 'Sun', social: 14349, sales: 10300 },
];

const sentimentData = [
  { time: '10am', positive: 65, negative: 10 },
  { time: '12pm', positive: 75, negative: 8 },
  { time: '2pm', positive: 85, negative: 15 },
  { time: '4pm', positive: 90, negative: 5 },
  { time: '6pm', positive: 70, negative: 20 },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Demand Intelligence</h1>
            <p className="text-muted-foreground">Real-time signals from India & SEA markets</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline"><Download className="w-4 h-4 mr-2" /> Export Report</Button>
            <Button className="bg-primary hover:bg-primary/90">Connect Source</Button>
          </div>
        </div>

        {/* Alert Banner */}
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-8 flex items-start gap-3">
          <TrendingUp className="w-5 h-5 text-accent mt-1" />
          <div>
            <h3 className="font-bold text-accent">High Confidence Spike Detected</h3>
            <p className="text-sm text-muted-foreground">
              "Barbiecore Pink" aesthetics are trending (+450%) in Tier 2 cities (Lucknow, Jaipur) on ShareChat. Expected demand impact: +30% in 5 days.
            </p>
          </div>
          <Button size="sm" variant="secondary" className="ml-auto">View SKU Impact</Button>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="signals">Social Signals</TabsTrigger>
            <TabsTrigger value="inventory">Inventory Actions</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Predicted Revenue Risk</CardTitle>
                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-destructive">$12,450</div>
                  <p className="text-xs text-muted-foreground">
                    Due to potential stockouts in next 7 days
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Social Signal Intensity</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">Very High</div>
                  <p className="text-xs text-muted-foreground">
                    +24% vs last week average
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Micro-Trends</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">14</div>
                  <p className="text-xs text-muted-foreground">
                    3 new detected in last 24h
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="col-span-1 md:col-span-2">
                <CardHeader>
                  <CardTitle>Signal-to-Sales Correlation</CardTitle>
                  <CardDescription>Social volume (purple) leads actual sales (teal) by approx 5-7 days.</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                      <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                      />
                      <Line type="monotone" dataKey="social" stroke="hsl(var(--primary))" strokeWidth={3} dot={{r: 4}} name="Social Volume" />
                      <Line type="monotone" dataKey="sales" stroke="hsl(210, 40%, 98%)" strokeWidth={2} strokeDasharray="5 5" name="Projected Sales" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Top Regional Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { region: "North India (Tier 2)", trend: "Ethnic Fusion", growth: "+124%", platform: "Moj" },
                      { region: "Mumbai Metro", trend: "Oversized Tees", growth: "+89%", platform: "Instagram" },
                      { region: "Bangalore", trend: "Sustainable Linen", growth: "+65%", platform: "WhatsApp" },
                      { region: "Vietnam (Hanoi)", trend: "Y2K Accessories", growth: "+110%", platform: "TikTok" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-border">
                        <div>
                          <p className="font-bold text-sm">{item.trend}</p>
                          <p className="text-xs text-muted-foreground">{item.region} • {item.platform}</p>
                        </div>
                        <Badge className="bg-green-500/20 text-green-500 hover:bg-green-500/30 border-0">{item.growth}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Recommended Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                     <div className="p-4 border border-primary/30 bg-primary/5 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                           <h4 className="font-bold text-primary">Restock Alert</h4>
                           <Badge variant="outline">High Priority</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                           SKU: PNK-KURTI-004 is at risk of stockout in 3 days based on current social velocity.
                        </p>
                        <Button size="sm" className="w-full bg-primary text-white">Trigger Reorder (500 units)</Button>
                     </div>
                     <div className="p-4 border border-border bg-card rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                           <h4 className="font-bold">Markdown Suggestion</h4>
                           <Badge variant="secondary">Low Priority</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                           SKU: WNTR-JKT-09 waning in interest across all monitored channels.
                        </p>
                        <Button size="sm" variant="outline" className="w-full">View Discount Options</Button>
                     </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
