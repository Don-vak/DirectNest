export function Solution() {
    return (
        <section className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full mb-24 bg-neutral-50 dark:bg-neutral-900/50 rounded-[40px] py-16 lg:py-24 border border-neutral-200/60 dark:border-neutral-800/60">
            <div className="text-center mb-16 max-w-3xl mx-auto space-y-6">
                <span className="text-[#84cc16] font-semibold tracking-wide text-xs uppercase font-display">The Solution</span>
                <h2 className="text-4xl lg:text-5xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display leading-tight">
                    Your Property. Your Brand.<br />
                    Your Bookings.
                </h2>
                <div className="text-neutral-500 dark:text-neutral-400 text-base leading-relaxed space-y-4 text-left md:text-center mt-6">
                    <p>DirectNest builds you a professional direct booking website — a home base for your rental business that you own completely.</p>
                    <p>Guests find you through Google, return visits, referrals, and your social media. They book directly with you. No platform sits between you and your revenue. No commission taken. No algorithm deciding your fate.</p>
                    <p>We handle everything — design, build, booking integration, payment setup, and launch. You fill out one form. We do the rest. Your site is live in 7 days.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                <div className="bg-white dark:bg-neutral-950 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm relative overflow-hidden group">
                    <div className="w-12 h-12 bg-neutral-100 dark:bg-neutral-900 rounded-2xl flex items-center justify-center text-neutral-900 dark:text-neutral-100 mb-6 group-hover:scale-110 transition-transform">
                        <iconify-icon icon="solar:home-smile-linear" width="24"></iconify-icon>
                    </div>
                    <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display mb-3">Your Own Brand</h3>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">A professional website that looks and feels like a luxury experience — designed around your property, your story, and your guests.</p>
                </div>
                <div className="bg-white dark:bg-neutral-950 p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm relative overflow-hidden group">
                    <div className="w-12 h-12 bg-[#c1ff72]/20 dark:bg-[#c1ff72]/10 rounded-2xl flex items-center justify-center text-[#65a30d] dark:text-[#84cc16] mb-6 group-hover:scale-110 transition-transform">
                        <iconify-icon icon="solar:wallet-money-linear" width="24"></iconify-icon>
                    </div>
                    <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display mb-3">Zero Commission Bookings</h3>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">Every direct booking puts 15–20% more money in your pocket compared to the same booking through Airbnb or Vrbo.</p>
                </div>
                <div className="bg-neutral-900 p-8 rounded-3xl border border-neutral-800 shadow-sm relative overflow-hidden group">
                    <div className="w-12 h-12 bg-neutral-800 rounded-2xl flex items-center justify-center text-[#c1ff72] mb-6 group-hover:scale-110 transition-transform">
                        <iconify-icon icon="solar:bolt-linear" width="24"></iconify-icon>
                    </div>
                    <h3 className="text-xl font-medium text-white tracking-tight font-display mb-3">Live in 7 Days</h3>
                    <p className="text-neutral-400 text-sm leading-relaxed">From onboarding form to live website in one week. No technical knowledge required on your end. We build it. You launch it.</p>
                </div>
            </div>
        </section>
    );
}
