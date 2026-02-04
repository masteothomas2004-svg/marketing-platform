import Link from "next/link";
import { ArrowRight, BarChart3, Globe, PenTool, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <div className="font-sans min-h-screen bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-purple-900/20 blur-[100px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-8">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              Scale Your Brand
            </span>
          </h1>
          <p className="text-xl text-white max-w-2xl mx-auto mb-10">
            We build data-driven marketing strategies that turn clicks into customers.
            Elevate your online presence today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(147,51,234,0.5)] flex items-center gap-2">
              Get Audit <ArrowRight className="w-4 h-4" />
            </button>
            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-medium transition-all hover:scale-105">
              View Work
            </button>
            <Link href="/blog" className="px-8 py-4 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-600/20 rounded-full font-medium transition-all hover:scale-105">
              Read Blog
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Services</h2>
            <p className="text-slate-400">Everything you need to dominate your market.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "SEO Optimization",
                desc: "Climb the rankings with technical SEO and keyword strategy.",
                icon: Globe,
                color: "text-blue-400",
                bg: "bg-blue-400/10"
              },
              {
                title: "PPC Campaigns",
                desc: "Targeted ad campaigns that deliver immediate ROI.",
                icon: BarChart3,
                color: "text-purple-400",
                bg: "bg-purple-400/10"
              },
              {
                title: "Content Marketing",
                desc: "Engaging content that drives organic traffic and loyalty.",
                icon: PenTool,
                color: "text-pink-400",
                bg: "bg-pink-400/10"
              }
            ].map((service, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/30 hover:bg-white/10 transition-all duration-300 group hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/10">
                <div className={`w-12 h-12 ${service.bg} ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-slate-400">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Client Success</h2>
            <p className="text-slate-400">Trusted by fast-growing companies.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "They doubled our organic traffic in just 3 months. Incredible results.",
                author: "Sarah Johnson",
                role: "CMO, TechFlow"
              },
              {
                quote: "The best ROI we've seen from any agency. Highly recommended.",
                author: "Mike Chen",
                role: "Founder, GrowthLabs"
              },
              {
                quote: "Professional, data-driven, and transparent. A true partner.",
                author: "Emma Davis",
                role: "Director, RetailPlus"
              }
            ].map((t, i) => (
              <div key={i} className="p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/5 hover:border-purple-500/20 transition-all hover:scale-105">
                <div className="mb-6 text-purple-400">
                  <CheckCircle2 className="w-8 h-8 opacity-50" />
                </div>
                <p className="text-lg mb-6 text-slate-300">&quot;{t.quote}&quot;</p>
                <div>
                  <div className="font-semibold">{t.author}</div>
                  <div className="text-sm text-slate-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
