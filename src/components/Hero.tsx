import Link from 'next/link';

export function Hero() {
    return (
        <section className="px-6 lg:px-12 pt-12 pb-16 lg:pt-24 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 min-h-[75vh] max-w-[1400px] mx-auto items-center">
            <div className="animate-clip-in lg:col-span-7 space-y-6" style={{ animationDelay: '0.1s' }}>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-[#c1ff72] animate-pulse-slow"></span>
                    For Airbnb & Vrbo Hosts
                </div>
                <h1 className="leading-[1.05] text-5xl lg:text-7xl xl:text-[5rem] font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display">
                    Stop Paying Commission Fees.<br />
                    <span className="text-neutral-500 dark:text-neutral-400 relative inline-block mt-2">Own Your Bookings.</span>
                </h1>
                <p className="leading-relaxed text-lg lg:text-xl font-normal text-neutral-500 dark:text-neutral-400 max-w-2xl">
                    We build beautiful direct booking websites for short-term rental hosts — so you keep more of every booking, own your guest relationships, and run a business that&apos;s truly yours.
                </p>
                <div className="flex items-center gap-3 text-sm font-medium text-neutral-700 dark:text-neutral-300 pb-2">
                    <iconify-icon icon="solar:check-circle-linear" className="text-[#84cc16] text-lg"></iconify-icon>
                    Live in 7 days. Pays for itself in 2 bookings.
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2 items-start sm:items-center">
                    <Link href="https://calendly.com/directnest-agency/30min" target="_blank" rel="noopener noreferrer" className="glass-button all-unset cursor-pointer outline-none focus:outline-none z-30 pointer-events-auto text-base rounded-full relative group w-full sm:w-auto text-center">
                        <span className="button-text block select-none text-base lg:text-lg font-semibold text-neutral-900 dark:text-neutral-900 tracking-tight px-8 py-4 relative flex items-center justify-center gap-2">
                            Book Your Free Audit
                            <iconify-icon icon="solar:arrow-right-linear"></iconify-icon>
                        </span>
                        <div className="button-shine"></div>
                    </Link>
                    <Link href="#our-work" className="flex items-center justify-center gap-2 px-6 py-4 text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors w-full sm:w-auto">
                        See a live example <iconify-icon icon="solar:arrow-down-linear"></iconify-icon>
                    </Link>
                </div>
                <p className="text-xs text-neutral-400 dark:text-neutral-500 font-medium pt-2">
                    No tech skills needed. No long-term contracts. Just more money in your pocket.
                </p>
            </div>

            {/* Hero Visual (Floating Cards) */}
            <div className="lg:col-span-5 flex flex-col animate-fade-up mt-8 lg:mt-0 relative justify-center" style={{ animationDelay: '0.3s' }}>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#c1ff72] opacity-20 blur-[100px] rounded-full pointer-events-none"></div>
                <div className="relative space-y-4">
                    {/* Card 1 */}
                    <div className="glass-panel p-4 rounded-xl flex items-center gap-4 animate-float shadow-lg lg:ml-0 max-w-sm mx-auto w-full" style={{ animationDelay: '0s' }}>
                        <div className="w-10 h-10 rounded-full flex items-center justify-center border shrink-0 bg-lime-50 dark:bg-[#84cc16]/10 text-[#84cc16] border-lime-100 dark:border-[#84cc16]/20">
                            <iconify-icon icon="solar:wallet-money-linear" width="20"></iconify-icon>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-0.5">
                                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 tracking-tight">New Direct Booking</p>
                                <span className="text-xs font-semibold text-[#84cc16]">+$1,250</span>
                            </div>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">0% platform commission</p>
                        </div>
                    </div>
                    {/* Card 2 */}
                    <div className="glass-panel p-4 rounded-xl flex items-center gap-4 animate-float shadow-lg lg:ml-8 max-w-sm mx-auto w-full" style={{ animationDelay: '1.5s' }}>
                        <div className="flex shrink-0 bg-[#c1ff72] w-10 h-10 border rounded-full items-center justify-center text-neutral-900 border-lime-400">
                            <iconify-icon icon="solar:user-rounded-linear" width="20"></iconify-icon>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-0.5">
                                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 tracking-tight">Guest Details Captured</p>
                                <span className="text-[10px] text-neutral-400 dark:text-neutral-500">Just now</span>
                            </div>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">Email & phone added to CRM</p>
                        </div>
                    </div>
                    {/* Card 3 */}
                    <div className="glass-panel p-4 rounded-xl flex items-center gap-4 animate-float shadow-lg lg:-ml-4 max-w-sm mx-auto w-full" style={{ animationDelay: '2.5s' }}>
                        <div className="w-10 h-10 rounded-full text-[#c1ff72] flex items-center justify-center border shrink-0 bg-neutral-900 border-neutral-800">
                            <iconify-icon icon="solar:calendar-minimalistic-linear" width="20"></iconify-icon>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-0.5">
                                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 tracking-tight">Calendar Synced</p>
                            </div>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">Airbnb & Vrbo updated instantly</p>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded border font-medium bg-neutral-900 text-white border-neutral-700">Active</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
