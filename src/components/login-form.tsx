'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/store/authStore';
import { Info } from 'lucide-react';

export function LoginForm() {
  const { login } = useAuthStore();

  const handleGoogleSignIn = async () => {
    try {
      await login();
      // Navigation will be handled by the OAuth callback
    } catch (error: any) {
      console.error('Login failed:', error.message);
      alert('Login failed: ' + error.message);
    }
  };

  return (
    <Card className='w-full max-w-md border-border bg-card/50 dark:bg-card/10'>
      <CardHeader className='space-y-4 text-center pb-8'>
        <div className='flex justify-center mb-2'>
          <div className='w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/25'>
            <svg
              className='w-9 h-9 text-primary-foreground'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
              xmlns='http://www.w3.org/2000/svg'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 10V3L4 14h7v7l9-11h-7z' />
            </svg>
          </div>
        </div>
        <CardTitle className='text-3xl font-bold text-balance text-card-foreground'>Welcome to Voting</CardTitle>
        <CardDescription className='text-base text-muted-foreground text-pretty'>
          Sign in to your account to continue
        </CardDescription>
      </CardHeader>
      <CardContent className='space-y-6 px-8 pb-8'>
        <div
          className='p-[1px] rounded-lg bg-gradient-to-t from-rose-300 to-white dark:from-rose-950 dark:to-[#180106] dark:hover:from-rose-900 dark:active:from-rose-500 
        transition-all duration-225 ease-[cubic-bezier(0,1.07,.25,.99)] active:scale-94 dark:shadow-[0_0_7px_1px_#ff4b7278] dark:hover:shadow-[0_0_14px_2px_#ee2849a6] dark:active:shadow-[0_0_28px_3px_#ff3053]'>
          <Button
            onClick={handleGoogleSignIn}
            variant='outline'
            className='cursor-pointer w-full h-12 rounded-lg bg-card hover:bg-accent dark:hover:bg-transparent text-card-foreground font-semibold 
            transition-all duration-225 ease-[cubic-bezier(0,1.07,.25,.99)]'>
            <svg className='w-5 h-5 mr-3' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
              <path
                d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'
                fill='#4285F4'
              />
              <path
                d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'
                fill='#34A853'
              />
              <path
                d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'
                fill='#FBBC05'
              />
              <path
                d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'
                fill='#EA4335'
              />
            </svg>
            Continue with Google
          </Button>
        </div>

        <div className='pt-6 border-t border-border'>
          <p className='text-xs text-center text-muted-foreground leading-relaxed flex gap-2 justify-center items-center'>
            Why Google login only?{' '}
            <a
              href='#'
              className='text-primary hover:text-primary/80 font-medium transition-colors underline-offset-2 hover:underline flex gap-1 justify-center items-center'>
              Learn more <Info size={14} strokeWidth={3} />
            </a>{' '}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
