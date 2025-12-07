import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FeatureCard } from "@/components/ui/feature-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BarChart3, Globe2, Share2, Zap, TrendingUp, AlertTriangle } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/abstract_visualization_of_social_data_trends_in_emerging_markets.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.2),transparent_70%)]"></div>
        </div>
        
        <div className="container mx-auto relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="outline" className="mb-6 border-primary/50 text-primary px-4 py-1">
              New: Vernacular Signal Engine v2.0
            </Badge>
            <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-6">
              Predict Demand in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Emerging Markets</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-lg">
              The first vernacular social-signal forecasting engine. Anticipate micro-trends 7-14 days in advance, preventing stockouts and overstocking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                  Start Forecasting <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                View Case Studies
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden border border-border shadow-2xl shadow-primary/20">
               <img 
                src={heroImage} 
                alt="Social Signal Visualization" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section id="solution" className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-display font-bold mb-4">Why Legacy Tools Fail</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Western forecasting models rely on stable history. Emerging markets are chaotic, driven by micro-trends and informal commerce.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl bg-destructive/5 border border-destructive/20">
              <AlertTriangle className="w-10 h-10 text-destructive mb-4" />
              <h3 className="text-xl font-bold mb-2">The Problem</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>• Western demand cycles don't apply</li>
                <li>• "Dark" sales data via WhatsApp/Telegram</li>
                <li>• 35-50% Forecast Errors</li>
                <li>• 20-30% Revenue Loss</li>
              </ul>
            </div>

            <div className="flex items-center justify-center">
              <ArrowRight className="w-12 h-12 text-muted-foreground/30 rotate-90 md:rotate-0" />
            </div>

            <div className="p-8 rounded-xl bg-primary/5 border border-primary/20">
              <Zap className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">The Sigro Solution</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li>• Vernacular Social-Signal Engine</li>
                <li>• Real-time Reels/Moj/TikTok analysis</li>
                <li>• 20-30% Reduction in Stockouts</li>
                <li>• 7-14 Day Lead Time on Trends</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <h2 className="text-3xl lg:text-5xl font-display font-bold mb-4">Built for Chaos</h2>
            <p className="text-muted-foreground text-lg">
              Engineered to decode the noise of emerging markets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={Share2}
              title="Vernacular Signal Engine"
              description="Captures real-time signals from Reels, ShareChat, and Moj in regional languages to detect trends before they hit sales data."
            />
            <FeatureCard 
              icon={TrendingUp}
              title="Spike Prediction Module"
              description="Identifies micro-trends with 5-10 day lifecycles, giving you actionable alerts to ramp up production or inventory."
            />
            <FeatureCard 
              icon={BarChart3}
              title="Sparse-Data Models"
              description="Designed for brands with limited or irregular sales history, using attribute-based clustering instead of pure time-series."
            />
            <FeatureCard 
              icon={Globe2}
              title="Informal Commerce Tracking"
              description="Integrates signals from informal channels like WhatsApp catalogs and Telegram groups where real trade happens."
            />
            <FeatureCard 
              icon={Zap}
              title="Inventory Optimization"
              description="Directly translates demand signals into reorder guidance, improving working capital efficiency by 10-20%."
            />
            <FeatureCard 
              icon={AlertTriangle}
              title="Disruption Scenarios"
              description="Short-horizon festival and disruption planning to navigate the volatility of emerging market logistics."
            />
          </div>
        </div>
      </section>

      {/* Market Stats */}
      <section id="market" className="py-24 bg-gradient-to-b from-card/50 to-background border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-display font-bold text-primary mb-2">$200B</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Annual Losses in EM</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-display font-bold text-accent mb-2">35%</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">India D2C CAGR</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-display font-bold text-primary mb-2">$3B</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">TAM for EM Forecasting</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-display font-bold text-accent mb-2">5-7 Days</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Social Signal Lead Time</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4 text-center">
        <div className="bg-primary/10 border border-primary/20 rounded-3xl p-12 lg:p-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
          
          <h2 className="text-3xl lg:text-5xl font-display font-bold mb-6 relative z-10">Stop Guessing. Start Predicting.</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto relative z-10">
            Join the D2C brands saving 20-30% on lost revenue by listening to the market before it speaks.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 relative z-10">
              Get Started with Sigro
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
