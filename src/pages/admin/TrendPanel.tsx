import React, { useState } from "react";
import { TrendingUp, RefreshCw, Zap, ArrowRight, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { analyzeTrends } from "@/lib/gemini";
import { Trend } from "@/types";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export function TrendPanel() {
  const [trends, setTrends] = useState<Trend[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFetchTrends = async () => {
    setLoading(true);
    try {
      const result = await analyzeTrends("Cybersecurity, CloudOps, Fintech, and SaaS in Africa");
      setTrends(result.map((t: any, index: number) => ({
        id: String(index),
        ...t,
        createdAt: new Date().toISOString()
      })));
      toast.success("AI Trends Discovery completed.");
    } catch (error) {
      console.error(error);
      toast.error("Discovery failed.");
    } finally {
      setLoading(false);
    }
  };

  const startGeneration = (trend: Trend) => {
    navigate(`/admin/posts/new?prompt=${encodeURIComponent(trend.suggestedTitle || trend.topic)}&category=${encodeURIComponent(trend.category)}`);
  };

  return (
    <div className="bg-bento-bg min-h-screen pt-20 pb-12 text-white">
      <div className="blog-container">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-bento-muted" />
              Trend <span className="text-bento-muted font-normal">Discovery</span>
            </h1>
            <p className="text-bento-muted mt-2">AI-driven landscape analysis for thought leadership opportunities.</p>
          </div>
          <Button 
            disabled={loading} 
            onClick={handleFetchTrends}
            className="bg-bento-accent hover:bg-blue-700 text-white rounded-xl px-8 h-12 font-bold"
          >
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <RefreshCw className="w-4 h-4 mr-2" />}
            Refresh Landscape
          </Button>
        </div>

        {trends.length === 0 && !loading && (
          <div className="py-24 text-center border-2 border-dashed rounded-3xl bg-bento-card border-bento-border">
             <div className="bg-bento-bg w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-bento-muted border border-bento-border">
                <Sparkles className="w-8 h-8" />
             </div>
             <p className="text-bento-muted font-medium mb-6">No trends discovered in this cycle. Start a scan.</p>
             <Button onClick={handleFetchTrends} variant="outline" className="rounded-xl px-10 border-bento-border text-bento-muted hover:text-white">Run Scan</Button>
          </div>
        )}

        {loading && (
           <div className="py-24 text-center">
              <Loader2 className="w-12 h-12 text-bento-accent animate-spin mx-auto mb-6" />
              <p className="text-bento-muted font-mono tracking-widest uppercase text-sm">Gemini is analyzing technical landscape...</p>
           </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trends.map(trend => (
            <Card key={trend.id} className="tech-card h-full flex flex-col group border-none shadow-none">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="bg-bento-bg text-white border border-bento-border">{trend.category}</Badge>
                  <div className="flex items-center text-xs font-bold text-green-500">
                     <Zap className="w-3 h-3 mr-1 fill-current" /> {trend.trendLevel}%
                  </div>
                </div>
                <CardTitle className="leading-tight text-xl mb-2 text-white">{trend.suggestedTitle}</CardTitle>
                <CardDescription className="font-mono text-[10px] uppercase tracking-widest text-bento-muted">
                  Key: {trend.keyword}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto pt-4 border-t border-bento-border/50 flex justify-between items-center">
                <span className="text-[10px] text-bento-muted font-mono uppercase">Suggest Score: High</span>
                <Button 
                  onClick={() => startGeneration(trend)}
                  size="sm" 
                  className="bg-white/5 text-white hover:bg-bento-accent transition-all rounded-lg font-bold border border-bento-border"
                >
                  Generate <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
