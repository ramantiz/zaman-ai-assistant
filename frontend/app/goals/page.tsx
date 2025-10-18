"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GoalCard } from "@/components/ui/GoalCard";
import { TimelineChart } from "@/components/charts/TimelineChart";
import { Plus, Target, Calendar, DollarSign } from "lucide-react";

interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  monthlyContribution: number;
}

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: "1",
      name: "Hajj 2025",
      targetAmount: 50000,
      currentAmount: 15420,
      deadline: "2025-03-01",
      monthlyContribution: 3500,
    },
    {
      id: "2",
      name: "New Car",
      targetAmount: 25000,
      currentAmount: 8500,
      deadline: "2024-12-31",
      monthlyContribution: 2000,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    targetAmount: "",
    deadline: "",
    currentAmount: "0",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newGoal: Goal = {
      id: Date.now().toString(),
      name: formData.name,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: parseFloat(formData.currentAmount),
      deadline: formData.deadline,
      monthlyContribution: 0, // Will be calculated
    };

    // Calculate monthly contribution
    const today = new Date();
    const deadline = new Date(formData.deadline);
    const monthsRemaining = Math.max(
      1,
      Math.ceil(
        (deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30)
      )
    );
    const remainingAmount = newGoal.targetAmount - newGoal.currentAmount;
    newGoal.monthlyContribution = Math.ceil(remainingAmount / monthsRemaining);

    setGoals((prev) => [...prev, newGoal]);
    setFormData({
      name: "",
      targetAmount: "",
      deadline: "",
      currentAmount: "0",
    });
    setShowForm(false);
  };

  // Generate timeline data for the first goal
  const generateTimelineData = () => {
    if (goals.length === 0) return [];

    const goal = goals[0];
    const today = new Date();
    const deadline = new Date(goal.deadline);
    const monthsRemaining = Math.ceil(
      (deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30)
    );

    const data = [];
    let cumulative = goal.currentAmount;

    for (let i = 0; i <= monthsRemaining; i++) {
      const monthDate = new Date(today.getFullYear(), today.getMonth() + i, 1);
      const monthName = monthDate.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });

      if (i > 0) {
        cumulative += goal.monthlyContribution;
      }

      data.push({
        month: monthName,
        amount: i > 0 ? goal.monthlyContribution : 0,
        cumulative: Math.min(cumulative, goal.targetAmount),
      });
    }

    return data;
  };

  const totalTargetAmount = goals.reduce(
    (sum, goal) => sum + goal.targetAmount,
    0
  );
  const totalCurrentAmount = goals.reduce(
    (sum, goal) => sum + goal.currentAmount,
    0
  );
  const totalProgress =
    totalTargetAmount > 0 ? (totalCurrentAmount / totalTargetAmount) * 100 : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Financial Goals</h1>
        <p className="text-muted-foreground">
          Set and track your Islamic financial goals with personalized savings
          plans
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Goals</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{goals.length}</div>
            <p className="text-xs text-muted-foreground">
              Active financial goals
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Target</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${totalTargetAmount.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Across all goals</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Overall Progress
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalProgress.toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              ${totalCurrentAmount.toLocaleString()} saved
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Add Goal Button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold tracking-tight">Your Goals</h2>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="mr-2 h-4 w-4" />
          Add New Goal
        </Button>
      </div>

      {/* Add Goal Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Goal</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Goal Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="e.g., Hajj 2025"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetAmount">Target Amount</Label>
                  <Input
                    id="targetAmount"
                    type="number"
                    value={formData.targetAmount}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        targetAmount: e.target.value,
                      }))
                    }
                    placeholder="50000"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currentAmount">Current Amount</Label>
                  <Input
                    id="currentAmount"
                    type="number"
                    value={formData.currentAmount}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        currentAmount: e.target.value,
                      }))
                    }
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deadline">Target Date</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        deadline: e.target.value,
                      }))
                    }
                    required
                  />
                </div>
              </div>
              <div className="flex space-x-2">
                <Button type="submit">Create Goal</Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Goals List */}
      <div className="space-y-4">
        {goals.map((goal) => (
          <GoalCard
            key={goal.id}
            name={goal.name}
            targetAmount={goal.targetAmount}
            currentAmount={goal.currentAmount}
            deadline={goal.deadline}
            monthlyContribution={goal.monthlyContribution}
          />
        ))}
      </div>

      {/* Timeline Visualization */}
      {goals.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Savings Timeline - {goals[0].name}</CardTitle>
          </CardHeader>
          <CardContent>
            <TimelineChart data={generateTimelineData()} />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
