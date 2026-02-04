import { getPostData, getAllPostSlugs } from '@/lib/posts';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
    const posts = getAllPostSlugs();
    return posts.map((post) => ({
        slug: post.params.slug,
    }));
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const postData = await getPostData(slug);

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans py-20">
            <div className="container mx-auto px-6 max-w-3xl">
                <Link
                    href="/blog"
                    className="inline-flex items-center text-slate-400 hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
                </Link>

                <header className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                        {postData.title}
                    </h1>
                    <time className="text-purple-400 font-medium">
                        {postData.date}
                    </time>
                </header>

                <article
                    className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-p:text-slate-300 prose-strong:text-white prose-a:text-purple-400 prose-ul:text-slate-300"
                    dangerouslySetInnerHTML={{ __html: postData.contentHtml || '' }}
                />
            </div>
        </div>
    );
}
