'use client'

import { DragDropContext, DropResult } from '@hello-pangea/dnd'
import { Board as BoardType } from '../types/kanban'
import BoardColumn from './BoardColumn'

interface Props {
  board: BoardType
  onRename: (columnId: string, newTitle: string) => void
  onAddCard: (columnId: string, title: string, details: string) => void
  onDeleteCard: (columnId: string, cardId: string) => void
  onMoveCard: (srcCol: string, dstCol: string, srcIdx: number, dstIdx: number) => void
}

export default function Board({ board, onRename, onAddCard, onDeleteCard, onMoveCard }: Props) {
  function handleDragEnd(result: DropResult) {
    const { source, destination } = result
    if (!destination) return
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) return

    onMoveCard(
      source.droppableId,
      destination.droppableId,
      source.index,
      destination.index
    )
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="flex gap-4 px-6 pb-6 overflow-x-auto min-h-[calc(100vh-80px)]">
        {board.columns.map(column => (
          <BoardColumn
            key={column.id}
            column={column}
            onRename={onRename}
            onAddCard={onAddCard}
            onDeleteCard={onDeleteCard}
          />
        ))}
      </div>
    </DragDropContext>
  )
}
