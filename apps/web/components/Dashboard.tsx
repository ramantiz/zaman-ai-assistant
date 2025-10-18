'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import dynamic from 'next/dynamic'

const ReactECharts = dynamic(() => import('echarts-for-react'), { ssr: false })

interface DashboardProps {
  userId: string
}

interface Goal {
  id: string
  goal_name: string
  target_amount: number
  current_amount: number
  deadline: string
  status: string
  feasibility_score: number
}

export default function Dashboard({ userId }: DashboardProps) {
  const [goals, setGoals] = useState<Goal[]>([])
  const [spendingData, setSpendingData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [userId])

  const loadDashboardData = async () => {
    try {
      // Load goals
      const goalsRes = await axios.get(`http://localhost:8000/api/goals/${userId}`)
      setGoals(goalsRes.data || [])

      // Load spending analysis
      const analyzeRes = await axios.post('http://localhost:8000/api/analyze', {
        user_id: userId
      })
      setSpendingData(analyzeRes.data)
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const spendingChartOption = spendingData ? {
    title: {
      text: 'Spending by Category',
      left: 'center'
    },
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} KZT ({d}%)'
    },
    series: [
      {
        type: 'pie',
        radius: '70%',
        data: Object.entries(spendingData.categories || {}).map(([name, value]) => ({
          name,
          value
        })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  } : null

  const goalsChartOption = goals.length > 0 ? {
    title: {
      text: 'Goals Progress',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    xAxis: {
      type: 'category',
      data: goals.map(g => g.goal_name),
      axisLabel: {
        interval: 0,
        rotate: 30
      }
    },
    yAxis: {
      type: 'value',
      name: 'Amount (KZT)'
    },
    series: [
      {
        name: 'Current',
        type: 'bar',
        data: goals.map(g => g.current_amount),
        itemStyle: { color: '#10b981' }
      },
      {
        name: 'Target',
        type: 'bar',
        data: goals.map(g => g.target_amount),
        itemStyle: { color: '#3b82f6' }
      }
    ]
  } : null

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Financial Overview</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Total Goals</div>
            <div className="text-3xl font-bold text-green-700">{goals.length}</div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Active Goals</div>
            <div className="text-3xl font-bold text-blue-700">
              {goals.filter(g => g.status === 'active').length}
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Total Target</div>
            <div className="text-3xl font-bold text-purple-700">
              {(goals.reduce((sum, g) => sum + g.target_amount, 0) / 1000000).toFixed(1)}M
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {spendingChartOption && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <ReactECharts option={spendingChartOption} style={{ height: '400px' }} />
          </div>
        )}
        
        {goalsChartOption && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <ReactECharts option={goalsChartOption} style={{ height: '400px' }} />
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Your Goals</h3>
        
        {goals.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No goals yet. Start by creating your first financial goal!
          </p>
        ) : (
          <div className="space-y-4">
            {goals.map(goal => {
              const progress = (goal.current_amount / goal.target_amount) * 100
              
              return (
                <div key={goal.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-800">{goal.goal_name}</h4>
                      <p className="text-sm text-gray-500">
                        Deadline: {new Date(goal.deadline).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">
                        {goal.current_amount.toLocaleString()} / {goal.target_amount.toLocaleString()} KZT
                      </div>
                      {goal.feasibility_score && (
                        <div className="text-xs text-green-600 font-medium">
                          Feasibility: {goal.feasibility_score}%
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all"
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                  </div>
                  
                  <div className="text-sm text-gray-600 mt-1">
                    {progress.toFixed(1)}% complete
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

