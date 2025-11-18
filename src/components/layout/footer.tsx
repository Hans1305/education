
import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import { Logo } from '../icons/logo';
import { Button } from '../ui/button';

export function Footer() {
  return (
    <footer id="contact" className="bg-background border-t">
      <div className="container py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <Logo />
            </Link>
            <p className="text-sm text-muted-foreground font-as-body">
              Connecting you to the heart of African craftsmanship.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-3">
            <div>
              <h4 className="font-as-header text-sm font-semibold tracking-wider uppercase">
                Explore
              </h4>
              <ul className="mt-4 space-y-2 text-sm font-as-body">
                <li><Link href="#skills" className="text-muted-foreground hover:text-primary">Skills</Link></li>
                <li><Link href="#artisans" className="text-muted-foreground hover:text-primary">Find Artisans</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-as-header text-sm font-semibold tracking-wider uppercase">
                Support
              </h4>
              <ul className="mt-4 space-y-2 text-sm font-as-body">
                <li><Link href="#" className="text-muted-foreground hover:text-primary">FAQ</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Contact</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-as-header text-sm font-semibold tracking-wider uppercase">
                Connect
              </h4>
              <div className="mt-4 flex space-x-2">
                <Button variant="ghost" size="icon" asChild>
                  <a href="#" aria-label="Facebook">
                    <Facebook className="h-5 w-5" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a href="#" aria-label="Twitter">
                    <Twitter className="h-5 w-5" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a href="#" aria-label="Instagram">
                    <Instagram className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground font-as-body">
          <p>&copy; {new Date().getFullYear()} Artsan Skills Afriq. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
