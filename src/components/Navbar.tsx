import Link from "next/link";

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Agency.
                </Link>
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                        Home
                    </Link>
                    <Link href="/#services" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                        Services
                    </Link>
                    <Link href="/blog" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                        Blog
                    </Link>
                    <Link href="#contact" className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm font-medium transition-colors">
                        Contact
                    </Link>
                </div>
            </div>
        </nav>
    );
}
