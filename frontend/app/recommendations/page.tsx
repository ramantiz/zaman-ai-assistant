"use client";

import { useState } from "react";
import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Shield,
  TrendingUp,
  DollarSign,
  Calendar,
  CheckCircle,
} from "lucide-react";

// Metadata is handled in layout.tsx for client components

interface Product {
  id: number;
  name: string;
  profitRate: string;
  type: string;
  isShariaCompliant: boolean;
  description: string;
  minimumBalance: number;
  features: string[];
}

export default function RecommendationsPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Mock product data - in a real app, this would come from an API
  const products: Product[] = [
    {
      id: 1,
      name: "Al-Rajhi Savings Account",
      profitRate: "2.5%",
      type: "Savings",
      isShariaCompliant: true,
      description:
        "Halal savings account with competitive profit rates and no monthly fees",
      minimumBalance: 1000,
      features: [
        "No monthly fees",
        "Online banking",
        "ATM access",
        "Mobile app",
      ],
    },
    {
      id: 2,
      name: "Emirates NBD Home Finance",
      profitRate: "3.2%",
      type: "Home Finance",
      isShariaCompliant: true,
      description:
        "Sharia-compliant home financing solution with flexible payment terms",
      minimumBalance: 50000,
      features: [
        "Flexible payment terms",
        "No hidden fees",
        "Quick approval",
        "Competitive rates",
      ],
    },
    {
      id: 3,
      name: "ADCB Islamic Investment Fund",
      profitRate: "4.1%",
      type: "Investment",
      isShariaCompliant: true,
      description:
        "Halal investment fund with diversified portfolio and professional management",
      minimumBalance: 10000,
      features: [
        "Professional management",
        "Diversified portfolio",
        "Regular updates",
        "Low risk",
      ],
    },
    {
      id: 4,
      name: "FAB Islamic Credit Card",
      profitRate: "0%",
      type: "Credit Card",
      isShariaCompliant: true,
      description:
        "Sharia-compliant credit card with cashback rewards and no annual fee",
      minimumBalance: 0,
      features: [
        "Cashback rewards",
        "No annual fee",
        "Travel insurance",
        "Contactless payments",
      ],
    },
    {
      id: 5,
      name: "DIB Sukuk Investment",
      profitRate: "3.8%",
      type: "Sukuk",
      isShariaCompliant: true,
      description:
        "Islamic bond investment with fixed returns and government backing",
      minimumBalance: 25000,
      features: [
        "Fixed returns",
        "Government backing",
        "Liquidity options",
        "Halal certified",
      ],
    },
    {
      id: 6,
      name: "RAKBANK Islamic Business Account",
      profitRate: "2.8%",
      type: "Business",
      isShariaCompliant: true,
      description:
        "Sharia-compliant business banking with comprehensive features",
      minimumBalance: 5000,
      features: [
        "Business banking",
        "Online portal",
        "Multi-currency",
        "Priority support",
      ],
    },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Savings":
        return <DollarSign className="h-5 w-5" />;
      case "Investment":
        return <TrendingUp className="h-5 w-5" />;
      case "Home Finance":
        return <Calendar className="h-5 w-5" />;
      case "Credit Card":
        return <CheckCircle className="h-5 w-5" />;
      case "Sukuk":
        return <Shield className="h-5 w-5" />;
      case "Business":
        return <Star className="h-5 w-5" />;
      default:
        return <DollarSign className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Savings":
        return "bg-green-100 text-green-800";
      case "Investment":
        return "bg-blue-100 text-blue-800";
      case "Home Finance":
        return "bg-purple-100 text-purple-800";
      case "Credit Card":
        return "bg-orange-100 text-orange-800";
      case "Sukuk":
        return "bg-indigo-100 text-indigo-800";
      case "Business":
        return "bg-pink-100 text-pink-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Product Recommendations
        </h1>
        <p className="text-muted-foreground">
          Discover Sharia-compliant financial products tailored to your goals
          and preferences
        </p>
      </div>

      {/* AI Recommendation Banner */}
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary rounded-full">
              <Star className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold">AI-Powered Recommendations</h3>
              <p className="text-sm text-muted-foreground">
                Based on your financial goals and spending patterns, we've
                selected these Sharia-compliant products that align with your
                needs.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Card
            key={product.id}
            className="hover:shadow-lg transition-shadow cursor-pointer"
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  {getTypeIcon(product.type)}
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                </div>
                <Badge className={getTypeColor(product.type)}>
                  {product.type}
                </Badge>
              </div>
              {product.isShariaCompliant && (
                <div className="flex items-center space-x-1">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-600 font-medium">
                    Sharia Compliant
                  </span>
                </div>
              )}
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Profit Rate</p>
                    <p className="text-2xl font-bold text-primary">
                      {product.profitRate}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Min. Balance
                    </p>
                    <p className="text-lg font-semibold">
                      ${product.minimumBalance.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Key Features:</p>
                  <div className="flex flex-wrap gap-1">
                    {product.features.slice(0, 3).map((feature, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-xs"
                      >
                        {feature}
                      </Badge>
                    ))}
                    {product.features.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{product.features.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button
                    className="flex-1"
                    onClick={() => setSelectedProduct(product)}
                  >
                    View Details
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Apply Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <Card className="fixed inset-4 z-50 bg-background border-2 max-w-2xl mx-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getTypeIcon(selectedProduct.type)}
                <CardTitle className="text-xl">
                  {selectedProduct.name}
                </CardTitle>
              </div>
              <Button variant="ghost" onClick={() => setSelectedProduct(null)}>
                ×
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground">
                  {selectedProduct.description}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-semibold mb-2">Product Details</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Profit Rate:
                      </span>
                      <span className="font-semibold">
                        {selectedProduct.profitRate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Minimum Balance:
                      </span>
                      <span className="font-semibold">
                        ${selectedProduct.minimumBalance.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Sharia Compliant:
                      </span>
                      <span className="font-semibold text-green-600">Yes</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">All Features</h4>
                  <ul className="space-y-1">
                    {selectedProduct.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button className="flex-1">Apply Now</Button>
                <Button variant="outline" className="flex-1">
                  Learn More
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
