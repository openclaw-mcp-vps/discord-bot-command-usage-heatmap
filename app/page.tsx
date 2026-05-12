export default function Home() {
  const faqs = [
    {
      q: "Which Discord servers is this for?",
      a: "Designed for servers with 500+ members where bot command analytics matter for optimization and moderation decisions."
    },
    {
      q: "How does it connect to my server?",
      a: "You authenticate via Discord OAuth. No bot token required — we read command usage data through the Discord API with read-only permissions."
    },
    {
      q: "Can I export the heatmap data?",
      a: "Yes. Every heatmap view includes a CSV and PNG export so you can share insights with your team or include them in reports."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Discord Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Visualize Discord Bot{" "}
          <span className="text-[#58a6ff]">Command Performance</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          See exactly which bot commands your members use, when they use them, and in which channels — so you can optimize, prune, and improve your server experience.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $12/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No bot token required.</p>

        {/* Heatmap mockup */}
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#6e7681] mb-3 uppercase tracking-widest">Command Usage — Last 7 Days</p>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 7 * 6 }).map((_, i) => {
              const intensity = Math.random();
              const bg =
                intensity > 0.75
                  ? "bg-[#58a6ff]"
                  : intensity > 0.5
                  ? "bg-[#1f6feb]"
                  : intensity > 0.25
                  ? "bg-[#0d419d]"
                  : "bg-[#21262d]";
              return <div key={i} className={`h-6 rounded-sm ${bg}`} />;
            })}
          </div>
          <div className="flex gap-4 mt-4 text-xs text-[#6e7681]">
            <span className="flex items-center gap-1"><span className="inline-block w-3 h-3 rounded-sm bg-[#21262d]"></span>Low</span>
            <span className="flex items-center gap-1"><span className="inline-block w-3 h-3 rounded-sm bg-[#0d419d]"></span>Med</span>
            <span className="flex items-center gap-1"><span className="inline-block w-3 h-3 rounded-sm bg-[#58a6ff]"></span>High</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$12</p>
          <p className="text-[#6e7681] text-sm mb-6">/month per server</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              "Unlimited command heatmaps",
              "Channel & time-of-day breakdowns",
              "CSV + PNG export",
              "Discord OAuth — no bot token",
              "Up to 10 servers"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#6e7681] pb-8">
        &copy; {new Date().getFullYear()} Discord Bot Heatmap. All rights reserved.
      </footer>
    </main>
  );
}
