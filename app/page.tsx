import Downloader from "@/components/Downloader";

export default function Home() {
  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-black to-black -z-10" />
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-[var(--primary)] rounded-full blur-[150px] opacity-20 animate-float" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-[var(--secondary)] rounded-full blur-[150px] opacity-20 animate-float" style={{ animationDelay: "2s" }} />

      {/* Hero Section */}
      <div className="text-center mb-12 z-10 relative">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <span className="text-xs font-semibold tracking-wider text-gray-400 uppercase">Free & Unlimited</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          TikTok <span className="gradient-text">Downloader</span>
        </h1>

        <p className="text-lg text-gray-400 max-w-xl mx-auto leading-relaxed">
          Download your favorite TikTok videos without watermark in <span className="text-white font-semibold">HD Quality</span>. Just paste the link and enjoy.
        </p>
      </div>

      {/* Downloader Component */}
      <Downloader />

      {/* Footer */}
      <footer className="absolute bottom-6 text-sm text-gray-600">© {new Date().getFullYear()} TikTok Downloader. Not affiliated with TikTok.</footer>
    </main>
  );
}
