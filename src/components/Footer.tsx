import Link from 'next/link';

export function Footer() {
    return (
        <footer className="max-w-[1400px] mx-auto px-6 lg:px-12 pb-8">
            <div className="border-t border-neutral-200 dark:border-neutral-800 pt-12">
                <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 justify-between mb-12">
                    <div className="lg:w-1/3 space-y-4">
                        <Link href="#" className="block text-2xl font-semibold tracking-tight font-display text-neutral-900 dark:text-neutral-100">
                            DirectNest
                        </Link>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-sm leading-relaxed">
                            Direct booking websites for Airbnb & Vrbo hosts. Own your bookings, keep your revenue.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-10 lg:gap-20 text-sm">
                        <div className="space-y-4">
                            <h3 className="text-xs uppercase font-semibold tracking-wider text-neutral-900 dark:text-neutral-100 font-display">Navigation</h3>
                            <ul className="space-y-3 text-neutral-500 dark:text-neutral-400">
                                <li><Link href="#how-it-works" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">How It Works</Link></li>
                                <li><Link href="#our-work" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">Our Work</Link></li>
                                <li><Link href="#pricing" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">Pricing</Link></li>
                                <li><Link href="#faq" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">FAQ</Link></li>
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-xs uppercase font-semibold tracking-wider text-neutral-900 dark:text-neutral-100 font-display">Contact</h3>
                            <ul className="space-y-3 text-neutral-500 dark:text-neutral-400">
                                <li><a href="mailto:hello@directnest.co" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">hello@directnest.co</a></li>
                                <li><Link href="https://calendly.com/directnest-agency/30min" target="_blank" rel="noopener noreferrer" className="text-[#84cc16] hover:text-[#c1ff72] transition-colors font-medium">Book Free Audit</Link></li>
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-xs uppercase font-semibold tracking-wider text-neutral-900 dark:text-neutral-100 font-display">Legal</h3>
                            <ul className="space-y-3 text-neutral-500 dark:text-neutral-400">
                                <li><Link href="#" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">Privacy Policy</Link></li>
                                <li><Link href="#" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">Terms of Service</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-400 dark:text-neutral-500">
                    <p>© {new Date().getFullYear()} DirectNest. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link href="#" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"><iconify-icon icon="solar:user-circle-linear" width="20"></iconify-icon></Link>
                        <Link href="#" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"><iconify-icon icon="solar:camera-linear" width="20"></iconify-icon></Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
