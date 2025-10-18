import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GoalCard } from "@/components/ui/GoalCard";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  TrendingUp,
  Target,
  MessageCircle,
  Upload,
  DollarSign,
  Calendar,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard - Zaman AI Assistant",
  description:
    "Overview of your financial goals, expenses, and AI recommendations",
};

// Mock data for demo
const mockData = {
  totalSaved: 15420,
  goalsProgress: [
    {
      name: "Hajj 2025",
      targetAmount: 50000,
      currentAmount: 15420,
      deadline: "March 2025",
      monthlyContribution: 3500,
    },
    {
      name: "New Car",
      targetAmount: 25000,
      currentAmount: 8500,
      deadline: "December 2024",
      monthlyContribution: 2000,
    },
  ],
  lastAISuggestion:
    "Based on your spending patterns, consider opening a Sharia-compliant savings account with Emirates NBD for better returns on your Hajj fund.",
  recentExpenses: {
    total: 2450,
    categories: [
      { name: "Food & Dining", amount: 850, percentage: 35 },
      { name: "Transportation", amount: 420, percentage: 17 },
      { name: "Shopping", amount: 680, percentage: 28 },
      { name: "Bills", amount: 500, percentage: 20 },
    ],
  },
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's your financial overview.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Saved</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${mockData.totalSaved.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Goals</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockData.goalsProgress.length}
            </div>
            <p className="text-xs text-muted-foreground">
              On track for completion
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Monthly Expenses
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${mockData.recentExpenses.total.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">-5% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              AI Recommendations
            </CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              New suggestions available
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Goals Progress */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">
              Your Goals
            </h2>
            <Badge variant="secondary">2 Active</Badge>
          </div>
          <div className="space-y-4">
            {mockData.goalsProgress.map((goal, index) => (
              <GoalCard
                key={index}
                name={goal.name}
                targetAmount={goal.targetAmount}
                currentAmount={goal.currentAmount}
                deadline={goal.deadline}
                monthlyContribution={goal.monthlyContribution}
              />
            ))}
          </div>
        </div>

        {/* AI Suggestions & Expenses */}
        <div className="space-y-6">
          {/* Latest AI Suggestion */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageCircle className="h-5 w-5" />
                <span>Latest AI Suggestion</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {mockData.lastAISuggestion}
              </p>
              <div className="flex space-x-2">
                <Badge variant="outline">Sharia Compliant</Badge>
                <Badge variant="outline">High Return</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Expense Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5" />
                <span>This Month's Expenses</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockData.recentExpenses.categories.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{category.name}</span>
                      <span className="font-medium">${category.amount}</span>
                    </div>
                    <Progress value={category.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
