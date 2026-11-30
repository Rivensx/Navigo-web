export default function ChangelogPage() {
  const logs = [
    {
      version: "v2.1.0",
      date: "November 2026",
      notes: [
        "Penambahan dukungan Pairing Code untuk sesi JadiBot.",
        "Peningkatan kecepatan downloader TikTok & Instagram tanpa watermark.",
        "Pembaruan antarmuka web dengan dukungan mode terang dan gelap.",
      ],
    },
    {
      version: "v2.0.0",
      date: "Oktober 2026",
      notes: [
        "Rilis perdana platform Navigo Web & Dashboard.",
        "Integrasi metrik pesan realtime dan sistem paket VIP.",
      ],
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA] mb-2">
        PEMBARUAN
      </div>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8">
        Changelog
      </h1>
      <div className="space-y-4">
        {logs.map((log) => (
          <div
            key={log.version}
            className="rounded-xl bg-white/95 dark:bg-[#0D111C]/95 border border-slate-200 dark:border-slate-800/80 p-6"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-[#5B7CFA]">{log.version}</span>
              <span className="text-xs text-slate-500">{log.date}</span>
            </div>
            <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              {log.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}