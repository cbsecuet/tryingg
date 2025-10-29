import { ArrowRight, Users, Target, Zap, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function About() {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & Creative Director",
      bio: "10+ years in digital marketing with a passion for creative storytelling.",
      color: "from-primary to-blue-600",
    },
    {
      name: "Michael Chen",
      role: "Head of Strategy",
      bio: "Data-driven strategist focused on delivering measurable results.",
      color: "from-secondary to-orange-500",
    },
    {
      name: "Emma Rodriguez",
      role: "Content Lead",
      bio: "Award-winning content creator specializing in brand narratives.",
      color: "from-cyan-500 to-teal-500",
    },
    {
      name: "David Kim",
      role: "SEO & Analytics Expert",
      bio: "Passionate about data analysis and organic growth strategies.",
      color: "from-pink-500 to-rose-500",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Client-Focused",
      description:
        "Your success is our success. We prioritize understanding and delivering on your unique business goals.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description:
        "We stay ahead of digital trends and continuously evolve our strategies to keep your brand competitive.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description:
        "We believe in transparent communication and treating our clients as true partners.",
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
              About <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">GrowGroove</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-semibold">
              We're a team of digital marketing experts passionate about helping businesses transform their online presence.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold">
                  Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Story</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed font-semibold">
                  GrowGroove was founded with a simple mission: to help businesses of all sizes succeed in the digital world. What started as a small team of passionate marketers has grown into a full-service digital agency serving hundreds of clients worldwide.
                </p>
                <p className="text-muted-foreground leading-relaxed font-semibold">
                  We've worked with startups, SMEs, and large enterprises across various industries. Each project has taught us valuable lessons about what works in digital marketing and content creation.
                </p>
                <p className="text-muted-foreground leading-relaxed font-semibold">
                  Today, we're proud to be recognized as a trusted partner for businesses looking to elevate their digital presence and drive meaningful growth.
                </p>
                <Link href="/contact">
                  <a>
                    <Button className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 text-white font-bold text-base h-12 px-8 transition-all">
                      Let's Work Together <ArrowRight className="ml-2" size={20} />
                    </Button>
                  </a>
                </Link>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl blur-3xl" />
                <div className="relative bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 border-2 border-primary/20 backdrop-blur-sm">
                  <div className="space-y-4">
                    <div className="bg-gradient-to-br from-primary/30 to-blue-600/30 rounded-2xl p-6 border-2 border-primary/20 hover:border-primary/50 transition-all">
                      <div className="text-4xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent mb-2">
                        5+
                      </div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Years of Excellence
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-secondary/30 to-orange-500/30 rounded-2xl p-6 border-2 border-secondary/20 hover:border-secondary/50 transition-all">
                      <div className="text-4xl font-bold bg-gradient-to-r from-secondary to-orange-500 bg-clip-text text-transparent mb-2">
                        500+
                      </div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Happy Clients
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-cyan-500/30 to-teal-500/30 rounded-2xl p-6 border-2 border-cyan-500/20 hover:border-cyan-500/50 transition-all">
                      <div className="text-4xl font-bold bg-gradient-to-r from-cyan-500 to-teal-500 bg-clip-text text-transparent mb-2">
                        1000+
                      </div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Projects Delivered
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-gradient-to-b from-muted/50 to-background">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Values</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-semibold">
                These core values guide everything we do.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={index}
                    className="bg-background rounded-2xl p-8 border-2 border-border hover:border-primary hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-4 shadow-lg">
                      <Icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground font-semibold">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Meet Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Team</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-semibold">
                Talented professionals dedicated to your success.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="group bg-background rounded-2xl border-2 border-border overflow-hidden hover:border-primary hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105"
                >
                  {/* Avatar */}
                  <div
                    className={`h-40 bg-gradient-to-br ${member.color} relative overflow-hidden flex items-center justify-center`}
                  >
                    <div className="absolute inset-0 opacity-40">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.2),transparent)]" />
                    </div>
                    <div className="text-center text-white z-10">
                      <Rocket className="w-12 h-12 mx-auto mb-2" />
                      <div className="text-3xl font-bold">
                        {member.name.charAt(0)}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                    <p className="text-sm bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-bold mb-3">
                      {member.role}
                    </p>
                    <p className="text-sm text-muted-foreground font-semibold">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 bg-gradient-to-b from-muted/50 to-background">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Why Choose <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">GrowGroove</span>?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Proven Track Record",
                  description:
                    "Years of successful campaigns and satisfied clients across diverse industries.",
                },
                {
                  title: "Expert Team",
                  description:
                    "Specialists in every aspect of digital marketing and content creation.",
                },
                {
                  title: "Data-Driven Approach",
                  description:
                    "Every decision backed by analytics and measurable results.",
                },
                {
                  title: "Transparent Communication",
                  description:
                    "Regular updates, detailed reporting, and open collaboration.",
                },
                {
                  title: "Customized Solutions",
                  description:
                    "Tailored strategies that align with your unique business goals.",
                },
                {
                  title: "Continuous Innovation",
                  description:
                    "Always staying ahead of trends to keep your brand competitive.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-6 bg-background rounded-2xl border-2 border-border hover:border-primary hover:shadow-lg transition-all"
                >
                  <div className="w-1 bg-gradient-to-b from-primary to-secondary rounded-full flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground font-semibold">
                      {item.description}
                    </p>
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
              Ready to Partner With Us?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8 font-semibold">
              Let's discuss how we can help your business grow and succeed in the digital landscape.
            </p>
            <Link href="/contact">
              <a>
                <Button className="bg-white text-primary hover:bg-white/90 text-base h-12 px-8 font-bold shadow-lg hover:shadow-xl transition-all">
                  Get in Touch <ArrowRight className="ml-2" size={20} />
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
