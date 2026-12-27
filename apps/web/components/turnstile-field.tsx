"use client"

import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile"
import { useRef } from "react"
import { useDocumentTheme } from "@/hooks/use-document-theme"
import { useIsClient } from "@/hooks/use-is-client"

type TurnstileFieldProps = {
  onTokenChange: (token: string | null) => void
  className?: string
}

/**
 * Cloudflare Turnstile widget for form spam protection.
 * Site key: NEXT_PUBLIC_TURNSTILE_SITE_KEY
 */
export function TurnstileField({ onTokenChange, className }: TurnstileFieldProps) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  const theme = useDocumentTheme()
  const mounted = useIsClient()
  const ref = useRef<TurnstileInstance | null>(null)

  if (!siteKey) {
    return (
      <p className="text-sm text-destructive" role="alert">
        Bot protection is not configured. Please try again later.
      </p>
    )
  }

  if (!mounted) {
    return <div className={className} aria-hidden="true" style={{ minHeight: 65 }} />
  }

  return (
    <div className={className}>
      <Turnstile
        key={theme}
        ref={ref}
        siteKey={siteKey}
        options={{
          theme,
          size: "flexible",
        }}
        onSuccess={(token) => onTokenChange(token)}
        onExpire={() => {
          onTokenChange(null)
          ref.current?.reset()
        }}
        onError={() => onTokenChange(null)}
        onTimeout={() => {
          onTokenChange(null)
          ref.current?.reset()
        }}
      />
    </div>
  )
}
