"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Mic, Music, FileAudio, Sparkles, Zap, Waves, Volume2, Play, CheckCircle2, TrendingUp, Users, Clock } from "lucide-react"
import Link from "next/link"

export function LandingPage() {
  const [demoText, setDemoText] = useState("")
  const [selectedVoice, setSelectedVoice] = useState("Adam")

  const demoVoices = [
    { id: "adam", name: "Adam", accent: "American" },
    { id: "bella", name: "Bella", accent: "British" },
    { id: "charlie", name: "Charlie", accent: "Australian" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Waves className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">Q Studio</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-1">
            <Button variant="ghost" asChild>
              <Link href="#features">Features</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/pricing">Pricing</Link>
            </Button>
          </nav>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section with Demo */}
      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Hero Text */}
            <div className="space-y-6">
              <Badge className="gap-2 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5" />
                AI-Powered Voice Generation
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Transform Text to
                <br />
                <span className="text-primary">Natural Speech</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Create professional AI voices in seconds with access to our exclusive voice cloned marketplace. 
                Perfect for content creators, educators, and businesses. Start with 3,000 free credits.
              </p>
              
              {/* Stats */}
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-2xl font-bold">10K+</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span className="text-2xl font-bold">1M+</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Voices Generated</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-2xl font-bold">&lt;2s</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Average Speed</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <Button size="lg" asChild className="text-base">
                  <Link href="/auth/register">
                    <Sparkles className="mr-2 h-5 w-5" />
                    Get 3,000 Free Credits
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="text-base">
                  <Link href="/auth/login">Sign In</Link>
                </Button>
              </div>
            </div>

            {/* Right: Interactive Demo */}
            <Card className="shadow-2xl border-2">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Volume2 className="h-6 w-6 text-primary" />
                  Try Text to Speech
                </CardTitle>
                <CardDescription>
                  Test our AI voices with your own text. Sign up to unlock full features.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Voice Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Voice</label>
                  <div className="grid grid-cols-3 gap-2">
                    {demoVoices.map((voice) => (
                      <button
                        key={voice.id}
                        onClick={() => setSelectedVoice(voice.name)}
                        className={`p-3 rounded-lg border-2 text-left transition-all ${
                          selectedVoice === voice.name
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <p className="font-semibold text-sm">{voice.name}</p>
                        <p className="text-xs text-muted-foreground">{voice.accent}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Text Input */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Your Text</label>
                    <span className="text-xs text-muted-foreground">
                      {demoText.length} / 500
                    </span>
                  </div>
                  <Textarea
                    value={demoText}
                    onChange={(e) => setDemoText(e.target.value.slice(0, 500))}
                    placeholder="Type or paste your text here to hear it come to life..."
                    rows={6}
                    className="resize-none"
                  />
                </div>

                {/* Generate Button */}
                <Button 
                  size="lg" 
                  className="w-full"
                  disabled={!demoText.trim()}
                  asChild
                >
                  <Link href="/auth/register">
                    <Play className="mr-2 h-4 w-4" />
                    Sign Up to Generate
                  </Link>
                </Button>

                {/* Features List */}
                <div className="pt-2 space-y-2 border-t">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>3,000 free credits on signup</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>Voice cloned marketplace access</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>High-quality audio export</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 md:py-24 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="outline" className="gap-2 px-3 py-1">
              <Zap className="h-3.5 w-3.5" />
              Powerful Features
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold">Everything You Need</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Professional AI voice tools designed for creators, marketers, and businesses
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="p-3 w-fit bg-primary/10 rounded-xl mb-2">
                  <Volume2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Text to Speech</CardTitle>
                <CardDescription className="text-base">
                  Convert any text to natural-sounding speech instantly. Choose from 50+ premium voices in multiple languages and accents.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="p-3 w-fit bg-primary/10 rounded-xl mb-2">
                  <Mic className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Voice Cloned Marketplace</CardTitle>
                <CardDescription className="text-base">
                  Access hundreds of professionally cloned voices or clone your own. Browse our exclusive marketplace of premium voice models ready to use.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="p-3 w-fit bg-primary/10 rounded-xl mb-2">
                  <Music className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Dialog Generation</CardTitle>
                <CardDescription className="text-base">
                  Create multi-speaker conversations with different voices. Perfect for podcasts, videos, and audiobooks.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="p-3 w-fit bg-primary/10 rounded-xl mb-2">
                  <FileAudio className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">HD Audio Export</CardTitle>
                <CardDescription className="text-base">
                  Export studio-quality audio in MP3, WAV, and other formats. Crystal clear sound for any professional use.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="p-3 w-fit bg-primary/10 rounded-xl mb-2">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Lightning Fast</CardTitle>
                <CardDescription className="text-base">
                  Generate audio in under 2 seconds. No waiting, no delays. Get your content ready instantly for any project.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="p-3 w-fit bg-primary/10 rounded-xl mb-2">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">AI Powered</CardTitle>
                <CardDescription className="text-base">
                  Cutting-edge AI models deliver the most natural and expressive voices. Continuous improvements and updates.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <Card className="border-2 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardContent className="p-8 md:p-12 text-center space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold">
                  Ready to Create Amazing Voices?
                </h2>
                <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
                  Join thousands of creators, educators, and businesses using Q Studio. 
                  Start with 3,000 free credits—no credit card required.
                </p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <Button size="lg" asChild className="text-base px-8">
                  <Link href="/auth/register">
                    <Sparkles className="mr-2 h-5 w-5" />
                    Start Free Trial
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="text-base px-8">
                  <Link href="/auth/login">
                    Sign In
                  </Link>
                </Button>
              </div>

              <div className="flex flex-wrap justify-center gap-6 pt-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>3,000 free credits</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-4 bg-muted/20">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Waves className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">Q Studio</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Professional AI voice generation platform for creators and businesses.
              </p>
            </div>
            
            <div className="space-y-3">
              <h3 className="font-semibold">Product</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <Link href="/voice-studio/single-speaker" className="block hover:text-primary">
                  Text to Speech
                </Link>
                <Link href="/voice-studio/dialog" className="block hover:text-primary">
                  Dialog Generation
                </Link>
                <Link href="/library" className="block hover:text-primary">
                  Voice Library
                </Link>
              </div>
            </div>
            
            <div className="space-y-3">
              <h3 className="font-semibold">Company</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <Link href="#" className="block hover:text-primary">
                  About Us
                </Link>
                <Link href="#" className="block hover:text-primary">
                  Pricing
                </Link>
                <Link href="#" className="block hover:text-primary">
                  Contact
                </Link>
              </div>
            </div>
            
            <div className="space-y-3">
              <h3 className="font-semibold">Legal</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <Link href="#" className="block hover:text-primary">
                  Privacy Policy
                </Link>
                <Link href="#" className="block hover:text-primary">
                  Terms of Service
                </Link>
                <Link href="#" className="block hover:text-primary">
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Q Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Also export as default for backward compatibility
export default LandingPage