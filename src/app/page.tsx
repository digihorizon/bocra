"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Shield,
  FileText,
  MessageSquare,
  Globe,
  Radio,
  FileSearch,
  ChevronRight,
  BarChart3,
  Users
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/language-provider";
import { createClient } from "@/lib/supabase";



const ICON_MAP: Record<string, any> = {
  FileText, Globe, MessageSquare, Shield, Radio, BarChart3, Users,
};

const SERVICES = [
  {
    title: "Licensing Portal",
    description: "Apply for or renew your telecommunications or broadcasting licence online.",
    icon: FileText,
    href: "/licensing",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    title: ".BW Domains",
    description: "Register and manage Botswana's official country-code top-level domain.",
    icon: Globe,
    href: "/domains",
    color: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  },
  {
    title: "Consumer Complaints",
    description: "File a complaint against a service provider or track an existing case.",
    icon: MessageSquare,
    href: "/complaints",
    color: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  },
  {
    title: "Cybersecurity (bwCIRT)",
    description: "Report cyber incidents and access national cybersecurity advisories.",
    icon: Shield,
    href: "/cybersecurity",
    color: "bg-red-500/10 text-red-600 dark:text-red-400",
  },
  {
    title: "Radio Spectrum",
    description: "Apply for frequency assignments and manage your spectrum usage.",
    icon: Radio,
    href: "/services",
    color: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  },
  {
    title: "Telecoms Statistics",
    description: "View real-time dashboards on sector performance and market share.",
    icon: BarChart3,
    href: "/dashboard",
    color: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
];



export default function Home() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [newsData, setNewsData] = useState<any[]>([]);
  const [statsData, setStatsData] = useState<any[]>([]);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fetch live stats from database
    const fetchStats = async () => {
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from("site_stats")
          .select("*")
          .order("display_order");
        if (data && data.length > 0) {
          setStatsData(data.map((s: any) => ({
            label: s.label,
            value: s.value,
            icon: ICON_MAP[s.icon_name] || FileText,
          })));
        }
      } catch (err) {
        console.error("Failed to fetch stats", err);
      }
    };
    fetchStats();
    // Fetch latest news from database
    const fetchNews = async () => {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from("news_articles")
          .select("*")
          .eq("status", "published")
          .order("publish_date", { ascending: false })
          .limit(3);
          
        if (data && data.length > 0) {
          // Map to match the existing component's expected shape
          const formatted = data.map((item) => ({
            date: item.publish_date,
            title: item.title,
            category: "News",
            id: item.id
          }));
          setNewsData(formatted);
        }
      } catch (err) {
        console.error("Failed to fetch news", err);
      }
    };
    
    fetchNews();
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    // Simple intersection observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    
    return () => observer.disconnect();
  }, [mounted, newsData, statsData]);

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section ref={heroRef} className="relative overflow-hidden pt-24 pb-32 lg:pt-32 lg:pb-40">
        <div className="absolute inset-0 bg-bocra-blue dark:bg-black -z-20"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden -z-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNykiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
        
        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-bocra-teal/20 rounded-full blur-[100px] -z-10 animate-pulse-glow"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-bocra-blue-light/30 rounded-full blur-[100px] -z-10 animate-pulse-glow delay-300"></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6 backdrop-blur-sm">
              <Badge className="bg-bocra-gold text-bocra-navy hover:bg-bocra-gold border-none font-bold">NEW</Badge>
              <span>{t("tagline")}</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
              {t("hero_title").includes("Botswana") ? (
                <>
                  {t("hero_title").split("Botswana")[0]}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-bocra-gold to-white">
                    Botswana
                  </span>
                  {t("hero_title").split("Botswana")[1]}
                </>
              ) : (
                t("hero_title")
              )}
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 max-w-2xl">
              Promoting competition, innovation, consumer protection, and universal
              access across telecommunications, broadcasting, postal, and ICT sectors.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/licensing">
                <Button size="lg" className="bg-bocra-gold hover:bg-bocra-gold-light text-bocra-navy font-semibold text-base h-12 px-8 shadow-xl shadow-bocra-gold/20">
                  {t("cta_licensing")}
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/complaints">
                <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white font-medium text-base h-12 px-8 backdrop-blur-sm">
                  File a Complaint
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats overlay */}
        <div className="absolute bottom-0 left-0 right-0 transform translate-y-1/2 hidden lg:block z-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-4 gap-4">
              {statsData.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <Card key={i} className="glass border-white/20 bg-white/70 dark:bg-bocra-navy/80 shadow-xl reveal delay-100">
                    <CardContent className="p-6 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-bocra-blue/10 dark:bg-white/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-bocra-blue dark:text-bocra-gold" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-bocra-blue dark:text-white">{stat.value}</div>
                        <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 lg:py-32 bg-slate-50 dark:bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-bocra-blue dark:text-white">
              Digital Regulatory Services
            </h2>
            <p className="text-muted-foreground text-lg">
              Access all BOCRA services through our integrated digital platform. Faster, transparent, and user-centric.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => {
              const Icon = service.icon;
              return (
                <Link key={i} href={service.href} className="group outline-none">
                  <Card className="h-full border-border/50 shadow-sm hover:shadow-xl hover:border-bocra-blue/20 transition-all duration-300 reveal">
                    <CardContent className="p-8">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 ${service.color}`}>
                        <Icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-bold mb-3 group-hover:text-bocra-blue dark:group-hover:text-bocra-gold transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <div className="flex items-center text-sm font-semibold text-bocra-blue dark:text-bocra-gold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-300">
                        Access Service <ChevronRight className="w-4 h-4 ml-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Two-column Info Section */}
      <section className="py-24 bg-white dark:bg-muted/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bocra-gold/10 text-bocra-navy dark:text-bocra-gold text-sm font-semibold mb-6">
                Consumer Protection
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-foreground">
                Empowering and Protecting Botswana's Consumers
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We are committed to ensuring you receive safe, reliable, and high-quality communications, postal, and broadcasting services. If a service provider falls short of their obligations, we're here to help.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  "Quality of Service monitoring",
                  "Transparent pricing oversight",
                  "Dispute resolution & investigations",
                  "Data protection compliance"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-bocra-teal/20 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-bocra-teal"></div>
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link href="/complaints">
                <Button className="bg-bocra-blue hover:bg-bocra-blue-light text-white shadow-lg">
                  Learn About Your Rights
                </Button>
              </Link>
            </div>
            
            <div className="relative reveal delay-200">
              {/* Abstract representation of data/connection since we don't have images */}
              <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-muted/20 dark:to-muted/10 relative p-8 flex flex-col justify-between border border-border/50">
                <div className="flex justify-between items-start">
                  <div className="w-16 h-16 rounded-2xl bg-white dark:bg-bocra-navy shadow-lg flex items-center justify-center animate-float delay-100">
                    <Shield className="w-8 h-8 text-bocra-teal" />
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-bocra-navy shadow-lg flex items-center justify-center animate-float delay-300">
                    <Globe className="w-6 h-6 text-bocra-blue" />
                  </div>
                </div>
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-bocra-blue/10 dark:bg-bocra-gold/10 animate-pulse-glow flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-white dark:bg-bocra-navy shadow-xl flex items-center justify-center z-10">
                    <span className="font-bold text-xl text-bocra-blue dark:text-bocra-gold">100%</span>
                  </div>
                </div>

                <div className="flex justify-between items-end">
                  <div className="w-14 h-14 rounded-2xl bg-white dark:bg-bocra-navy shadow-lg flex items-center justify-center animate-float delay-500">
                    <MessageSquare className="w-7 h-7 text-bocra-gold" />
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-white dark:bg-bocra-navy shadow-lg flex items-center justify-center animate-float delay-200">
                    <Radio className="w-8 h-8 text-bocra-blue" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="py-24 bg-slate-50 dark:bg-background border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2 text-bocra-blue dark:text-white">
                Latest Announcements
              </h2>
              <p className="text-muted-foreground">Stay updated with regulatory news and consultations.</p>
            </div>
            <Link href="/news">
              <Button variant="outline" className="gap-2">
                View All <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsData.map((item, i) => (
              <Card key={i} className="group border-border/50 hover:border-bocra-blue/20 transition-all duration-300 reveal hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-bocra-teal">
                      {item.category}
                    </span>
                    <span className="text-sm text-muted-foreground">{item.date}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-4 group-hover:text-bocra-blue dark:group-hover:text-bocra-gold transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <Link href={`#`} className="inline-flex items-center text-sm font-medium text-bocra-blue dark:text-bocra-gold">
                    Read more <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
