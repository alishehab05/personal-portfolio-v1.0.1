import type React from "react"
import { cn } from "@/lib/utils"

interface CodeBlockProps {
  children: React.ReactNode
  className?: string
}

export function CodeBlock({ children, className }: CodeBlockProps) {
  return <div className={cn("code-block hover-code", className)}>{children}</div>
}

interface TerminalPromptProps {
  command: string
  className?: string
}

export function TerminalPrompt({ command, className }: TerminalPromptProps) {
  return (
    <div className={cn("flex items-center gap-2 font-mono text-sm", className)}>
      <span className="text-primary">$</span>
      <span className="text-foreground">{command}</span>
      <span className="terminal-cursor"></span>
    </div>
  )
}

interface TechBadgeProps {
  children: React.ReactNode
  className?: string
}

export function TechBadge({ children, className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20",
        className,
      )}
    >
      {children}
    </span>
  )
}
