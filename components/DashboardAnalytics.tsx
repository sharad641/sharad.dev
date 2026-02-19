import React from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Activity } from 'lucide-react';

// --- Data & Types ---

// --- Types ---

export interface FinancialDataPoint {
    name: string;
    value: number;
    color: string;
}

export interface ActivityDataPoint {
    name: string;
    commits: number;
    updates: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-zinc-900 border border-white/10 p-3 rounded-lg shadow-xl backdrop-blur-md">
                <p className="text-zinc-400 text-xs font-mono mb-2">{label}</p>
                {payload.map((entry: any, index: number) => (
                    <p key={index} className="text-xs font-bold" style={{ color: entry.color }}>
                        {entry.name}: {entry.value}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

// --- Components ---

export const FinancialChart: React.FC<{ data: FinancialDataPoint[] }> = ({ data }) => {
    if (!data || data.length === 0) {
        return (
            <div className="h-[300px] w-full flex items-center justify-center text-zinc-500 text-sm">
                No financial data available
            </div>
        );
    }

    const totalValue = data.reduce((acc, curr) => acc + curr.value, 0);

    return (
        <div className="h-[300px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                        verticalAlign="bottom"
                        height={36}
                        iconType="circle"
                        formatter={(value) => <span className="text-zinc-400 text-xs ml-1">{value}</span>}
                    />
                </PieChart>
            </ResponsiveContainer>
            {/* Center Label */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] text-center pointer-events-none">
                <div className="text-2xl font-bold text-white">${totalValue >= 1000 ? `${(totalValue / 1000).toFixed(1)}k` : totalValue}</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Budget</div>
            </div>
        </div>
    );
};

export const ActivityChart: React.FC<{ data: ActivityDataPoint[] }> = ({ data }) => {
    if (!data || data.length === 0) {
        return (
            <div className="h-[300px] w-full flex items-center justify-center text-zinc-500 text-sm">
                No activity data available
            </div>
        );
    }

    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={data}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="colorCommits" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorUpdates" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#71717a', fontSize: 10 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#71717a', fontSize: 10 }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                        type="monotone"
                        dataKey="commits"
                        stroke="#6366f1"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorCommits)"
                    />
                    <Area
                        type="monotone"
                        dataKey="updates"
                        stroke="#10b981"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorUpdates)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export const StatCard: React.FC<{
    title: string;
    value: string;
    trend?: string;
    trendUp?: boolean;
    icon: React.ReactElement;
    delay?: number;
}> = ({ title, value, trend, trendUp, icon, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-3xl p-6 relative overflow-hidden group hover:bg-white/[0.02] transition-colors"
    >
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            {icon}
        </div>

        <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4 text-zinc-400">
                <div className="p-2 bg-white/5 rounded-lg">
                    {React.cloneElement(icon as any, { className: "w-4 h-4" })}
                </div>
                <span className="text-xs font-mono uppercase tracking-widest">{title}</span>
            </div>

            <div className="flex items-end gap-3">
                <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
                {trend && (
                    <div className={`flex items-center text-xs font-bold mb-1.5 ${trendUp ? 'text-emerald-400' : 'text-red-400'}`}>
                        {trendUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <Activity className="w-3 h-3 mr-1" />}
                        {trend}
                    </div>
                )}
            </div>
        </div>
    </motion.div>
);
