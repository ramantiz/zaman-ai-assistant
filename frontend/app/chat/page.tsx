"use client";

import { useState, useRef, useEffect } from "react";
import { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageBubble } from "@/components/ui/MessageBubble";
import { Mic, MicOff, Send, Upload } from "lucide-react";

// Mock AI responses for demo
const mockAIResponses = [
  "Based on your current savings of $15,420, I recommend increasing your monthly contribution to $4,000 to reach your Hajj goal by March 2025. This is achievable by reducing dining out expenses by 20%.",
  "For your car purchase goal, consider the Al-Rajhi Islamic Auto Finance. It offers competitive rates at 3.2% with Sharia-compliant terms and flexible payment options.",
  "Your expense analysis shows you're spending 35% on food and dining. I suggest meal planning and cooking at home more often to save an additional $200-300 monthly.",
  "Great progress on your goals! You're currently on track for both your Hajj and car savings. Keep up the excellent work with your monthly contributions.",
];

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Assalamu alaikum! I'm your Zaman AI Assistant. I'm here to help you with Islamic banking, financial planning, and Sharia-compliant investment advice. How can I assist you today?",
      isUser: false,
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputMessage("");

    // Simulate AI response
    setTimeout(() => {
      const randomResponse =
        mockAIResponses[Math.floor(Math.random() * mockAIResponses.length)];
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: randomResponse,
        isUser: false,
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Voice recording functionality would be implemented here
  };

  const handleFileUpload = () => {
    // File upload functionality would be implemented here
    console.log("File upload clicked");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Chat Assistant</h1>
        <p className="text-muted-foreground">
          Get personalized Islamic banking advice and financial guidance
        </p>
      </div>

      {/* Chat Interface */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Chat Messages */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message.content}
                  isUser={message.isUser}
                  timestamp={message.timestamp}
                />
              ))}
              <div ref={messagesEndRef} />
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={handleFileUpload}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Expense File
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Send className="mr-2 h-4 w-4" />
                  Analyze My Goals
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Send className="mr-2 h-4 w-4" />
                  Get Product Recommendations
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3">Tips</h3>
              <div className="text-sm text-muted-foreground space-y-2">
                <p>• Ask about Sharia-compliant investments</p>
                <p>• Request expense analysis</p>
                <p>• Get goal planning advice</p>
                <p>• Learn about Islamic banking</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Message Input */}
      <Card className="sticky bottom-4">
        <CardContent className="p-4">
          <div className="flex space-x-2">
            <Textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about Islamic banking, your financial goals, or expense analysis..."
              className="flex-1 min-h-[60px] resize-none"
            />
            <div className="flex flex-col space-y-2">
              <Button
                variant={isRecording ? "destructive" : "outline"}
                size="icon"
                onClick={toggleRecording}
              >
                {isRecording ? (
                  <MicOff className="h-4 w-4" />
                ) : (
                  <Mic className="h-4 w-4" />
                )}
              </Button>
              <Button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
