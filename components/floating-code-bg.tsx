"use client"

const floatingSymbols = [
  { text: "</>", top: "8%", left: "6%", anim: "animate-code-a", delay: "0s", size: "text-xl sm:text-2xl" },
  { text: "{ }", top: "14%", left: "86%", anim: "animate-code-b", delay: "1.2s", size: "text-2xl sm:text-3xl" },
  { text: "=>", top: "24%", left: "16%", anim: "animate-code-c", delay: "0.5s", size: "text-lg sm:text-xl" },
  { text: "fn()", top: "28%", left: "74%", anim: "animate-code-a", delay: "2.1s", size: "text-base sm:text-lg" },
  { text: "[ ]", top: "40%", left: "5%", anim: "animate-code-b", delay: "1.5s", size: "text-xl sm:text-2xl" },
  { text: "01", top: "46%", left: "91%", anim: "animate-code-c", delay: "0.8s", size: "text-lg sm:text-xl" },
  { text: "<dev/>", top: "56%", left: "12%", anim: "animate-code-a", delay: "2.6s", size: "text-sm sm:text-base" },
  { text: "&&", top: "62%", left: "82%", anim: "animate-code-b", delay: "1.9s", size: "text-xl sm:text-2xl" },
  { text: "++", top: "74%", left: "8%", anim: "animate-code-c", delay: "0.3s", size: "text-lg sm:text-xl" },
  { text: "⚡", top: "78%", left: "88%", anim: "animate-code-a", delay: "1.1s", size: "text-xl sm:text-2xl" },
  { text: "::", top: "86%", left: "22%", anim: "animate-code-b", delay: "2.4s", size: "text-2xl sm:text-3xl" },
  { text: "git", top: "88%", left: "72%", anim: "animate-code-c", delay: "0.9s", size: "text-sm sm:text-base" },
  { text: "#", top: "18%", left: "48%", anim: "animate-code-b", delay: "1.7s", size: "text-lg sm:text-xl" },
  { text: "()", top: "68%", left: "46%", anim: "animate-code-a", delay: "2.9s", size: "text-lg sm:text-xl" },
]

export function FloatingCodeBg() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      {/* Soft ambient glass backdrop orbs */}
      <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-emerald-400/15 dark:bg-emerald-500/10 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-lime-300/20 dark:bg-lime-400/10 blur-3xl" />
      <div className="absolute -bottom-32 left-1/4 w-96 h-96 rounded-full bg-teal-300/15 dark:bg-teal-500/10 blur-3xl" />

      {/* Cute floating coding symbols */}
      {floatingSymbols.map((item, idx) => (
        <span
          key={idx}
          style={{
            top: item.top,
            left: item.left,
            animationDelay: item.delay,
          }}
          className={`absolute font-mono font-semibold ${item.size} ${item.anim} text-emerald-600/20 dark:text-[#39ff14]/15 drop-shadow-sm`}
        >
          {item.text}
        </span>
      ))}
    </div>
  )
}
