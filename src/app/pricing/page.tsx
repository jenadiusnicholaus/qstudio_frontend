"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Waves, CheckCircle2, Sparkles, Zap, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "$9",
      period: "/month",
      description: "Perfect for individuals and small projects",
      features: [
        "10,000 credits per month",
        "Access to 50+ voices",
        "HD audio export",
        "Basic support",
        "Commercial usage rights",
      ],
      popular: false,
      comingSoon: true,
    },
    {
      name: "Professional",
      price: "$29",
      period: "/month",
      description: "For content creators and growing businesses",
      features: [
        "50,000 credits per month",
        "All voices + marketplace",
        "Priority generation",
        "Dialog generation",
        "Priority support",
        "Advanced audio controls",
        "API access",
      ],
      popular: true,
      comingSoon: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large teams and organizations",
      features: [
        "Unlimited credits",
        "Custom voice cloning",
        "Dedicated account manager",
        "SLA guarantee",
        "Advanced analytics",
        "Custom integrations",
        "White-label options",
      ],
      popular: false,
      comingSoon: true,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Waves className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">Q Studio</h1>
          </Link>
          <div className="space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/">Home</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center space-y-6 max-w-3xl mx-auto mb-16">
            <Badge className="gap-2 px-3 py-1">
              <Sparkles className="h-3.5 w-3.5" />
              Coming Soon
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Simple, Transparent
              <br />
              <span className="text-primary">Pricing</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Choose the perfect plan for your needs. Start with 3,000 free credits—no credit card required.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={index}
                className={`relative border-2 ${
                  plan.popular 
                    ? "border-primary shadow-2xl scale-105" 
                    : "hover:border-primary/50"
                } transition-all`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="px-4 py-1">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                {plan.comingSoon && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="text-xs">
                      Coming Soon
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <CardDescription className="text-base mb-6">
                    {plan.description}
                  </CardDescription>
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-5xl font-bold">{plan.price}</span>
                      {plan.period && (
                        <span className="text-muted-foreground">{plan.period}</span>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    size="lg" 
                    className="w-full"
                    variant={plan.popular ? "default" : "outline"}
                    disabled={plan.comingSoon}
                  >
                    {plan.comingSoon ? "Coming Soon" : "Get Started"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Free Tier Info */}
          <Card className="mt-12 max-w-4xl mx-auto border-2 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardContent className="p-8 text-center space-y-6">
              <div className="space-y-3">
                <Badge className="gap-2 px-3 py-1">
                  <Zap className="h-3.5 w-3.5" />
                  Free Tier Available Now
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold">
                  Start with 3,000 Free Credits
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Try Q Studio risk-free. Get full access to our voice generation platform with no credit card required.
                </p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>Access to 50+ voices</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>HD audio export</span>
                </div>
              </div>

              <Button size="lg" asChild className="text-base px-8 mt-4">
                <Link href="/auth/register">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Sign Up Free
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section Placeholder */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">
              Everything you need to know about our pricing
            </p>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">What are credits?</CardTitle>
                <CardDescription>
                  Credits are used to generate audio. Each character of text uses approximately 1 credit. 
                  For example, 100 characters = ~100 credits.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Can I change my plan later?</CardTitle>
                <CardDescription>
                  Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Do unused credits roll over?</CardTitle>
                <CardDescription>
                  Paid plan credits roll over for up to 3 months. Free tier credits reset monthly.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">What payment methods do you accept?</CardTitle>
                <CardDescription>
                  We accept all major credit cards, PayPal, and offer invoicing for Enterprise customers.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-4 bg-muted/20">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Waves className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Q Studio</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; 2026 Q Studio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
