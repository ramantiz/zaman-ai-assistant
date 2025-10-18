import React from "react";
import FaithBasedFinancialInsights from "../../components/EngagementChart";
import ProductRecommendations from "../../components/ProductRecommendations";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">Z</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Zaman Bank</h1>
              <p className="text-xs text-gray-500">Islamic Banking</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <a href="/dashboard" className="flex items-center space-x-3 px-4 py-3 bg-[#2D9A86] bg-opacity-10 text-[#2D9A86] rounded-lg">
                <div className="w-5 h-5 bg-[#2D9A86] rounded"></div>
                <span className="font-medium">Analytics</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
                <div className="w-5 h-5 bg-gray-400 rounded"></div>
                <span>Products</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
                <div className="w-5 h-5 bg-gray-400 rounded"></div>
                <span>Messages</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
                <div className="w-5 h-5 bg-gray-400 rounded"></div>
                <span>Customers</span>
              </a>
            </li>
          </ul>
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-gray-200">
          <ul className="space-y-2 mb-4">
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
                <div className="w-5 h-5 bg-gray-400 rounded"></div>
                <span>Settings</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
                <div className="w-5 h-5 bg-gray-400 rounded"></div>
                <span>Sign Out</span>
              </a>
            </li>
          </ul>
          
          {/* Support Card */}
          <div className="bg-gradient-to-r from-[#2D9A86] to-[#EEFE6D] rounded-lg p-4 text-white">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <span className="text-sm">☕</span>
              </div>
              <div>
                <p className="text-sm font-medium">Need help?</p>
                <p className="text-xs opacity-90">Feel free to contact</p>
              </div>
            </div>
            <button className="w-full bg-white text-[#2D9A86] text-sm font-medium py-2 rounded-lg hover:bg-opacity-90 transition-colors">
              Get Support
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-600">
                <span>📅</span>
                <span className="text-sm">01.08.2024 - 31.08.2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm">🌞</span>
                <div className="w-12 h-6 bg-[#2D9A86] rounded-full relative">
                  <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                </div>
                <span className="text-sm">🌙</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-[#2D9A86] rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">K</span>
                </div>
                <span className="text-sm font-medium text-gray-700">Kristi Kamlykova</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
            {/* Murabaha Orders */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Murabaha Orders</h3>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">201</p>
              <div className="flex items-center text-green-600 text-sm">
                <span>↑</span>
                <span>8.2% since last month</span>
              </div>
            </div>

            {/* Approved Applications */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Approved</h3>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">36</p>
              <div className="flex items-center text-green-600 text-sm">
                <span>↑</span>
                <span>3.4% since last month</span>
              </div>
            </div>

            {/* Customers */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Customers</h3>
                <div className="w-8 h-8 relative">
                  <div className="w-8 h-8 border-4 border-[#EEFE6D] border-t-[#2D9A86] rounded-full"></div>
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">4,890</p>
              <div className="text-xs text-gray-500">
                <div className="flex justify-between">
                  <span>62% New</span>
                  <span>26% Returning</span>
                  <span>12% Inactive</span>
                </div>
              </div>
            </div>

            {/* Islamic Accounts */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Islamic Accounts</h3>
                <div className="w-8 h-8 relative">
                  <div className="w-8 h-8 border-4 border-blue-200 border-t-[#2D9A86] rounded-full"></div>
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">1,201</p>
              <div className="text-xs text-gray-500">
                <div className="flex justify-between">
                  <span>70% Active</span>
                  <span>30% Dormant</span>
                </div>
              </div>
            </div>

            {/* Monthly Total */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Month Total</h3>
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">25,410</p>
              <div className="flex items-center text-red-600 text-sm">
                <span>↓</span>
                <span>0.2% since last month</span>
              </div>
            </div>

            {/* Zakat Collection */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-600">Zakat Collection</h3>
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">1,352</p>
              <div className="flex items-center text-red-600 text-sm">
                <span>↓</span>
                <span>1.2% since last month</span>
              </div>
            </div>
          </div>

          {/* Charts and Financials Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Sales Dynamics */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Islamic Banking Growth</h3>
                <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm">
                  <option>2024</option>
                  <option>2023</option>
                </select>
              </div>
              <div className="h-64 flex items-end space-x-2">
                {[40, 60, 45, 80, 70, 90, 85, 95, 88, 92, 85, 100].map((height, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div 
                      className="w-full bg-gradient-to-t from-[#2D9A86] to-[#EEFE6D] rounded-t"
                      style={{ height: `${height}%` }}
                    ></div>
                    <span className="text-xs text-gray-500 mt-2">
                      {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Paid Invoices */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Paid Invoices</h3>
              <div className="text-3xl font-bold text-gray-900 mb-2">$30,256.23</div>
              <p className="text-sm text-gray-600 mb-4">Current Financial Year</p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-[#2D9A86] bg-opacity-10 rounded-full flex items-center justify-center">
                  <span className="text-[#2D9A86] text-lg">💰</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#2D9A86]">+15%</p>
                  <p className="text-xs text-gray-500">vs last year</p>
                </div>
              </div>
            </div>
          </div>

          {/* Funds Received */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Funds Received</h3>
                <div className="text-3xl font-bold text-gray-900 mb-2">$150,256.23</div>
                <p className="text-sm text-gray-600">Current Financial Year</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-lg">💰</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-green-600">+59%</p>
                  <p className="text-xs text-gray-500">vs last year</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Faith-Based Financial Insights Chart */}
            <FaithBasedFinancialInsights />

            {/* Enhanced Recent Transactions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
                  <p className="text-sm text-gray-600">Your latest financial activity</p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#2D9A86] rounded-full"></div>
                  <span className="text-sm text-gray-600">Live</span>
                </div>
              </div>

              {/* Summary Bar */}
              <div className="bg-gradient-to-r from-[#2D9A86] to-[#EEFE6D] rounded-lg p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
                  <div className="text-center">
                    <p className="text-xs opacity-90 mb-1">Total Spent</p>
                    <p className="text-lg font-semibold">$2,847</p>
                    <p className="text-xs opacity-75">This Month</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs opacity-90 mb-1">Daily Average</p>
                    <p className="text-lg font-semibold">$94</p>
                    <p className="text-xs opacity-75">Per Day</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs opacity-90 mb-1">Insight</p>
                    <p className="text-sm font-medium">On track to save more this month 🎯</p>
                  </div>
                </div>
              </div>

              {/* Transaction Cards */}
              <div className="space-y-3 mb-6">
                {/* Transaction 1 */}
                <div className="bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition-colors duration-200 border border-gray-100 hover:border-[#2D9A86] hover:shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-full flex items-center justify-center">
                        <span className="text-white text-lg">💳</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Grocery Shopping</p>
                        <p className="text-sm text-gray-600">Carrefour Market • Today</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-red-600">-$127.50</p>
                      <p className="text-xs text-gray-500">Food & Dining</p>
                    </div>
                  </div>
                </div>

                {/* Transaction 2 */}
                <div className="bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition-colors duration-200 border border-gray-100 hover:border-[#2D9A86] hover:shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-full flex items-center justify-center">
                        <span className="text-white text-lg">🏠</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Rent Payment</p>
                        <p className="text-sm text-gray-600">Monthly Rent • Yesterday</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-red-600">-$1,200.00</p>
                      <p className="text-xs text-gray-500">Housing</p>
                    </div>
                  </div>
                </div>

                {/* Transaction 3 */}
                <div className="bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition-colors duration-200 border border-gray-100 hover:border-[#2D9A86] hover:shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-full flex items-center justify-center">
                        <span className="text-white text-lg">💼</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Salary Deposit</p>
                        <p className="text-sm text-gray-600">Employer Direct Deposit • 2 days ago</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">+$4,200.00</p>
                      <p className="text-xs text-gray-500">Income</p>
                    </div>
                  </div>
                </div>

                {/* Transaction 4 */}
                <div className="bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition-colors duration-200 border border-gray-100 hover:border-[#2D9A86] hover:shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-full flex items-center justify-center">
                        <span className="text-white text-lg">🍽️</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Restaurant Dinner</p>
                        <p className="text-sm text-gray-600">Al Fanar Restaurant • 3 days ago</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-red-600">-$89.75</p>
                      <p className="text-xs text-gray-500">Dining Out</p>
                    </div>
                  </div>
                </div>

                {/* Transaction 5 */}
                <div className="bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition-colors duration-200 border border-gray-100 hover:border-[#2D9A86] hover:shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-full flex items-center justify-center">
                        <span className="text-white text-lg">🚗</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Fuel Payment</p>
                        <p className="text-sm text-gray-600">ADNOC Station • 4 days ago</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-red-600">-$45.20</p>
                      <p className="text-xs text-gray-500">Transportation</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Insights Section */}
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-lg p-6 border border-gray-100">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-lg">🤖</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                      AI Insights
                      <span className="ml-2 px-2 py-1 bg-[#2D9A86] bg-opacity-10 text-[#2D9A86] text-xs rounded-full">Powered by Zaman Bank AI</span>
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Based on your recent activity, Zaman Bank predicts you'll reach your 3-month savings goal 8 days earlier. 
                      Consider increasing your investment ratio by 5% for optimal growth.
                    </p>
                    <div className="mt-3 flex items-center space-x-4 text-xs text-gray-500">
                      <span className="flex items-center">
                        <div className="w-2 h-2 bg-[#2D9A86] rounded-full mr-2"></div>
                        Savings Goal: 8 days ahead
                      </span>
                      <span className="flex items-center">
                        <div className="w-2 h-2 bg-[#EEFE6D] rounded-full mr-2"></div>
                        Investment: +5% recommended
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Forecast & Roadmap */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Financial Forecast & Roadmap</h3>
                <p className="text-sm text-gray-600">10-year projection based on your current financial habits</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-[#2D9A86] rounded-full"></div>
                <span className="text-sm text-gray-600">AI-Powered</span>
              </div>
            </div>

            {/* Forecast Visualization */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
              {/* Current vs Future Comparison */}
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Current Savings</span>
                    <span className="text-lg font-bold text-gray-900">$10,000</span>
                  </div>
                  <div className="w-full bg-gray-300 rounded-full h-3">
                    <div className="bg-gradient-to-r from-[#2D9A86] to-[#EEFE6D] h-3 rounded-full" style={{ width: '35%' }}></div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-[#2D9A86] to-[#EEFE6D] rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-white">Projected 2035</span>
                    <span className="text-lg font-bold text-white">$23,000</span>
                  </div>
                  <div className="w-full bg-white bg-opacity-20 rounded-full h-3">
                    <div className="bg-white h-3 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                </div>
              </div>

              {/* Summary & Insights */}
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-lg p-6 border border-gray-100">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-lg">📈</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-2">Growth Projection</h4>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">
                      Based on your current habits, your savings could grow from <span className="font-semibold text-[#2D9A86]">$10,000</span> to <span className="font-semibold text-[#EEFE6D]">$23,000</span> in 10 years.
                    </p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span className="flex items-center">
                        <div className="w-2 h-2 bg-[#2D9A86] rounded-full mr-2"></div>
                        +130% Growth
                      </span>
                      <span className="flex items-center">
                        <div className="w-2 h-2 bg-[#EEFE6D] rounded-full mr-2"></div>
                        Shariah-Compliant
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Factors */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">💰</div>
                <h4 className="font-semibold text-gray-900 text-sm">Monthly Savings</h4>
                <p className="text-blue-600 font-bold">$500</p>
                <p className="text-xs text-gray-500">Current Rate</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">📊</div>
                <h4 className="font-semibold text-gray-900 text-sm">Expected Return</h4>
                <p className="text-green-600 font-bold">7.2%</p>
                <p className="text-xs text-gray-500">Annual Average</p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">🎯</div>
                <h4 className="font-semibold text-gray-900 text-sm">Goal Timeline</h4>
                <p className="text-yellow-600 font-bold">10 Years</p>
                <p className="text-xs text-gray-500">2035 Target</p>
              </div>
            </div>
          </div>

          {/* Product Recommendations */}
          <ProductRecommendations />
        </main>
      </div>
    </div>
  );
}