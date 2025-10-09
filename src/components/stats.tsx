export function Stats() {
  const companies = ['TechCorp', 'StartupHub', 'Community Co', 'TeamSync', 'VoteNow', 'DecideIt'];

  return (
    <section className='py-16 border-y border-border bg-muted/30'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <p className='text-center text-sm text-muted-foreground mb-8'>Trusted by teams at leading organizations</p>
        <div className='flex flex-wrap items-center justify-center gap-x-12 gap-y-8'>
          {companies.map((company) => (
            <div
              key={company}
              className='text-xl font-semibold text-muted-foreground/60 hover:text-foreground transition-colors'>
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
