"use client"

import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'

export function BorrowingPowerForm() {
  const [monthlyIncome, setMonthlyIncome] = useState<number>(15000)
  const [otherLoans, setOtherLoans] = useState<number>(0)
  const [annualRate, setAnnualRate] = useState<number>(4.5)
  const [durationYears, setDurationYears] = useState<number>(20)
  
  // Taux d'endettement max au Maroc (Bank Al Maghrib) est généralement de 30% pour les bas revenus, 40% à 50% pour les hauts revenus.
  // On utilise 40% comme moyenne standard pour les ménages.
  const maxDebtRatio = 40 

  const results = useMemo(() => {
    if (monthlyIncome <= 0 || durationYears <= 0) {
      return { maxMonthlyPayment: 0, maxBorrowingPower: 0 }
    }

    const maxTotalDebt = (monthlyIncome * maxDebtRatio) / 100
    const maxMonthlyPayment = Math.max(0, maxTotalDebt - otherLoans)
    
    const monthlyInterestRate = annualRate / 100 / 12
    const durationMonths = durationYears * 12

    let maxBorrowingPower = 0
    if (monthlyInterestRate === 0) {
      maxBorrowingPower = maxMonthlyPayment * durationMonths
    } else {
      // PV = PMT * [ (1 - (1 + r)^-n) / r ]
      maxBorrowingPower = maxMonthlyPayment * ((1 - Math.pow(1 + monthlyInterestRate, -durationMonths)) / monthlyInterestRate)
    }

    return {
      maxMonthlyPayment,
      maxBorrowingPower
    }
  }, [monthlyIncome, otherLoans, annualRate, durationYears, maxDebtRatio])

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', maximumFractionDigits: 0 }).format(val)

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Vos revenus et charges</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Revenus mensuels nets du foyer (MAD)</label>
              <Input 
                type="number" 
                value={monthlyIncome || ''} 
                onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                min="0"
                step="1000"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Crédits en cours (Mensualité en MAD)</label>
              <Input 
                type="number" 
                value={otherLoans || ''} 
                onChange={(e) => setOtherLoans(Number(e.target.value))}
                min="0"
              />
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
              <div className="space-y-2">
                <label className="text-sm font-medium">Taux Annuel (%)</label>
                <Input 
                  type="number" 
                  value={annualRate || ''} 
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  min="0"
                  step="0.1"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Durée (Années)</label>
                <Input 
                  type="number" 
                  value={durationYears || ''} 
                  onChange={(e) => setDurationYears(Number(e.target.value))}
                  min="1"
                  max="40"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-6 space-y-6">
        <Card className="bg-primary/5 border-primary/20 h-full flex flex-col justify-center">
          <CardHeader>
            <CardTitle className="text-center text-xl">Votre Capacité d'Emprunt</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-8">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Montant maximum estimé</p>
              <p className="text-5xl font-bold text-primary">{formatCurrency(results.maxBorrowingPower)}</p>
            </div>
            
            <div className="pt-6 border-t border-primary/10">
              <p className="text-sm font-medium text-muted-foreground mb-2">Mensualité maximale conseillée</p>
              <p className="text-3xl font-semibold text-foreground">{formatCurrency(results.maxMonthlyPayment)}</p>
              <p className="text-xs text-muted-foreground mt-2">Basé sur un taux d'endettement de {maxDebtRatio}%</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
