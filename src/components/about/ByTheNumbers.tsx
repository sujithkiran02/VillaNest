import React, { useState } from 'react';
import { Badge } from '../ui/Badge';
import { motion } from 'framer-motion';

export const ByTheNumbers: React.FC = () => {
  const [hoveredPoint, setHoveredPoint] = useState<{ month: string; val: number; x: number; y: number } | null>(null);

  // 12 months volume data for line chart
  const volumeData = [
    { month: 'Nov', val: 14, x: 30, y: 155 },
    { month: 'Jan', val: 18, x: 90, y: 130 },
    { month: 'Mar', val: 16, x: 150, y: 142 },
    { month: 'May', val: 21, x: 210, y: 110 },
    { month: 'Jul', val: 19, x: 270, y: 124 },
    { month: 'Sep', val: 22, x: 330, y: 104 },
    { month: 'Oct', val: 24, x: 390, y: 90 }
  ];

  // 5-year repeat referral trends
  const trendData = [
    { year: '2022', pct: 88, height: '62%' },
    { year: '2023', pct: 90, height: '70%' },
    { year: '2024', pct: 91, height: '76%' },
    { year: '2025', pct: 93, height: '84%' },
    { year: '2026', pct: 94, height: '94%', active: true }
  ];

  return (
    <section className="w-full bg-brand-light py-20 sm:py-28 border-t border-brand-border/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-4 max-w-xl">
            <Badge variant="orange">By the numbers</Badge>
            <h2 className="text-3xl sm:text-5xl font-serif text-brand-dark leading-[1.15]">
              Results clients can measure
            </h2>
          </div>
          <p className="text-brand-muted text-sm sm:text-base max-w-md leading-relaxed">
            Every figure below comes straight from our closed sales, updated monthly. No estimates, no rounding up.
          </p>
        </div>

        {/* 2x2 Interactive Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Card 1: Sales Volume Line Chart (Dark Glass Theme) */}
          <div className="bg-[#18181b] rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-xs uppercase tracking-wider text-white/50 font-semibold">
                  Sales Volume · Last 12 Months
                </span>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1.5 text-brand-orange font-medium">
                    <span className="w-2 h-2 rounded-full bg-brand-orange inline-block" /> 2026
                  </span>
                  <span className="flex items-center gap-1.5 text-white/40">
                    <span className="w-2 h-2 rounded-full bg-white/40 inline-block" /> 2025
                  </span>
                </div>
              </div>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl sm:text-5xl font-serif font-bold text-white">$214M</span>
                <span className="text-xs bg-brand-orange/20 text-brand-orange border border-brand-orange/30 px-2.5 py-1 rounded-full font-bold">
                  ↑ 18% vs 2025
                </span>
              </div>
            </div>

            {/* Interactive SVG Chart */}
            <div className="relative w-full h-48 sm:h-56 mt-4">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 420 180">
                {/* Horizontal grid lines */}
                <line x1="30" y1="30" x2="410" y2="30" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                <line x1="30" y1="80" x2="410" y2="80" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                <line x1="30" y1="130" x2="410" y2="130" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                <line x1="30" y1="170" x2="410" y2="170" stroke="rgba(255,255,255,0.12)" />

                {/* Y-axis labels */}
                <text x="0" y="35" fill="rgba(255,255,255,0.4)" fontSize="10">$24M</text>
                <text x="0" y="85" fill="rgba(255,255,255,0.4)" fontSize="10">$18M</text>
                <text x="0" y="135" fill="rgba(255,255,255,0.4)" fontSize="10">$12M</text>
                <text x="0" y="170" fill="rgba(255,255,255,0.4)" fontSize="10">$6M</text>

                {/* 2025 Prior Year Dashed Trend Line */}
                <path
                  d="M 30 162 Q 90 155, 150 152 T 270 145 T 390 138"
                  fill="none"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* 2026 Active Volume Spline Line */}
                <path
                  d="M 30 155 C 60 145, 80 132, 90 130 C 120 126, 140 145, 150 142 C 180 135, 200 112, 210 110 C 240 106, 260 126, 270 124 C 300 118, 320 106, 330 104 C 360 98, 380 92, 390 90"
                  fill="none"
                  stroke="#E8622A"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Interactive Points */}
                {volumeData.map((pt, i) => (
                  <g key={i} className="cursor-pointer">
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredPoint?.month === pt.month ? 6 : 4}
                      fill="#E8622A"
                      stroke="#18181b"
                      strokeWidth="2"
                      className="transition-all duration-200"
                      onMouseEnter={() => setHoveredPoint(pt)}
                      onMouseLeave={() => setHoveredPoint(null)}
                    />
                    <text
                      x={pt.x}
                      y="195"
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.5)"
                      fontSize="10"
                    >
                      {pt.month}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Tooltip */}
              {hoveredPoint ? (
                <div
                  className="absolute pointer-events-none bg-white text-brand-dark px-3 py-1.5 rounded-lg shadow-lg text-xs font-bold -translate-x-1/2 -translate-y-full mb-2"
                  style={{ left: `${(hoveredPoint.x / 420) * 100}%`, top: `${(hoveredPoint.y / 180) * 100}%` }}
                >
                  {hoveredPoint.month} 2026: ${hoveredPoint.val}M
                </div>
              ) : (
                <div className="absolute right-6 top-8 bg-white text-brand-dark px-3 py-1.5 rounded-xl shadow-lg text-xs font-bold pointer-events-none">
                  <div className="text-[10px] text-brand-muted uppercase font-semibold">Oct 2026</div>
                  <div className="text-brand-dark font-extrabold text-sm">$24M</div>
                </div>
              )}
            </div>
          </div>

          {/* Card 2: Sale to List Price (Donut Arc Gauge) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 relative shadow-card border border-brand-border/70 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="text-xs uppercase tracking-wider text-brand-muted font-bold">
                Sale to List Price
              </span>
              <span className="text-xs bg-brand-light text-brand-dark border border-brand-border px-2.5 py-1 rounded-full font-bold">
                Target 98%
              </span>
            </div>

            {/* Circular Gauge Visualization */}
            <div className="flex items-center justify-center py-4 sm:py-6">
              <div className="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 120 120">
                  {/* Background Track */}
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    stroke="#F1EFEA"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  {/* Target 98% Marker Arc */}
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    stroke="#D9D5CD"
                    strokeWidth="10"
                    strokeDasharray="290"
                    strokeDashoffset="25"
                    fill="transparent"
                    strokeLinecap="round"
                  />
                  {/* Actual 101.2% Performance Arc */}
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    stroke="#E8622A"
                    strokeWidth="10"
                    strokeDasharray="301.6"
                    strokeDashoffset="65"
                    fill="transparent"
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl sm:text-4xl font-serif font-bold text-brand-dark">101.2%</span>
                  <span className="text-[11px] font-bold text-brand-orange uppercase tracking-wider mt-0.5">
                    Above Asking
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-brand-border/60">
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                Average sale price against list price in 2026, up from 99.4% in 2025 across all VillaNest seller listings.
              </p>
            </div>
          </div>

          {/* Card 3: Average Days to Offer (Horizontal Comparison Bars) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 relative shadow-card border border-brand-border/70 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="text-xs uppercase tracking-wider text-brand-muted font-bold">
                  Average Days to Offer
                </span>
                <span className="text-xs bg-brand-orange/15 text-brand-orange border border-brand-orange/20 px-2.5 py-1 rounded-full font-bold">
                  55% Faster
                </span>
              </div>

              {/* Progress Comparison Bars */}
              <div className="space-y-4">
                {/* VillaNest Bar */}
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-brand-dark font-bold">VillaNest</span>
                    <span className="text-brand-orange font-bold">17 days</span>
                  </div>
                  <div className="w-full h-5 bg-brand-light rounded-full overflow-hidden p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '38%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-brand-orange rounded-full"
                    />
                  </div>
                </div>

                {/* Austin Average */}
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5 text-brand-muted">
                    <span>Austin average</span>
                    <span>38 days</span>
                  </div>
                  <div className="w-full h-5 bg-brand-light rounded-full overflow-hidden p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '74%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                      className="h-full bg-[#18181b] rounded-full"
                    />
                  </div>
                </div>

                {/* Texas Average */}
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5 text-brand-muted">
                    <span>Texas average</span>
                    <span>45 days</span>
                  </div>
                  <div className="w-full h-5 bg-brand-light rounded-full overflow-hidden p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '92%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                      className="h-full bg-[#D4CFCE] rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-brand-border/60 flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-serif font-bold text-brand-dark">17 days</span>
              <p className="text-xs text-brand-muted leading-relaxed">
                From going live to an accepted offer, measured across 238 sales in 2026.
              </p>
            </div>
          </div>

          {/* Card 4: Repeat & Referral Clients (5-Year Vertical Bar Chart) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 relative shadow-card border border-brand-border/70 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="text-xs uppercase tracking-wider text-brand-muted font-bold">
                  Repeat & Referral Clients
                </span>
                <span className="text-xs bg-brand-light text-brand-dark border border-brand-border px-2.5 py-1 rounded-full font-bold">
                  5-Year Trend
                </span>
              </div>

              {/* Vertical Bars Chart */}
              <div className="flex items-end justify-between gap-3 h-36 sm:h-40 pt-4 px-2">
                {trendData.map((t, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end">
                    <span className="text-[11px] font-bold text-brand-dark mb-1.5">
                      {t.pct}%
                    </span>
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: t.height }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: idx * 0.1 }}
                      className={`w-full rounded-xl transition-all duration-300 ${
                        t.active ? 'bg-brand-orange shadow-md' : 'bg-[#E5E2DC] hover:bg-[#D4CFCE]'
                      }`}
                    />
                    <span className="text-[11px] font-medium text-brand-muted mt-2">
                      {t.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-brand-border/60 flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-serif font-bold text-brand-dark">94%</span>
              <p className="text-xs text-brand-muted leading-relaxed">
                of clients come back or refer a friend for their next move across the Austin metro area.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
