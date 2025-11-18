'use client';

import Link from 'next/link';
import { Menu, LogOut, Briefcase, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Logo } from '../icons/logo';
import { useSession, signIn, signOut } from 'next-auth/react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

const baseNavLinks = [
  { href: '/', label: 'Home', sectionId: '' },
  { href: '/#skills', label: 'Skills', sectionId: 'skills' },
  { href: '/#artisans', label: 'Artisans', sectionId: 'artisans' },
  {
    label: 'Opportunities',
    href: '/opportunities',
    icon: Briefcase,
    badge: {
      text: 'NEW',
      className: 'bg-primary text-primary-foreground',
    },
  },
  { href: '/#recommend', label: 'Recommend', sectionId: 'recommend' },
  { href: '/#contact', label: 'Contact', sectionId: 'contact' },
];

export function Header() {
  const { data: session } = useSession();
  const user = session?.user;
  const pathname = usePathname();

  const navLinks = baseNavLinks.map(link => {
    const isHomePage = pathname === '/';
    if (link.sectionId) {
      return {
        ...link,
        href: isHomePage ? `#${link.sectionId}` : `/#${link.sectionId}`,
      };
    }
    return link;
  });

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-primary flex items-center gap-2"
              >
                {link.label}
                {link.badge && (
                  <Badge variant="default" className={cn('h-5', link.badge.className)}>
                    {link.badge.text}
                  </Badge>
                )}
              </Link>
            ))}
          </nav>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>
                  <Link href="/" className="flex items-center">
                    <Logo />
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <div className="grid gap-4 py-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex w-full items-center py-2 text-lg font-semibold"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          {user ? (
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.image ?? ''} alt={user.name ?? 'user avatar'} />
                      <AvatarFallback>{user.name?.[0]}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => signOut()}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" className="rounded-as-button" onClick={() => signIn('google')}>
                Sign In
              </Button>
              <Button className="rounded-as-button" onClick={() => signIn('google')}>
                Sign Up
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
