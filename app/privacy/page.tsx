export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 space-y-4">
      <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5B7CFA]">
        INFORMASI
      </div>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
        Kebijakan Privasi
      </h1>
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        Navigo hanya memproses pesan yang diawali prefix perintah bot untuk menjalankan fitur yang diminta pengguna. Media sementara yang diunduh atau dikonversi menjadi stiker dihapus otomatis setelah terkirim.
      </p>
    </div>
  );
}