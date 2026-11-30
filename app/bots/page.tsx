export default function BotsPage() {
  const bots = [
    { name: "Navigo Main #1", number: "6281234567890", role: "Primary Public Bot", status: "Online" },
    { name: "Navigo Main #2", number: "6281234567891", role: "Group & Games Bot", status: "Online" },
    { name: "Navigo VIP Node", number: "6281234567892", role: "Dedicated VIP Server", status: "Online" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
        DAFTAR BOT RESMI
      </div>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-6">
        List Bot Navigo
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {bots.map((b) => (
          <div
            key={b.number}
            className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-5"
          >
            <div className="text-xs font-bold text-slate-900 dark:text-white mb-1">{b.name}</div>
            <div className="text-[11px] font-mono text-slate-500 mb-3">+{b.number}</div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-500">{b.role}</span>
              <span className="text-emerald-400 font-semibold">{b.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}