import { ArrowRight, ExternalLink, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Portfolio() {
  const caseStudies = [
    {
      title: "E-Commerce Growth Campaign",
      client: "TechStore Co.",
      category: "Social Media Marketing",
      result: "250% increase in sales",
      description:
        "Developed and executed a comprehensive social media strategy across Instagram and TikTok, resulting in massive growth and brand awareness.",
      image: "bg-gradient-to-br from-primary to-blue-600",
      tags: ["Instagram", "TikTok", "Paid Ads", "Content Creation"],
    },
    {
      title: "Brand Relaunch Strategy",
      client: "Fashion Forward",
      category: "Brand Strategy",
      result: "45% increase in brand recognition",
      description:
        "Complete brand identity overhaul including new logo, messaging framework, and visual guidelines for a fashion startup.",
      image: "bg-gradient-to-br from-secondary to-orange-500",
      tags: ["Branding", "Logo Design", "Guidelines", "Messaging"],
    },
    {
      title: "SEO Transformation",
      client: "Local Services Inc.",
      category: "SEO Optimization",
      result: "1st page rankings for 50+ keywords",
      description:
        "Comprehensive SEO audit and optimization strategy that took the client from page 5 to page 1 rankings.",
      image: "bg-gradient-to-br from-cyan-500 to-teal-500",
      tags: ["SEO", "Technical SEO", "Content", "Link Building"],
    },
    {
      title: "Content Marketing Success",
      client: "SaaS Startup",
      category: "Content Creation",
      result: "10x increase in organic traffic",
      description:
        "Created and distributed high-quality blog content and whitepapers that established thought leadership and drove qualified leads.",
      image: "bg-gradient-to-br from-pink-500 to-rose-500",
      tags: ["Blog", "Whitepapers", "SEO Content", "Video"],
    },
    {
      title: "Email Campaign Mastery",
      client: "B2B Software",
      category: "Email Marketing",
      result: "35% open rate, 8% CTR",
      description:
        "Designed and implemented automated email sequences that nurtured leads and significantly improved conversion rates.",
      image: "bg-gradient-to-br from-emerald-500 to-teal-500",
      tags: ["Email", "Automation", "Segmentation", "Analytics"],
    },
    {
      title: "Influencer Campaign",
      client: "Beauty Brand",
      category: "Social Media",
      result: "2M+ impressions, 50K+ engagements",
      description:
        "Coordinated and managed influencer partnerships that generated authentic content and massive reach for the brand.",
      image: "bg-gradient-to-br from-indigo-500 to-violet-500",
      tags: ["Influencers", "Partnerships", "Content", "Analytics"],
    },
  ];

  const stats = [
    { number: "500+", label: "Happy Clients" },
    { number: "1000+", label: "Projects Completed" },
    { number: "99%", label: "Client Satisfaction" },
    { number: "50M+", label: "Total Impressions" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Header Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10">
          <div className="container text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Portfolio</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-semibold">
              Explore our latest projects and case studies showcasing the impact we've made for our clients.
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gradient-to-b from-muted/50 to-background">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-6 rounded-2xl bg-background border-2 border-border hover:border-primary hover:shadow-lg transition-all"
                >
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <p className="text-muted-foreground font-semibold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {caseStudies.map((study, index) => (
                <div
                  key={index}
                  className="group bg-background rounded-2xl border-2 border-border overflow-hidden hover:border-primary hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105"
                >
                  {/* Image Section */}
                  <div className={`h-48 ${study.image} relative overflow-hidden`}>
                    <div className="absolute inset-0 opacity-40">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.2),transparent)]" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Zap className="w-12 h-12 mx-auto mb-2" />
                        <div className="text-3xl font-bold mb-2">
                          {study.result.split(" ")[0]}
                        </div>
                        <p className="text-sm text-white/90 font-semibold">
                          {study.result.substring(study.result.indexOf(" ") + 1)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-sm bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-bold mb-1">
                          {study.client}
                        </p>
                        <h3 className="text-xl font-bold">{study.title}</h3>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm mb-4">
                      {study.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {study.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gradient-to-r from-primary/20 to-secondary/20 text-primary text-xs font-bold rounded-full border border-primary/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      className="w-full border-2 border-primary text-primary hover:bg-primary/10 font-bold"
                    >
                      View Case Study <ExternalLink size={16} className="ml-2" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-gradient-to-b from-muted/50 to-background">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Process</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-semibold">
                We follow a proven methodology to ensure project success.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Discovery",
                  description:
                    "We understand your business, goals, and target audience.",
                },
                {
                  step: "02",
                  title: "Strategy",
                  description:
                    "We develop a comprehensive plan tailored to your needs.",
                },
                {
                  step: "03",
                  title: "Execution",
                  description:
                    "We implement the strategy with precision and creativity.",
                },
                {
                  step: "04",
                  title: "Optimization",
                  description:
                    "We continuously monitor and improve performance.",
                },
              ].map((item, index) => (
                <div key={index} className="relative">
                  <div className="bg-background rounded-2xl border-2 border-border p-6 text-center hover:border-primary hover:shadow-lg transition-all">
                    <div className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-3">
                      {item.step}
                    </div>
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                      <ArrowRight className="text-primary/50" size={28} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary via-secondary to-cyan-500 rounded-3xl mx-4 md:mx-0 shadow-2xl">
          <div className="container text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Want to See Your Project Here?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8 font-semibold">
              Let's create something amazing together. Get in touch with us today!
            </p>
            <Link href="/contact">
              <a>
                <Button className="bg-white text-primary hover:bg-white/90 text-base h-12 px-8 font-bold shadow-lg hover:shadow-xl transition-all">
                  Start Your Project <ArrowRight className="ml-2" size={20} />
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
