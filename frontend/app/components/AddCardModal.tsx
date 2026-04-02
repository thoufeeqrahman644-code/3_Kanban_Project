'use client'

import { useState } from 'react'

interface Props {
  onAdd: (title: string, details: string) => void
  onClose: () => void
}

export default function AddCardModal({ onAdd, onClose }: Props) {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [error, setError] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) {
      setError(true)
      return
    }
    onAdd(title.trim(), details.trim())
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6"
        onClick={e => e.stopPropagation()}
        data-testid="add-card-modal"
      >
        <h2 className="text-lg font-bold text-[#032147] mb-4">Add Card</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-4">
            <label className="block text-xs font-semibold text-[#888888] uppercase tracking-wide mb-1">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              data-testid="card-title-input"
              type="text"
              value={title}
              onChange={e => {
                setTitle(e.target.value)
                setError(false)
              }}
              placeholder="Card title"
              className={`w-full border rounded-lg px-3 py-2 text-sm text-[#032147] outline-none transition-colors
                ${error ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-[#209dd7]'}`}
              autoFocus
            />
            {error && (
              <p className="text-xs text-red-400 mt-1">Title is required.</p>
            )}
          </div>
          <div className="mb-5">
            <label className="block text-xs font-semibold text-[#888888] uppercase tracking-wide mb-1">
              Details
            </label>
            <textarea
              data-testid="card-details-input"
              value={details}
              onChange={e => setDetails(e.target.value)}
              placeholder="Optional description..."
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#032147] outline-none resize-none focus:border-[#209dd7] transition-colors"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-lg border border-gray-200 text-[#888888] hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              data-testid="submit-card-btn"
              type="submit"
              className="px-4 py-2 text-sm rounded-lg bg-[#753991] text-white font-semibold hover:bg-[#5e2c75] transition-colors"
            >
              Add Card
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
