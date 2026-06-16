import React from 'react';
import {
  ResponsiveContainer,
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Area,
  ComposedChart,
} from 'recharts';
import { cn } from '../../utils';
import Card, { CardHeader, CardTitle, CardDescription } from '../ui/Card';

export interface ChartDataPoint {
  name: string;
  [key: string]: string | number;
}

interface LineChartSeries {
  key: string;
  name: string;
  color?: string;
  type?: 'line' | 'area';
  strokeWidth?: number;
}

interface LineChartProps {
  data: ChartDataPoint[];
  series: LineChartSeries[];
  title?: string;
  description?: string;
  xAxisKey?: string;
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  smooth?: boolean;
  className?: string;
  cardClassName?: string;
}

const defaultColors = ['#4CAF82', '#5B8DEF', '#FF9F43', '#FF6B9D', '#A78BFA', '#14B8A6'];

export const LineChart: React.FC<LineChartProps> = ({
  data,
  series,
  title,
  description,
  xAxisKey = 'name',
  height = 300,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  smooth = true,
  className,
  cardClassName,
}) => {
  return (
    <Card className={cardClassName}>
      {(title || description) && (
        <CardHeader>
          {title && <CardTitle>{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
      )}
      <div className={cn('w-full', className)} style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            {showGrid && (
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
            )}
            <XAxis
              dataKey={xAxisKey}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#9CA3AF' }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#9CA3AF' }}
              dx={-10}
            />
            {showTooltip && (
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px -10px rgba(0,0,0,0.15)',
                  padding: '12px 16px',
                }}
                labelStyle={{ fontWeight: 600, marginBottom: '8px', color: '#1F2937' }}
                itemStyle={{ padding: '4px 0' }}
              />
            )}
            {showLegend && (
              <Legend
                verticalAlign="top"
                height={36}
                iconType="circle"
                wrapperStyle={{ paddingBottom: '10px' }}
                formatter={(value) => (
                  <span style={{ fontSize: '12px', color: '#6B7280' }}>{value}</span>
                )}
              />
            )}
            {series.map((s, i) => {
              const color = s.color ?? defaultColors[i % defaultColors.length];
              if (s.type === 'area') {
                return (
                  <Area
                    key={s.key}
                    type={smooth ? 'monotone' : 'linear'}
                    dataKey={s.key}
                    name={s.name}
                    stroke={color}
                    fill={`url(#color-${s.key})`}
                    strokeWidth={s.strokeWidth ?? 2}
                    dot={{ r: 3, strokeWidth: 2, fill: '#fff', stroke: color }}
                    activeDot={{ r: 6, strokeWidth: 2, fill: '#fff', stroke: color }}
                  />
                );
              }
              return (
                <Line
                  key={s.key}
                  type={smooth ? 'monotone' : 'linear'}
                  dataKey={s.key}
                  name={s.name}
                  stroke={color}
                  strokeWidth={s.strokeWidth ?? 2.5}
                  dot={{ r: 3, strokeWidth: 2, fill: '#fff', stroke: color }}
                  activeDot={{ r: 6, strokeWidth: 2, fill: '#fff', stroke: color }}
                />
              );
            })}
            <defs>
              {series.map((s, i) => (
                <linearGradient
                  key={`gradient-${s.key}`}
                  id={`color-${s.key}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor={s.color ?? defaultColors[i % defaultColors.length]}
                    stopOpacity={0.2}
                  />
                  <stop
                    offset="95%"
                    stopColor={s.color ?? defaultColors[i % defaultColors.length]}
                    stopOpacity={0}
                  />
                </linearGradient>
              ))}
            </defs>
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default LineChart;
