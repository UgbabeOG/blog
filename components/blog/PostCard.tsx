import { Link } from "react-router-dom";
import { Post } from "@/types";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

interface PostCardProps {
  post: Post;
  featured?: boolean;
}

export function PostCard({ post, featured }: PostCardProps) {
  return (
    <Card className={`group tech-card ${featured ? 'md:grid md:grid-cols-2 flex flex-col' : 'flex flex-col h-full'}`}>
      <div className={`relative ${featured ? 'h-full min-h-[300px]' : 'aspect-video'} overflow-hidden`}>
        <img 
          src={post.heroImage || `https://picsum.photos/seed/${post.slug}/800/450`} 
          alt={post.title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-bento-bg/90 backdrop-blur-sm text-white border-bento-border">
            {post.category.name}
          </Badge>
        </div>
      </div>
      
      <CardContent className={`p-6 bg-bento-card border-l border-bento-border flex flex-col justify-between ${featured ? 'px-8 py-10' : ''}`}>
        <div>
          <div className="text-[10px] font-mono text-bento-muted mb-2 uppercase tracking-widest">
            {format(new Date(post.createdAt), 'MMMM dd, yyyy')}
          </div>
          <h3 className={`${featured ? 'text-3xl md:text-4xl text-white' : 'text-xl text-slate-100'} font-display font-bold mb-3 transition-colors`}>
            {post.title}
          </h3>
          <p className="text-bento-muted line-clamp-2 text-sm md:text-base mb-6 leading-relaxed">
            {post.summary || post.subtitle}
          </p>
        </div>
        
        <Link 
          to={`/blog/${post.slug}`} 
          className="inline-flex items-center text-sm font-bold tracking-tight text-white group/link"
        >
          Read full article 
          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/link:translate-x-1" />
        </Link>
      </CardContent>
    </Card>
  );
}
