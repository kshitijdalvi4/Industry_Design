import { useEffect, useState } from 'react'
import { supabase, Design } from '../lib/supabase'

interface LoadModalProps {
  isOpen: boolean
  onClose: () => void
  onLoad: (design: Design) => void
}

export function LoadModal({ isOpen, onClose, onLoad }: LoadModalProps) {
  const [designs, setDesigns] = useState<Design[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isOpen) {
      loadDesigns()
    }
  }, [isOpen])

  const loadDesigns = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('designs')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) {
      setDesigns(data)
    }
    setLoading(false)
  }

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm('Delete this design?')) {
      await supabase.from('designs').delete().eq('id', id)
      loadDesigns()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">Load Design</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors text-2xl"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="text-center py-8 text-slate-400">Loading designs...</div>
          ) : designs.length === 0 ? (
            <div className="text-center py-8 text-slate-400">No saved designs yet</div>
          ) : (
            <div className="grid gap-3">
              {designs.map((design) => (
                <div
                  key={design.id}
                  onClick={() => {
                    onLoad(design)
                    onClose()
                  }}
                  className="bg-slate-700 hover:bg-slate-600 p-4 rounded-lg cursor-pointer transition-colors group"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">{design.name}</h3>
                      <p className="text-sm text-slate-400 mt-1">
                        {design.shape_type.replace('_', ' ')}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {new Date(design.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={(e) => handleDelete(design.id, e)}
                      className="text-red-400 hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
