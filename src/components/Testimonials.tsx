export function Testimonials() {
    return (
        <section className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-24">
            <div className="text-center mb-16 space-y-4">
                <span className="text-[#84cc16] font-semibold tracking-wide text-xs uppercase font-display">What Hosts Say</span>
                <h2 className="text-4xl lg:text-5xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display">Hosts Who Made The Switch</h2>
                <p className="text-neutral-500 dark:text-neutral-400 text-base leading-relaxed">Real results from real hosts who stopped paying OTA commissions and started owning their bookings.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-neutral-900 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
                    <div className="text-[#84cc16] mb-4"><iconify-icon icon="solar:quote-left-linear" width="32"></iconify-icon></div>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-8 italic">&quot;I recovered my setup cost in 3 weeks with just two direct bookings from repeat guests. The site looks better than my actual property.&quot;</p>
                    <div>
                        <p className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm">Sarah J.</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-500">Luxury Cabin, Gatlinburg</p>
                    </div>
                </div>
                <div className="bg-white dark:bg-neutral-900 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
                    <div className="text-[#84cc16] mb-4"><iconify-icon icon="solar:quote-left-linear" width="32"></iconify-icon></div>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-8 italic">&quot;Victor and the DirectNest team made the whole thing effortless. One form and seven days later my site was live. No tech headaches.&quot;</p>
                    <div>
                        <p className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm">Marcus T.</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-500">Beachfront Condo, Miami</p>
                    </div>
                </div>
                <div className="bg-white dark:bg-neutral-900 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
                    <div className="text-[#84cc16] mb-4"><iconify-icon icon="solar:quote-left-linear" width="32"></iconify-icon></div>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-8 italic">&quot;I used to feel like Airbnb owned my business. Now I have my own brand and my own channel. It&apos;s a completely different feeling of security.&quot;</p>
                    <div>
                        <p className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm">Elena R.</p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-500">Boutique Villa, Austin</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
