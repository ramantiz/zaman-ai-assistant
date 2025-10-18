"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface GoalCardProps {
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  monthlyContribution: number;
}

export function GoalCard({
  name,
  targetAmount,
  currentAmount,
  deadline,
  monthlyContribution,
}: GoalCardProps) {
  const progress = (currentAmount / targetAmount) * 100;
  const remainingAmount = targetAmount - currentAmount;
  const monthsRemaining = Math.ceil(remainingAmount / monthlyContribution);

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{name}</CardTitle>
          <Badge variant="secondary">{progress.toFixed(1)}%</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm text-muted-foreground mb-1">
              <span>Progress</span>
              <span>
                ${currentAmount.toLocaleString()} / $
                {targetAmount.toLocaleString()}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Monthly Contribution</p>
              <p className="font-semibold">${monthlyContribution}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Months Remaining</p>
              <p className="font-semibold">{monthsRemaining}</p>
            </div>
          </div>

          <div>
            <p className="text-muted-foreground text-sm">Target Date</p>
            <p className="font-semibold">{deadline}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
