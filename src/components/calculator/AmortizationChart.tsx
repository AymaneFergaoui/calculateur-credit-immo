"use client"

import React from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts'

export interface AmortizationScheduleRow {
  month: number;
  year: number;
  principalPayment: number;
  interestPayment: number;
  insurancePayment: number;
  remainingBalance: number;
  cumulativeInterest: number;
}

interface AmortizationChartProps {
  schedule: AmortizationScheduleRow[];
}

export function AmortizationChart({ schedule }: AmortizationChartProps) {
  // Aggregate by year for the chart to make it cleaner
  const yearlyData = React.useMemo(() => {
    const years = new Map<number, any>()
    
    schedule.forEach(row => {
      if (!years.has(row.year)) {
        years.set(row.year, {
          year: `Année ${row.year}`,
          remainingBalance: row.remainingBalance,
          cumulativeInterest: row.cumulativeInterest,
        })
      } else {
        // Update to the last month of the year
        const current = years.get(row.year)
        current.remainingBalance = row.remainingBalance
        current.cumulativeInterest = row.cumulativeInterest
      }
    })
    
    return Array.from(years.values())
  }, [schedule])

  if (!schedule || schedule.length === 0) return null

  return (
    <div className="h-80 w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={yearlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
            tick={{ fontSize: 12 }}
          />
          <Tooltip 
            formatter={(value: any) => new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', maximumFractionDigits: 0 }).format(Number(value))}
          />
          <Legend />
          <Area 
            type="monotone" 
            dataKey="remainingBalance" 
            name="Capital Restant Dû"
            stroke="#0ea5e9" 
            fillOpacity={1} 
            fill="url(#colorBalance)" 
            strokeWidth={2}
          />
          <Area 
            type="monotone" 
            dataKey="cumulativeInterest" 
            name="Intérêts Cumulés"
            stroke="#10b981" 
            fillOpacity={1} 
            fill="url(#colorInterest)" 
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
