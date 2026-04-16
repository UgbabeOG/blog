import { Link } from "react-router-dom";
import { LayoutDashboard, TrendingUp, Rss, FileText, Zap, BarChart3, Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function AdminDashboard() {
  return (
    <div className="bg-bento-bg min-h-screen pt-20 pb-12">
      <div className="blog-container">
        <div className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-display font-bold text-white tracking-tight">Console <span className="text-bento-muted font-normal">Dashboard</span></h1>
            <p className="text-bento-muted mt-2">Manage your AI-powered content pipeline.</p>
          </div>
          <div className="text-xs font-mono text-bento-muted flex items-center gap-2 bg-bento-card border border-bento-border px-3 py-1.5 rounded-lg">
            System Status: <span className="text-green-500 font-bold">Ready</span>
          </div>
        </div>

        <div className="grid grid-cols-12 grid-rows-[auto_auto_auto_auto] gap-4 h-full">
          {/* Trends - Grid Area 1/1/6/4 */}
          <Card className="col-span-12 lg:col-span-3 lg:row-span-2 tech-card border-none flex flex-col">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center mb-4">
                <CardTitle className="text-[10px] font-mono uppercase tracking-widest text-bento-muted">Trend Radar</CardTitle>
                <div className="bg-gradient-to-br from-blue-600 to-indigo-600 px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase">Auto-Scan</div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <TrendMiniItem tag="#CloudSecurityLagos" status="Draft" />
              <TrendMiniItem tag="#FintechCompliance" status="Draft" />
              <TrendMiniItem tag="#NigerianStartups2026" status="Draft" />
              <TrendMiniItem tag="#DevOpsAutomation" status="Draft" />
              <Link to="/admin/trends" className="w-full mt-4">
                <Button variant="ghost" className="w-full text-xs font-bold text-bento-accent hover:bg-white/5 h-8">
                  View All Trends
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Generator Preview - Grid Area 1/4/8/10 */}
          <Card className="col-span-12 lg:col-span-6 lg:row-span-3 tech-card border-none bg-bento-card relative">
             <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <CardTitle className="text-[10px] font-mono uppercase tracking-widest text-bento-muted">AI Studio: Active Pipeline</CardTitle>
                <Badge className="bg-blue-900/40 text-blue-400 border-blue-800/50">In Progress</Badge>
             </CardHeader>
             <CardContent className="p-8">
                <div className="bg-black/40 border border-bento-border rounded-xl p-8 mb-6">
                   <div className="text-[10px] font-mono text-bento-muted mb-4 uppercase tracking-widest">
                      Draft • SEC-BLOG-09 • Category: Cybersecurity
                   </div>
                   <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6 leading-tight">
                      How African Startups Can Reduce Cloud Costs in a Volatile Economy
                   </h2>
                   <p className="text-bento-muted text-sm leading-relaxed mb-8 line-clamp-3">
                      The surge in cloud adoption across Nigeria has brought immense scalability, but also unpredictable monthly costs. For early-stage startups using AWS or Azure, managing egress fees and tiered storage is no longer optional...
                   </p>
                   <div className="flex gap-2 mb-8">
                      <Badge variant="outline" className="bg-bento-bg border-bento-border text-bento-muted">#CloudOps</Badge>
                      <Badge variant="outline" className="bg-bento-bg border-bento-border text-bento-muted">#CostEfficiency</Badge>
                   </div>
                   <Link to="/admin/posts">
                     <Button className="bg-bento-accent hover:bg-blue-700 text-white font-bold rounded-xl h-12 px-8">
                       Approve & Publish
                     </Button>
                   </Link>
                </div>
             </CardContent>
          </Card>

          {/* Stats - Col 10-12 */}
          <div className="col-span-12 lg:col-span-3 lg:row-span-4 space-y-4">
             <StatMiniCard title="Monthly Organic Visits" value="24.8k" progress={70} />
             <StatMiniCard title="Newsletter Leads (Monthly)" value="1,402" progress={45} />
             <StatMiniCard title="AI Content Precision" value="85%" progress={85} positive />
             
             <Card className="tech-card border-none p-6">
                <CardTitle className="text-[10px] font-mono uppercase tracking-widest text-bento-muted mb-4">Recent Tags</CardTitle>
                <div className="flex flex-wrap gap-2">
                   {['Fintech', 'Lagos', 'Security', 'AWS', 'Scale', 'Policy'].map(tag => (
                     <Badge key={tag} variant="outline" className="bg-bento-bg border-bento-border text-bento-muted font-normal">
                       {tag}
                     </Badge>
                   ))}
                </div>
             </Card>
          </div>

          {/* RSS - Bottom Left */}
          <Card className="col-span-12 lg:col-span-3 lg:row-span-2 tech-card border-none">
             <CardHeader>
                <CardTitle className="text-[10px] font-mono uppercase tracking-widest text-bento-muted">Active RSS Feeds</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
                <RSSMiniItem name="TechCabal - News" status="8 New Items" />
                <RSSMiniItem name="Stripe Engineering" status="2 New Items" />
                <RSSMiniItem name="Vercel Blog" status="Synchronized" />
                <Link to="/admin/rss" className="w-full mt-4">
                   <Button variant="outline" className="w-full text-xs font-bold border-bento-border text-bento-muted hover:text-white h-8">
                      Manage Feeds
                   </Button>
                </Link>
             </CardContent>
          </Card>

          {/* SEO Score - Bottom Mid */}
          <Card className="col-span-12 lg:col-span-3 lg:row-span-1 tech-card border-none">
             <CardContent className="p-6">
                <CardTitle className="text-[10px] font-mono uppercase tracking-widest text-bento-muted mb-4">SEO Score</CardTitle>
                <div className="flex items-baseline gap-2 mb-2">
                   <span className="text-3xl font-display font-bold text-green-500">94</span>
                   <span className="text-xs text-bento-muted">/ 100</span>
                </div>
                <div className="h-1 bg-bento-border rounded-full overflow-hidden mb-4">
                   <div className="h-full bg-green-500" style={{ width: '94%' }}></div>
                </div>
                <p className="text-[10px] text-bento-muted leading-relaxed">
                   High keyword density for "Nigerian Tech Cloud" detected.
                </p>
             </CardContent>
          </Card>

          {/* Product CTA - Bottom Mid-Right */}
          <Card className="col-span-12 lg:col-span-3 lg:row-span-1 tech-card border-none">
             <CardContent className="p-6">
                <CardTitle className="text-[10px] font-mono uppercase tracking-widest text-bento-muted mb-4">Product CTA Link</CardTitle>
                <div className="bg-black/40 border border-bento-border p-3 rounded-lg mb-4">
                   <div className="text-xs font-bold text-white mb-1">CircuitSoul CloudOps</div>
                   <div className="text-[10px] text-bento-muted">Linked: Optimization Section</div>
                </div>
                <p className="text-[10px] text-bento-accent cursor-pointer font-bold hover:underline">
                   + Add another product link
                </p>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function TrendMiniItem({ tag, status }: { tag: string, status: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-bento-border/50">
      <span className="text-sm font-medium text-slate-100">{tag}</span>
      <span className="text-[10px] font-bold text-bento-accent bg-bento-accent/10 px-2 py-0.5 rounded cursor-pointer hover:bg-bento-accent/20">
        {status}
      </span>
    </div>
  );
}

function RSSMiniItem({ name, status }: { name: string, status: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-bento-border/50">
      <span className="text-sm font-medium text-slate-300">{name}</span>
      <span className={`text-[10px] font-mono ${status === 'Synchronized' ? 'text-bento-muted' : 'text-green-500'}`}>{status}</span>
    </div>
  );
}

function StatMiniCard({ title, value, progress, positive }: { title: string, value: string, progress: number, positive?: boolean }) {
  return (
    <Card className="tech-card border-none p-6">
       <div className="text-[2rem] font-display font-bold text-white tracking-tighter mb-1">{value}</div>
       <div className="text-[10px] font-mono text-bento-muted uppercase tracking-widest mb-4">{title}</div>
       <div className="h-1 bg-bento-border rounded-full overflow-hidden">
          <div className={`h-full ${positive ? 'bg-green-500' : 'bg-bento-accent'}`} style={{ width: `${progress}%` }}></div>
       </div>
    </Card>
  );
}
