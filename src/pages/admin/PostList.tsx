import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Plus, Edit, Eye, Trash2, Loader2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Post } from "@/types";
import { format } from "date-fns";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function PostList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = () => {
    setLoading(true);
    fetch("/api/posts?status=all") // Update server to support status=all
      .then(res => res.json())
      .then(data => {
        setPosts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-bento-bg min-h-screen pt-20 pb-12 text-white">
      <div className="blog-container">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
              <FileText className="w-8 h-8 text-bento-muted" />
              Content <span className="text-bento-muted font-normal">Manager</span>
            </h1>
            <p className="text-bento-muted mt-2">View and manage all existing articles and drafts.</p>
          </div>
          <Link to="/admin/posts/new">
            <Button className="bg-bento-accent hover:bg-blue-700 text-white rounded-xl px-8 h-12 font-bold shadow-lg shadow-blue-500/20">
              <Plus className="w-4 h-4 mr-2" /> New Article
            </Button>
          </Link>
        </div>

        <div className="bg-bento-card rounded-3xl shadow-none border border-bento-border overflow-hidden">
          <div className="p-6 border-b border-bento-border flex items-center gap-4">
             <div className="relative flex-grow max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-bento-muted" />
                <Input 
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search by title..." 
                  className="pl-10 bg-bento-bg border-bento-border rounded-xl text-white" 
                />
             </div>
          </div>
          
          <Table>
            <TableHeader className="bg-bento-bg/50">
              <TableRow className="border-bento-border hover:bg-transparent">
                <TableHead className="font-mono text-[10px] uppercase tracking-widest px-8 text-bento-muted">Article Title</TableHead>
                <TableHead className="font-mono text-[10px] uppercase tracking-widest text-bento-muted">Category</TableHead>
                <TableHead className="font-mono text-[10px] uppercase tracking-widest text-bento-muted">Status</TableHead>
                <TableHead className="font-mono text-[10px] uppercase tracking-widest text-bento-muted">Created</TableHead>
                <TableHead className="font-mono text-[10px] uppercase tracking-widest text-right px-8 text-bento-muted">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow className="border-bento-border">
                  <TableCell colSpan={5} className="py-20 text-center">
                    <Loader2 className="w-8 h-8 text-bento-accent animate-spin mx-auto mb-4" />
                    <span className="text-bento-muted font-mono text-xs uppercase tracking-widest">Fetching signals...</span>
                  </TableCell>
                </TableRow>
              ) : filteredPosts.length > 0 ? (
                filteredPosts.map(post => (
                  <TableRow key={post.id} className="hover:bg-white/5 transition-colors border-bento-border">
                    <TableCell className="px-8 font-medium text-white max-w-md py-4">
                      {post.title}
                      <div className="text-[10px] text-bento-muted font-mono mt-1">/{post.slug}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="ghost" className="bg-white/5 text-bento-muted border border-bento-border">
                        {post.category.name}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="secondary" 
                        className={post.status === 'published' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'}
                      >
                        {post.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-bento-muted lowercase font-mono">
                      {format(new Date(post.createdAt), 'dd MMM yyyy')}
                    </TableCell>
                    <TableCell className="text-right px-8 space-x-2">
                       <Link to={`/blog/${post.slug}`} target="_blank">
                          <Button variant="ghost" size="icon" className="rounded-lg h-9 w-9 hover:bg-white/5">
                             <Eye className="w-4 h-4 text-bento-muted" />
                          </Button>
                       </Link>
                       <Link to={`/admin/posts/edit/${post.id}`}>
                          <Button variant="ghost" size="icon" className="rounded-lg h-9 w-9 hover:bg-white/5">
                             <Edit className="w-4 h-4 text-bento-muted" />
                          </Button>
                       </Link>
                       <Button variant="ghost" size="icon" className="rounded-lg h-9 w-9 text-red-400/50 hover:text-red-400 hover:bg-red-400/10">
                          <Trash2 className="w-4 h-4" />
                       </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow className="border-bento-border">
                  <TableCell colSpan={5} className="py-20 text-center text-bento-muted italic">
                    No signals found. Generate your first one!
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
