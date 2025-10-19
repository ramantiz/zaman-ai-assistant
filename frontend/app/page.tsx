import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  MessageCircle,
  Target,
  Upload,
  Star,
  Shield,
  TrendingUp,
  DollarSign,
  Users,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import { TypingAnimation } from "@/components/typing-animation";

export const metadata: Metadata = {
  title: "Zaman AI Assistant - Islamic Banking Made Simple",
  description:
    "AI-powered Islamic banking app that helps you plan goals, analyze expenses, and get Sharia-compliant financial recommendations.",
};

export default function HomePage() {
  const features = [
    {
      icon: MessageCircle,
      title: "AI Chat Assistant",
      description:
        "Get personalized Islamic banking advice and financial guidance from our AI assistant",
      href: "/chat",
    },
    {
      icon: Target,
      title: "Goal Planning",
      description:
        "Set and track your financial goals with Sharia-compliant savings plans",
      href: "/goals",
    },
    {
      icon: Upload,
      title: "Expense Analysis",
      description: "Upload and analyze your expenses with AI-powered insights",
      href: "/expenses",
    },
    {
      icon: Star,
      title: "Product Recommendations",
      description:
        "Discover Sharia-compliant financial products tailored to your needs",
      href: "/recommendations",
    },
  ];

  const benefits = [
    {
      icon: Shield,
      title: "100% Sharia Compliant",
      description:
        "All recommendations and products are verified to be halal and Sharia-compliant",
    },
    {
      icon: TrendingUp,
      title: "AI-Powered Insights",
      description:
        "Advanced AI analyzes your financial patterns to provide personalized recommendations",
    },
    {
      icon: Users,
      title: "Community Driven",
      description:
        "Built by Muslims, for Muslims, with community feedback and Islamic principles",
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-background"></div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-32 h-20 bg-primary/10 rounded-2xl transform rotate-12 animate-float"></div>
        <div className="absolute top-40 right-20 w-24 h-16 bg-accent/20 rounded-xl transform -rotate-12 animate-float-delayed"></div>
        <div className="absolute bottom-32 left-1/4 w-20 h-20 bg-primary/5 rounded-full transform rotate-45 animate-rotate-slow"></div>

        {/* Main Content */}
        <div className="relative z-10 w-full">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Content */}
              <div className="space-y-8">
                <div className="space-y-6">
                  <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">
                    <span className="block text-foreground">CONTROL YOUR</span>
                    <span className="block gradient-text-animated">
                      ISLAMIC FINANCE
                    </span>
                  </h1>
                  <p className="text-xl lg:text-2xl text-muted-foreground max-w-lg">
                    Bank without all the fees—save, invest, and grow your money
                    the halal way.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-transparent text-black px-8 py-4 text-lg rounded-2xl border border-[#2D9A86] shadow-lg"
                  >
                    <Link href="/dashboard">Get Started</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="bg-[#EEFE6D] hover:bg-[#EEFE6D]/90 text-black px-8 py-4 text-lg rounded-2xl shadow-lg shadow-[#EEFE6D]/20 font-semibold"
                  >
                    <Link href="/chat">Try AI Chat</Link>
                  </Button>
                </div>

                <div className="flex items-center gap-8 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Sharia Compliant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>AI-Powered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Free to Use</span>
                  </div>
                </div>
              </div>

              {/* Right Side - 3D Elements */}
              <div className="relative">
                {/* Angled Cards */}
                <div className="absolute top-0 left-0 transform rotate-12 z-20 animate-float">
                  <div className="w-48 h-32 bg-gradient-to-br from-primary to-primary/80 rounded-2xl shadow-2xl p-4 flex flex-col justify-between card-3d">
                    <div className="flex justify-between items-start">
                      <div className="w-8 h-6 bg-white/20 rounded"></div>
                      <DollarSign className="w-6 h-6 text-white" />
                    </div>
                    <div className="space-y-2">
                      <div className="text-white text-xs">ZAMAN CARD</div>
                      <div className="text-white text-sm font-mono">
                        •••• •••• •••• 1234
                      </div>
                      <div className="text-white text-xs">Ahmed Hassan</div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-8 left-16 transform rotate-6 z-10 animate-float-delayed">
                  <div className="w-44 h-28 bg-gradient-to-br from-accent to-accent/80 rounded-xl shadow-xl p-3 flex flex-col justify-between card-3d">
                    <div className="flex justify-between items-start">
                      <div className="w-6 h-4 bg-white/20 rounded"></div>
                      <Star className="w-4 h-4 text-black" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-black text-xs font-bold">
                        SAVINGS
                      </div>
                      <div className="text-black text-xs">Halal Investment</div>
                    </div>
                  </div>
                </div>

                {/* Phone Mockup */}
                <div className="absolute top-32 right-8 transform -rotate-12 z-30 animate-scale-pulse">
                  <div className="w-40 h-72 bg-gradient-to-b from-gray-900 to-gray-800 rounded-3xl shadow-2xl p-2 card-3d">
                    <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
                      <div className="p-4 h-full flex flex-col">
                        <div className="text-center mb-4">
                          <div className="w-12 h-12 bg-primary rounded-full mx-auto mb-2 flex items-center justify-center">
                            <Target className="w-6 h-6 text-white" />
                          </div>
                          <div className="text-sm font-semibold">
                            Goal Progress
                          </div>
                        </div>

                        {/* Circular Progress */}
                        <div className="relative w-24 h-24 mx-auto mb-4">
                          <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
                          <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent transform rotate-45"></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-lg font-bold text-primary">
                              73%
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span>Hajj Fund</span>
                            <span className="font-semibold">$15,420</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Car Savings</span>
                            <span className="font-semibold">$8,500</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Emergency</span>
                            <span className="font-semibold">$2,000</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Coins */}
                <div className="absolute bottom-20 left-12 transform rotate-45 animate-rotate-slow">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent/80 rounded-full shadow-lg flex items-center justify-center">
                    <DollarSign className="w-8 h-8 text-black" />
                  </div>
                </div>

                <div className="absolute bottom-32 right-16 transform -rotate-12 animate-float">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full shadow-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Receipt Printer Effect */}
                <div className="absolute bottom-0 right-0 transform rotate-6">
                  <div className="w-32 h-16 bg-white rounded-lg shadow-lg flex items-center justify-center">
                    <div className="w-24 h-1 bg-primary rounded"></div>
                  </div>
                  <div className="w-28 h-20 bg-gradient-to-r from-primary to-primary/60 transform -translate-y-4 rotate-3 rounded shadow-lg flex items-center justify-center">
                    <div className="text-white text-xs font-mono text-center">
                      <div>ZAMAN AI</div>
                      <div>RECEIPT</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-muted-foreground animate-bounce">
          <span className="text-sm mb-2">SCROLL DOWN</span>
          <div className="w-6 h-6 border-r-2 border-b-2 border-muted-foreground transform rotate-45"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">
            Powerful Features
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to manage your finances in accordance with
            Islamic principles
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="p-2 bg-primary/10 rounded-lg w-fit">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    {feature.description}
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <Link href={feature.href}>Explore</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* AI Mentor Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2D9A86]/5 via-background to-[#EEFE6D]/5 py-20 px-8 border border-[#2D9A86]/10">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#2D9A86]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#EEFE6D]/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2D9A86]/10 border border-[#2D9A86]/20">
                <Sparkles className="w-4 h-4 text-[#2D9A86]" />
                <span className="text-[#2D9A86] text-sm font-medium">
                  Designed for Muslims
                </span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Your AI Mentor for Financial Habits and Goals
              </h2>

              <p className="text-xl text-muted-foreground leading-relaxed">
                Just tell Zaman what you dream of — and it builds your savings
                roadmap for you.
              </p>

              <p className="text-base text-muted-foreground leading-relaxed">
                Zaman understands your goals and turns them into smart,
                Sharia-compliant financial plans.
              </p>

              <div className="pt-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#EEFE6D] hover:bg-[#EEFE6D]/90 text-black px-8 py-6 text-lg rounded-2xl shadow-lg shadow-[#EEFE6D]/20 font-semibold"
                >
                  <Link href="/chat">Try Demo</Link>
                </Button>
              </div>
            </div>

            {/* Right Side - AI Prompt Box */}
            <div className="relative">
              {/* Main prompt card */}
              <div className="bg-card rounded-3xl shadow-2xl overflow-hidden border border-border">
                {/* Header */}
                <div className="p-6 border-b border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2D9A86] to-[#2D9A86]/80 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-1">
                        Zaman AI Assistant
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Ask anything and get intelligent responses
                      </p>
                    </div>
                  </div>
                </div>

                {/* Input area with typing animation */}
                <div className="p-6">
                  <div className="bg-muted/50 rounded-2xl p-6 min-h-[140px] flex items-center border border-border/50">
                    <TypingAnimation
                      prompts={[
                        "I want to start saving money...",
                        "Help me buy a car in 2 years...",
                        "I want to prepare for Umrah next spring...",
                        "Create a budget for my wedding...",
                        "How can I invest in halal stocks?",
                      ]}
                      className="text-base"
                    />
                  </div>

                  <div className="mt-3 text-xs text-muted-foreground text-right">
                    CTRL/CMD + Enter to send
                  </div>
                </div>

                {/* Quick prompts */}
                <div className="px-6 pb-6">
                  <div className="mb-3">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Quick Prompts
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-4 py-2 text-sm bg-background border border-border rounded-xl hover:bg-muted/50 transition-colors text-foreground">
                      Plan my savings
                    </button>
                    <button className="px-4 py-2 text-sm bg-background border border-border rounded-xl hover:bg-muted/50 transition-colors text-foreground">
                      Budget advice
                    </button>
                    <button className="px-4 py-2 text-sm bg-background border border-border rounded-xl hover:bg-muted/50 transition-colors text-foreground">
                      Halal investments
                    </button>
                  </div>
                </div>

                {/* Footer with status */}
                <div className="px-6 py-4 bg-muted/30 border-t border-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#2D9A86] rounded-full animate-pulse"></div>
                    <span className="text-xs font-medium text-[#2D9A86]">
                      Sharia-Compliant Ready
                    </span>
                  </div>
                  <Button
                    size="sm"
                    className="bg-[#2D9A86] hover:bg-[#2D9A86]/90 text-white rounded-xl"
                  >
                    Send →
                  </Button>
                </div>
              </div>

              {/* Floating accent elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#EEFE6D]/20 rounded-2xl rotate-12 blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#2D9A86]/10 rounded-2xl -rotate-12 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">
            Why Choose Zaman AI?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Built specifically for the Muslim community with Islamic principles
            at its core
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <Card key={benefit.title}>
                <CardHeader>
                  <div className="p-2 bg-accent/20 rounded-lg w-fit">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/50 rounded-lg p-8">
        <div className="grid gap-8 md:grid-cols-4 text-center">
          <div>
            <div className="text-3xl font-bold text-primary">500+</div>
            <div className="text-sm text-muted-foreground">Active Users</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">$2M+</div>
            <div className="text-sm text-muted-foreground">Goals Set</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">98%</div>
            <div className="text-sm text-muted-foreground">
              Sharia Compliance
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">24/7</div>
            <div className="text-sm text-muted-foreground">AI Support</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to Transform Your Financial Journey?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of Muslims who are already using our platform to
            achieve their financial goals with confidence and peace of mind.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-[#EEFE6D] hover:bg-[#EEFE6D]/90 text-black px-8 py-6 text-lg rounded-2xl shadow-lg shadow-[#EEFE6D]/20 font-semibold"
          >
            <Link href="/dashboard">Start Your Journey</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/recommendations">View Products</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
