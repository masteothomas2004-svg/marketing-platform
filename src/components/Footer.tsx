import { Facebook, Twitter, Linkedin, Github, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer id="contact" className="bg-slate-950 border-t border-white/5 pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 mb-20">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Ready to scale?</h2>
                        <p className="text-slate-400 mb-8 max-w-md">
                            Get a free audit of your current digital presence and a custom roadmap for growth.
                        </p>
                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-4 text-slate-400">
                                <Mail className="w-5 h-5 text-purple-400" />
                                <span>hello@agency.com</span>
                            </div>
                            <div className="flex items-center gap-4 text-slate-400">
                                <Phone className="w-5 h-5 text-purple-400" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center gap-4 text-slate-400">
                                <MapPin className="w-5 h-5 text-purple-400" />
                                <span>123 Innovation Dr, Tech City</span>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Linkedin, Github].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-all text-slate-400">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                        <form className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="Name" className="w-full bg-slate-950 rounded-lg border border-white/10 px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors" />
                                <input type="email" placeholder="Email" className="w-full bg-slate-950 rounded-lg border border-white/10 px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors" />
                            </div>
                            <input type="text" placeholder="Subject" className="w-full bg-slate-950 rounded-lg border border-white/10 px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors" />
                            <textarea placeholder="Message" rows={4} className="w-full bg-slate-950 rounded-lg border border-white/10 px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"></textarea>
                            <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 py-3 rounded-lg font-bold hover:opacity-90 transition-opacity">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
                    <p>&copy; 2026 Agency Platform. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
