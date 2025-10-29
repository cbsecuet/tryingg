import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Zap,
  Target,
  Palette,
  TrendingUp,
  Sparkles,
  Rocket,
  BarChart3,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Quick turnaround on all your digital marketing needs",
    },
    {
      icon: Target,
      title: "Targeted Strategy",
      description: "Data-driven campaigns that reach your ideal audience",
    },
    {
      icon: Palette,
      title: "Creative Design",
      description: "Stunning visuals that capture attention and drive engagement",
    },
    {
      icon: TrendingUp,
      title: "Proven Results",
      description: "Track record of delivering measurable growth for clients",
    },
  ];

  const services = [
    {
      icon: Rocket,
      title: "Social Media Marketing",
      description: "Build your brand presence across all major platforms",
      color: "from-primary to-blue-600",
      iconBg: "from-primary/20 to-blue-600/20",
    },
    {
      icon: Sparkles,
      title: "Content Creation",
      description: "Engaging content that resonates with your audience",
      color: "from-secondary to-orange-500",
      iconBg: "from-secondary/20 to-orange-500/20",
    },
    {
      icon: BarChart3,
      title: "SEO Optimization",
      description: "Boost your visibility and rank higher in search results",
      color: "from-cyan-500 to-teal-500",
      iconBg: "from-cyan-500/20 to-teal-500/20",
    },
    {
      icon: Target,
      title: "Brand Strategy",
      description: "Develop a cohesive brand identity that stands out",
      color: "from-pink-500 to-rose-500",
      iconBg: "from-pink-500/20 to-rose-500/20",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32">
          {/* Animated background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />

          <div className="container relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-6 animate-fade-in-up">
                <div className="inline-block">
                  <span className="px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 text-primary rounded-full text-sm font-bold border border-primary/30">
                    ✨ Welcome to GrowGroove
                  </span>
                </div>

                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-primary via-secondary to-cyan-500 bg-clip-text text-transparent">
                    Grow Your Brand,
                  </span>
                  <br />
                  <span className="text-foreground">Groove Your Growth</span>
                </h1>

                <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                  We're your one-stop solution for digital marketing and content creation. From strategy to execution, we help your brand shine and scale in the digital world.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link href="/contact">
                    <a>
                      <Button className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 text-white text-base h-12 px-8 font-bold transition-all duration-300">
                        Get Started Today <ArrowRight className="ml-2" size={20} />
                      </Button>
                    </a>
                  </Link>
                  <Link href="/services">
                    <a>
                      <Button
                        variant="outline"
                        className="text-base h-12 px-8 border-2 border-primary text-primary hover:bg-primary/10 font-bold"
                      >
                        Explore Services
                      </Button>
                    </a>
                  </Link>
                </div>
              </div>

              {/* Right Visual */}
              <div className="relative animate-slide-in-right">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl blur-3xl" />
                <div className="relative bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 border-2 border-primary/20 backdrop-blur-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-primary/30 to-blue-600/30 rounded-2xl p-6 text-center border border-primary/20 hover:border-primary/50 transition-all">
                      <div className="text-4xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent mb-2">
                        500+
                      </div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Happy Clients
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-secondary/30 to-orange-500/30 rounded-2xl p-6 text-center border border-secondary/20 hover:border-secondary/50 transition-all">
                      <div className="text-4xl font-bold bg-gradient-to-r from-secondary to-orange-500 bg-clip-text text-transparent mb-2">
                        1000+
                      </div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Projects Done
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-cyan-500/30 to-teal-500/30 rounded-2xl p-6 text-center col-span-2 border border-cyan-500/20 hover:border-cyan-500/50 transition-all">
                      <div className="text-4xl font-bold bg-gradient-to-r from-cyan-500 to-teal-500 bg-clip-text text-transparent mb-2">
                        99%
                      </div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Client Satisfaction
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gradient-to-b from-muted/50 to-background">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Why Choose <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">GrowGroove</span>?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We combine creativity, strategy, and technology to deliver exceptional results for your business.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="bg-background rounded-2xl p-6 border-2 border-border hover:border-primary hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 group hover:scale-105"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                      <Icon size={28} className="text-white" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Services Preview Section */}
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Services</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive solutions tailored to elevate your brand and drive growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div
                    key={index}
                    className={`bg-gradient-to-br ${service.color} rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer hover:scale-105 border-2 border-white/10`}
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.iconBg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:translate-x-2 transition-transform">
                      {service.title}
                    </h3>
                    <p className="text-white/90 mb-4">{service.description}</p>
                    <div className="flex items-center gap-2 text-white/80 group-hover:text-white transition-colors font-semibold">
                      Learn more <ArrowRight size={18} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-center">
              <Link href="/services">
                <a>
                  <Button
                    variant="outline"
                    className="border-2 border-primary text-primary hover:bg-primary/10 text-base h-12 px-8 font-bold"
                  >
                    View All Services <ArrowRight className="ml-2" size={20} />
                  </Button>
                </a>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary via-secondary to-cyan-500 rounded-3xl mx-4 md:mx-0 shadow-2xl">
          <div className="container text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to Transform Your Brand?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8 font-semibold">
              Let's work together to create something amazing. Get in touch with us today!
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
