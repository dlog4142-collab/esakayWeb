import { useState } from "react";
import {
  Users,
  UserRound,
  CarFront,
  CalendarCheck,
  Wallet,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  XCircle,
  CreditCard,
  Clock,
  Activity,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";

// ==============================
// Dummy Analytics Data
// ==============================

const stats = [
  {
    title: "Total Users",
    value: "1,284",
    change: "+12.5%",
    positive: true,
    description: "Compared to last month",
    icon: Users,
  },
  {
    title: "Total Passengers",
    value: "942",
    change: "+14.3%",
    positive: true,
    description: "Compared to last month",
    icon: UserRound,
  },
  {
    title: "Total Drivers",
    value: "342",
    change: "+8.2%",
    positive: true,
    description: "Compared to last month",
    icon: CarFront,
  },
  {
    title: "Total Bookings",
    value: "3,846",
    change: "+18.6%",
    positive: true,
    description: "Compared to last month",
    icon: CalendarCheck,
  },
  {
    title: "Completed Bookings",
    value: "2,840",
    change: "+10.4%",
    positive: true,
    description: "Compared to last month",
    icon: CheckCircle2,
  },
  {
    title: "Total Revenue",
    value: "₱428,500",
    change: "+16.8%",
    positive: true,
    description: "Compared to last month",
    icon: Wallet,
  },
];

const bookingTrends = [
  { month: "Jul", bookings: 420, completed: 340 },
  { month: "Aug", bookings: 580, completed: 460 },
  { month: "Sep", bookings: 650, completed: 510 },
  { month: "Oct", bookings: 590, completed: 480 },
  { month: "Nov", bookings: 760, completed: 610 },
  { month: "Dec", bookings: 846, completed: 690 },
];

const revenueTrends = [
  { month: "Jul", revenue: 62000 },
  { month: "Aug", revenue: 74000 },
  { month: "Sep", revenue: 81000 },
  { month: "Oct", revenue: 68000 },
  { month: "Nov", revenue: 92000 },
  { month: "Dec", revenue: 51500 },
];

const userGrowth = [
  { month: "Jul", passengers: 520, drivers: 180 },
  { month: "Aug", passengers: 590, drivers: 210 },
  { month: "Sep", passengers: 680, drivers: 240 },
  { month: "Oct", passengers: 750, drivers: 270 },
  { month: "Nov", passengers: 850, drivers: 310 },
  { month: "Dec", passengers: 942, drivers: 342 },
];

const driverVerification = [
  { label: "Verified", value: 245 },
  { label: "Pending", value: 72 },
  { label: "Rejected", value: 25 },
];

const driverAvailability = [
  { label: "Online", value: 124 },
  { label: "Offline", value: 180 },
  { label: "Busy", value: 38 },
];

// ==============================
// Chart Configurations
// ==============================

const bookingConfig = {
  bookings: {
    label: "Total Bookings",
    color: "var(--chart-1)",
  },
  completed: {
    label: "Completed",
    color: "var(--chart-2)",
  },
};

const revenueConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-1)",
  },
};

const growthConfig = {
  passengers: {
    label: "Passengers",
    color: "var(--chart-1)",
  },
  drivers: {
    label: "Drivers",
    color: "var(--chart-2)",
  },
};

// ==============================
// Helpers
// ==============================

const currency = (value) =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(value);

// ==============================
// Reusable Components
// ==============================

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">
            {stat.title}
          </p>

          <div className="rounded-lg bg-muted p-2">
            <Icon className="size-4 text-muted-foreground" />
          </div>
        </div>

        <div className="mt-3">
          <h3 className="text-2xl font-bold tracking-tight">{stat.value}</h3>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className={
              stat.positive
                ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950 dark:text-green-400"
                : "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-400"
            }
          >
            {stat.positive ? (
              <TrendingUp className="mr-1 size-3" />
            ) : (
              <TrendingDown className="mr-1 size-3" />
            )}
            {stat.change}
          </Badge>

          <span className="text-xs text-muted-foreground">
            {stat.description}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

function SectionTitle({ title, description }) {
  return (
    <div className="space-y-1">
      <h3 className="text-lg font-medium tracking-tight">{title}</h3>

      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

// ==============================
// Analytics Page
// ==============================

export default function Analytics() {
  const [period, setPeriod] = useState("30days");

  return (
    <div className="flex-1 space-y-5 mt-5 md:px-4">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h3 className="text-3xl font-semibold tracking-tight">Analytics</h3>
        </div>

        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="7days">Last 7 days</SelectItem>
            <SelectItem value="30days">Last 30 days</SelectItem>
            <SelectItem value="90days">Last 90 days</SelectItem>
            <SelectItem value="year">This year</SelectItem>
            <SelectItem value="all">All time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* System Overview */}
      <section className="space-y-4 mt-10">
        <SectionTitle
          title="System Overview"
          description="A summary of the information registered in your system."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => (
            <StatCard key={stat.title} stat={stat} />
          ))}
        </div>
      </section>

      {/* Performance Analytics */}
      <section className="space-y-4">
        <SectionTitle
          title="Performance Analytics"
          description="Track booking activity and revenue generated over time."
        />

        <div className="grid gap-4 xl:grid-cols-2">
          {/* Booking Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Booking Trends</CardTitle>
              <CardDescription>
                Total bookings compared to completed bookings.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <ChartContainer
                config={bookingConfig}
                className="h-[280px] w-full"
              >
                <BarChart data={bookingTrends}>
                  <CartesianGrid vertical={false} />

                  <XAxis dataKey="month" tickLine={false} axisLine={false} />

                  <YAxis tickLine={false} axisLine={false} width={40} />

                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent />}
                  />

                  <ChartLegend content={<ChartLegendContent />} />

                  <Bar
                    dataKey="bookings"
                    fill="var(--color-bookings)"
                    radius={[4, 4, 0, 0]}
                  />

                  <Bar
                    dataKey="completed"
                    fill="var(--color-completed)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Revenue Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
              <CardDescription>
                Revenue generated from successful payments.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <ChartContainer
                config={revenueConfig}
                className="h-[280px] w-full"
              >
                <AreaChart data={revenueTrends}>
                  <defs>
                    <linearGradient
                      id="revenueGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="var(--color-revenue)"
                        stopOpacity={0.3}
                      />

                      <stop
                        offset="95%"
                        stopColor="var(--color-revenue)"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid vertical={false} />

                  <XAxis dataKey="month" tickLine={false} axisLine={false} />

                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `₱${value / 1000}k`}
                    width={55}
                  />

                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        formatter={(value) => currency(value)}
                      />
                    }
                  />

                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-revenue)"
                    strokeWidth={2}
                    fill="url(#revenueGradient)"
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* User Growth */}
      <section className="space-y-4">
        <SectionTitle
          title="User Growth"
          description="Monitor passenger and driver registrations."
        />

        <Card>
          <CardHeader>
            <CardTitle>Registration Trends</CardTitle>
            <CardDescription>
              Passenger and driver account growth over time.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <ChartContainer config={growthConfig} className="h-[280px] w-full">
              <LineChart data={userGrowth}>
                <CartesianGrid vertical={false} />

                <XAxis dataKey="month" tickLine={false} axisLine={false} />

                <YAxis tickLine={false} axisLine={false} width={40} />

                <ChartTooltip content={<ChartTooltipContent />} />

                <ChartLegend content={<ChartLegendContent />} />

                <Line
                  type="monotone"
                  dataKey="passengers"
                  stroke="var(--color-passengers)"
                  strokeWidth={2}
                  dot={false}
                />

                <Line
                  type="monotone"
                  dataKey="drivers"
                  stroke="var(--color-drivers)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </section>

      {/* Driver Analytics */}
      <section className="space-y-4">
        <SectionTitle
          title="Driver Analytics"
          description="Monitor driver verification and availability."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {/* Driver Verification */}
          <Card>
            <CardHeader>
              <CardTitle>Driver Verification</CardTitle>
              <CardDescription>
                Verification status of registered drivers.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {driverVerification.map((item) => {
                const percentage = (item.value / 342) * 100;

                return (
                  <div key={item.label} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{item.label}</span>

                      <span className=" text-xs font-semibold">
                        {item.value} ({percentage.toFixed(1)}%)
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-muted-foreground/60"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Driver Availability */}
          <Card>
            <CardHeader>
              <CardTitle>Driver Availability</CardTitle>
              <CardDescription>
                Current availability of registered drivers.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              {driverAvailability.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-lg border p-2"
                >
                  <div className="flex items-center gap-3 ">
                    <Activity className="size-5 text-muted-foreground" />

                    <span className="font-medium">{item.label}</span>
                  </div>

                  <span className="text-sm font-semibold ">{item.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Payment Summary */}
      <section className="space-y-4">
        <SectionTitle
          title="Payment Summary"
          description="Overview of payment transactions and their statuses."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Paid */}
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-muted p-3">
                <CheckCircle2 className="size-5 text-muted-foreground" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Paid</p>

                <h3 className="text-2xl font-semibold">850</h3>
              </div>
            </CardContent>
          </Card>

          {/* Pending */}
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-muted p-3">
                <Clock className="size-5 text-muted-foreground" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Pending</p>

                <h3 className="text-2xl font-semibold">100</h3>
              </div>
            </CardContent>
          </Card>

          {/* Failed */}
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-muted p-3">
                <XCircle className="size-5 text-muted-foreground" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Failed</p>

                <h3 className="text-2xl font-semibold">30</h3>
              </div>
            </CardContent>
          </Card>

          {/* Refunded */}
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-muted p-3">
                <CreditCard className="size-5 text-muted-foreground" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Refunded</p>

                <h3 className="text-2xl font-semibold">20</h3>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <p className="text-center text-xs text-muted-foreground">
        Analytics dashboard displaying sample data for demonstration purposes.
      </p>
    </div>
  );
}
