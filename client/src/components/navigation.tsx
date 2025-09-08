import { Search, ShoppingCart, Menu } from "lucide-react";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-border" data-testid="navigation">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-paperlogy font-bold tracking-wider" data-testid="logo">
            OBRN
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors" data-testid="nav-home">HOME</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors" data-testid="nav-pages">PAGES</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors" data-testid="nav-portfolio">PORTFOLIO</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors" data-testid="nav-shop">SHOP</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors" data-testid="nav-blog">BLOG</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors" data-testid="nav-elements">ELEMENTS</a>
            <div className="flex items-center space-x-4 ml-8">
              <button className="p-2 hover:bg-muted rounded-lg transition-colors" data-testid="button-cart">
                <ShoppingCart size={18} />
              </button>
              <button className="p-2 hover:bg-muted rounded-lg transition-colors" data-testid="button-search">
                <Search size={18} />
              </button>
              <button className="p-2 hover:bg-muted rounded-lg transition-colors" data-testid="button-menu">
                <Menu size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
