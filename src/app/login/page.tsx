import { LoginForm } from '@/components/login-form';
import { ThemeToggle } from '@/components/theme-toggle';

export default function LoginPage() {
  return (
    <div className='min-h-screen flex items-center justify-center p-4 bg-background relative'>
      <LoginForm />
    </div>
  );
}
