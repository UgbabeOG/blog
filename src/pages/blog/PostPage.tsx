import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Post } from "@/types";
import { format } from "date-fns";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Share2, Bookmark, Clock, Shield, Database, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function PostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/posts/${slug}`)
      .then(res => res.json())
      .then(data => {
        setPost(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-bento-bg">
      <div className="w-10 h-10 border-4 border-bento-border border-t-bento-accent rounded-full animate-spin" />
    </div>
  );

  if (!post) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-bento-bg text-white">
      <h1 className="text-4xl font-display font-bold">Signal lost</h1>
      <Link to="/blog">
        <Button variant="outline" className="border-bento-border text-bento-muted hover:text-white">Return to feed</Button>
      </Link>
    </div>
  );

  return (
    <div className="bg-bento-bg text-white min-h-screen mb-0">
      {/* Article Header */}
      <header className="pt-24 pb-12 border-b border-bento-border bg-bento-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blog" className="inline-flex items-center text-sm font-medium text-bento-muted hover:text-white mb-8 transition-all hover:-translate-x-1">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to feed
          </Link>
          
          <Badge className="mb-6 bg-bento-card text-white border-bento-border hover:bg-white/5">
            {post.category.name}
          </Badge>
          
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-6 text-white">
            {post.title}
          </h1>
          
          <p className="text-xl text-bento-muted mb-8 leading-relaxed max-w-3xl">
            {post.subtitle}
          </p>
          
          <div className="flex flex-wrap items-center justify-between gap-6 py-6 border-y border-bento-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-bento-accent flex items-center justify-center text-white font-bold text-lg">
                CS
              </div>
              <div>
                <div className="text-sm font-bold text-white">CircuitSoul Intelligence</div>
                <div className="text-xs text-bento-muted flex items-center gap-2 font-mono uppercase tracking-widest">
                  <Clock className="w-3 h-3" /> 8 min signal • {format(new Date(post.createdAt), 'MMM dd, yyyy')}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/5"><Share2 className="w-4 h-4 text-bento-muted" /></Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/5"><Bookmark className="w-4 h-4 text-bento-muted" /></Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="aspect-video relative rounded-3xl overflow-hidden shadow-2xl border border-bento-border bg-bento-card">
          <img 
            src={post.heroImage || `https://picsum.photos/seed/${post.slug}/1200/600`} 
            alt={post.title}
            className="object-cover w-full h-full opacity-90"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-3xl mx-auto px-4 py-12">
        <div className="markdown-body prose prose-invert prose-slate max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-bento-accent prose-strong:text-white prose-p:text-bento-muted prose-li:text-bento-muted">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
        
        {/* Tags */}
        {post.tags && (
          <div className="flex flex-wrap gap-2 mt-16 pt-8 border-t border-bento-border">
            {post.tags.split(',').map(tag => (
              <Badge key={tag} variant="outline" className="font-mono text-[10px] uppercase tracking-widest text-bento-muted border-bento-border">
                #{tag.trim()}
              </Badge>
            ))}
          </div>
        )}
      </article>

      {/* Integrated Product CTAs */}
      <section className="bg-bento-card py-24 border-y border-bento-border relative overflow-hidden mt-0">
        <div className="absolute top-0 right-0 p-20 opacity-5 -z-0">
           <Shield className="w-96 h-96 -mr-40 -mt-40 text-white" />
        </div>
        
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <div className="bento-grid-layout gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-12 auto-rows-min">
            <div className="col-span-12 lg:col-span-7 bg-bento-bg/50 backdrop-blur-xl p-10 rounded-3xl border border-bento-border shadow-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bento-accent text-white text-[10px] font-bold uppercase tracking-widest mb-6">
                Featured Infrastructure
              </div>
              <h3 className="text-3xl font-display font-bold mb-4 text-white">Secure your architecture with CircuitSoul Shield</h3>
              <p className="text-bento-muted mb-8 max-w-md leading-relaxed">
                Automated threat intelligence, penetration testing, and security compliance as a service. Built for high-growth African startups.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="bg-bento-accent text-white hover:bg-blue-700 px-8 py-6 rounded-2xl font-bold h-auto">Get Started</Button>
                <Button variant="outline" className="border-bento-border text-white hover:bg-white/5 px-8 py-6 rounded-2xl font-bold h-auto">Book Demo</Button>
              </div>
            </div>
            
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
               <div className="p-8 border border-bento-border rounded-3xl bg-bento-bg/30 hover:bg-bento-bg/50 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-bento-accent/10 flex items-center justify-center mb-6">
                    <Database className="w-6 h-6 text-bento-accent" />
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-white">CloudOps Optimization</h4>
                  <p className="text-sm text-bento-muted mb-6">Reduce infrastructure overhead by up to 40% with our cost optimization engine.</p>
                  <Link to="#" className="text-white font-bold text-sm inline-flex items-center group/link">
                    Explore <ArrowLeft className="w-4 h-4 ml-2 rotate-180 transition-transform group-hover/link:translate-x-1" />
                  </Link>
               </div>
               
               <div className="p-8 border border-bento-border rounded-3xl bg-bento-bg/30 hover:bg-bento-bg/50 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-bento-accent/10 flex items-center justify-center mb-6">
                    <Cpu className="w-6 h-6 text-bento-accent" />
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-white">CircuitSoul Flow</h4>
                  <p className="text-sm text-bento-muted mb-6">Automate your business logistics and backend workflows with zero-code logic.</p>
                  <Link to="#" className="text-white font-bold text-sm inline-flex items-center group/link">
                    Explore <ArrowLeft className="w-4 h-4 ml-2 rotate-180 transition-transform group-hover/link:translate-x-1" />
                  </Link>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
