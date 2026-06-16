import React, { useState } from 'react';
import {
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import { cn } from '../../utils';
import Card, { CardHeader, CardTitle, CardDescription } from '../ui/Card';
import type { ChartDataPoint } from './LineChart';

interface PieChartProps {
  data: ChartDataPoint[];
  valueKey?: string;
  nameKey?: string;
  title?: string;
  description?: string;
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
  paddingAngle?: number;
  showLegend?: boolean;
  showTooltip?: boolean;
  showCenterLabel?: boolean;
  centerLabelTitle?: string;
  className?: string;
  cardClassName?: string;
}

const defaultColors = ['#4CAF82', '#5B8DEF', '#FF9F43', '#FF6B9D', '#A78BFA', '#14B8A6', '#F59E0B', '#10B981'];

export const PieChart: React.FC<PieChartProps> = ({
  data,
  valueKey = 'value',
  nameKey = 'name',
  title,
  description,
  height = 320,
  innerRadius,
  outerRadius,
  paddingAngle = 2,
  showLegend = true,
  showTooltip = true,
  showCenterLabel = true,
  centerLabelTitle,
  className,
  cardClassName,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const total = data.reduce(
    (sum, item) => sum + (Number(item[valueKey]) || 0),
    0
  );

  const defaultOuter = outerRadius ?? Math.min(height / 2 - 60, 100);
  const defaultInner = innerRadius ?? (showCenterLabel ? defaultOuter * 0.65 : 0);

  return (
    <Card className={cardClassName}>
      {(title || description) && (
        <CardHeader>
          {title && <CardTitle>{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
      )}
      <div className={cn('w-full relative', className)} style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsPieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              innerRadius={defaultInner}
              outerRadius={defaultOuter}
              dataKey={valueKey}
              nameKey={nameKey}
              paddingAngle={paddingAngle}
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              animationDuration={600}
            >
              {data.map((entry, index) => {
                const isActive = activeIndex === index;
                return (
                  <Cell
                    key={`cell-${index}`}
                    fill={defaultColors[index % defaultColors.length]}
                    stroke="#fff"
                    strokeWidth={2}
                    style={{
                      transform: isActive
                        ? `scale(1.06)`
                        : 'scale(1)',
                      transformOrigin: 'center',
                      transformBox: 'fill-box',
                      transition: 'transform 0.25s ease',
                    }}
                  />
                );
              })}
            </Pie>
            {showTooltip && (
              <Tooltip
                formatter={(value: number) => {
                  const percent = total > 0 ? ((value / total) * 100).toFixed(1) : '0';
                  return [
                    <span key="value">
                      <span style={{ fontWeight: 600 }}>{value}</span>
                      <span style={{ color: '#9CA3AF', marginLeft: 8 }}>
                        ({percent}%)
                      </span>
                    </span>,
                    '数值',
                  ];
                }}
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
                layout="vertical"
                align="right"
                verticalAlign="middle"
                iconType="circle"
                iconSize={10}
                wrapperStyle={{ paddingLeft: '20px', fontSize: '12px' }}
                formatter={(value, entry: any) => {
                  const percent = total > 0
                    ? ((Number(entry.payload?.[valueKey] || 0) / total) * 100).toFixed(1)
                    : '0';
                  return (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: '#374151', fontSize: 12 }}>{value}</span>
                      <span style={{ color: '#9CA3AF', fontSize: 11 }}>{percent}%</span>
                    </div>
                  );
                }}
              />
            )}
          </RechartsPieChart>
        </ResponsiveContainer>
        {showCenterLabel && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
               style={{ paddingRight: showLegend ? '140px' : 0 }}>
            {centerLabelTitle && (
              <span className="text-xs text-gray-400 mb-1">{centerLabelTitle}</span>
            )}
            <span className="text-3xl font-bold text-gray-800">{total.toLocaleString()}</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default PieChart;
