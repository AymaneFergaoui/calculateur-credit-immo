"use client"

import React, { useState } from 'react'
import { AmortizationScheduleRow } from './AmortizationChart'
import { Button } from '../ui/Button'
import { FileDown, FileText } from 'lucide-react'

// Placeholder for jsPDF export - to be fully implemented later if needed
// import jsPDF from 'jspdf'
// import 'jspdf-autotable'

interface AmortizationTableProps {
  schedule: AmortizationScheduleRow[];
}

export function AmortizationTable({ schedule }: AmortizationTableProps) {
  const [showAll, setShowAll] = useState(false)
  
  if (!schedule || schedule.length === 0) return null

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('fr-MA', { style: 'decimal', maximumFractionDigits: 0 }).format(val)

  // Only show first 12 months (1 year) by default for better UX
  const displayedSchedule = showAll ? schedule : schedule.slice(0, 12)

  const exportCSV = () => {
    const headers = ['Mois', 'Année', 'Mensualité', 'Capital Amorti', 'Intérêts', 'Assurance', 'Capital Restant']
    const csvContent = [
      headers.join(','),
      ...schedule.map(row => [
        row.month,
        row.year,
        Math.round(row.principalPayment + row.interestPayment + row.insurancePayment),
        Math.round(row.principalPayment),
        Math.round(row.interestPayment),
        Math.round(row.insurancePayment),
        Math.round(row.remainingBalance)
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.setAttribute('download', 'tableau-amortissement.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const exportPDF = () => {
    // This requires jspdf and jspdf-autotable. 
    // We will dynamic import it to avoid SSR issues if we were strictly server rendering,
    // but this is a client component.
    import('jspdf').then(({ default: jsPDF }) => {
      import('jspdf-autotable').then(({ default: autoTable }) => {
        const doc = new jsPDF()
        doc.text("Tableau d'Amortissement", 14, 15)
        
        const tableData = schedule.map(row => [
          row.month,
          row.year,
          formatCurrency(row.principalPayment + row.interestPayment + row.insurancePayment),
          formatCurrency(row.principalPayment),
          formatCurrency(row.interestPayment),
          formatCurrency(row.insurancePayment),
          formatCurrency(row.remainingBalance)
        ])

        autoTable(doc, {
          head: [['Mois', 'Année', 'Mensualité', 'Capital', 'Intérêts', 'Assurance', 'Reste à payer']],
          body: tableData,
          startY: 20,
          theme: 'striped',
          styles: { fontSize: 8 },
          headStyles: { fillColor: [14, 165, 233] } // bg-primary (sky-500)
        })

        doc.save('amortissement.pdf')
      })
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end gap-2 mb-4">
        <Button variant="outline" size="sm" onClick={exportCSV}>
          <FileText className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
        <Button variant="outline" size="sm" onClick={exportPDF}>
          <FileDown className="h-4 w-4 mr-2" />
          Export PDF
        </Button>
      </div>

      <div className="rounded-md border overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Mois</th>
              <th className="px-4 py-3 font-medium">Capital Amorti</th>
              <th className="px-4 py-3 font-medium">Intérêts</th>
              <th className="px-4 py-3 font-medium">Capital Restant</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {displayedSchedule.map((row, i) => (
              <tr key={i} className="hover:bg-muted/20 transition-colors">
                <td className="px-4 py-3">Mois {row.month} <span className="text-muted-foreground text-xs">(A{row.year})</span></td>
                <td className="px-4 py-3">{formatCurrency(row.principalPayment)}</td>
                <td className="px-4 py-3">{formatCurrency(row.interestPayment)}</td>
                <td className="px-4 py-3 font-medium">{formatCurrency(row.remainingBalance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!showAll && schedule.length > 12 && (
        <Button variant="ghost" className="w-full" onClick={() => setShowAll(true)}>
          Voir tout le tableau d'amortissement
        </Button>
      )}
    </div>
  )
}
