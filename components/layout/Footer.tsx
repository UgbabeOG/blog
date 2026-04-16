import { Shield, Github, Twitter, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-slate-900" />
              <span className="font-display font-bold text-xl tracking-tight text-slate-900">CircuitSoul</span>
            </Link>
            <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
              Powering the next generation of Nigerian tech infrastructure with focus on security, cloud, and automation.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider mb-4">Products</h4>
            <ul className="space-y-2">
              <li><Link to="#" className="text-sm text-slate-500 hover:text-slate-900">Shield</Link></li>
              <li><Link to="#" className="text-sm text-slate-500 hover:text-slate-900">CloudOps</Link></li>
              <li><Link to="#" className="text-sm text-slate-500 hover:text-slate-900">Flow</Link></li>
              <li><Link to="#" className="text-sm text-slate-500 hover:text-slate-900">Consulting</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><Link to="/blog" className="text-sm text-slate-500 hover:text-slate-900">Blog</Link></li>
              <li><Link to="#" className="text-sm text-slate-500 hover:text-slate-900">Documentation</Link></li>
              <li><Link to="#" className="text-sm text-slate-500 hover:text-slate-900">Case Studies</Link></li>
              <li><Link to="#" className="text-sm text-slate-500 hover:text-slate-900">Newsletter</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex gap-4">
              <Link to="#" className="p-2 bg-white border rounded-lg hover:shadow-sm transition-all"><Github className="w-4 h-4" /></Link>
              <Link to="#" className="p-2 bg-white border rounded-lg hover:shadow-sm transition-all"><Twitter className="w-4 h-4" /></Link>
              <Link to="#" className="p-2 bg-white border rounded-lg hover:shadow-sm transition-all"><Linkedin className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">© 2026 CircuitSoul Ltd. Built in Lagos, Nigeria.</p>
          <div className="flex gap-6">
            <Link to="#" className="text-xs text-slate-400 hover:text-slate-600">Privacy Policy</Link>
            <Link to="#" className="text-xs text-slate-400 hover:text-slate-600">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
