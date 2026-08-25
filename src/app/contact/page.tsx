"use client"

import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import React, { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation d'envoi
    setTimeout(() => setSubmitted(true), 500);
  };

  return (
    <>
      <PageHeader 
        title="Contactez-nous" 
        description="Une question sur le simulateur ? Un partenariat ? N'hésitez pas à nous écrire."
      />
      <div className="container mx-auto px-4 max-w-2xl mb-12">
        {submitted ? (
          <div className="bg-green-50 text-green-800 p-6 rounded-lg border border-green-200 text-center">
            <h3 className="font-bold text-xl mb-2">Message envoyé !</h3>
            <p>Merci de nous avoir contactés. Nous vous répondrons dans les meilleurs délais.</p>
            <Button className="mt-4" onClick={() => setSubmitted(false)}>Envoyer un autre message</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nom</label>
              <Input required placeholder="Votre nom" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input required type="email" placeholder="votre@email.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <textarea 
                required 
                className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" 
                placeholder="Comment pouvons-nous vous aider ?"
              />
            </div>
            <Button type="submit" className="w-full">Envoyer le message</Button>
          </form>
        )}
      </div>
      
      <ArticleLayout>
        <h2>Notre engagement</h2>
        <p>
          Nous nous efforçons de maintenir ce site à jour et de fournir les outils les plus précis possibles pour le marché immobilier marocain. Si vous constatez un bug dans le calcul des mensualités ou une information erronée sur les programmes d'aide (Fogarim, Damane Assakane), merci de nous le signaler !
        </p>
      </ArticleLayout>
    </>
  );
}
