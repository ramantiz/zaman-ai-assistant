'use client';

import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface FinancialInsightsData {
  date: string;
  mudarabahSavings: number;
  sukukInvestments: number;
  zakatContributions: number;
  customerEngagement: number;
}

interface EngagementChartProps {
  className?: string;
}

const FaithBasedFinancialInsights: React.FC<EngagementChartProps> = ({ className = '' }) => {
  const [data, setData] = useState<FinancialInsightsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d');

  // Generate mock data for the selected date range
  const generateMockData = (range: '7d' | '30d' | '90d'): FinancialInsightsData[] => {
    const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
    const mockData: FinancialInsightsData[] = [];
    
    const today = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      // Generate smooth, realistic data for each metric with different trends
      const baseMudarabah = 120 + Math.sin(i * 0.15) * 25 + Math.random() * 15;
      const baseSukuk = 95 + Math.sin(i * 0.2 + 1) * 20 + Math.random() * 12;
      const baseZakat = 80 + Math.sin(i * 0.25 + 2) * 15 + Math.random() * 10;
      const baseEngagement = 100 + Math.sin(i * 0.18 + 3) * 30 + Math.random() * 18;
      
      mockData.push({
        date: date.toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric' 
        }),
        mudarabahSavings: Math.max(0, Math.round(baseMudarabah)),
        sukukInvestments: Math.max(0, Math.round(baseSukuk)),
        zakatContributions: Math.max(0, Math.round(baseZakat)),
        customerEngagement: Math.max(0, Math.round(baseEngagement))
      });
    }
    
    return mockData;
  };

  // Fetch data from backend or use mock data
  const fetchFinancialData = async () => {
    setLoading(true);
    
    try {
      // Try to fetch from backend
      const response = await fetch('http://localhost:8000/financial-insights');
      
      if (response.ok) {
        const backendData = await response.json();
        setData(backendData);
      } else {
        // Fallback to mock data
        setData(generateMockData(dateRange));
      }
    } catch (error) {
      console.log('Backend not available, using mock data');
      // Fallback to mock data
      setData(generateMockData(dateRange));
    }
    
    setLoading(false);
  };

  useEffect(() => {
    fetchFinancialData();
  }, [dateRange]);

  const handleDateRangeChange = (range: '7d' | '30d' | '90d') => {
    setDateRange(range);
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm font-medium text-gray-900 mb-2">{`Date: ${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center space-x-2 mb-1">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              ></div>
              <p className="text-sm" style={{ color: entry.color }}>
                {`${entry.name}: ${entry.value}%`}
              </p>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className={`bg-white rounded-lg shadow-sm p-6 ${className}`}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Faith-Based Financial Insights</h3>
            <p className="text-sm text-gray-600">Islamic banking metrics across selected period</p>
          </div>
          <div className="flex space-x-2">
            {['7d', '30d', '90d'].map((range) => (
              <button
                key={range}
                className="px-3 py-1 text-sm border border-gray-300 rounded-lg text-gray-500"
                disabled
              >
                {range}
              </button>
            ))}
          </div>
        </div>
        <div className="h-64 flex items-center justify-center">
          <div className="animate-pulse">
            <div className="w-full h-32 bg-gradient-to-r from-[#2D9A86] to-[#EEFE6D] rounded-lg opacity-20"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Faith-Based Financial Insights</h3>
          <p className="text-sm text-gray-600">Islamic banking metrics across selected period</p>
        </div>
        <div className="flex space-x-2">
          {(['7d', '30d', '90d'] as const).map((range) => (
            <button
              key={range}
              onClick={() => handleDateRangeChange(range)}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                dateRange === range
                  ? 'bg-[#2D9A86] text-white'
                  : 'border border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              stroke="#6b7280"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={[0, 'dataMax + 10']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="mudarabahSavings"
              stroke="#2D9A86"
              strokeWidth={3}
              dot={{ fill: '#2D9A86', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#2D9A86', strokeWidth: 2, fill: '#EEFE6D' }}
              name="Mudarabah Savings"
            />
            <Line
              type="monotone"
              dataKey="sukukInvestments"
              stroke="#EEFE6D"
              strokeWidth={3}
              dot={{ fill: '#EEFE6D', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#EEFE6D', strokeWidth: 2, fill: '#2D9A86' }}
              name="Sukuk Investments"
            />
            <Line
              type="monotone"
              dataKey="zakatContributions"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#3B82F6', strokeWidth: 2, fill: '#93C5FD' }}
              name="Zakat Contributions"
            />
            <Line
              type="monotone"
              dataKey="customerEngagement"
              stroke="#8B5CF6"
              strokeWidth={3}
              dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#8B5CF6', strokeWidth: 2, fill: '#C4B5FD' }}
              name="Customer Engagement"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      {/* Chart Legend */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-[#2D9A86] rounded-full"></div>
            <span className="text-gray-600">Mudarabah Savings</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-[#EEFE6D] rounded-full"></div>
            <span className="text-gray-600">Sukuk Investments</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-gray-600">Zakat Contributions</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span className="text-gray-600">Customer Engagement</span>
          </div>
        </div>
        <div className="text-right text-gray-500 text-xs mt-2">
          {dateRange === '7d' ? 'Last 7 days' : dateRange === '30d' ? 'Last 30 days' : 'Last 90 days'}
        </div>
      </div>

      {/* Shariah Compliance Index and Spiritual Impact Cards */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Shariah Compliance Index */}
        <div className="bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-white font-semibold flex items-center">
              <span className="mr-2">🕌</span>
              Shariah Compliance Index
            </h4>
            <span className="text-white text-2xl font-bold">94%</span>
          </div>
          <div className="bg-white bg-opacity-20 rounded-full h-2 mb-2">
            <div 
              className="bg-white rounded-full h-2 transition-all duration-500"
              style={{ width: '94%' }}
            ></div>
          </div>
          <p className="text-white text-sm opacity-90">
            Excellent compliance with Islamic banking principles
          </p>
        </div>

        {/* Spiritual Impact Summary */}
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-lg p-4 border border-gray-100">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-lg">🌟</span>
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 mb-2">Spiritual Impact</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Your Sukuk investments funded 3 community projects this month, supporting education and healthcare initiatives in underserved areas.
              </p>
              <div className="mt-2 flex items-center space-x-4 text-xs text-gray-500">
                <span className="flex items-center">
                  <div className="w-2 h-2 bg-[#2D9A86] rounded-full mr-2"></div>
                  3 Projects Funded
                </span>
                <span className="flex items-center">
                  <div className="w-2 h-2 bg-[#EEFE6D] rounded-full mr-2"></div>
                  Community Impact
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Faith-Based Financial Insights Explanation */}
      <div className="mt-8 bg-gradient-to-br from-white to-gray-50 rounded-xl p-8 shadow-sm border border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-full mb-4">
              <span className="text-white text-xl">🕌</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Understanding Faith-Based Financial Metrics</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Learn how Islamic banking principles guide our financial insights and community impact
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Islamic Banking Principles */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-[#2D9A86] bg-opacity-10 rounded-full flex items-center justify-center mr-3">
                  <span className="text-[#2D9A86] text-sm">🕌</span>
                </span>
                Islamic Banking Principles
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our <span className="font-semibold text-[#2D9A86]">Mudarabah</span> and <span className="font-semibold text-[#EEFE6D]">Sukuk</span> investments 
                follow Shariah-compliant profit-sharing models, ensuring ethical financial growth while supporting community development.
              </p>
            </div>

            {/* Community Impact */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-[#EEFE6D] bg-opacity-20 rounded-full flex items-center justify-center mr-3">
                  <span className="text-[#2D9A86] text-sm">🌟</span>
                </span>
                Community Impact
              </h3>
              <p className="text-gray-600 leading-relaxed">
                <span className="font-semibold text-[#2D9A86]">Zakat contributions</span> and Sukuk investments directly fund 
                education, healthcare, and infrastructure projects in underserved communities.
              </p>
            </div>
          </div>

          {/* Metrics Explanation */}
          <div className="bg-gradient-to-r from-[#2D9A86] to-[#EEFE6D] rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4 text-center">📊 Financial Metrics Overview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">💰</div>
                <div className="text-white font-semibold text-sm">Mudarabah</div>
                <div className="text-white text-xs opacity-90">Profit-Sharing Savings</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">📈</div>
                <div className="text-white font-semibold text-sm">Sukuk</div>
                <div className="text-white text-xs opacity-90">Ethical Investments</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">🤝</div>
                <div className="text-white font-semibold text-sm">Zakat</div>
                <div className="text-white text-xs opacity-90">Community Support</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">👥</div>
                <div className="text-white font-semibold text-sm">Engagement</div>
                <div className="text-white text-xs opacity-90">Platform Activity</div>
              </div>
            </div>
          </div>

          {/* Key Benefits */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-blue-600 text-sm">💎</span>
              </span>
              Benefits of Faith-Based Banking
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#2D9A86] rounded-full mt-2"></div>
                  <p className="text-gray-600 text-sm">Ethical investment opportunities aligned with Islamic values</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#2D9A86] rounded-full mt-2"></div>
                  <p className="text-gray-600 text-sm">Transparent profit-sharing mechanisms</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#EEFE6D] rounded-full mt-2"></div>
                  <p className="text-gray-600 text-sm">Direct community impact through Zakat and Sukuk</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#EEFE6D] rounded-full mt-2"></div>
                  <p className="text-gray-600 text-sm">Shariah-compliant financial growth</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaithBasedFinancialInsights;
