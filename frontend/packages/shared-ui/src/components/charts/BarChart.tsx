import React from 'react';
import {
  ResponsiveContainer,
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from 'recharts';
import { cn } from '../../utils';
import Card, { CardHeader, CardTitle, CardDescription } from '../ui/Card';
import type { ChartDataPoint } from './LineChart';

interface BarChartSeries {
  key: string;
  name: string;
  color?: string;
  stackId?: string;
}

interface BarChartProps {
  data: ChartDataPoint[];
  series: BarChartSeries[];
  title?: string;
  description?: string;
  xAxisKey?: string;
  height?: number;
  layout?: 'horizontal' | 'vertical';
  showGrid?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  barSize?: number;
  radius?: number;
  className?: string;
  cardClassName?: string;
  colorByData?: boolean;
}

const defaultColors = ['#4CAF82', '#5B8DEF', '#FF9F43', '#FF6B9D', '#A78BFA', '#14B8A6'];

export const BarChart: React.FC<BarChartProps> = ({
  data,
  series,
  title,
  description,
  xAxisKey = 'name',
  height = 300,
  layout = 'horizontal',
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  barSize,
  radius = 6,
  className,
  cardClassName,
  colorByData = false,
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
          <RechartsBarChart
            data={data}
            layout={layout}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
            barGap={8}
          >
            {showGrid && (
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={layout === 'horizontal'} vertical={layout === 'vertical'} />
            )}
            {layout === 'horizontal' ? (
              <>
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
              </>
            ) : (
              <>
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#9CA3AF' }}
                  dx={10}
                />
                <YAxis
                  dataKey={xAxisKey}
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#9CA3AF' }}
                  width={80}
                />
              </>
            )}
            {showTooltip && (
              <Tooltip
                cursor={{ fill: 'rgba(76, 175, 130, 0.05)' }}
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
              return (
                <Bar
                  key={s.key}
                  dataKey={s.key}
                  name={s.name}
                  stackId={s.stackId}
                  fill={color}
                  barSize={barSize}
                  radius={
                    layout === 'horizontal'
                      ? [radius, radius, 0, 0]
                      : [0, radius, radius, 0]
                  }
                >
                  {colorByData &&
                    data.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={defaultColors[index % defaultColors.length]}
                      />
                    ))}
                </Bar>
              );
            })}
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default BarChart;
