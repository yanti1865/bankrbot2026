'use client';

import React, { useState, useRef } from 'react';

// --- Types ---
interface WrappedResult {
  wallet: string;
  persona: string;
  commands: number;
  volume: number;
  boost: string;
  token: string;
  prompt: string;
}

// --- Static Data ---
const PERSONAS = [
  'Agentic Whale',
  'Farcaster Sniper',
  'Base OG Trader',
  'Cross-Chain Nomad',
  'Bankr Launcher',
  'Diamond Staker',
];

const TOKENS = ['$BNKR', '$ETH', '$HOOD', '$USDC', '$DEGEN', '$BNKR'];

const PROMPTS = [
  '"@bankrbot show my 2026 wrapped PnL & top trade"',
  '"@bankrbot recap my total $BNKR rewards in 2026"',
  '"@bankrbot summarize my 2026 Base & Robinhood volume"',
  '"@bankrbot generate my 2026 onchain wrapped card"',
  '"@bankrbot what was my best token call of 2026?"',
];

const SAMPLE_WALLETS = ['vitalik.eth', '@bankrbot', '0x0000...dEaD'];

const LAUNCH_NETWORKS = [
  { name: 'Ethereum', status: 'Live', color: 'text-emerald-400' },
  { name: 'BNB Chain', status: 'Live', color: 'text-[#FFC93C]' },
  { name: 'Elysium', status: 'New', color: 'text-[#FF5533]' },
  { name: 'Base', status: 'Live', color: 'text-[#FF8A3D]' },
  { name: 'Robinhood', status: 'Live', color: 'text-emerald-400' },
];

const STOCK_PAIRS = [
  { pair: '$SPY / USDG', change: '+1.8%', color: 'text-[#FF5533]' },
  { pair: '$ETH / TSLA', change: '+3.1%', color: 'text-[#FF8A3D]' },
  { pair: '$GME / USDG', change: '+4.7%', color: 'text-emerald-400' },
  { pair: '$USDC / NVDA', change: '+2.4%', color: 'text-[#FFC93C]' },
];

const TOP_TOKENS = [
  { ticker: '$BNKR', code: 'BNKR', label: 'Flagship Agent', rank: '#1', vol: '$142.8M', badgeBg: 'bg-[#FF5533]/20 border-[#FF5533]/40 text-[#FF5533]', rankBg: 'bg-[#FF5533]/15 text-[#FF5533]', hover: 'hover:border-[#FF5533]/50' },
  { ticker: '$DRB', code: 'DRB', label: 'DebtReliefBot', rank: '#2', vol: '$84.6M', badgeBg: 'bg-[#FFC93C]/20 border-[#FFC93C]/40 text-[#FFC93C]', rankBg: 'bg-[#FFC93C]/15 text-[#FFC93C]', hover: 'hover:border-[#FFC93C]/50' },
  { ticker: '$SURPLUS', code: 'SURP', label: 'AI Treasury', rank: '#3', vol: '$52.9M', badgeBg: 'bg-[#FF8A3D]/20 border-[#FF8A3D]/40 text-[#FF8A3D]', rankBg: 'bg-[#FF8A3D]/15 text-[#FF8A3D]', hover: 'hover:border-[#FF8A3D]/50' },
  { ticker: '$LIENFI', code: 'LIEN', label: 'DeFi Credit', rank: '#4', vol: '$41.2M', badgeBg: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400', rankBg: 'bg-emerald-500/15 text-emerald-400', hover: 'hover:border-emerald-500/50' },
  { ticker: '$AEON', code: 'AEON', label: 'AI Payments', rank: '#5', vol: '$36.7M', badgeBg: 'bg-purple-500/20 border-purple-500/40 text-purple-400', rankBg: 'bg-purple-500/15 text-purple-400', hover: 'hover:border-purple-500/50' },
];

// Deterministic hash so each wallet always produces consistent demo stats
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

// --- Animated Retro Computer Logo Component ---
function BankrRetroLogo({ className = 'w-10 h-9', isHero = false }: { className?: string; isHero?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Casing (Warm Cream) */}
      <rect x="4" y="4" width="112" height="82" rx="8" fill="#F3EFE6" stroke="#181210" strokeWidth={isHero ? '4.5' : '5'} />
      {/* Divider Line */}
      <line x1="80" y1="4" x2="80" y2="86" stroke="#181210" strokeWidth={isHero ? '4' : '4.5'} />
      {/* Screen Frame (Orange-Red) */}
      <rect x="13" y="14" width="58" height="58" rx="12" fill="#FF5533" stroke="#181210" strokeWidth={isHero ? '5' : '5.5'} />
      {isHero && (
        <rect x="17" y="18" width="50" height="50" rx="8" fill="url(#screenGlow)" opacity="0.45" />
      )}
      {/* Eyes (Blinking Yellow) */}
      <rect
        x="28"
        y="29"
        width={isHero ? '8.5' : '8'}
        height={isHero ? '15' : '14'}
        rx="2.5"
        fill="#FFC93C"
        className="origin-[32px_36px] animate-[bankrBlink_1.4s_infinite]"
      />
      <rect
        x="48"
        y="29"
        width={isHero ? '8.5' : '8'}
        height={isHero ? '15' : '14'}
        rx="2.5"
        fill="#FFC93C"
        className="origin-[52px_36px] animate-[bankrBlink_1.4s_infinite]"
      />
      {/* Happy Terminal Smile */}
      <path
        d={isHero ? 'M24 51 L33 58.5 L51 58.5 L60 51' : 'M24 51 L33 58 L51 58 L60 51'}
        stroke="#FFC93C"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right Speaker Vents */}
      <line x1="91" y1="15" x2="107" y2="15" stroke="#181210" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="87" y1="22" x2="111" y2="22" stroke="#181210" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="91" y1="29" x2="107" y2="29" stroke="#181210" strokeWidth="3.8" strokeLinecap="round" />
      {/* Right Vertical Sliders */}
      <line x1="93" y1="49" x2="93" y2="75" stroke="#181210" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="88" y1="65" x2="98" y2="65" stroke="#181210" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="106" y1="49" x2="106" y2="75" stroke="#181210" strokeWidth="3.8" strokeLinecap="round" />
      <line x1="101" y1="58" x2="111" y2="58" stroke="#181210" strokeWidth="3.8" strokeLinecap="round" />
      {/* Bottom Base Tray */}
      <rect x="4" y="88" width="112" height="12" rx="4" fill="#F3EFE6" stroke="#181210" strokeWidth="4.5" />
      <rect x="13" y="92" width={isHero ? '18' : '16'} height="4" rx="2" fill="#181210" />
      {isHero && (
        <defs>
          <radialGradient id="screenGlow" cx="50%" cy="40%" r="60%">
            <stop stopColor="#FFC93C" stopOpacity="0.8" />
            <stop offset="1" stopColor="#FF5533" stopOpacity="0" />
          </radialGradient>
        </defs>
      )}
    </svg>
  );
}

// --- Main Next.js Page Component ---
export default function BankrWrappedPage() {
  const [walletInput, setWalletInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<WrappedResult | null>(null);
  const [loadingAddr, setLoadingAddr] = useState('');
  const [shareMsg, setShareMsg] = useState<string | null>(null);

  const resultSectionRef = useRef<HTMLElement>(null);

  const handleGenerateWrapped = (address: string) => {
    const cleanAddr = address.trim();
    if (!cleanAddr) return;

    setWalletInput(cleanAddr);
    setResult(null);
    setIsLoading(true);
    setShareMsg(null);
    setLoadingAddr(cleanAddr);

    setTimeout(() => {
      resultSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);

    setTimeout(() => {
      const seed = hashString(cleanAddr.toLowerCase());
      setResult({
        wallet: cleanAddr,
        persona: PERSONAS[seed % PERSONAS.length],
        commands: 42 + (seed % 950),
        volume: 4200 + (seed % 145000),
        boost: (1.05 + ((seed % 95) / 100)).toFixed(2),
        token: TOKENS[seed % TOKENS.length],
        prompt: PROMPTS[seed % PROMPTS.length],
      });
      setIsLoading(false);
    }, 950);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleGenerateWrapped(walletInput);
  };

  const handleShare = () => {
    if (!result) return;
    const summary = `My Bankr.bot Wrapped 2026\nWallet: ${result.wallet}\nPersona: ${result.persona}\nCommands: ${result.commands}\nVolume: $${result.volume.toLocaleString()}\nTop Token: ${result.token}`;

    const textarea = document.createElement('textarea');
    textarea.value = summary;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      setShareMsg('Copied your 2026 Wrapped summary to clipboard!');
      setTimeout(() => setShareMsg(null), 3000);
    } catch {
      setShareMsg('Unable to copy automatically. Please copy manually.');
    }
    document.body.removeChild(textarea);
  };

  return (
    <div
      className="min-h-screen flex flex-col text-slate-100 font-sans selection:bg-[#FF5533] selection:text-black"
      style={{
        backgroundColor: '#0D0B0A',
        backgroundImage: `
          radial-gradient(circle at 50% 0%, rgba(255, 85, 51, 0.16) 0%, transparent 45%),
          radial-gradient(circle at 85% 30%, rgba(255, 201, 60, 0.10) 0%, transparent 40%),
          linear-gradient(rgba(255, 245, 235, 0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 245, 235, 0.025) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 100% 100%, 40px 40px, 40px 40px',
      }}
    >
      {/* Inline Keyframe Styles for Next.js Self-Contained Preview */}
      <style>{`
        @keyframes bankrFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes bankrBlink {
          0%, 90%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.1); }
        }
        @keyframes bankrPulseGlow {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.06); }
        }
        @keyframes bankrFadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .bankr-glass {
          background: rgba(22, 18, 16, 0.78);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(46, 37, 34, 0.95);
        }
        .bankr-glass:hover {
          border-color: rgba(255, 85, 51, 0.45);
        }
        .bankr-gradient-text {
          background: linear-gradient(135deg, #FFFDF5 15%, #FFC93C 55%, #FF5533 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>

      {/* Top Navigation (Modern Floating Glass Header) */}
      <header className="sticky top-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4">
        <div className="max-w-6xl mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-3 rounded-2xl bg-[#110E0D]/80 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
          {/* Left Group: Logo + Launch Terminal CTA */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="relative w-10 h-9 flex items-center justify-center shrink-0">
                <div className="absolute inset-0 bg-[#FF5533]/30 rounded-xl blur-md group-hover:bg-[#FF5533]/55 transition" />
                <BankrRetroLogo className="relative w-10 h-9" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-white">
                  bankr<span className="text-[#FF5533]">.bot</span>
                </span>
                <span className="hidden sm:inline-flex text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FF5533]/15 text-[#FF5533] border border-[#FF5533]/30">
                  Wrapped &apos;26
                </span>
              </div>
            </a>

            <span className="hidden sm:block h-6 w-px bg-white/10" />

            <a
              href="#search-section"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-3.5 sm:px-4 py-2 rounded-xl bg-[#FF5533] text-white hover:bg-[#ff6e52] active:scale-[0.98] transition shadow-[0_0_20px_rgba(255,85,51,0.3)] shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFC93C] animate-pulse" />
              <span>Launch Terminal</span>
            </a>
          </div>

          {/* Right Group: Modern Pill Navigation */}
          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-medium text-slate-300">
            <a href="#stats" className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/10 transition">Highlights</a>
            <a href="#timeline" className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/10 transition">Timeline</a>
            <a href="#sdk" className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/10 transition">Bankr SDK</a>
            <a href="#search-section" className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/10 transition">Check Wallet</a>
            <a href="#ecosystem" className="px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/10 transition">Features</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 overflow-hidden">
          <div className="max-w-4xl mx-auto text-center">
            {/* Large Animated Mascot */}
            <div className="flex justify-center mb-6 sm:mb-7">
              <div className="relative w-28 h-24 sm:w-36 sm:h-32 animate-[bankrFloat_4s_ease-in-out_infinite]">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#FF5533]/30 via-[#FFC93C]/15 to-[#FF8A3D]/25 blur-xl animate-[bankrPulseGlow_2.5s_ease-in-out_infinite]" />
                <BankrRetroLogo
                  className="relative w-full h-full drop-shadow-[0_0_28px_rgba(255,85,51,0.4)]"
                  isHero
                />
              </div>
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/10 text-[11px] sm:text-xs font-mono text-slate-200 tracking-wide mb-5 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
              <span className="w-2 h-2 rounded-full bg-[#FF5533] animate-ping" />
              <span>2026 ONCHAIN RECAP &bull; BASE &bull; ROBINHOOD &bull; FARCASTER</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] mb-4">
              Your 2026 <br className="sm:hidden" />
              <span className="bankr-gradient-text">Bankr.bot Wrapped</span>
            </h1>

            <p className="text-slate-400 text-sm sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              Every natural-language swap, cross-chain bridge, Bankr launch, and $BNKR stake executed by your AI trading agent in 2026—decoded into one shareable scorecard.
            </p>

            {/* Search Wallet Form */}
            <div id="search-section" className="max-w-2xl mx-auto scroll-mt-24">
              <form onSubmit={handleSubmit} className="relative group">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#FF5533]/40 via-[#FF8A3D]/30 to-[#FFC93C]/40 blur opacity-40 group-focus-within:opacity-80 transition duration-300" />
                <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-2xl bg-[#161210] border border-[#2E2522] shadow-2xl">
                  <div className="flex items-center flex-grow pl-3 pr-2 py-2 sm:py-0">
                    <svg className="w-5 h-5 text-slate-500 mr-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z" />
                    </svg>
                    <input
                      type="text"
                      value={walletInput}
                      onChange={(e) => setWalletInput(e.target.value)}
                      placeholder="Enter wallet (0x...), .base.eth, or @handle"
                      className="w-full bg-transparent text-white placeholder-slate-500 font-mono text-sm sm:text-base focus:outline-none"
                      autoComplete="off"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#FF5533] hover:bg-[#ff6e52] text-white font-bold text-sm sm:text-base transition flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-[0_0_20px_rgba(255,85,51,0.28)]"
                  >
                    <span>Generate Wrapped</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </form>

              {/* Quick Demo Samples */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-slate-400">
                <span>Try demo:</span>
                {SAMPLE_WALLETS.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => handleGenerateWrapped(sample)}
                    className="px-2.5 py-1 rounded-md bg-slate-900 border border-[#2E2522] hover:border-[#FF5533]/60 hover:text-white font-mono transition cursor-pointer"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Search Result Container */}
        {(isLoading || result) && (
          <section ref={resultSectionRef} className="px-4 sm:px-6 pb-20">
            <div className="max-w-4xl mx-auto">
              {isLoading && (
                <div className="bankr-glass rounded-3xl p-10 text-center">
                  <div className="w-12 h-12 border-4 border-[#FF5533]/20 border-t-[#FF5533] rounded-full animate-spin mx-auto mb-4" />
                  <p className="font-mono text-[#FF5533] text-sm mb-1">Scanning Base, Robinhood &amp; Farcaster logs...</p>
                  <p className="text-slate-400 text-xs">Fetching 2026 history for {loadingAddr}...</p>
                </div>
              )}

              {result && !isLoading && (
                <div className="bankr-glass animate-[bankrFadeInUp_0.6s_ease-out_forwards] rounded-3xl p-6 sm:p-10 relative overflow-hidden border border-[#FF5533]/40 shadow-[0_0_50px_rgba(255,85,51,0.12)]">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF5533] via-[#FF8A3D] to-[#FFC93C]" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#2E2522]">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-widest text-[#FF5533] mb-1">
                        Bankr.bot 2026 Identity Card
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white break-all">{result.wallet}</h2>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide bg-[#FF5533]/15 text-[#FF5533] border border-[#FF5533]/30 w-fit">
                      {result.persona}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="p-4 rounded-2xl bg-slate-900/80 border border-[#2E2522]">
                      <p className="text-xs text-slate-400 mb-1">Total Commands</p>
                      <p className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
                        {result.commands.toLocaleString()}
                      </p>
                      <p className="text-[11px] text-[#FF5533] mt-1">via X &amp; Farcaster</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900/80 border border-[#2E2522]">
                      <p className="text-xs text-slate-400 mb-1">2026 Swap Volume</p>
                      <p className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
                        ${result.volume.toLocaleString()}
                      </p>
                      <p className="text-[11px] text-[#FF8A3D] mt-1">Base + Robinhood</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900/80 border border-[#2E2522]">
                      <p className="text-xs text-slate-400 mb-1">$BNKR Staked Boost</p>
                      <p className="text-2xl sm:text-3xl font-extrabold font-mono text-[#FFC93C]">{result.boost}x</p>
                      <p className="text-[11px] text-slate-400 mt-1">Loyalty Multiplier</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900/80 border border-[#2E2522]">
                      <p className="text-xs text-slate-400 mb-1">Top Token Traded</p>
                      <p className="text-2xl sm:text-3xl font-extrabold font-mono text-white">{result.token}</p>
                      <p className="text-[11px] text-emerald-400 mt-1">Most frequent pair</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#0D0B0A]/70 border border-[#2E2522] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono text-slate-500 mb-1">Top 2026 Wrapped Prompt</p>
                      <p className="text-sm sm:text-base font-mono text-slate-200">{result.prompt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleShare}
                      className="px-4 py-2.5 rounded-xl bg-white text-black hover:bg-[#FF5533] hover:text-white font-semibold text-xs sm:text-sm transition shrink-0 cursor-pointer"
                    >
                      Share to X / Farcaster
                    </button>
                  </div>
                  {shareMsg && <p className="text-center text-xs font-mono text-[#FF5533] mt-3">{shareMsg}</p>}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Global 2026 Stats Section */}
        <section id="stats" className="px-4 sm:px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
              <div>
                <p className="text-xs font-mono text-[#FF5533] uppercase tracking-widest mb-1">Global Snapshot</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Bankr Ecosystem in 2026</h2>
              </div>
              <p className="text-xs font-mono text-slate-500">Live &amp; simulated recap metrics</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bankr-glass rounded-2xl p-6 transition">
                <p className="text-3xl font-extrabold font-mono text-white mb-1">24.64B</p>
                <p className="text-sm font-medium text-slate-300">Total $BNKR Staked</p>
                <p className="text-xs text-slate-500 mt-2">
                  With 30% of launch revenue streaming weekly rewards to stakers across the ecosystem.
                </p>
              </div>
              <div className="bankr-glass rounded-2xl p-6 transition">
                <p className="text-3xl font-extrabold font-mono text-white mb-1">Base &amp; Robinhood</p>
                <p className="text-sm font-medium text-slate-300">Cross-Chain Swaps</p>
                <p className="text-xs text-slate-500 mt-2">
                  Instant bridging, limit orders, and token deployments triggered directly inside X and Farcaster.
                </p>
              </div>
              <div className="bankr-glass rounded-2xl p-6 transition">
                <p className="text-3xl font-extrabold font-mono text-white mb-1">$450K+</p>
                <p className="text-sm font-medium text-slate-300">Distributed to Stakers</p>
                <p className="text-xs text-slate-500 mt-2">
                  Weekly reward streams with up to 2x boost multipliers for long-term holders.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section id="timeline" className="px-4 sm:px-6 pb-20 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <p className="text-xs font-mono text-[#FF5533] uppercase tracking-widest mb-1">Milestones</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Bankr.bot 2026 Timeline</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { q: 'Q1 2026', title: 'Multi-Chain Expansion', color: 'text-[#FF5533]', desc: 'Full Robinhood & Base cross-chain bridging launched natively inside X and Farcaster replies.' },
                { q: 'Q2 2026', title: 'Bankr Private Terminal', color: 'text-[#FF8A3D]', desc: 'Encrypted Private Terminal enabling stealth swaps, automated DCA schedules, and stop-loss orders.' },
                { q: 'Q3 2026', title: 'Staking V2 & Rev Share', color: 'text-[#FFC93C]', desc: 'Over 24B $BNKR staked as weekly reward streaming rolled out with up to 2x boosts.' },
                { q: 'Q4 2026', title: 'Bankr SDK & Agent Mode', color: 'text-emerald-400', desc: 'Official Bankr SDK and Autonomous Agent Mode v3 for embedding swaps into any app.' },
              ].map((item) => (
                <div key={item.q} className="bankr-glass rounded-2xl p-6">
                  <div className={`text-xs font-mono font-bold mb-2 ${item.color}`}>{item.q}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bankr SDK Section */}
        <section id="sdk" className="px-4 sm:px-6 pb-20 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            <div className="bankr-glass rounded-3xl p-6 sm:p-10 border border-[#FF8A3D]/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FFC93C] via-[#FF5533] to-[#FF8A3D]" />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5533]/10 border border-[#FF5533]/30 text-[#FF5533] text-[11px] font-mono font-semibold uppercase tracking-wider mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5533] animate-pulse" />
                    New Release &bull; Q4 2026
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                    Introducing the <span className="bankr-gradient-text">Bankr SDK</span>
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    Build autonomous onchain experiences directly into your dApps, Telegram bots, AI agents, or web terminals with just a few lines of TypeScript.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-[#2E2522] font-mono text-xs text-[#FFC93C]">
                      npm i @bankr/sdk
                    </span>
                    <span className="text-xs font-mono text-slate-500">TypeScript &bull; Node.js &bull; Edge Ready</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#05080D] border border-[#2E2522] overflow-hidden shadow-2xl">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-[#2E2522]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">agent.ts</span>
                  </div>
                  <pre className="p-4 sm:p-5 text-[11px] sm:text-xs font-mono leading-relaxed overflow-x-auto text-slate-300">
                    <code>{`import { BankrClient } from '@bankr/sdk';

const bankr = new BankrClient({
  apiKey: process.env.BANKR_API_KEY,
  chains: ['base', 'robinhood'],
});

const result = await bankr.prompt(
  'Swap $250 USDC to $BNKR on Base'
);

console.log('Tx confirmed:', result.txHash);`}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Supported Networks, Pairs & Top Tokens */}
        <section id="ecosystem" className="px-4 sm:px-6 pb-20 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            {/* Supported Launch Networks */}
            <div className="bankr-glass rounded-2xl p-6 mb-10 border border-[#FFC93C]/25">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-mono text-[#FFC93C] uppercase tracking-widest mb-0.5">Multi-Chain Launchpad</p>
                  <h3 className="text-lg font-bold text-white">Supported Token Launch Networks</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFC93C]/10 border border-[#FFC93C]/25 text-[11px] font-mono text-[#FFC93C] w-fit">
                  5 Active Chains
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 font-mono text-xs">
                {LAUNCH_NETWORKS.map((net) => (
                  <div key={net.name} className="p-3 rounded-xl bg-slate-900/80 border border-[#2E2522] flex items-center justify-between">
                    <span className="text-white font-semibold">{net.name}</span>
                    <span className={net.color}>{net.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Token & Stock Pairs */}
            <div className="bankr-glass rounded-2xl p-6 mb-10 border border-[#FF8A3D]/25">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-mono text-[#FF8A3D] uppercase tracking-widest mb-0.5">Cross-Asset Liquidity</p>
                  <h3 className="text-lg font-bold text-white">Popular Token &amp; Stock Pairs (2026)</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5533]/10 border border-[#FF5533]/25 text-[11px] font-mono text-[#FF5533] w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5533] animate-pulse" />
                  24/7 Onchain Market
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                {STOCK_PAIRS.map((p) => (
                  <div key={p.pair} className="p-3 rounded-xl bg-slate-900/80 border border-[#2E2522] flex items-center justify-between">
                    <span className="text-white font-semibold">{p.pair}</span>
                    <span className={p.color}>{p.change}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Tokens Launched */}
            <div className="mb-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                <div>
                  <p className="text-xs font-mono text-[#FF5533] uppercase tracking-widest mb-0.5">2026 Leaderboard</p>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">Top Tokens Launched on Bankr.bot</h3>
                </div>
                <p className="text-xs font-mono text-slate-500">Ranked by 2026 trading volume</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {TOP_TOKENS.map((t) => (
                  <div key={t.ticker} className={`p-4 rounded-2xl bg-slate-900/80 border border-[#2E2522] ${t.hover} transition`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center font-mono font-bold text-xs ${t.badgeBg}`}>
                          {t.code}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">{t.ticker}</p>
                          <p className="text-[10px] font-mono text-slate-400">{t.label}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${t.rankBg}`}>{t.rank}</span>
                    </div>
                    <div className="flex items-baseline justify-between font-mono text-xs pt-2 border-t border-[#2E2522]/60">
                      <span className="text-slate-400">2026 Vol</span>
                      <span className="text-white font-semibold">{t.vol}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="bankr-glass rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#FF5533]/30">
              <div className="max-w-xl">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Ready to command 2027?</h3>
                <p className="text-slate-400 text-sm sm:text-base">
                  From Private Terminal trading to instant Bankr token launches and automated stop orders, Bankr.bot makes onchain execution as easy as sending a message.
                </p>
              </div>
              <a
                href="#search-section"
                className="px-6 py-3 rounded-xl bg-[#FF5533] hover:bg-[#ff6e52] text-white font-bold text-sm transition shrink-0 shadow-[0_0_20px_rgba(255,85,51,0.3)]"
              >
                Back to Wallet Search
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Modern Footer */}
      <footer className="border-t border-white/10 bg-[#0A0807]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#FF5533]" />
            <span className="font-bold text-sm text-white">
              bankr<span className="text-[#FF5533]">.bot</span>
            </span>
            <span className="text-xs font-mono text-slate-500">&bull; Wrapped 2026</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-mono text-slate-400">
            <a href="#stats" className="hover:text-white transition">Highlights</a>
            <a href="#timeline" className="hover:text-white transition">Timeline</a>
            <a href="#sdk" className="hover:text-white transition">SDK</a>
            <a href="#search-section" className="hover:text-white transition">Search Wallet</a>
          </div>

          <p className="text-[11px] font-mono text-slate-500 text-center sm:text-right">
            &copy; 2026 Bankr.bot
          </p>
        </div>
      </footer>
    </div>
  );
}