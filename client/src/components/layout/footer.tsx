import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-4 inline-block cursor-pointer">
              SIGRO
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm">
              The first vernacular social-signal forecasting engine purpose-built for D2C beauty and fashion brands in emerging markets.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/#features" className="hover:text-primary cursor-pointer">Features</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary cursor-pointer">Dashboard Demo</Link></li>
              <li><a href="#" className="hover:text-primary">Integrations</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">About Us</a></li>
              <li><a href="#" className="hover:text-primary">Contact</a></li>
              <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sigro Analytics. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
