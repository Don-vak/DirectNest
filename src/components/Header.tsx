import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-neutral-200/50 dark:border-neutral-800/50">
            <div className="max-w-[1400px] mx-auto px-6 h-16 lg:h-20 flex items-center justify-between">
                <Link href="/" className="block text-xl lg:text-2xl font-semibold tracking-tight font-display text-neutral-900 dark:text-neutral-100">
                    DirectNest
                </Link>
                <nav className="hidden lg:flex gap-x-8 items-center font-display">
                    <Link href="#how-it-works" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors text-sm font-medium text-neutral-500 dark:text-neutral-400">How It Works</Link>
                    <Link href="#our-work" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors text-sm font-medium text-neutral-500 dark:text-neutral-400">Our Work</Link>
                    <Link href="#pricing" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors text-sm font-medium text-neutral-500 dark:text-neutral-400">Pricing</Link>
                    <Link href="#faq" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors text-sm font-medium text-neutral-500 dark:text-neutral-400">FAQ</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <Link href="https://calendly.com/directnest-agency/30min" target="_blank" rel="noopener noreferrer" className="bg-neutral-900 dark:bg-white text-[#c1ff72] dark:text-neutral-900 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-all font-medium px-4 py-2 lg:px-5 lg:py-2.5 rounded-full text-xs lg:text-sm flex items-center gap-2 group">
                        Book Free Audit
                        <iconify-icon icon="solar:arrow-right-linear" style={{ strokeWidth: 1.5 }} className="group-hover:translate-x-1 transition-transform"></iconify-icon>
                    </Link>
                </div>
            </div>
        </header>
    );
}
