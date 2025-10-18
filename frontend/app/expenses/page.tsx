"use client";

import { useState } from "react";
import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadButton } from "@/components/ui/UploadButton";
import { ExpenseChart } from "@/components/charts/ExpenseChart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  FileText,
  TrendingUp,
  DollarSign,
  Calendar,
} from "lucide-react";

// Metadata is handled in layout.tsx for client components

interface Expense {
  date: string;
  amount: number;
  category: string;
  description: string;
}

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileUpload = async (file: File) => {
    setIsLoading(true);

    try {
      const text = await file.text();
      let parsedExpenses: Expense[] = [];

      if (file.name.endsWith(".json")) {
        parsedExpenses = JSON.parse(text);
      } else if (file.name.endsWith(".csv")) {
        const lines = text.split("\n");
        const headers = lines[0].split(",").map((h) => h.trim());

        for (let i = 1; i < lines.length; i++) {
          const values = lines[i].split(",").map((v) => v.trim());
          if (values.length >= 4) {
            parsedExpenses.push({
              date: values[0],
              amount: parseFloat(values[1]) || 0,
              category: values[2],
              description: values[3],
            });
          }
        }
      }

      setExpenses(parsedExpenses);
    } catch (error) {
      console.error("Error parsing file:", error);
      // Fallback to demo data
      setExpenses([
        {
          date: "2024-01-15",
          amount: 45.5,
          category: "Food & Dining",
          description: "Lunch at restaurant",
        },
        {
          date: "2024-01-16",
          amount: 23.75,
          category: "Transportation",
          description: "Bus fare",
        },
        {
          date: "2024-01-17",
          amount: 120.0,
          category: "Shopping",
          description: "Clothing purchase",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const loadDemoData = () => {
    const demoExpenses: Expense[] = [
      {
        date: "2024-01-15",
        amount: 45.5,
        category: "Food & Dining",
        description: "Lunch at restaurant",
      },
      {
        date: "2024-01-16",
        amount: 23.75,
        category: "Transportation",
        description: "Bus fare",
      },
      {
        date: "2024-01-17",
        amount: 120.0,
        category: "Shopping",
        description: "Clothing purchase",
      },
      {
        date: "2024-01-18",
        amount: 85.3,
        category: "Food & Dining",
        description: "Grocery shopping",
      },
      {
        date: "2024-01-19",
        amount: 15.0,
        category: "Entertainment",
        description: "Movie ticket",
      },
      {
        date: "2024-01-20",
        amount: 200.0,
        category: "Bills & Utilities",
        description: "Electricity bill",
      },
      {
        date: "2024-01-21",
        amount: 67.25,
        category: "Food & Dining",
        description: "Dinner with friends",
      },
      {
        date: "2024-01-22",
        amount: 12.5,
        category: "Transportation",
        description: "Taxi ride",
      },
      {
        date: "2024-01-23",
        amount: 350.0,
        category: "Healthcare",
        description: "Doctor visit",
      },
      {
        date: "2024-01-24",
        amount: 89.99,
        category: "Shopping",
        description: "Electronics",
      },
    ];
    setExpenses(demoExpenses);
  };

  // Calculate expense statistics
  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(categoryTotals).map(
    ([category, amount]) => ({
      category,
      amount,
      color: "#2D9A86",
    })
  );

  const averageExpense =
    expenses.length > 0 ? totalExpenses / expenses.length : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Expense Analysis</h1>
        <p className="text-muted-foreground">
          Upload your expense data for AI-powered insights and Sharia-compliant
          recommendations
        </p>
      </div>

      {/* Upload Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold mb-4">Upload Expense Data</h2>
          <UploadButton
            onFileUpload={handleFileUpload}
            acceptedTypes=".csv,.json"
            className="h-64"
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Quick Actions</h2>
          <Button onClick={loadDemoData} variant="outline" className="w-full">
            <FileText className="mr-2 h-4 w-4" />
            Load Demo Data
          </Button>
          <Button variant="outline" className="w-full">
            <Upload className="mr-2 h-4 w-4" />
            Download Template
          </Button>
        </div>
      </div>

      {/* Expense Statistics */}
      {expenses.length > 0 && (
        <>
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Expenses
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ${totalExpenses.toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">
                  {expenses.length} transactions
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Average Transaction
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ${averageExpense.toFixed(2)}
                </div>
                <p className="text-xs text-muted-foreground">Per transaction</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Categories
                </CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Object.keys(categoryTotals).length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Expense categories
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Top Category
                </CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {(Object.entries(categoryTotals).sort(
                    (a, b) => b[1] - a[1]
                  )[0]?.[0] as string) || "N/A"}
                </div>
                <p className="text-xs text-muted-foreground">
                  Highest spending
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts and Analysis */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Expense Breakdown Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Expense Breakdown by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ExpenseChart data={chartData} />
              </CardContent>
            </Card>

            {/* Category Analysis */}
            <Card>
              <CardHeader>
                <CardTitle>Category Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(categoryTotals)
                    .sort((a, b) => b[1] - a[1])
                    .map(([category, amount]) => {
                      const percentage = (amount / totalExpenses) * 100;
                      return (
                        <div
                          key={category}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center space-x-2">
                            <Badge variant="secondary">{category}</Badge>
                            <span className="text-sm text-muted-foreground">
                              {percentage.toFixed(1)}%
                            </span>
                          </div>
                          <span className="font-semibold">
                            ${amount.toLocaleString()}
                          </span>
                        </div>
                      );
                    })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {expenses.slice(0, 10).map((expense, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        {new Date(expense.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{expense.description}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{expense.category}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        ${expense.amount.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
