import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import { ThemeToggle } from '../theme-toggle';
import { DialogLogin } from '../actions/DialogLogin';

export function Header() {
  return (
    <header className='border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex h-16 items-center justify-between'>
          <div className='flex items-center gap-2'>
            <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-primary'>
              <CheckCircle2 className='h-5 w-5 text-primary-foreground' />
            </div>
            <span className='text-xl font-bold'>VoteHub</span>
          </div>

          <nav className='hidden md:flex items-center gap-8'>
            <a
              href='#features'
              className='text-sm font-medium text-muted-foreground hover:text-foreground transition-colors'>
              Features
            </a>
            <a
              href='#how-it-works'
              className='text-sm font-medium text-muted-foreground hover:text-foreground transition-colors'>
              How it works
            </a>
            <a
              href='#pricing'
              className='text-sm font-medium text-muted-foreground hover:text-foreground transition-colors'>
              Download
            </a>
          </nav>

          <div className='flex items-center gap-4'>
            <DialogLogin>
              <Button variant='ghost' className='hidden sm:inline-flex'>
                Log in
              </Button>
            </DialogLogin>
            <Button>Get started</Button>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
