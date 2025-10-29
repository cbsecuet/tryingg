import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Share2,
  PenTool,
  Search,
  Lightbulb,
  BarChart3,
  Mail,
  ArrowRight,
  Check,
  Zap,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Services() {
  const services = [
    {
      icon: Share2,
      title: "Social Media Marketing",
      description:
        "Build and grow your presence across all major social platforms with strategic content and community management.",
      features: [
        "Content calendar planning",
        "Community management",
        "Influencer partnerships",
        "Social media advertising",
        "Analytics & reporting",
      ],
      color: "from-primary to-blue-600",
      iconBg: "from-primary/20 to-blue-600/20",
    },
    {
      icon: PenTool,
      title: "Content Creation",
      description:
        "Engaging, high-quality content that tells your brand story and resonates with your target audience.",
      features: [
        "Blog writing & copywriting",
        "Video content production",
        "Graphic design",
        "Photography services",
        "Content strategy",
      ],
      color: "from-secondary to-orange-500",
      iconBg: "from-secondary/20 to-orange-500/20",
    },
    {
      icon: Search,
      title: "SEO Optimization",
      description:
        "Improve your search engine visibility and drive organic traffic to your website with proven SEO strategies.",
      features: [
        "Keyword research",
        "On-page optimization",
        "Technical SEO",
        "Link building",
        "SEO audits",
      ],
      color: "from-cyan-500 to-teal-500",
      iconBg: "from-cyan-500/20 to-teal-500/20",
    },
    {
      icon: Lightbulb,
      title: "Brand Strategy",
      description:
        "Develop a cohesive brand identity that differentiates you from competitors and builds customer loyalty.",
      features: [
        "Brand positioning",
        "Logo & visual identity",
        "Brand guidelines",
        "Messaging framework",
        "Market research",
      ],
      color: "from-pink-500 to-rose-500",
      iconBg: "from-pink-500/20 to-rose-500/20",
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description:
        "Data-driven insights to measure performance and optimize your marketing strategies for maximum ROI.",
      features: [
        "Performance tracking",
        "Custom dashboards",
        "Monthly reports",
        "Conversion optimization",
        "A/B testing",
      ],
      color: "from-emerald-500 to-teal-500",
      iconBg: "from-emerald-500/20 to-teal-500/20",
    },
    {
      icon: Mail,
      title: "Email Marketing",
      description:
        "Create targeted email campaigns that nurture leads and drive conversions with personalized messaging.",
      features: [
        "Email list building",
        "Campaign design",
        "Automation workflows",
        "Segmentation",
        "Performance analysis",
      ],
      color: "from-indigo-500 to-violet-500",
      iconBg: "from-indigo-500/20 to-violet-500/20",
    },
  ];

  const pricingTiers = [
    {
      name: "Starter",
      price: "$999",
      description: "Perfect for small businesses",
      features: [
        "2 social media platforms",
        "4 blog posts/month",
        "Basic SEO optimization",
        "Monthly reporting",
        "Email support",
      ],
    },
    {
      name: "Professional",
      price: "$2,499",
      description: "For growing businesses",
      features: [
        "All Starter features",
        "4 social media platforms",
        "8 blog posts/month",
        "Advanced SEO strategy",
        "Weekly reporting",
        "Video content (2/month)",
        "Priority support",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large organizations",
      features: [
        "All Professional features",
        "Unlimited social platforms",
        "Unlimited content",
        "Full brand strategy",
        "Real-time analytics",
        "Dedicated account manager",
        "24/7 support",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Header Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10">
          <div className="container text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-semibold">
              Comprehensive digital marketing and content creation solutions designed to help your business thrive in the digital landscape.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div
                    key={index}
                    className="group bg-background rounded-2xl border-2 border-border overflow-hidden hover:border-primary hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105"
                  >
                    {/* Color header */}
                    <div
                      className={`h-32 bg-gradient-to-br ${service.color} relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 opacity-40">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.2),transparent)]" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className={`w-14 h-14 bg-gradient-to-br ${service.iconBg} rounded-xl flex items-center justify-center mb-4 -mt-10 relative z-10 border border-white/20`}>
                        <Icon size={28} className="text-white" />
                      </div>

                      <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                      <p className="text-muted-foreground text-sm mb-6">
                        {service.description}
                      </p>

                      <div className="space-y-2 mb-6">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <Check
                              size={18}
                              className="text-primary mt-0.5 flex-shrink-0 font-bold"
                            />
                            <span className="text-sm text-muted-foreground">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      <Link href="/contact">
                        <a>
                          <Button
                            variant="outline"
                            className="w-full border-2 border-primary text-primary hover:bg-primary/10 font-bold"
                          >
                            Learn More <ArrowRight size={16} className="ml-2" />
                          </Button>
                        </a>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 bg-gradient-to-b from-muted/50 to-background">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Simple, Transparent <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Pricing</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-semibold">
                Choose the plan that fits your needs. All plans include our core services and support.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pricingTiers.map((tier, index) => (
                <div
                  key={index}
                  className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                    tier.highlighted
                      ? "ring-2 ring-primary shadow-2xl shadow-primary/30 scale-105 border-0"
                      : "border-2 border-border"
                  } ${tier.highlighted ? "bg-gradient-to-br from-primary/5 to-secondary/5" : "bg-background"}`}
                >
                  <div className="p-8">
                    {tier.highlighted && (
                      <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold rounded-full mb-4 shadow-lg">
                        🚀 MOST POPULAR
                      </div>
                    )}

                    <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                    <p className="text-muted-foreground text-sm mb-6 font-semibold">
                      {tier.description}
                    </p>

                    <div className="mb-6">
                      <span className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {tier.price}
                      </span>
                      {tier.price !== "Custom" && (
                        <span className="text-muted-foreground font-semibold">/month</span>
                      )}
                    </div>

                    <Link href="/contact">
                      <a>
                        <Button
                          className={`w-full mb-6 font-bold ${
                            tier.highlighted
                              ? "bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/50"
                              : "bg-primary text-white hover:bg-primary/90"
                          }`}
                        >
                          Get Started
                        </Button>
                      </a>
                    </Link>

                    <div className="space-y-3">
                      {tier.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Check
                            size={18}
                            className="text-primary mt-0.5 flex-shrink-0 font-bold"
                          />
                          <span className="text-sm font-semibold">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary via-secondary to-cyan-500 rounded-3xl mx-4 md:mx-0 shadow-2xl">
          <div className="container text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8 font-semibold">
              Let's discuss which service package is right for your business.
            </p>
            <Link href="/contact">
              <a>
                <Button className="bg-white text-primary hover:bg-white/90 text-base h-12 px-8 font-bold shadow-lg hover:shadow-xl transition-all">
                  Schedule a Consultation <ArrowRight className="ml-2" size={20} />
                </Button>
              </a>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
