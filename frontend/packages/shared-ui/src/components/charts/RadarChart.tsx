import React from 'react';
import {
  ResponsiveContainer,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  Legend,
} from 'recharts';
import { cn } from '../../utils';
import Card, { CardHeader, CardTitle, CardDescription } from '../ui/Card';
import type { ChartDataPoint } from './LineChart';

interface RadarChartSeries {
  key: string;
  name: string;
  color?: string;
  strokeWidth?: number;
  fillOpacity?: number;
}

interface RadarChartProps {
  data: ChartDataPoint[];
  series: RadarChartSeries[];
  title?: string;
  description?: string;
  height?: number;
  showTooltip?: boolean;
  showLegend?: boolean;
  className?: string;
  cardClassName?: string;
}

const defaultColors = ['#4CAF82', '#5B8DEF', '#FF9F43', '#FF6B9D', '#A78BFA', '#14B8A6'];

export const RadarChart: React.FC<RadarChartProps> = ({
  data,
  series,
  title,
  description,
  height = 320,
  showTooltip = true,
  showLegend = true,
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
          <RechartsRadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
            <PolarGrid stroke="#E5E7EB" strokeWidth={1} />
            <PolarAngleAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: '#6B7280' }}
            />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 100]}
              tick={{ fontSize: 10, fill: '#9CA3AF' }}
              axisLine={false}
              tickCount={5}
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
                itemStyle={{ padding: '4px 0' }}
              />
            )}
            {showLegend && (
              <Legend
                verticalAlign="bottom"
                iconType="circle"
                wrapperStyle={{ paddingTop: '10px' }}
                formatter={(value) => (
                  <span style={{ fontSize: '12px', color: '#6B7280' }}>{value}</span>
                )}
              />
            )}
            {series.map((s, i) => {
              const color = s.color ?? defaultColors[i % defaultColors.length];
              return (
                <Radar
                  key={s.key}
                  name={s.name}
                  dataKey={s.key}
                  stroke={color}
                  fill={color}
                  fillOpacity={s.fillOpacity ?? 0.2}
                  strokeWidth={s.strokeWidth ?? 2}
                />
              );
            })}
          </RechartsRadarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default RadarChart;
