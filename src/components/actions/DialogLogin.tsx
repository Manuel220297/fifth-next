import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { LoginForm } from '../login-form';

interface DialogLoginProps {
  /** Any React node to trigger the login popup — button, link, icon, etc. */
  children: React.ReactNode;
}

export const DialogLogin = ({ children }: DialogLoginProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className='sm:max-w-[425px] p-0 m-0 bg-transparent border-0 shadow-none backdrop-blur-lg '>
        <DialogTitle className='sr-only'>Login</DialogTitle>

        <LoginForm />
      </DialogContent>
    </Dialog>
  );
};
