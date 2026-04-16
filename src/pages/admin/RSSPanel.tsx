import React, { useState, useEffect } from "react";
import { Rss, Plus, RefreshCw, Loader2, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RSSSource, RSSItem } from "@/types";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export function RSSPanel() {
  const [sources, setSources] = useState<RSSSource[]>([]);
  const [items, setItems] = useState<RSSItem[]>([]);
  const [newUrl, setNewUrl] = useState("");
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSources();
  }, []);

  const fetchSources = () => {
    fetch("/api/rss/sources")
      .then(res => res.json())
      .then(setSources);
  };

  const handleAddSource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl || !newName) return;
    
    setLoading(true);
    try {
      const res = await fetch("/api/rss/sources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName, url: newUrl }),
      });
      if (res.ok) {
        toast.success("RSS Source added.");
        setNewName("");
        setNewUrl("");
        fetchSources();
      }
    } catch (error) {
      toast.error("Failed to add source.");
    } finally {
      setLoading(false);
    }
  };

  const fetchItems = async (url: string) => {
    setFetching(true);
    setItems([]);
    try {
      const res = await fetch("/api/rss/fetch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      setItems(data);
      toast.success(`Fetched ${data.length} items.`);
    } catch (error) {
      toast.error("Failed to fetch RSS items.");
    } finally {
      setFetching(false);
    }
  };

  const generateFromRSS = (item: RSSItem) => {
    navigate(`/admin/posts/new?prompt=${encodeURIComponent(item.title)}&context=${encodeURIComponent(item.contentSnippet)}`);
  };

  return (
    <div className="bg-bento-bg min-h-screen pt-20 pb-12 text-white">
      <div className="blog-container">
        <div className="mb-12">
          <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
            <Rss className="w-8 h-8 text-bento-muted" />
            Industry <span className="text-bento-muted font-normal">Feeds</span>
          </h1>
          <p className="text-bento-muted mt-2">Monitor technical publications and instantly rewrite news into thought leadership.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar: Sources */}
          <div className="col-span-1 space-y-6">
            <Card className="border-none shadow-none bg-bento-card">
              <CardHeader>
                <CardTitle className="text-lg text-white">Add Source</CardTitle>
                <CardDescription className="text-bento-muted">Add a new URL to monitor.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddSource} className="space-y-4">
                  <Input placeholder="TechCrunch" value={newName} onChange={e => setNewName(e.target.value)} className="bg-bento-bg border-bento-border text-white" />
                  <Input placeholder="https://example.com/rss.xml" value={newUrl} onChange={e => setNewUrl(e.target.value)} className="bg-bento-bg border-bento-border text-white" />
                  <Button disabled={loading} className="w-full bg-bento-accent hover:bg-blue-700 text-white rounded-xl h-11 font-bold transition-all">
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
                    Add Source
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-3">
              <h3 className="text-[10px] font-mono uppercase tracking-widest text-bento-muted px-1">Monitored Feeds</h3>
              {sources.map(source => (
                <div key={source.id} className="p-4 bg-bento-card border border-bento-border rounded-2xl flex items-center justify-between group hover:border-bento-accent/30 transition-all">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-white">{source.name}</span>
                    <span className="text-[10px] text-bento-muted font-mono line-clamp-1">{source.url}</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="opacity-0 group-hover:opacity-100 transition-all rounded-lg hover:bg-white/5"
                    onClick={() => fetchItems(source.url)}
                  >
                    <RefreshCw className="w-4 h-4 text-bento-muted" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Main Content: Feed Items */}
          <div className="lg:col-span-2">
            {fetching ? (
               <div className="py-24 text-center bg-bento-card border border-dashed border-bento-border rounded-3xl">
                  <Loader2 className="w-12 h-12 text-bento-accent animate-spin mx-auto mb-6" />
                  <p className="text-bento-muted font-mono tracking-widest uppercase text-sm">Ingesting feed items...</p>
               </div>
            ) : items.length > 0 ? (
               <div className="space-y-4">
                  {items.map((item, i) => (
                    <Card key={i} className="tech-card border-none shadow-none group bg-bento-card overflow-hidden">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start gap-4 mb-2">
                           <h3 className="font-bold text-lg text-white group-hover:text-slate-300 transition-all">{item.title}</h3>
                           <a href={item.link} target="_blank" rel="noreferrer" className="text-bento-muted hover:text-white flex-shrink-0">
                              <ExternalLink className="w-4 h-4" />
                           </a>
                        </div>
                        <p className="text-sm text-bento-muted line-clamp-2 mb-6 leading-relaxed">
                          {item.contentSnippet}
                        </p>
                        <div className="flex justify-between items-center">
                           <span className="text-[10px] font-mono text-bento-muted uppercase">{item.pubDate}</span>
                           <Button 
                             onClick={() => generateFromRSS(item)}
                             size="sm" 
                             className="bg-white/5 text-white hover:bg-bento-accent transition-all rounded-lg font-bold border border-bento-border"
                           >
                              Generate Article <ArrowRight className="w-4 h-4 ml-2" />
                           </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
               </div>
            ) : (
              <div className="py-24 text-center border-2 border-dashed rounded-3xl bg-bento-card border-bento-border">
                <Rss className="w-12 h-12 text-bento-bg stroke-bento-border mx-auto mb-6" />
                <p className="text-bento-muted font-medium">Select a source to view latest technical items.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
