import { CheckCircle2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className='border-t border-border bg-muted/30'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-8 mb-8'>
          <div className='col-span-2 md:col-span-1'>
            <div className='flex items-center gap-2 mb-4'>
              <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-primary'>
                <CheckCircle2 className='h-5 w-5 text-primary-foreground' />
              </div>
              <span className='text-xl font-bold'>VoteHub</span>
            </div>
            <p className='text-sm text-muted-foreground leading-relaxed'>
              Making democracy accessible for teams and communities everywhere.
            </p>
          </div>

          <div>
            <h3 className='font-semibold mb-4'>Product</h3>
            <ul className='space-y-3 text-sm text-muted-foreground'>
              <li>
                <a href='#' className='hover:text-foreground transition-colors'>
                  Features
                </a>
              </li>
              <li>
                <a href='#' className='hover:text-foreground transition-colors'>
                  Pricing
                </a>
              </li>
              <li>
                <a href='#' className='hover:text-foreground transition-colors'>
                  Security
                </a>
              </li>
              <li>
                <a href='#' className='hover:text-foreground transition-colors'>
                  Roadmap
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className='font-semibold mb-4'>Company</h3>
            <ul className='space-y-3 text-sm text-muted-foreground'>
              <li>
                <a href='#' className='hover:text-foreground transition-colors'>
                  About
                </a>
              </li>
              <li>
                <a href='#' className='hover:text-foreground transition-colors'>
                  Blog
                </a>
              </li>
              <li>
                <a href='#' className='hover:text-foreground transition-colors'>
                  Careers
                </a>
              </li>
              <li>
                <a href='#' className='hover:text-foreground transition-colors'>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className='font-semibold mb-4'>Resources</h3>
            <ul className='space-y-3 text-sm text-muted-foreground'>
              <li>
                <a href='#' className='hover:text-foreground transition-colors'>
                  Documentation
                </a>
              </li>
              <li>
                <a href='#' className='hover:text-foreground transition-colors'>
                  Help Center
                </a>
              </li>
              <li>
                <a href='#' className='hover:text-foreground transition-colors'>
                  API
                </a>
              </li>
              <li>
                <a href='#' className='hover:text-foreground transition-colors'>
                  Status
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className='pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4'>
          <p className='text-sm text-muted-foreground'>© 2025 VoteHub. All rights reserved.</p>
          <div className='flex gap-6 text-sm text-muted-foreground'>
            <a href='#' className='hover:text-foreground transition-colors'>
              Privacy
            </a>
            <a href='#' className='hover:text-foreground transition-colors'>
              Terms
            </a>
            <a href='#' className='hover:text-foreground transition-colors'>
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
