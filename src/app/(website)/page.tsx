import Link from "next/link"
import { ArrowRight, Zap, BarChart3, MessageSquare, Clock } from "lucide-react"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-between px-4 relative pt-20">
          <div className="absolute inset-0 dark:bg-gradient-to-br dark:from-background dark:via-purple-950/20 dark:to-blue-950/20 bg-gradient-to-br from-background via-background to-secondary/5 -z-10" />
          <div className="absolute top-20 right-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl dark:bg-purple-500/30 -z-10 animate-pulse" />
          <div className="absolute bottom-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl dark:bg-blue-500/30 -z-10 animate-pulse" />

          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text and CTA */}
            <div>
              <div className="inline-block mb-6 px-4 py-2 bg-secondary/10 rounded-full border border-secondary/20">
                <span className="text-secondary font-medium text-sm">Welcome to the future of marketing</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
                Automate Your Social Media
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {" "}
                  Save Time, Grow Faster
                </span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 text-balance">
                Send Instagram DMs automatically, schedule posts, manage replies, and track analytics—all from one
                powerful platform built for Algerian businesses and the MENA region.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  Start for Free <ArrowRight size={20} />
                </Link>
                <button className="px-8 py-4 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary/5 transition-colors">
                  Try the Demo
                </button>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-square">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-secondary/40 rounded-2xl blur-3xl dark:from-primary/60 dark:to-secondary/60 -z-10" />
                <Image
                  src="/hero.png"
                  alt="Auto-DZ Social Media Automation Platform"
                  width={600}
                  height={600}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Preview */}
        <section className="py-20 px-4 bg-card/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features</h2>
              <p className="text-xl text-muted-foreground">
                Everything you need to automate your social media marketing
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-background rounded-xl border border-border hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <MessageSquare className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Auto DMs</h3>
                <p className="text-muted-foreground">
                  Send personalized Instagram DMs automatically based on triggers and schedules.
                </p>
              </div>

              <div className="p-8 bg-background rounded-xl border border-border hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Schedule Posts</h3>
                <p className="text-muted-foreground">
                  Plan and schedule your social media posts across all platforms in advance.
                </p>
              </div>

              <div className="p-8 bg-background rounded-xl border border-border hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Auto Replies</h3>
                <p className="text-muted-foreground">
                  Respond to messages instantly with intelligent auto-reply templates.
                </p>
              </div>

              <div className="p-8 bg-background rounded-xl border border-border hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Analytics</h3>
                <p className="text-muted-foreground">
                  Track performance metrics and gain insights into your social media growth.
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link
                href="/features"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
              >
                Explore All Features <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary to-secondary rounded-2xl p-12 text-center text-primary-foreground">
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Marketing?</h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of businesses automating their social media workflows.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-primary-foreground text-primary rounded-full font-semibold hover:opacity-90 transition-opacity"
            >
              Get Started Today
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
