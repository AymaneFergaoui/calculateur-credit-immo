"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/Button"

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    // Vérifier si l'utilisateur a déjà accepté les cookies
    const cookieConsent = localStorage.getItem("cookieConsent")
    if (!cookieConsent) {
      setShowBanner(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem("cookieConsent", "true")
    setShowBanner(false)
  }

  if (!showBanner) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t shadow-lg p-4 sm:p-6">
      <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-muted-foreground">
          Nous utilisons des cookies (y compris ceux de Google AdSense et Analytics) pour personnaliser le contenu, diffuser des annonces pertinentes et analyser notre trafic. En continuant à naviguer sur ce site, vous acceptez notre utilisation des cookies. 
          <Link href="/confidentialite" className="text-primary hover:underline ml-1">
            En savoir plus
          </Link>.
        </div>
        <div className="flex-shrink-0">
          <Button onClick={acceptCookies} className="w-full sm:w-auto">
            Accepter et fermer
          </Button>
        </div>
      </div>
    </div>
  )
}
