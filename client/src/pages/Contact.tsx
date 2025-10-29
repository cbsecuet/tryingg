import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "hello@growgroove.com",
      color: "from-primary to-blue-600",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+1 (555) 123-4567",
      color: "from-secondary to-orange-500",
    },
    {
      icon: MapPin,
      title: "Address",
      content: "123 Digital Street, Tech City, TC 12345",
      color: "from-cyan-500 to-teal-500",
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
              Get In <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-semibold">
              Have a question or ready to start your project? We'd love to hear from you. Reach out to us today!
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-16">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div
                    key={index}
                    className={`bg-gradient-to-br ${info.color} rounded-2xl p-8 text-white text-center shadow-xl hover:shadow-2xl hover:shadow-${info.color.split('-')[1]}/30 transition-all duration-300 group hover:scale-105 border-2 border-white/10`}
                  >
                    <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform border border-white/30">
                      <Icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{info.title}</h3>
                    <p className="text-white/90 font-semibold">{info.content}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-20 bg-gradient-to-b from-muted/50 to-background">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <div className="bg-background rounded-2xl border-2 border-border p-8 shadow-lg hover:shadow-xl transition-all">
                <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Send us a Message
                </h2>

                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <CheckCircle
                      size={64}
                      className="text-primary mb-4 animate-bounce"
                    />
                    <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                    <p className="text-muted-foreground text-center font-semibold">
                      We've received your message and will get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-input border-2 border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-input border-2 border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-input border-2 border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">
                          Company
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-input border-2 border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="Your Company"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2">
                        Service of Interest *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-input border-2 border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      >
                        <option value="">Select a service</option>
                        <option value="social-media">
                          Social Media Marketing
                        </option>
                        <option value="content">Content Creation</option>
                        <option value="seo">SEO Optimization</option>
                        <option value="branding">Brand Strategy</option>
                        <option value="email">Email Marketing</option>
                        <option value="analytics">Analytics & Reporting</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-input border-2 border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 text-white h-12 font-bold transition-all"
                    >
                      Send Message <Send className="ml-2" size={20} />
                    </Button>
                  </form>
                )}
              </div>

              {/* Info Section */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-4">
                    Why Work With <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">GrowGroove</span>?
                  </h2>
                  <p className="text-muted-foreground mb-4 leading-relaxed font-semibold">
                    We're not just another marketing agency. We're your dedicated partners committed to understanding your business and delivering exceptional results.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    "Fast response time to all inquiries",
                    "Transparent pricing with no hidden fees",
                    "Customized solutions for your needs",
                    "Dedicated account manager",
                    "Regular progress reports and updates",
                    "Proven track record of success",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg">
                        <Zap size={14} className="text-white" />
                      </div>
                      <span className="text-muted-foreground font-semibold">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-6 border-2 border-primary/20">
                  <h3 className="font-bold mb-2">Quick Response</h3>
                  <p className="text-sm text-muted-foreground font-semibold">
                    We typically respond to inquiries within 24 hours during business days.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Business Hours */}
        <section className="py-16">
          <div className="container">
            <div className="bg-background rounded-2xl border-2 border-border p-8 max-w-2xl mx-auto text-center shadow-lg hover:shadow-xl transition-all">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Business Hours
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="font-bold text-primary mb-2 text-lg">
                    Monday - Friday
                  </p>
                  <p className="text-muted-foreground font-semibold">
                    9:00 AM - 6:00 PM
                  </p>
                </div>
                <div>
                  <p className="font-bold text-secondary mb-2 text-lg">
                    Saturday
                  </p>
                  <p className="text-muted-foreground font-semibold">
                    10:00 AM - 4:00 PM
                  </p>
                </div>
                <div>
                  <p className="font-bold text-cyan-600 mb-2 text-lg">Sunday</p>
                  <p className="text-muted-foreground font-semibold">Closed</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
