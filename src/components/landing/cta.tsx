import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section className='py-20 sm:py-32'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='relative overflow-hidden rounded-3xl bg-primary px-8 py-16 sm:px-16 sm:py-24'>
          <div className='relative z-10 mx-auto max-w-2xl text-center'>
            <h2 className='text-4xl sm:text-5xl font-bold tracking-tight text-primary-foreground mb-6 text-balance'>
              Ready to start voting?
            </h2>
            <p className='text-xl text-primary-foreground/90 mb-8 leading-relaxed'>
              Join thousands of teams making better decisions together. Create your first poll in under a minute.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Button size='lg' variant='secondary' className='text-base'>
                Get started free
                <ArrowRight className='ml-2 h-5 w-5' />
              </Button>
              <Button
                size='lg'
                variant='outline'
                className='text-base bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10'>
                Talk to sales
              </Button>
            </div>
            <p className='mt-6 text-sm text-primary-foreground/70'>
              No credit card required • Free forever • Cancel anytime
            </p>
          </div>

          <div className='absolute inset-0 bg-gradient-to-br from-primary/50 to-primary opacity-50' />
        </div>
      </div>
    </section>
  );
}
