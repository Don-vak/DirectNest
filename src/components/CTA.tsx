import Link from 'next/link';

export function CTA() {
    return (
        <section id="audit" className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-12">
            <div className="bg-neutral-900 dark:bg-neutral-950 dark:border dark:border-neutral-800 rounded-[40px] p-10 lg:p-20 relative overflow-hidden text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-12">
                <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, #c1ff72 0%, transparent 40%)" }}></div>

                <div className="relative z-10 max-w-2xl text-white space-y-6">
                    <h2 className="text-4xl lg:text-6xl font-medium tracking-tight font-display leading-tight">
                        Your Property Deserves<br />
                        <span className="text-[#c1ff72]">More Than a Commission.</span>
                    </h2>
                    <p className="text-neutral-400 text-lg leading-relaxed">
                        Book a free 20-minute audit. We&apos;ll calculate exactly what OTA fees are costing your property and show you what a direct booking channel would be worth. No pitch. No obligation. Just clarity.
                    </p>

                    <div className="pt-4 space-y-3 text-sm text-neutral-300 text-left w-fit mx-auto lg:mx-0">
                        <p className="font-medium text-white mb-2">What happens on the call:</p>
                        <div className="flex items-center gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#c1ff72]"></iconify-icon> We calculate your exact annual commission cost</div>
                        <div className="flex items-center gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#c1ff72]"></iconify-icon> We show you the live demo site</div>
                        <div className="flex items-center gap-3"><iconify-icon icon="solar:check-circle-linear" className="text-[#c1ff72]"></iconify-icon> We tell you honestly if DirectNest makes sense for you</div>
                    </div>
                </div>

                <div className="relative z-10 w-full lg:w-auto flex flex-col items-center">
                    <Link href="https://calendly.com/directnest-agency/30min" target="_blank" rel="noopener noreferrer" className="bg-[#c1ff72] text-neutral-900 font-semibold px-8 py-5 rounded-full hover:bg-[#a9f04f] transition-all shadow-xl shadow-[#c1ff72]/20 w-full lg:w-auto text-center flex items-center justify-center gap-2 whitespace-nowrap text-lg">
                        Book Your Free Audit — It&apos;s Free <iconify-icon icon="solar:arrow-right-linear"></iconify-icon>
                    </Link>
                    <p className="text-neutral-400 text-xs mt-4 text-center">
                        20 minutes. No pitch. No obligation.<br />
                        We&apos;ve helped hosts reclaim thousands.<br />
                        Yours could be next.
                    </p>
                </div>
            </div>
        </section>
    );
}
