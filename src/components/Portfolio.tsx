import Link from 'next/link';

export function Portfolio() {
    return (
        <section id="our-work" className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-24">
            <div className="text-center mb-12 max-w-3xl mx-auto space-y-4">
                <span className="text-[#84cc16] font-semibold tracking-wide text-xs uppercase font-display">Our Work</span>
                <h2 className="text-4xl lg:text-5xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display">See Exactly What We Build</h2>
                <p className="text-neutral-500 dark:text-neutral-400 text-base leading-relaxed">This is a live, fully functional direct booking website we built for a Nashville vacation rental host. Every feature you see is included in your site.</p>
            </div>

            {/* Browser Mockup */}
            <div className="rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-xl overflow-hidden mb-12 transform transition-transform hover:-translate-y-1 duration-500">
                <div className="bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 px-4 py-3 flex items-center gap-2">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="mx-auto bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-md px-4 py-1 flex items-center gap-2 text-xs text-neutral-400 dark:text-neutral-500 font-medium w-64 justify-center">
                        <iconify-icon icon="solar:lock-keyhole-minimalistic-linear"></iconify-icon> obsidian123.vercel.app
                    </div>
                </div>
                <Link href="https://obsidian123.vercel.app" target="_blank" rel="noopener noreferrer" className="block aspect-video w-full bg-neutral-900 relative overflow-hidden flex items-center justify-center group cursor-pointer">
                    {/* Placeholder for Demo Image */}
                    <div className="absolute inset-0 bg-neutral-800">
                        <div className="w-full h-full opacity-30 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=2670&auto=format&fit=crop')" }}></div>
                    </div>
                    <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium px-6 py-3 rounded-full flex items-center gap-2 hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 duration-300">
                        View Live Site <iconify-icon icon="solar:global-linear"></iconify-icon>
                    </div>
                </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h3 className="text-2xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display mb-6">What&apos;s inside every DirectNest website:</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-sm text-neutral-600 dark:text-neutral-400">
                        <li className="flex items-start gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg shrink-0 mt-0.5"></iconify-icon> Stunning property homepage</li>
                        <li className="flex items-start gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg shrink-0 mt-0.5"></iconify-icon> Real-time availability calendar</li>
                        <li className="flex items-start gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg shrink-0 mt-0.5"></iconify-icon> Instant secure booking</li>
                        <li className="flex items-start gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg shrink-0 mt-0.5"></iconify-icon> Mobile-optimised design</li>
                        <li className="flex items-start gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg shrink-0 mt-0.5"></iconify-icon> Guest reviews section</li>
                        <li className="flex items-start gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg shrink-0 mt-0.5"></iconify-icon> Full photo gallery</li>
                        <li className="flex items-start gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg shrink-0 mt-0.5"></iconify-icon> Verified host profile</li>
                        <li className="flex items-start gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg shrink-0 mt-0.5"></iconify-icon> Neighbourhood guide</li>
                        <li className="flex items-start gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg shrink-0 mt-0.5"></iconify-icon> House rules & FAQ</li>
                        <li className="flex items-start gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg shrink-0 mt-0.5"></iconify-icon> SEO-optimised structure</li>
                        <li className="flex items-start gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg shrink-0 mt-0.5"></iconify-icon> Google Vacation Rentals</li>
                        <li className="flex items-start gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg shrink-0 mt-0.5"></iconify-icon> Google Analytics</li>
                    </ul>
                </div>
                <div className="bg-neutral-50 dark:bg-neutral-900/50 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 text-center space-y-6">
                    <h4 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display">Want one built for your property?</h4>
                    <Link href="https://calendly.com/directnest-agency/30min" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-medium px-8 py-4 rounded-full hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-all shadow-lg w-full sm:w-auto justify-center">
                        Book Your Free Audit <iconify-icon icon="solar:arrow-right-linear"></iconify-icon>
                    </Link>
                </div>
            </div>
        </section>
    );
}
