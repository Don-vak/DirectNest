export function Problem() {
    return (
        <section className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full mb-24">
            <div className="text-center mb-16 max-w-3xl mx-auto space-y-6">
                <span className="text-[#84cc16] font-semibold tracking-wide text-xs uppercase font-display">The Problem</span>
                <h2 className="text-4xl lg:text-5xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display leading-tight">
                    You&apos;re Working Hard.<br />
                    <span className="text-neutral-400 dark:text-neutral-500">Airbnb Is Getting Rich.</span>
                </h2>
                <div className="text-neutral-500 dark:text-neutral-400 text-base lg:text-lg leading-relaxed space-y-4 text-left md:text-center mt-6">
                    <p>Every time a guest books your property through Airbnb or Vrbo, you hand over 15–20% of your revenue to a platform you don&apos;t control.</p>
                    <p>On a property doing $70,000 a year, that&apos;s over $10,000 walking out of your pocket. Every single year. Without fail.</p>
                    <p>And it doesn&apos;t stop there. Airbnb owns the guest relationship — not you. They can change their fees tomorrow, update their algorithm next week, or delist your property for any reason. You&apos;ve built something valuable on a foundation you don&apos;t own.</p>
                    <p className="font-medium text-neutral-900 dark:text-neutral-100 pt-2">There&apos;s a better way.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-8 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 rounded-3xl hover:shadow-md transition-shadow">
                    <h3 className="text-4xl lg:text-5xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display mb-4">$10,500+</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed font-medium">Average annual host fees paid to Airbnb on a $70K/year property</p>
                </div>
                <div className="p-8 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 rounded-3xl hover:shadow-md transition-shadow">
                    <h3 className="text-4xl lg:text-5xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display mb-4">0%</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed font-medium">Of your Airbnb guests&apos; contact details you actually own</p>
                </div>
                <div className="p-8 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 rounded-3xl hover:shadow-md transition-shadow">
                    <h3 className="text-4xl lg:text-5xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display mb-4">100%</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed font-medium">Of your business at risk if Airbnb changes its rules tomorrow</p>
                </div>
            </div>
        </section>
    );
}
