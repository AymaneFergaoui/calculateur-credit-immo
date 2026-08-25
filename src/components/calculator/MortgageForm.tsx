"use client"

import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { AmortizationChart } from './AmortizationChart'
import { AmortizationTable } from './AmortizationTable'

export function MortgageForm() {
  // --- State ---
  const [propertyPrice, setPropertyPrice] = useState<number>(1000000) // MAD
  const [downPayment, setDownPayment] = useState<number>(200000) // MAD
  const [annualRate, setAnnualRate] = useState<number>(4.5) // %
  const [durationYears, setDurationYears] = useState<number>(20) // Years
  const [insuranceRate, setInsuranceRate] = useState<number>(0.4) // %

  // --- Derived Values ---
  const loanAmount = Math.max(0, propertyPrice - downPayment)
  const durationMonths = durationYears * 12
  const monthlyInterestRate = annualRate / 100 / 12

  // --- Calculation ---
  const results = useMemo(() => {
    if (loanAmount <= 0 || durationMonths <= 0) {
      return { 
        principalPayment: 0, 
        monthlyInsurance: 0, 
        totalMonthlyPayment: 0, 
        totalInterest: 0, 
        totalInsurance: 0, 
        totalCost: 0, 
        schedule: [] 
      }
    }

    let monthlyPayment = 0
    if (monthlyInterestRate === 0) {
      monthlyPayment = loanAmount / durationMonths
    } else {
      // Formule: P * r(1+r)^n / ((1+r)^n - 1)
      const factor = Math.pow(1 + monthlyInterestRate, durationMonths)
      monthlyPayment = (loanAmount * monthlyInterestRate * factor) / (factor - 1)
    }

    const monthlyInsurance = (loanAmount * (insuranceRate / 100)) / 12
    const totalMonthlyPayment = monthlyPayment + monthlyInsurance

    const totalPaid = totalMonthlyPayment * durationMonths
    const totalInterest = (monthlyPayment * durationMonths) - loanAmount
    const totalInsurance = monthlyInsurance * durationMonths

    // Generate schedule
    const schedule = []
    let balance = loanAmount
    let cumulatedInterest = 0

    for (let month = 1; month <= durationMonths; month++) {
      const interest = balance * monthlyInterestRate
      const principal = monthlyPayment - interest
      
      cumulatedInterest += interest
      balance -= principal

      schedule.push({
        month,
        year: Math.ceil(month / 12),
        principalPayment: principal,
        interestPayment: interest,
        insurancePayment: monthlyInsurance,
        remainingBalance: Math.max(0, balance),
        cumulativeInterest: cumulatedInterest
      })
    }

    return {
      principalPayment: monthlyPayment,
      monthlyInsurance,
      totalMonthlyPayment,
      totalInterest,
      totalInsurance,
      totalCost: totalInterest + totalInsurance,
      schedule
    }
  }, [loanAmount, durationMonths, monthlyInterestRate, insuranceRate])

  // --- Handlers ---
  const handleDownPaymentPercent = (percent: number) => {
    setDownPayment(propertyPrice * (percent / 100))
  }

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', maximumFractionDigits: 0 }).format(val)

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Form Section */}
      <div className="lg:col-span-4 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Détails du prêt</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Prix du bien (MAD)</label>
              <Input 
                type="number" 
                value={propertyPrice || ''} 
                onChange={(e) => setPropertyPrice(Number(e.target.value))}
                min="0"
                step="10000"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Apport (MAD)</label>
              <div className="flex gap-2">
                <Input 
                  type="number" 
                  value={downPayment || ''} 
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  min="0"
                  max={propertyPrice}
                  className="flex-1"
                />
                <Button variant="outline" type="button" onClick={() => handleDownPaymentPercent(10)}>10%</Button>
                <Button variant="outline" type="button" onClick={() => handleDownPaymentPercent(20)}>20%</Button>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Montant emprunté</span>
                <span className="font-semibold text-primary">{formatCurrency(loanAmount)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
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

            <div className="space-y-2">
              <label className="text-sm font-medium">Assurance Emprunteur (%)</label>
              <Input 
                type="number" 
                value={insuranceRate || ''} 
                onChange={(e) => setInsuranceRate(Number(e.target.value))}
                min="0"
                step="0.05"
              />
            </div>

          </CardContent>
        </Card>
      </div>

      {/* Results Section */}
      <div className="lg:col-span-8 space-y-6">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle>Résumé de votre simulation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Mensualité totale</p>
                <p className="text-3xl font-bold text-primary">{formatCurrency(results.totalMonthlyPayment)}</p>
                <p className="text-xs text-muted-foreground">/ mois (assurance incluse)</p>
              </div>
              
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Coût total du crédit</p>
                <p className="text-2xl font-bold text-foreground">{formatCurrency(results.totalCost)}</p>
                <p className="text-xs text-muted-foreground">Intérêts + Assurance</p>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Montant total dû</p>
                <p className="text-xl font-bold text-foreground">{formatCurrency(loanAmount + (results.totalCost || 0))}</p>
                <p className="text-xs text-muted-foreground">Capital + Coût total</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Évolution de l'amortissement</CardTitle>
          </CardHeader>
          <CardContent>
            {results.schedule && results.schedule.length > 0 ? (
              <AmortizationChart schedule={results.schedule} />
            ) : (
              <div className="h-64 flex items-center justify-center text-muted-foreground bg-muted/20 rounded-md border border-dashed">
                Veuillez entrer les détails de votre prêt
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tableau d'amortissement détaillé</CardTitle>
          </CardHeader>
          <CardContent>
            {results.schedule && results.schedule.length > 0 && (
              <AmortizationTable schedule={results.schedule} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
