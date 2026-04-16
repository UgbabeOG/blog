import { Link, useLocation } from "react-router-dom";
import { Shield, LayoutDashboard, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith("/admin");

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-bento-border bg-bento-bg/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-bento-accent p-1.5 rounded-lg">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">CircuitSoul <span className="text-bento-muted font-normal">Blog</span></span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/blog" className="text-sm font-medium text-bento-muted hover:text-white transition-colors">Articles</Link>
            <Link to="/#products" className="text-sm font-medium text-bento-muted hover:text-white transition-colors">Products</Link>
            <Link to="/#about" className="text-sm font-medium text-bento-muted hover:text-white transition-colors">About</Link>
          </div>

          <div className="flex items-center gap-4 text-white">
            <Button variant="ghost" size="icon" className="hidden sm:flex hover:bg-white/5">
              <Search className="w-4 h-4" />
            </Button>
            <Link to="/admin">
              <Button variant={isAdminPath ? "default" : "outline"} className={`hidden sm:flex ${isAdminPath ? 'bg-bento-accent' : 'border-bento-border text-bento-muted hover:text-white hover:bg-white/5'}`}>
                {isAdminPath ? <LayoutDashboard className="w-4 h-4 mr-2" /> : null}
                {isAdminPath ? "Admin Console" : "Log In"}
              </Button>
            </Link>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
