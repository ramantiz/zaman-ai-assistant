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
} from "lucide-react";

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
      <section className="text-center space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center">
            <img
              src="/zaman.svg"
              alt="Zaman AI Assistant"
              className="h-16 sm:h-20 w-auto"
            />
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your intelligent companion for Islamic banking, financial planning,
            and Sharia-compliant investment guidance.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/dashboard">Get Started</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/chat">Try AI Chat</Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3 max-w-4xl mx-auto">
          <div className="flex items-center space-x-2 justify-center">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-sm">Sharia Compliant</span>
          </div>
          <div className="flex items-center space-x-2 justify-center">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-sm">AI-Powered</span>
          </div>
          <div className="flex items-center space-x-2 justify-center">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-sm">Free to Use</span>
          </div>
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
          <Button asChild size="lg">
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
