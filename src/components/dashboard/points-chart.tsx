'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';

const chartConfig = {
  points: {
    label: 'Points',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function PointsChart() {
  // Mock data for now, will be replaced with real data
  const pointHistory = [
    { date: '2023-11-01', points: 1500 },
    { date: '2023-11-08', points: 1650 },
    { date: '2023-11-15', points: 1800 },
    { date: '2023-11-22', points: 2050 },
    { date: '2023-11-29', points: 2200 },
    { date: '2023-12-06', points: 2350 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Points Over Time</CardTitle>
        <CardDescription>
          Your point accumulation over the last few weeks.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <AreaChart
            data={pointHistory}
            margin={{
              left: 12,
              right: 12,
              top: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            />
             <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={30}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              dataKey="points"
              type="natural"
              fill="var(--color-points)"
              fillOpacity={0.4}
              stroke="var(--color-points)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
