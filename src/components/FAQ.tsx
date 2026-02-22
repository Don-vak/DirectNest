export function FAQ() {
    return (
        <section id="faq" className="max-w-[1000px] mx-auto px-6 lg:px-12 mb-24">
            <div className="text-center mb-16 space-y-4">
                <span className="text-[#84cc16] font-semibold tracking-wide text-xs uppercase font-display">Common Questions</span>
                <h2 className="text-4xl lg:text-5xl font-medium text-neutral-900 dark:text-neutral-100 tracking-tight font-display">Everything You Want to Know</h2>
            </div>

            <div className="space-y-6">
                <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
                    <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-3 font-display">Will guests actually trust a website they don&apos;t recognise?</h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">Absolutely — when it&apos;s built properly. Every DirectNest site includes SSL security, professional design, secure payment processing through Stripe, clear cancellation policies, and a verified host profile. Guests who already stayed with you or found you through Google are already warm to you personally. The website just gives them a trusted place to book.</p>
                </div>
                <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
                    <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-3 font-display">Is this allowed by Airbnb and Vrbo?</h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">Yes, completely. We are not helping you divert guests who found you on Airbnb — that would violate platform terms and we&apos;d never recommend it. We build a parallel direct booking channel through Google, social media, repeat guests, and referrals. All above board. All legitimate.</p>
                </div>
                <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
                    <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-3 font-display">I&apos;m not technical at all. Can I still do this?</h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">That&apos;s exactly who we built this for. You fill out one onboarding form. We handle every technical element — design, development, booking engine, payment, SEO, launch. After launch, your ongoing involvement is logging into a simple dashboard to manage bookings. Nothing more.</p>
                </div>
                <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
                    <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-3 font-display">How long does it actually take?</h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">7 days from the moment we receive your completed onboarding form to the moment your site goes live. We&apos;ve built our entire process around this timeline.</p>
                </div>
                <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
                    <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-3 font-display">What happens after launch? Am I on my own?</h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">Not at all. Your monthly fee covers ongoing hosting, maintenance, security updates, and a monthly check-in where we look at your traffic and booking performance together. We&apos;re invested in your results because your results are our best marketing.</p>
                </div>
                <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
                    <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-3 font-display">How many direct bookings do I need to break even?</h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">It depends on your nightly rate, but for most hosts it&apos;s 4–6 direct bookings. Book your free audit and we&apos;ll calculate your exact breakeven number in the first 10 minutes of the call.</p>
                </div>
            </div>
        </section>
    );
}
