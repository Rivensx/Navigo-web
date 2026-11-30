export default function MonitoringPage() {
  const nodes = [
    { name: "Navigo Main Node #1", status: "Online", latency: "38 ms", uptime: "99.98%" },
    { name: "Navigo Main Node #2", status: "Online", latency: "42 ms", uptime: "99.95%" },
    { name: "Media Downloader Worker", status: "Online", latency: "51 ms", uptime: "99.91%" },
    { name: "Sticker & AI Worker", status: "Online", latency: "64 ms", uptime: "99.89%" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center mb-10">
        <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
          SYSTEM STATUS
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
          Monitoring Server &amp; Bot
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Pemantauan waktu nyata seluruh node WhatsApp dan worker media Navigo.
        </p>
      </div>

      <div className="space-y-3">
        {nodes.map((n) => (
          <div
            key={n.name}
            className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {n.name}
                </div>
                <div className="text-[11px] text-slate-500">
                  Uptime: {n.uptime} • Latency: {n.latency}
                </div>
              </div>
            </div>
            <span className="inline-flex items-center self-start sm:self-auto px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 text-[11px] font-semibold">
              {n.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}