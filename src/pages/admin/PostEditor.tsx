import { useState, useEffect } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { Loader2, Sparkles, Image as ImageIcon, Layout, Globe, Save, Check, FileText, Shield, Cpu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Category } from "@/types";
import { generateBlogPost, generateImagePrompt } from "@/lib/gemini";
import { toast } from "sonner";

export function PostEditor() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [imgLoading, setImgLoading] = useState(false);

  const [formData, setFormData] = useState({
    id: id || "",
    title: "",
    slug: "",
    subtitle: "",
    summary: "",
    content: "",
    heroImage: "",
    categoryId: "",
    status: "draft",
    tags: "",
    seoTitle: "",
    seoDescription: ""
  });

  useEffect(() => {
    fetch("/api/categories")
      .then(res => res.json())
      .then(data => {
        setCategories(data);
        if (data.length > 0 && !formData.categoryId) {
          setFormData(f => ({ ...f, categoryId: data[0].id }));
        }
      });
    
    if (id) {
       fetch(`/api/posts/${id}`) // assuming internal ID use or fetch by slug
       // ... fetch post for editing ...
    }
  }, [id]);

  useEffect(() => {
    const prompt = searchParams.get("prompt");
    const category = searchParams.get("category");
    if (prompt) {
       setFormData(f => ({ ...f, title: prompt }));
       // Auto trigger AI if it's a new post from trend
    }
  }, [searchParams]);

  const handleGenerateAI = async () => {
    if (!formData.title) return toast.error("Provide a title or prompt first.");
    
    setAiLoading(true);
    try {
      const selectedCat = categories.find(c => c.id === formData.categoryId)?.name || "Technology";
      const result = await generateBlogPost(formData.title, selectedCat);
      
      setFormData(f => ({
        ...f,
        title: result.title,
        subtitle: result.subtitle,
        summary: result.summary,
        content: result.content,
        slug: result.slug,
        seoTitle: result.seoTitle,
        seoDescription: result.seoDescription,
        tags: Array.isArray(result.tags) ? result.tags.join(", ") : ""
      }));
      toast.success("AI Content generation complete.");
    } catch (error) {
      console.error(error);
      toast.error("AI generation failed.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!formData.title) return;
    setImgLoading(true);
    try {
      const prompt = await generateImagePrompt(formData.title, formData.summary);
      // In a real app, you'd send this to a DALL-E/Midjourney endpoint
      // Here we simulate getting a high-quality seed from picsum using the title keywords
      const keywords = formData.title.toLowerCase().split(' ').slice(0, 3).join(',');
      const simUrl = `https://picsum.photos/seed/${encodeURIComponent(keywords)}/1200/600`;
      setFormData(f => ({ ...f, heroImage: simUrl }));
      toast.success("AI Hero image prompt generated and preview set.");
      console.log("Image Prompt: ", prompt);
    } catch (error) {
      toast.error("Image generation failed.");
    } finally {
      setImgLoading(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success("Article saved successfully.");
        navigate("/admin/posts");
      }
    } catch (error) {
      toast.error("Failed to save article.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-bento-bg min-h-screen pt-20 pb-12 text-white">
      <div className="blog-container">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-display font-bold text-white">
              {id ? 'Edit' : 'Deploy'} <span className="text-bento-muted font-normal">Signal</span>
            </h1>
            <p className="text-bento-muted mt-2 uppercase font-mono text-[10px] tracking-widest flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-bento-accent animate-pulse"></div> Drafting pipeline active
            </p>
          </div>
          <div className="flex items-center gap-3">
             <Button variant="outline" className="rounded-xl px-6 h-11 h-auto font-bold border-bento-border text-bento-muted hover:text-white" onClick={() => navigate("/admin/posts")}>Cancel</Button>
             <Button disabled={loading} onClick={handleSave} className="bg-bento-accent hover:bg-blue-700 text-white rounded-xl px-10 h-11 h-auto font-bold shadow-lg shadow-blue-500/20">
                {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                {id ? 'Update Signal' : 'Deploy Article'}
             </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Editor */}
          <div className="lg:col-span-2 space-y-6">
             <Card className="border-none shadow-none bg-bento-card overflow-hidden rounded-3xl">
                <Tabs defaultValue="content" className="w-full">
                  <div className="border-b border-bento-border px-8 flex items-center justify-between bg-bento-card">
                    <TabsList className="bg-transparent border-none gap-8 h-auto p-0 py-5">
                      <TabsTrigger value="content" className="p-0 border-none bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-white text-bento-muted relative font-bold text-[10px] uppercase tracking-widest after:absolute after:bottom-[-21px] after:left-0 after:right-0 after:h-0.5 after:bg-bento-accent after:scale-x-0 data-[state=active]:after:scale-x-100 after:transition-transform">
                        <Layout className="w-4 h-4 mr-2" /> Content Engine
                      </TabsTrigger>
                      <TabsTrigger value="metadata" className="p-0 border-none bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-white text-bento-muted relative font-bold text-[10px] uppercase tracking-widest after:absolute after:bottom-[-21px] after:left-0 after:right-0 after:h-0.5 after:bg-bento-accent after:scale-x-0 data-[state=active]:after:scale-x-100 after:transition-transform">
                         <Globe className="w-4 h-4 mr-2" /> Signal Meta
                      </TabsTrigger>
                    </TabsList>
                    
                    <Button 
                      onClick={handleGenerateAI}
                      disabled={aiLoading} 
                      className="bg-white/5 text-white hover:bg-bento-accent h-9 font-bold rounded-lg px-4 border border-bento-border transition-all"
                    >
                      {aiLoading ? <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 mr-2 text-bento-accent" />}
                      Refine with AI
                    </Button>
                  </div>
                  
                  <CardContent className="p-10 bg-bento-card">
                    <TabsContent value="content" className="mt-0 space-y-10">
                       <div className="space-y-3">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-bento-muted ml-0.5">Headline Content</label>
                          <Input 
                            value={formData.title} 
                            onChange={e => setFormData(f => ({ ...f, title: e.target.value }))}
                            className="text-3xl font-display font-bold border-none px-0 focus-visible:ring-0 placeholder:text-bento-border text-white h-auto py-0" 
                            placeholder="Engineering Scalability in Nigeria..." 
                          />
                       </div>

                       <div className="space-y-2">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-bento-muted ml-0.5">Abstract briefing</label>
                          <Input 
                            value={formData.subtitle} 
                            onChange={e => setFormData(f => ({ ...f, subtitle: e.target.value }))}
                            className="bg-bento-bg border-bento-border rounded-xl py-6 px-4 text-white placeholder:text-bento-muted" 
                            placeholder="An exploration of cloud architecture for emerging markets." 
                          />
                       </div>

                       <div className="space-y-2">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-bento-muted ml-0.5">Executive Summary</label>
                          <Textarea 
                            value={formData.summary} 
                            onChange={e => setFormData(f => ({ ...f, summary: e.target.value }))}
                            className="bg-bento-bg border-bento-border rounded-xl min-h-[100px] p-5 resize-none text-white placeholder:text-bento-muted" 
                            placeholder="Provide a briefing for social cards and feed listings." 
                          />
                       </div>
                       
                       <div className="space-y-2">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-bento-muted ml-0.5">Core Signal Logic (Markdown)</label>
                          <Textarea 
                            value={formData.content} 
                            onChange={e => setFormData(f => ({ ...f, content: e.target.value }))}
                            className="bg-bento-bg border-bento-border rounded-xl min-h-[500px] p-6 font-mono text-sm leading-relaxed text-white placeholder:text-bento-muted focus-visible:ring-bento-accent/30" 
                            placeholder="Write your article here or use AI to generate base content..." 
                          />
                       </div>
                    </TabsContent>

                    <TabsContent value="metadata" className="mt-0 space-y-8">
                       <div className="grid grid-cols-2 gap-8">
                          <div className="space-y-2">
                            <label className="text-[10px] font-mono uppercase tracking-widest text-bento-muted">Resource Slug</label>
                            <Input value={formData.slug} onChange={e => setFormData(f => ({ ...f, slug: e.target.value }))} placeholder="scaling-nigeria-tech" className="bg-bento-bg border-bento-border text-white" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-mono uppercase tracking-widest text-bento-muted">Feed Visibility</label>
                            <select 
                              value={formData.status} 
                              onChange={e => setFormData(f => ({ ...f, status: e.target.value }))}
                              className="w-full bg-bento-bg border-bento-border rounded-xl h-10 px-3 text-sm font-medium text-white focus:outline-none focus:ring-1 ring-bento-accent/30"
                            >
                              <option value="draft">Internal Draft</option>
                              <option value="published">Global Feed</option>
                            </select>
                          </div>
                       </div>

                       <div className="space-y-2">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-bento-muted">SEO Context Title</label>
                          <Input value={formData.seoTitle} onChange={e => setFormData(f => ({ ...f, seoTitle: e.target.value }))} placeholder="Optimized title for search engines..." className="bg-bento-bg border-bento-border text-white" />
                       </div>

                       <div className="space-y-2">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-bento-muted">Meta Description Brief</label>
                          <Textarea value={formData.seoDescription} onChange={e => setFormData(f => ({ ...f, seoDescription: e.target.value }))} placeholder="Learn how African startups are leveraging cloud technology..." className="bg-bento-bg border-bento-border text-white p-4 resize-none h-32" />
                       </div>
                    </TabsContent>
                  </CardContent>
                </Tabs>
             </Card>
          </div>

          {/* Sidebar / Settings */}
          <div className="space-y-6">
             <Card className="border-none shadow-none bg-bento-card rounded-3xl">
                <CardHeader className="pb-4">
                  <CardTitle className="text-[10px] uppercase tracking-widest font-mono text-bento-muted">Classification</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                   <div className="space-y-3">
                      <label className="text-[10px] font-bold text-white uppercase tracking-wider">Strategic Pillar</label>
                      <div className="grid grid-cols-2 gap-2">
                         {categories.map(cat => (
                           <button 
                             key={cat.id}
                             onClick={() => setFormData(f => ({ ...f, categoryId: cat.id }))}
                             className={`px-3 py-2 text-xs rounded-xl border transition-all text-left font-bold ${formData.categoryId === cat.id ? 'bg-bento-accent text-white border-bento-accent shadow-lg shadow-blue-500/20' : 'bg-transparent text-bento-muted border-bento-border hover:border-bento-muted'}`}
                           >
                             {cat.name}
                           </button>
                         ))}
                      </div>
                   </div>

                   <div className="space-y-3">
                      <label className="text-[10px] font-bold text-white uppercase tracking-wider">Tag Network</label>
                      <Input value={formData.tags} onChange={e => setFormData(f => ({ ...f, tags: e.target.value }))} placeholder="security, scale, edge..." className="bg-bento-bg border-bento-border text-white placeholder:text-bento-muted" />
                   </div>
                </CardContent>
             </Card>

             <Card className="border-none shadow-none bg-bento-card rounded-3xl overflow-hidden">
                <CardHeader className="pb-0">
                   <div className="flex justify-between items-center">
                     <CardTitle className="text-[10px] uppercase tracking-widest font-mono text-bento-muted">Hero Asset</CardTitle>
                     <Button 
                       disabled={imgLoading} 
                       onClick={handleGenerateImage}
                       variant="ghost" 
                       size="icon" 
                       className="rounded-full hover:bg-white/5"
                     >
                       {imgLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-bento-accent" />}
                     </Button>
                   </div>
                </CardHeader>
                <CardContent className="p-6">
                   <div className="aspect-[16/9] bg-bento-bg rounded-2xl overflow-hidden mb-5 border border-dashed border-bento-border group relative">
                      {formData.heroImage ? (
                        <img src={formData.heroImage} alt="Preview" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-bento-border">
                           <ImageIcon className="w-10 h-10 mb-2" />
                           <span className="text-[10px] font-mono">No asset set</span>
                        </div>
                      )}
                      
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                         <div className="text-center">
                            <p className="text-[10px] text-white/70 mb-3 font-mono">ASSET SCAN COMPLETE</p>
                            <Button size="sm" variant="outline" className="text-white border-white/20 rounded-xl text-xs h-8 bg-white/10 hover:bg-white/20">Replace Manual</Button>
                         </div>
                      </div>
                   </div>
                   <Input 
                      value={formData.heroImage} 
                      onChange={e => setFormData(f => ({ ...f, heroImage: e.target.value }))}
                      placeholder="Asset URL (https://...)" 
                      className="bg-bento-bg border-bento-border text-xs px-4 h-10 text-white placeholder:text-bento-muted focus-visible:ring-bento-accent/30" 
                    />
                </CardContent>
             </Card>

             <div className="p-8 bg-gradient-to-br from-indigo-950 to-slate-900 rounded-3xl border border-bento-border text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform -mr-4 -mt-4">
                  <Shield className="w-24 h-24" />
                </div>
                <h4 className="font-bold mb-3 flex items-center gap-2 relative z-10 text-lg">
                  <Cpu className="w-5 h-5 text-bento-accent" /> Intelligence Report
                </h4>
                
                <div className="space-y-4 relative z-10">
                   <CheckItem label="Signal Headline Optimized" checked={formData.title.length > 20} />
                   <CheckItem label="Technical SEO Context" checked={!!formData.seoDescription} />
                   <CheckItem label="Shield Integration active" checked={formData.content.includes("CircuitSoul")} />
                   <CheckItem label="Hero Asset validated" checked={!!formData.heroImage} />
                </div>
                
                <Button variant="link" className="p-0 h-auto text-white/50 hover:text-white font-bold text-xs mt-8 transition-all flex items-center gap-2 uppercase tracking-widest font-mono">
                   Review Analysis Engine <ArrowRight className="w-3 h-3" />
                </Button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckItem({ label, checked }: { label: string, checked: boolean }) {
  return (
    <div className="flex items-center gap-3">
       <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${checked ? 'bg-white border-white' : 'border-white/30'}`}>
         {checked && <Check className="w-3 h-3 text-indigo-600 font-bold" />}
       </div>
       <span className={`text-sm ${checked ? 'font-medium' : 'text-indigo-200'}`}>{label}</span>
    </div>
  );
}
