'use client';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BuiltWithAppwrite } from '../BuiltWithAppwrite';

export function Hero() {
  return (
    <section className='relative overflow-hidden py-20 sm:py-32'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid lg:grid-cols-2 gap-12 lg:gap-16 items-center'>
          <div className='space-y-8'>
            <h1 className='text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-tight'>
              Election made <span className='text-primary'>simple</span> for you
            </h1>

            <p className='text-xl text-muted-foreground leading-relaxed max-w-2xl'>
              {'[App title]'} is a secure and easy-to-use platform for creating election with secure, transparent
              voting. Perfect for schools, teams, and organizations.
            </p>

            <div className='flex flex-col sm:flex-row gap-4'>
              <Button size='lg' className='text-base'>
                Start voting free
                <ArrowRight className='ml-2 h-5 w-5' />
              </Button>
              <Button size='lg' variant='outline' className='text-base bg-transparent'>
                Watch demo
              </Button>
            </div>

            <div className='flex items-center gap-8 pt-4'>
              <div>
                <div className='text-2xl font-semibold text-foreground flex items-center gap-2'>
                  Built with
                  <BuiltWithAppwrite />
                </div>
                <div className='text-sm text-muted-foreground'>
                  Appwrite’s powerful backend keeps the community’s data secure while making voting simple and
                  transparent.
                </div>
              </div>
            </div>
          </div>

          <div className='relative'>
            <div className='relative rounded-2xl bg-primary/10 p-8 backdrop-blur'>
              <div className='space-y-6'>
                <div className='rounded-xl bg-card p-6 shadow-lg border border-border'>
                  <div className='flex items-center justify-between mb-4'>
                    <h3 className='font-semibold text-card-foreground'>What should we build next?</h3>
                    <span className='text-xs text-muted-foreground'>Live</span>
                  </div>

                  <div className='space-y-3'>
                    <div className='space-y-2'>
                      <div className='flex items-center justify-between text-sm'>
                        <span className='text-card-foreground'>Mobile app</span>
                        <span className='font-medium text-primary'>45%</span>
                      </div>
                      <div className='h-2 rounded-full bg-secondary overflow-hidden'>
                        <div className='h-full bg-primary rounded-full' style={{ width: '45%' }} />
                      </div>
                    </div>

                    <div className='space-y-2'>
                      <div className='flex items-center justify-between text-sm'>
                        <span className='text-card-foreground'>API access</span>
                        <span className='font-medium text-primary'>30%</span>
                      </div>
                      <div className='h-2 rounded-full bg-secondary overflow-hidden'>
                        <div className='h-full bg-primary rounded-full' style={{ width: '30%' }} />
                      </div>
                    </div>

                    <div className='space-y-2'>
                      <div className='flex items-center justify-between text-sm'>
                        <span className='text-card-foreground'>Analytics dashboard</span>
                        <span className='font-medium text-primary'>25%</span>
                      </div>
                      <div className='h-2 rounded-full bg-secondary overflow-hidden'>
                        <div className='h-full bg-primary rounded-full' style={{ width: '25%' }} />
                      </div>
                    </div>
                  </div>

                  <div className='mt-6 pt-4 border-t border-border'>
                    <div className='flex items-center justify-between text-sm text-muted-foreground'>
                      <span>1,247 votes</span>
                      <span>2 days left</span>
                    </div>
                  </div>
                </div>

                <div className='flex gap-3'>
                  <div className='flex-1 rounded-lg bg-card p-4 border border-border'>
                    <div className='text-2xl font-bold text-card-foreground'>98%</div>
                    <div className='text-xs text-muted-foreground'>Participation</div>
                  </div>
                  <div className='flex-1 rounded-lg bg-card p-4 border border-border'>
                    <div className='text-2xl font-bold text-card-foreground'>2.5s</div>
                    <div className='text-xs text-muted-foreground'>Avg. vote time</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
