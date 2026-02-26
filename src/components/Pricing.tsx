import Link from 'next/link';

export function Pricing() {
    return (
        <section id="pricing" className="max-w-[1200px] mx-auto px-6 lg:px-12 mb-24">
            <div className="text-center mb-16 space-y-4">
                <span className="text-[#84cc16] font-semibold tracking-wide text-xs uppercase font-display">Pricing</span>
                <h2 className="text-4xl lg:text-5xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display">Simple Pricing. Remarkable ROI.</h2>
                <p className="text-neutral-500 dark:text-neutral-400 text-base leading-relaxed">One setup fee. One low monthly rate. Pays for itself with two direct bookings.</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Pricing Card */}
                <div className="lg:col-span-5 bg-neutral-900 dark:bg-neutral-950 dark:border dark:border-neutral-800 rounded-[40px] p-8 lg:p-10 text-white shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#c1ff72] opacity-10 blur-[80px] rounded-full pointer-events-none -mt-10 -mr-10"></div>

                    <h3 className="text-2xl font-medium tracking-tight font-display mb-2">DirectNest Standard</h3>
                    <p className="text-neutral-400 text-sm mb-8 border-b border-neutral-800 pb-8">Everything you need to own your bookings.</p>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-end gap-2">
                            <span className="text-neutral-400 text-sm pb-1">Setup Fee:</span>
                            <span className="text-4xl font-medium tracking-tight font-display">$1,997</span>
                        </div>
                        <div className="flex items-end gap-2">
                            <span className="text-neutral-400 text-sm pb-1">Monthly:</span>
                            <span className="text-2xl font-medium tracking-tight font-display text-[#c1ff72]">$149</span>
                            <span className="text-neutral-500 text-xs pb-1">/month</span>
                        </div>
                    </div>

                    <Link href="https://calendly.com/directnest-agency/30min" target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-white text-neutral-900 font-medium py-4 rounded-full hover:bg-neutral-100 transition-colors mb-8">
                        Get Started <iconify-icon icon="solar:arrow-right-linear" className="align-middle ml-1"></iconify-icon>
                    </Link>

                    <div className="space-y-3 text-sm text-neutral-300">
                        <p className="font-medium text-white mb-4">Everything included:</p>
                        <div className="flex items-center gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#c1ff72]"></iconify-icon> Custom branded direct booking website</div>
                        <div className="flex items-center gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#c1ff72]"></iconify-icon> Real-time availability and instant booking</div>
                        <div className="flex items-center gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#c1ff72]"></iconify-icon> Secure payment processing via Stripe</div>
                        <div className="flex items-center gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#c1ff72]"></iconify-icon> 7-day delivery & 2 rounds of revisions</div>
                        <div className="flex items-center gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#c1ff72]"></iconify-icon> Ongoing hosting and maintenance</div>
                        <div className="flex items-center gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#c1ff72]"></iconify-icon> SEO & Google Vacation Rentals integration</div>
                    </div>
                </div>

                {/* ROI Calculator */}
                <div className="lg:col-span-7 bg-neutral-50 dark:bg-neutral-900/40 rounded-[40px] p-8 lg:p-10 border border-neutral-200 dark:border-neutral-800/60 h-full flex flex-col justify-center">
                    <h3 className="text-2xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display mb-6">What does this actually cost you?</h3>

                    <div className="space-y-6 text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                        <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800 shadow-sm">
                            <p className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">If your property earns $60,000/year on Airbnb:</p>
                            <p>You&apos;re paying roughly <strong className="text-red-500 font-semibold">$9,000/year</strong> in host fees.</p>
                        </div>

                        <div className="bg-white dark:bg-neutral-950 p-6 rounded-2xl border border-neutral-100 dark:border-neutral-800 shadow-sm border-l-4 border-l-[#c1ff72] dark:border-l-[#c1ff72]">
                            <p>DirectNest costs <strong>$3,785</strong> in your first full year (setup + 12 months).</p>
                            <p className="mt-2 text-neutral-900 dark:text-neutral-100 font-medium">You break even after approximately $25,000 in direct bookings — roughly 4–5 guests.</p>
                        </div>

                        <p className="text-lg font-medium text-neutral-900 dark:text-neutral-100 font-display tracking-tight text-center pt-4">Everything after that is yours.</p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800/60">
                        <p className="text-xs text-neutral-500 dark:text-neutral-500 flex items-start gap-2">
                            <iconify-icon icon="solar:star-fall-linear" className="text-[#84cc16] text-base shrink-0 mt-0.5"></iconify-icon>
                            Founder rate available for our first 3 clients — $997 setup fee in exchange for a case study. DM us to claim.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
