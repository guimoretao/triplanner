'use client'

import { useState, useEffect } from 'react'
import { Trip } from '@/types'

interface LogisticsChecklistProps {
  logistics?: Trip['logistics']
  editMode?: boolean
  tripSlug?: string
}

interface ExtraLogisticsItem {
  item: string
  done: boolean
  priority: 'high' | 'normal'
}

export default function LogisticsChecklist({ logistics, editMode = false, tripSlug }: LogisticsChecklistProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [documentStates, setDocumentStates] = useState<Record<string, boolean>>(
    logistics?.documents.reduce((acc, doc) => ({ ...acc, [doc.item]: doc.done }), {}) || {}
  )
  const [packingStates, setPackingStates] = useState<Record<string, boolean>>(
    logistics?.packing.reduce((acc, item) => ({ ...acc, [item.item]: item.done }), {}) || {}
  )
  const [extraDocuments, setExtraDocuments] = useState<ExtraLogisticsItem[]>([])
  const [extraPacking, setExtraPacking] = useState<ExtraLogisticsItem[]>([])
  const [newDocName, setNewDocName] = useState('')
  const [newPackName, setNewPackName] = useState('')

  const storageKeyDocuments = `trip-${tripSlug}-logistics-extra-docs`
  const storageKeyPacking = `trip-${tripSlug}-logistics-extra-packing`

  useEffect(() => {
    if (tripSlug) {
      const savedDocs = localStorage.getItem(storageKeyDocuments)
      const savedPack = localStorage.getItem(storageKeyPacking)

      if (savedDocs) {
        try {
          setExtraDocuments(JSON.parse(savedDocs))
        } catch (err) {
          console.error('Failed to parse extra documents:', err)
        }
      }

      if (savedPack) {
        try {
          setExtraPacking(JSON.parse(savedPack))
        } catch (err) {
          console.error('Failed to parse extra packing:', err)
        }
      }
    }
  }, [tripSlug, storageKeyDocuments, storageKeyPacking])

  if (!logistics) return null

  const allDocuments = [...logistics.documents, ...extraDocuments]
  const allPacking = [...logistics.packing, ...extraPacking]

  const documentsHigh = allDocuments.filter((d) => d.priority === 'high').sort((a, b) => (b.done ? 1 : -1))
  const documentsNormal = allDocuments.filter((d) => d.priority === 'normal').sort((a, b) => (b.done ? 1 : -1))

  const packingHigh = allPacking.filter((p) => p.priority === 'high').sort((a, b) => (b.done ? 1 : -1))
  const packingNormal = allPacking.filter((p) => p.priority === 'normal').sort((a, b) => (b.done ? 1 : -1))

  const handleDocumentToggle = (item: string) => {
    setDocumentStates((prev) => ({ ...prev, [item]: !prev[item] }))
  }

  const handlePackingToggle = (item: string) => {
    setPackingStates((prev) => ({ ...prev, [item]: !prev[item] }))
  }

  const handleAddDocument = () => {
    if (!newDocName.trim()) return

    const newDoc: ExtraLogisticsItem = {
      item: newDocName,
      done: false,
      priority: 'normal',
    }

    const updated = [...extraDocuments, newDoc]
    setExtraDocuments(updated)
    if (tripSlug) {
      localStorage.setItem(storageKeyDocuments, JSON.stringify(updated))
    }

    setNewDocName('')
  }

  const handleAddPacking = () => {
    if (!newPackName.trim()) return

    const newPack: ExtraLogisticsItem = {
      item: newPackName,
      done: false,
      priority: 'normal',
    }

    const updated = [...extraPacking, newPack]
    setExtraPacking(updated)
    if (tripSlug) {
      localStorage.setItem(storageKeyPacking, JSON.stringify(updated))
    }

    setNewPackName('')
  }

  return (
    <section className="border-b border-wire px-6 sm:px-10 lg:px-16 py-12">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full mb-7"
        >
          <p className="text-[11px] tracking-[0.3em] text-muted uppercase font-sans">Logistics</p>
          <span className="text-[14px] text-muted transition-transform duration-200" style={{ transform: isOpen ? 'rotate(0deg)' : 'rotate(-90deg)' }}>
            ▼
          </span>
        </button>

        {isOpen && (
          <div className="space-y-8">
            {/* Documents & Admin */}
            <div>
              <h3 className="text-sm text-cream font-serif mb-4">Documents & Admin</h3>
              <div className="space-y-3">
                {documentsHigh.concat(documentsNormal).map((doc) => (
                  <label
                    key={doc.item}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={documentStates[doc.item] || false}
                      onChange={() => handleDocumentToggle(doc.item)}
                      className="w-4 h-4 rounded border border-wire bg-surface text-accent cursor-pointer appearance-none checked:bg-accent checked:border-accent transition-colors"
                    />
                    {doc.priority === 'high' && (
                      <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    )}
                    <span className={`text-sm font-sans transition-colors ${documentStates[doc.item] ? 'text-muted line-through' : 'text-cream group-hover:text-cream'}`}>
                      {doc.item}
                    </span>
                  </label>
                ))}

                {/* Add document in edit mode */}
                {editMode && (
                  <div className="flex items-center gap-3 pt-2">
                    <input
                      type="text"
                      value={newDocName}
                      onChange={(e) => setNewDocName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleAddDocument()
                      }}
                      placeholder="+ Add document"
                      className="flex-1 bg-transparent border-b border-accent/40 text-cream font-sans outline-none text-sm placeholder:text-muted/50"
                    />
                    <button
                      onClick={handleAddDocument}
                      className="text-[11px] tracking-[0.2em] text-accent hover:text-cream font-sans uppercase transition-colors"
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Packing */}
            <div>
              <h3 className="text-sm text-cream font-serif mb-4">Packing</h3>
              <div className="space-y-3">
                {packingHigh.concat(packingNormal).map((item) => (
                  <label
                    key={item.item}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={packingStates[item.item] || false}
                      onChange={() => handlePackingToggle(item.item)}
                      className="w-4 h-4 rounded border border-wire bg-surface text-accent cursor-pointer appearance-none checked:bg-accent checked:border-accent transition-colors"
                    />
                    {item.priority === 'high' && (
                      <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    )}
                    <span className={`text-sm font-sans transition-colors ${packingStates[item.item] ? 'text-muted line-through' : 'text-cream group-hover:text-cream'}`}>
                      {item.item}
                    </span>
                  </label>
                ))}

                {/* Add packing in edit mode */}
                {editMode && (
                  <div className="flex items-center gap-3 pt-2">
                    <input
                      type="text"
                      value={newPackName}
                      onChange={(e) => setNewPackName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleAddPacking()
                      }}
                      placeholder="+ Add item"
                      className="flex-1 bg-transparent border-b border-accent/40 text-cream font-sans outline-none text-sm placeholder:text-muted/50"
                    />
                    <button
                      onClick={handleAddPacking}
                      className="text-[11px] tracking-[0.2em] text-accent hover:text-cream font-sans uppercase transition-colors"
                    >
                      Add
                    </button>
                  </div>
                )}
              </div>
            </div>

            {logistics.notes && (
              <div className="pt-4 border-t border-wire">
                <p className="text-sm text-muted font-sans">{logistics.notes}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
