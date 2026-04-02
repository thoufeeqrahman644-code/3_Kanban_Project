'use client'

import { useState } from 'react'
import { Draggable } from '@hello-pangea/dnd'
import { Card } from '../types/kanban'

interface Props {
  card: Card
  index: number
  onDelete: (cardId: string) => void
}

export default function KanbanCard({ card, index, onDelete }: Props) {
  const [hovered, setHovered] = useState(false)

  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          data-testid="kanban-card"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            ...provided.draggableProps.style,
            opacity: snapshot.isDragging ? 0.85 : 1,
          }}
          className={`
            relative bg-white rounded-lg p-3 mb-2 shadow-sm border border-gray-100
            cursor-grab active:cursor-grabbing
            transition-shadow duration-150
            ${snapshot.isDragging ? 'shadow-lg ring-2 ring-[#209dd7]' : 'hover:shadow-md'}
          `}
        >
          <p className="text-sm font-semibold text-[#032147] leading-snug mb-1 pr-5">
            {card.title}
          </p>
          {card.details && (
            <p className="text-xs text-[#888888] leading-relaxed line-clamp-2">
              {card.details}
            </p>
          )}
          {hovered && (
            <button
              data-testid="delete-card-btn"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(card.id)
              }}
              className="absolute top-2 right-2 w-5 h-5 flex items-center justify-center rounded text-[#888888] hover:text-red-500 hover:bg-red-50 transition-colors duration-100 text-xs"
              aria-label="Delete card"
            >
              ✕
            </button>
          )}
        </div>
      )}
    </Draggable>
  )
}
