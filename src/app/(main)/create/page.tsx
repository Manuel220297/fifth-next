import { VotingForm } from '@/components/voting-form';
import { Vote } from 'lucide-react';

export default function VotingPage() {
  return (
    <div className='min-h-screen bg-background'>
      <header className='border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50'>
        <div className='container mx-auto px-4 py-4'>
          <div className='flex items-center gap-3'>
            <div className='flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10'>
              <Vote className='w-5 h-5 text-primary' />
            </div>
            <div>
              <h1 className='text-xl font-semibold text-foreground'>Election Manager</h1>
              <p className='text-sm text-muted-foreground'>Create and configure your voting event</p>
            </div>
          </div>
        </div>
      </header>

      <main className='container mx-auto px-4 py-8 max-w-5xl'>
        <VotingForm />
      </main>
    </div>
  );
}
