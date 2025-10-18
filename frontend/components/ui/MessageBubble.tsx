"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: string;
  isUser: boolean;
  timestamp?: string;
}

export function MessageBubble({
  message,
  isUser,
  timestamp,
}: MessageBubbleProps) {
  return (
    <div
      className={cn(
        "flex w-full mb-4",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <Card
        className={cn(
          "max-w-[80%]",
          isUser ? "bg-primary text-primary-foreground" : "bg-muted"
        )}
      >
        <CardContent className="p-3">
          <p className="text-sm">{message}</p>
          {timestamp && (
            <p
              className={cn(
                "text-xs mt-1 opacity-70",
                isUser ? "text-primary-foreground" : "text-muted-foreground"
              )}
            >
              {timestamp}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
