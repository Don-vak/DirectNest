import Link from 'next/link';

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-neutral-200/50">
            <div className="max-w-[1400px] mx-auto px-6 h-16 lg:h-20 flex items-center justify-between">
                <Link href="/" className="block text-xl lg:text-2xl font-semibold tracking-tight font-display text-neutral-900">
                    DirectNest
                </Link>
                <nav className="hidden lg:flex gap-x-8 items-center font-display">
                    <Link href="#how-it-works" className="hover:text-neutral-900 transition-colors text-sm font-medium text-neutral-500">How It Works</Link>
                    <Link href="#our-work" className="hover:text-neutral-900 transition-colors text-sm font-medium text-neutral-500">Our Work</Link>
                    <Link href="#pricing" className="hover:text-neutral-900 transition-colors text-sm font-medium text-neutral-500">Pricing</Link>
                    <Link href="#faq" className="hover:text-neutral-900 transition-colors text-sm font-medium text-neutral-500">FAQ</Link>
                </nav>
                <div className="flex items-center">
                    <Link href="#audit" className="bg-neutral-900 text-[#c1ff72] hover:bg-neutral-800 transition-all font-medium px-4 py-2 lg:px-5 lg:py-2.5 rounded-full text-xs lg:text-sm flex items-center gap-2 group">
                        Book Free Audit
                        <iconify-icon icon="solar:arrow-right-linear" style={{ strokeWidth: 1.5 }} className="group-hover:translate-x-1 transition-transform"></iconify-icon>
                    </Link>
                </div>
            </div>
        </header>
    );
}
