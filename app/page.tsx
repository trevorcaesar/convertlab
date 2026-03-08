"use client";

import { useState } from "react";

export default function ConvertLabLanding() {
  const [email, setEmail] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGetStarted = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      alert("🚀 Redirecting to ConvertLab builder...");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navigation */}
      <nav className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-md fixed top-0 left-0 right-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center font-bold text-white">
              C
            </div>
            <span className="text-xl font-bold">ConvertLab</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#features"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              How It Works
            </a>
            <a
              href="#pricing"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Pricing
            </a>
            <button
              onClick={handleGetStarted}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-red-500/10" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 text-orange-400 text-sm mb-8">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            Now in Beta — Generate unlimited pages
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Landing Pages That{" "}
            <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              Actually Convert
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Stop generating generic AI pages that look like every other site.
            ConvertLab bakes direct-response marketing frameworks into every
            page it creates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-gray-900 border border-gray-800 rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 w-full sm:w-80"
            />
            <button
              onClick={handleGetStarted}
              disabled={isGenerating}
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? "Generating..." : "Generate Your Page"}
            </button>
          </div>

          {/* Social Proof */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gray-700 border-2 border-gray-950"
                  />
                ))}
              </div>
              <span>2,400+ marketers</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-orange-400">★</span>
              <span>4.9/5 rating</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-orange-400">⚡</span>
              <span>30-second setup</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              7 Conversion Frameworks,{" "}
              <span className="text-orange-400">Baked In</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Most AI copywriters output safe, generic text. ConvertLab uses
              battle-tested direct-response frameworks that actually drive
              conversions.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "📊",
                title: "Value Equation Audit",
                desc: "Automatic scoring on perceived value vs. perceived risk. Get a conversion score before you publish.",
              },
              {
                icon: "✨",
                title: "MAGIC Headlines",
                desc: "7-step headline framework that stops the scroll. Generated headlines tested across 10M+ ad impressions.",
              },
              {
                icon: "🎯",
                title: "Pain Specificity Scanner",
                desc: "Converts vague pain points into visceral, specific language that makes your prospect feel understood.",
              },
              {
                icon: "🛡️",
                title: "Guarantee Builder",
                desc: "Creates risk-reversal guarantees tailored to your offer. Removes all friction from the buying decision.",
              },
              {
                icon: "💎",
                title: "Value Stack Visualizer",
                desc: "Shows every component of value in a compelling visual format. Make your offer impossible to refuse.",
              },
              {
                icon: "🗣️",
                title: "Objection Pre-emptor",
                desc: "Proactively addresses common objections before they even form in your prospect's mind.",
              },
              {
                icon: "🎨",
                title: "UX Patterns That Convert",
                desc: "Implements proven conversion UI patterns. Above the fold optimization, social proof placement, CTA styling.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-orange-500/50 transition-all group"
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              From Idea to{" "}
              <span className="text-orange-400">Live Page</span> in 3 Steps
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Describe Your Offer",
                desc: "Tell us what you're selling. Product, service, course, coaching — any offer, any price point.",
              },
              {
                step: "02",
                title: "AI Applies Frameworks",
                desc: "Our AI analyzes your offer and applies the optimal conversion frameworks automatically.",
              },
              {
                step: "03",
                title: "Publish & A/B Test",
                desc: "Get a live page with built-in A/B testing. Optimize based on real conversion data.",
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-bold text-gray-800 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 -right-4 text-gray-700 text-2xl">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple, Transparent{" "}
              <span className="text-orange-400">Pricing</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Starter */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-2">Starter</h3>
              <div className="text-4xl font-bold mb-4">$0</div>
              <p className="text-gray-400 text-sm mb-6">
                Perfect for testing the waters
              </p>
              <ul className="space-y-3 text-sm text-gray-300 mb-8">
                <li className="flex items-center gap-2">✓ 3 landing pages/month</li>
                <li className="flex items-center gap-2">✓ Basic frameworks</li>
                <li className="flex items-center gap-2">✓ ConvertLab subdomain</li>
                <li className="flex items-center gap-2">✓ Email support</li>
              </ul>
              <button className="w-full border border-gray-700 hover:border-orange-500 text-white py-3 rounded-xl font-medium transition-colors">
                Start Free
              </button>
            </div>

            {/* Pro */}
            <div className="bg-gradient-to-b from-orange-500/10 to-gray-900 border border-orange-500/30 rounded-2xl p-8 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </div>
              <h3 className="text-xl font-semibold mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-4">
                $49
                <span className="text-lg text-gray-400 font-normal">/mo</span>
              </div>
              <p className="text-gray-400 text-sm mb-6">For serious marketers</p>
              <ul className="space-y-3 text-sm text-gray-300 mb-8">
                <li className="flex items-center gap-2">✓ Unlimited pages</li>
                <li className="flex items-center gap-2">✓ All 7 frameworks</li>
                <li className="flex items-center gap-2">✓ Custom domains</li>
                <li className="flex items-center gap-2">✓ A/B testing</li>
                <li className="flex items-center gap-2">✓ Analytics dashboard</li>
                <li className="flex items-center gap-2">✓ Priority support</li>
              </ul>
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-medium transition-colors">
                Start Pro Trial
              </button>
            </div>

            {/* Agency */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-2">Agency</h3>
              <div className="text-4xl font-bold mb-4">
                $149
                <span className="text-lg text-gray-400 font-normal">/mo</span>
              </div>
              <p className="text-gray-400 text-sm mb-6">For teams and agencies</p>
              <ul className="space-y-3 text-sm text-gray-300 mb-8">
                <li className="flex items-center gap-2">✓ Everything in Pro</li>
                <li className="flex items-center gap-2">✓ White-label</li>
                <li className="flex items-center gap-2">✓ API access</li>
                <li className="flex items-center gap-2">✓ Team seats (up to 10)</li>
                <li className="flex items-center gap-2">✓ Dedicated account manager</li>
                <li className="flex items-center gap-2">✓ Custom integrations</li>
              </ul>
              <button className="w-full border border-gray-700 hover:border-orange-500 text-white py-3 rounded-xl font-medium transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Generate Pages That{" "}
            <span className="text-orange-400">Convert?</span>
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Join 2,400+ marketers who&apos;ve already switched to AI pages that
            actually work.
          </p>
          <button
            onClick={handleGetStarted}
            className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all transform hover:scale-105"
          >
            Generate Your First Page — Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-red-600 rounded flex items-center justify-center text-xs font-bold text-white">
              C
            </div>
            <span className="font-semibold">ConvertLab</span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2026 ConvertLab. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
