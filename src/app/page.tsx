import Link from 'next/link';
import { Users, Trello, CheckSquare, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <main className="animate-fade-in h-full flex flex-col justify-center">
      <div className="max-w-4xl w-full mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))]">
            Welcome back, User
          </h1>
          <p className="text-xl text-[hsl(var(--muted-foreground))]">
            Here's what's happening in your pipeline today.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/contacts" className="glass-card p-8 group hover:scale-105 transition-transform duration-300 border-t-4 border-t-[hsl(var(--accent))]">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-[hsl(var(--accent)/0.1)] text-[hsl(var(--accent))]">
                <Users size={32} />
              </div>
              <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity text-[hsl(var(--accent))]" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Contacts</h3>
            <p className="text-[hsl(var(--muted-foreground))]">Manage your network and relationships.</p>
          </Link>

          <Link href="/deals" className="glass-card p-8 group hover:scale-105 transition-transform duration-300 border-t-4 border-t-[hsl(var(--primary))]">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))]">
                <Trello size={32} />
              </div>
              <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity text-[hsl(var(--primary))]" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Deals</h3>
            <p className="text-[hsl(var(--muted-foreground))]">Track your revenue pipeline opportunities.</p>
          </Link>

          <Link href="/tasks" className="glass-card p-8 group hover:scale-105 transition-transform duration-300 border-t-4 border-t-[hsl(var(--success))]">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-[hsl(var(--success)/0.1)] text-[hsl(var(--success))]">
                <CheckSquare size={32} />
              </div>
              <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity text-[hsl(var(--success))]" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Tasks</h3>
            <p className="text-[hsl(var(--muted-foreground))]">Stay on top of your daily to-dos.</p>
          </Link>
        </section>
      </div>
    </main>
  );
}
