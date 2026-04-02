'use client'

import { useState } from 'react'
import { Droppable } from '@hello-pangea/dnd'
import { Column } from '../types/kanban'
import KanbanCard from './KanbanCard'
import AddCardModal from './AddCardModal'

interface Props {
  column: Column
  onRename: (columnId: string, newTitle: string) => void
  onAddCard: (columnId: string, title: string, details: string) => void
  onDeleteCard: (columnId: string, cardId: string) => void
}

export default function BoardColumn({ column, onRename, onAddCard, onDeleteCard }: Props) {
  const [editing, setEditing] = useState(false)
  const [titleValue, setTitleValue] = useState(column.title)
  const [showModal, setShowModal] = useState(false)

  function commitRename() {
    const trimmed = titleValue.trim()
    if (trimmed && trimmed !== column.title) {
      onRename(column.id, trimmed)
    } else {
      setTitleValue(column.title)
    }
    setEditing(false)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') commitRename()
    if (e.key === 'Escape') {
      setTitleValue(column.title)
      setEditing(false)
    }
  }

  return (
    <div
      data-testid="board-column"
      className="flex flex-col w-64 shrink-0 bg-[#eef0f4] rounded-xl overflow-hidden"
      style={{ borderTop: '3px solid #ecad0a' }}
    >
      {/* Column header */}
      <div className="px-3 pt-3 pb-2 flex items-center justify-between">
        {editing ? (
          <input
            data-testid="column-title-input"
            autoFocus
            value={titleValue}
            onChange={e => setTitleValue(e.target.value)}
            onBlur={commitRename}
            onKeyDown={handleKeyDown}
            className="text-sm font-bold text-[#032147] bg-white border border-[#209dd7] rounded px-2 py-0.5 w-full outline-none"
          />
        ) : (
          <button
            data-testid="column-title"
            onClick={() => setEditing(true)}
            className="text-sm font-bold text-[#032147] hover:text-[#209dd7] transition-colors text-left truncate flex-1"
            title="Click to rename"
          >
            {column.title}
          </button>
        )}
        <span className="ml-2 text-xs font-semibold text-white bg-[#888888] rounded-full w-5 h-5 flex items-center justify-center shrink-0">
          {column.cards.length}
        </span>
      </div>

      {/* Cards */}
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 px-2 pb-2 min-h-[60px] transition-colors duration-150 ${
              snapshot.isDraggingOver ? 'bg-[#dde2ed]' : ''
            }`}
          >
            {column.cards.map((card, index) => (
              <KanbanCard
                key={card.id}
                card={card}
                index={index}
                onDelete={(cardId) => onDeleteCard(column.id, cardId)}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      {/* Add card button */}
      <div className="px-2 pb-2">
        <button
          data-testid="add-card-btn"
          onClick={() => setShowModal(true)}
          className="w-full py-1.5 rounded-lg text-xs font-semibold text-[#209dd7] hover:bg-[#209dd7]/10 transition-colors border border-dashed border-[#209dd7]/40 hover:border-[#209dd7]"
        >
          + Add card
        </button>
      </div>

      {showModal && (
        <AddCardModal
          onAdd={(title, details) => onAddCard(column.id, title, details)}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}
