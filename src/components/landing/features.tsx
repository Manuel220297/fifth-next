import { Card, CardContent } from '@/components/ui/card';
import { BarChart3, Lock, Zap, Users, Globe, TrendingUp } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Instant setup',
      description: 'Create your first poll in seconds. No complex configuration or technical knowledge required.',
    },
    {
      icon: Lock,
      title: 'Secure & private',
      description: 'End-to-end encryption ensures your votes remain confidential and tamper-proof.',
    },
    {
      icon: BarChart3,
      title: 'Real-time results',
      description: 'Watch votes come in live with beautiful, interactive charts and analytics.',
    },
    {
      icon: Users,
      title: 'Team collaboration',
      description: 'Invite team members, set permissions, and manage polls together seamlessly.',
    },
    {
      icon: Globe,
      title: 'Share anywhere',
      description: 'Generate shareable links, embed polls on your site, or integrate with your tools.',
    },
    {
      icon: TrendingUp,
      title: 'Smart insights',
      description: 'Get actionable insights from voting patterns and participation metrics.',
    },
  ];

  return (
    <section id='features' className='py-20 sm:py-32'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-balance'>
            Everything you need to make decisions
          </h2>
          <p className='text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed'>
            Powerful features that make voting simple, secure, and engaging for everyone involved.
          </p>
        </div>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className='border-border hover:border-primary/50 transition-colors'>
                <CardContent className='p-6 space-y-4'>
                  <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10'>
                    <Icon className='h-6 w-6 text-primary' />
                  </div>
                  <h3 className='text-xl font-semibold text-card-foreground'>{feature.title}</h3>
                  <p className='text-muted-foreground leading-relaxed'>{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
