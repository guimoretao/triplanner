'use client'

import { useState, useEffect } from 'react'
import { Trip } from '@/types'

interface BudgetTableProps {
  budget?: Trip['budget']
  editMode?: boolean
  tripSlug?: string
}

interface ExtraBudgetItem {
  category: string
  estimated: number
}

export default function BudgetTable({ budget, editMode = false, tripSlug }: BudgetTableProps) {
  const [actualValues, setActualValues] = useState<Record<string, number>>({})
  const [editingCell, setEditingCell] = useState<string | null>(null)
  const [extraItems, setExtraItems] = useState<ExtraBudgetItem[]>([])
  const [newItemCategory, setNewItemCategory] = useState('')
  const [newItemAmount, setNewItemAmount] = useState('')

  const storageKeyExtra = `trip-${tripSlug}-budget-extra`

  useEffect(() => {
    if (tripSlug) {
      const saved = localStorage.getItem(storageKeyExtra)
      if (saved) {
        try {
          setExtraItems(JSON.parse(saved))
        } catch (err) {
          console.error('Failed to parse extra budget items:', err)
        }
      }
    }
  }, [tripSlug, storageKeyExtra])

  if (!budget) {
    return (
      <div>
        <p className="text-sm text-muted font-sans">Budget not yet calculated</p>
      </div>
    )
  }

  const items = budget.items || []
  const allItems = [...items, ...extraItems]
  const totalEstimated = allItems.reduce((sum, item) => sum + item.estimated, 0)
  const totalActual = allItems.reduce((sum, item) => sum + (actualValues[item.category] || 0), 0)
  const isOver = totalActual > totalEstimated && totalActual > 0

  const handleActualChange = (category: string, value: number) => {
    setActualValues((prev) => ({
      ...prev,
      [category]: value,
    }))
  }

  const handleAddItem = () => {
    if (!newItemCategory.trim() || !newItemAmount.trim()) return

    const newItem: ExtraBudgetItem = {
      category: newItemCategory,
      estimated: parseFloat(newItemAmount) || 0,
    }

    const updated = [...extraItems, newItem]
    setExtraItems(updated)
    if (tripSlug) {
      localStorage.setItem(storageKeyExtra, JSON.stringify(updated))
    }

    setNewItemCategory('')
    setNewItemAmount('')
  }

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-wire">
              <th className="text-left text-[10px] text-muted font-sans tracking-[0.1em] uppercase py-3 pr-4">Category</th>
              <th className="text-right text-[10px] text-muted font-sans tracking-[0.1em] uppercase py-3 px-4">Estimated</th>
              <th className="text-right text-[10px] text-muted font-sans tracking-[0.1em] uppercase py-3 px-4">Actual</th>
              <th className="text-left text-[10px] text-muted font-sans tracking-[0.1em] uppercase py-3 px-4">Notes</th>
            </tr>
          </thead>
          <tbody>
            {allItems.map((item) => {
              const actual = actualValues[item.category] || 0
              const over = actual > item.estimated && actual > 0

              return (
                <tr key={item.category} className="border-b border-wire hover:bg-surface/50 transition-colors">
                  <td className="text-sm text-cream font-sans py-4 pr-4">{item.category}</td>
                  <td className="text-sm text-muted font-sans py-4 px-4 text-right">€{item.estimated.toFixed(0)}</td>
                  <td
                    onClick={() => setEditingCell(item.category)}
                    className={`text-sm font-sans py-4 px-4 text-right cursor-pointer transition-colors ${
                      editingCell === item.category
                        ? 'bg-surface border border-accent'
                        : over
                          ? 'text-accent'
                          : 'text-cream'
                    }`}
                  >
                    {editingCell === item.category ? (
                      <input
                        type="number"
                        value={actual}
                        onChange={(e) => handleActualChange(item.category, parseFloat(e.target.value) || 0)}
                        onBlur={() => setEditingCell(null)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') setEditingCell(null)
                          if (e.key === 'Escape') setEditingCell(null)
                        }}
                        autoFocus
                        className="w-full bg-transparent text-right text-cream font-sans outline-none text-sm"
                      />
                    ) : (
                      <>€{actual > 0 ? actual.toFixed(0) : '—'}</>
                    )}
                  </td>
                  <td className="text-sm text-muted font-sans py-4 px-4">{(('notes' in item && item.notes) as string) || '—'}</td>
                </tr>
              )
            })}

            {/* Add new item row in edit mode */}
            {editMode && (
              <tr className="border-b border-wire">
                <td className="text-sm text-cream font-sans py-3 pr-4">
                  <input
                    type="text"
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value)}
                    placeholder="Category name"
                    className="w-full bg-transparent border-b border-accent/40 text-cream font-sans outline-none text-sm"
                  />
                </td>
                <td className="text-sm text-muted font-sans py-3 px-4 text-right">
                  <input
                    type="number"
                    value={newItemAmount}
                    onChange={(e) => setNewItemAmount(e.target.value)}
                    placeholder="0"
                    className="w-full bg-transparent border-b border-accent/40 text-right text-cream font-sans outline-none text-sm"
                  />
                </td>
                <td colSpan={2} className="text-sm font-sans py-3 px-4 text-right">
                  <button
                    onClick={handleAddItem}
                    className="text-[11px] tracking-[0.2em] text-accent hover:text-cream font-sans uppercase transition-colors"
                  >
                    Add
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Total row */}
      <div className="border-t border-wire pt-4">
        <div className="flex justify-between items-center">
          <p className="text-sm font-serif text-cream">Total</p>
          <div className="flex gap-8">
            <div className={`text-sm font-sans transition-colors ${isOver ? 'text-accent' : 'text-cream'}`}>
              €{totalEstimated.toFixed(0)} / €{totalActual > 0 ? totalActual.toFixed(0) : '—'}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        {totalActual > 0 && (
          <div className="mt-3 w-full bg-surface border border-wire h-1">
            <div
              className={`h-full transition-all ${isOver ? 'bg-accent' : 'bg-emerald-600'}`}
              style={{ width: `${Math.min((totalActual / totalEstimated) * 100, 100)}%` }}
            />
          </div>
        )}
      </div>

      {budget.notes && (
        <div className="border-t border-wire pt-4">
          <p className="text-sm text-muted font-sans">{budget.notes}</p>
        </div>
      )}
    </div>
  )
}
