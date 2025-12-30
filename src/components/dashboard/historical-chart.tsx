'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import type { HistoricalDataPoint } from "@/lib/types";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Legend, ResponsiveContainer } from "recharts";

interface HistoricalChartProps {
  data: HistoricalDataPoint[];
}

const chartConfig = {
  gold: {
    label: "Gold",
    color: "hsl(var(--chart-1))",
  },
  silver: {
    label: "Silver",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function HistoricalChart({ data }: HistoricalChartProps) {
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Historical Prices (Last 30 Days)</CardTitle>
        <CardDescription>Price trend for Gold and Silver in INR/ounce.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
          <AreaChart data={data} margin={{ left: 12, right: 12, top: 12, bottom: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 6)}
            />
            <YAxis
              yAxisId="left"
              orientation="left"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `₹${value}`}
              domain={['dataMin - 10000', 'dataMax + 10000']}
            />
             <YAxis
              yAxisId="right"
              orientation="right"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `₹${value}`}
              domain={['dataMin - 500', 'dataMax + 500']}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
            <defs>
              <linearGradient id="fillGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-gold)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-gold)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillSilver" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-silver)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-silver)" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <Area
              dataKey="gold"
              type="natural"
              fill="url(#fillGold)"
              stroke="var(--color-gold)"
              stackId="a"
              yAxisId="left"
            />
            <Area
              dataKey="silver"
              type="natural"
              fill="url(#fillSilver)"
              stroke="var(--color-silver)"
              stackId="b"
              yAxisId="right"
            />
             <Legend />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
