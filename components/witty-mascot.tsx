import React from 'react'

export function WittyMascot({ 
  className = "w-16 h-16", 
  expression = "happy", 
  bubbleText,
  animate = true 
}: { 
  className?: string
  expression?: 'happy' | 'thinking' | 'wink' | 'celebrate'
  bubbleText?: string
  animate?: boolean
}) {
  return (
    <div className="relative inline-flex items-center justify-center">
      {bubbleText && (
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-amber-400 text-stone-900 text-xs font-bold px-3 py-1 rounded-full shadow-md border-2 border-stone-900 animate-bounce z-10">
          {bubbleText}
          <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-amber-400 rotate-45 border-r border-b border-stone-900" />
        </div>
      )}
      <div
        data-expression={expression}
        className={`${className} rounded-2xl overflow-hidden bg-[#fbf9f5] border border-amber-200/70 shadow-sm flex items-center justify-center ${animate ? 'transition-transform duration-300 hover:scale-110 hover:-rotate-3' : ''}`}
      >
        <img
          src="/gritwit/witty-character.jpg"
          alt="Witty the GritWit Mascot"
          className="w-full h-full object-contain p-0.5"
        />
      </div>
    </div>
  )
}
