import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Car, Wrench, CalendarCheck, BarChart3,
  Shield, Clock, Star, ArrowRight, CheckCircle
} from "lucide-react";

const features = [
  {
    icon: CalendarCheck,
    title: "Easy Booking",
    description: "Book your service appointment in under 2 minutes. Choose your slot, pick your service.",
  },
  {
    icon: Clock,
    title: "Real-time Tracking",
    description: "Watch your vehicle's service progress live. No more wondering what's happening.",
  },
  {
    icon: Wrench,
    title: "Expert Mechanics",
    description: "Certified technicians with detailed diagnostics and transparent reporting.",
  },
  {
    icon: BarChart3,
    title: "Full History",
    description: "Complete maintenance records for every vehicle you own, forever.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your vehicle data and personal information is encrypted and protected.",
  },
  {
    icon: Star,
    title: "Quality Assured",
    description: "Every job reviewed and quality-checked before delivery.",
  },
];

const steps = [
  { step: "01", title: "Add Your Vehicle", description: "Register your car with make, model and details." },
  { step: "02", title: "Book a Service", description: "Choose service type and pick an available time slot." },
  { step: "03", title: "Track Progress", description: "Get live updates as mechanics work on your vehicle." },
  { step: "04", title: "Collect & Go", description: "Review the service report and pick up your vehicle." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Car className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">AutoServe</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6">
            🚗 Vehicle Service Made Simple
          </Badge>
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6">
            Your Car Deserves{" "}
            <span className="text-primary">Expert Care</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Book service appointments, track repairs in real-time, and maintain complete service history — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="gap-2">
                Book a Service <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">View Dashboard</Button>
            </Link>
          </div>
          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            {["No credit card required", "Free to get started", "Cancel anytime"].map((t) => (
              <div key={t} className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Everything You Need</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A complete platform for vehicle owners, mechanics, and service managers.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-xl border bg-card p-6 hover:shadow-md transition-shadow">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">How It Works</h2>
            <p className="text-muted-foreground">Four simple steps to a serviced vehicle.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ step, title, description }) => (
              <div key={step} className="text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold mb-4">
                  {step}
                </div>
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Ready to Get Started?</h2>
          <p className="opacity-80 mb-8">
            Join thousands of vehicle owners who trust AutoServe for their maintenance needs.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="gap-2">
              Create Free Account <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-4 text-center text-sm text-muted-foreground">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Car className="h-4 w-4" />
          <span className="font-semibold text-foreground">AutoServe</span>
        </div>
        <p>© {new Date().getFullYear()} AutoServe. All rights reserved.</p>
      </footer>
    </div>
  );
}