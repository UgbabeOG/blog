import { useEffect, useState } from "react";
import { PostCard } from "@/components/blog/PostCard";
import { Post } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Loader2, Sparkles } from "lucide-react";

export function BlogHome() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/posts")
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(search.toLowerCase()) || 
    post.summary?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-bento-bg">
      {/* Hero Section */}
      <section className="pt-24 pb-20 border-b border-bento-border bg-bento-bg relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-bento-accent/10 rounded-full blur-3xl -z-10" />
        <div className="blog-container">
          <div className="max-w-3xl">
            <h1 className="h1-display mb-6 text-white">
              Insights on <span className="text-bento-accent">infrastructure</span>, security, and the future of African tech.
            </h1>
            <p className="text-xl text-bento-muted mb-8 max-w-2xl leading-relaxed">
              Thought leadership from the CircuitSoul engineering team on building scalable systems in a rapidly evolving digital landscape.
            </p>
            <div className="flex bg-bento-card border border-bento-border rounded-xl p-1.5 focus-within:ring-2 ring-bento-accent/30 transition-all max-w-md">
              <Search className="w-5 h-5 text-bento-muted ml-3 flex-shrink-0" />
              <Input 
                placeholder="Search articles..." 
                className="border-none bg-transparent focus-visible:ring-0 text-white placeholder:text-bento-muted"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {!loading && filteredPosts.length > 0 && !search && (
        <section className="py-16 border-b border-bento-border">
          <div className="blog-container">
             <div className="mb-8 text-[10px] font-mono text-bento-muted uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-bento-accent" /> Editor's Choice
             </div>
            <PostCard post={filteredPosts[0]} featured />
          </div>
        </section>
      )}

      {/* Grid Feed */}
      <section className="py-20 border-b border-bento-border">
        <div className="blog-container">
          <div className="mb-10 flex items-center justify-between">
             <h2 className="text-sm font-mono uppercase tracking-widest text-bento-muted">Latest Chronicles</h2>
             <div className="h-px bg-bento-border flex-grow mx-6 sm:block hidden"></div>
          </div>
          
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="w-10 h-10 text-bento-accent animate-spin" />
              <p className="text-sm font-mono text-bento-muted uppercase tracking-widest">Fetching latest insights...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.slice(search ? 0 : 1).map(post => (
                <PostCard key={post.id} post={post} />
              ))}
              
              {filteredPosts.length === 0 && (
                <div className="col-span-full py-20 text-center border-2 border-dashed border-bento-border rounded-3xl">
                  <p className="text-bento-muted font-mono uppercase tracking-widest">No signals found matching your query.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-bento-card text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-bento-accent/5 to-transparent -z-0"></div>
        <div className="blog-container relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold mb-4 tracking-tight">Stay synchronized</h2>
            <p className="text-bento-muted mb-10 leading-relaxed">
              Get our monthly technical briefing on cloud architecture, security compliance, and automation engineering.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <Input 
                placeholder="you@company.com" 
                className="bg-bento-bg/50 border-bento-border text-white placeholder:text-bento-muted rounded-xl h-12"
              />
              <Button className="bg-bento-accent hover:bg-blue-700 text-white rounded-xl px-8 font-bold h-12">
                Subscribe
              </Button>
            </form>
            <p className="text-[10px] text-bento-muted mt-6 italic font-mono uppercase tracking-widest opacity-50">No noise. Pure technical signal.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
