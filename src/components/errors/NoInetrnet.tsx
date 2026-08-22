import { CloudOff, WifiOff } from "lucide-react";

const NoInternet = () => {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-slate-950/50 p-4 backdrop-blur-xl">
      {/* Background decoration */}
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

      {/* Glass Card */}
      <div className="relative w-full max-w-sm overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-8 text-center shadow-2xl backdrop-blur-2xl">
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-inner">
          <CloudOff
            size={38}
            strokeWidth={1.5}
            className="animate-pulse text-white"
          />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          You're Offline
        </h2>

        {/* Description */}
        <p className="mt-3 text-sm leading-6 text-white/65">
          Looks like your internet connection is lost. We can't fetch the latest
          weather right now.
        </p>

        {/* Status */}
        <div className="mt-7 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-black/10 px-4 py-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-yellow-400" />
          </span>

          <span className="text-xs font-medium text-white/70">
            Waiting for connection...
          </span>
        </div>

        {/* Bottom icon */}
        <div className="mt-6 flex items-center justify-center gap-2 text-white/40">
          <WifiOff size={15} />
          <span className="text-xs">Check your network connection</span>
        </div>
      </div>
    </div>
  );
};

export default NoInternet;