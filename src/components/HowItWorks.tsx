import Link from 'next/link';

export function HowItWorks() {
    return (
        <section id="how-it-works" className="max-w-[1000px] mx-auto px-6 lg:px-12 mb-24">
            <div className="text-center mb-16 space-y-4">
                <span className="text-[#84cc16] font-semibold tracking-wide text-xs uppercase font-display">The Process</span>
                <h2 className="text-4xl lg:text-5xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display">From Zero to Live in 7 Days</h2>
                <p className="text-neutral-500 dark:text-neutral-400 text-base leading-relaxed max-w-2xl mx-auto">We&apos;ve made this as simple as humanly possible. Here&apos;s exactly what happens when you work with us.</p>
            </div>

            <div className="relative space-y-8 timeline-line">
                {/* Step 1 */}
                <div className="relative flex flex-col md:flex-row gap-6 md:gap-12 items-start timeline-item">
                    <div className="md:w-1/2 md:text-right pt-1 hidden md:block">
                        <span className="text-xs font-semibold tracking-wider text-neutral-400 dark:text-neutral-500 uppercase">Day 0</span>
                    </div>
                    <div className="absolute left-0 md:left-1/2 w-10 h-10 -ml-0 md:-ml-5 bg-white dark:bg-neutral-950 border-2 border-neutral-200 dark:border-neutral-800 rounded-full flex items-center justify-center z-10 font-display font-semibold text-neutral-900 dark:text-neutral-100">1</div>
                    <div className="pl-14 md:pl-0 md:w-1/2 pb-8">
                        <span className="text-xs font-semibold tracking-wider text-[#84cc16] uppercase block md:hidden mb-1">Day 0</span>
                        <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display mb-2">Book Your Free Audit</h3>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">We start with a free 20-minute call. You tell us about your property and current booking setup. We calculate exactly what OTA fees are costing you and show you what a direct channel would be worth. No pitch. Just numbers. If it makes sense, we move forward.</p>
                    </div>
                </div>
                {/* Step 2 */}
                <div className="relative flex flex-col md:flex-row gap-6 md:gap-12 items-start timeline-item">
                    <div className="md:w-1/2 md:text-right pt-1 hidden md:block">
                        <span className="text-xs font-semibold tracking-wider text-neutral-400 dark:text-neutral-500 uppercase">Day 1</span>
                    </div>
                    <div className="absolute left-0 md:left-1/2 w-10 h-10 -ml-0 md:-ml-5 bg-white dark:bg-neutral-950 border-2 border-neutral-200 dark:border-neutral-800 rounded-full flex items-center justify-center z-10 font-display font-semibold text-neutral-900 dark:text-neutral-100">2</div>
                    <div className="pl-14 md:pl-0 md:w-1/2 pb-8">
                        <span className="text-xs font-semibold tracking-wider text-[#84cc16] uppercase block md:hidden mb-1">Day 1</span>
                        <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display mb-2">Complete Your Onboarding</h3>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">One simple form. You give us your property details, photos, pricing, and preferences. Takes about 20 minutes. This is the only thing we&apos;ll ever ask you to do.</p>
                    </div>
                </div>
                {/* Step 3 */}
                <div className="relative flex flex-col md:flex-row gap-6 md:gap-12 items-start timeline-item">
                    <div className="md:w-1/2 md:text-right pt-1 hidden md:block">
                        <span className="text-xs font-semibold tracking-wider text-neutral-400 dark:text-neutral-500 uppercase">Days 2–5</span>
                    </div>
                    <div className="absolute left-0 md:left-1/2 w-10 h-10 -ml-0 md:-ml-5 bg-white dark:bg-neutral-950 border-2 border-neutral-200 dark:border-neutral-800 rounded-full flex items-center justify-center z-10 font-display font-semibold text-neutral-900 dark:text-neutral-100">3</div>
                    <div className="pl-14 md:pl-0 md:w-1/2 pb-8">
                        <span className="text-xs font-semibold tracking-wider text-[#84cc16] uppercase block md:hidden mb-1">Days 2–5</span>
                        <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display mb-2">We Build Your Site</h3>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">Our team gets to work immediately. We apply your brand, upload your photos, write your copy, integrate your booking engine, set up payment processing, and configure your SEO. You don&apos;t touch a thing.</p>
                    </div>
                </div>
                {/* Step 4 */}
                <div className="relative flex flex-col md:flex-row gap-6 md:gap-12 items-start timeline-item">
                    <div className="md:w-1/2 md:text-right pt-1 hidden md:block">
                        <span className="text-xs font-semibold tracking-wider text-neutral-400 dark:text-neutral-500 uppercase">Day 6</span>
                    </div>
                    <div className="absolute left-0 md:left-1/2 w-10 h-10 -ml-0 md:-ml-5 bg-white dark:bg-neutral-950 border-2 border-neutral-200 dark:border-neutral-800 rounded-full flex items-center justify-center z-10 font-display font-semibold text-neutral-900 dark:text-neutral-100">4</div>
                    <div className="pl-14 md:pl-0 md:w-1/2 pb-8">
                        <span className="text-xs font-semibold tracking-wider text-[#84cc16] uppercase block md:hidden mb-1">Day 6</span>
                        <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display mb-2">You Review and Approve</h3>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">We send you a private preview link and a full video walkthrough of your site. You tell us any changes. We turn them around within 24 hours.</p>
                    </div>
                </div>
                {/* Step 5 */}
                <div className="relative flex flex-col md:flex-row gap-6 md:gap-12 items-start timeline-item">
                    <div className="md:w-1/2 md:text-right pt-1 hidden md:block">
                        <span className="text-xs font-semibold tracking-wider text-neutral-400 dark:text-neutral-500 uppercase">Day 7</span>
                    </div>
                    <div className="absolute left-0 md:left-1/2 w-10 h-10 -ml-0 md:-ml-5 bg-[#c1ff72] border-2 border-[#84cc16] text-neutral-900 rounded-full flex items-center justify-center z-10 font-display font-semibold shadow-lg">5</div>
                    <div className="pl-14 md:pl-0 md:w-1/2 pb-8">
                        <span className="text-xs font-semibold tracking-wider text-[#84cc16] uppercase block md:hidden mb-1">Day 7</span>
                        <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display mb-2">Your Site Goes Live</h3>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">We connect your custom domain and launch. We send you a complete guide on exactly how to drive your first direct bookings — including how to add your site link to your Airbnb bio, how to reach past guests, and how to set up Google Vacation Rentals.</p>
                    </div>
                </div>
            </div>

            <div className="text-center mt-8">
                <Link href="https://calendly.com/directnest-agency/30min" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#c1ff72] text-neutral-900 font-medium px-8 py-4 rounded-full hover:bg-[#a9f04f] transition-all shadow-lg shadow-[#c1ff72]/20">
                    Ready to get started? Book Your Audit <iconify-icon icon="solar:arrow-right-linear"></iconify-icon>
                </Link>
            </div>
        </section>
    );
}
