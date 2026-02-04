import Link from 'next/link';
import { getSortedPostsData } from '@/lib/posts';

export default function Blog() {
    const allPosts = getSortedPostsData();

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                        Insights
                    </h1>
                    <p className="text-slate-400 text-xl max-w-2xl mx-auto">
                        Latest trends and strategies in digital marketing.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {allPosts.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`} className="group relative block h-full">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                            <div className="relative h-full p-8 bg-slate-900 ring-1 ring-white/10 rounded-2xl leading-none flex flex-col justify-between hover:bg-slate-800 transition-colors">
                                <div>
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-slate-400 text-sm">{post.date}</span>
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4 group-hover:text-purple-400 transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed mb-6">
                                        {post.description}
                                    </p>
                                </div>
                                <div className="flex items-center text-purple-400 font-medium group-hover:translate-x-2 transition-transform">
                                    Read Article &rarr;
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
