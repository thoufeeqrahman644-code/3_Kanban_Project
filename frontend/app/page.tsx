'use client'

import AppHeader from './components/AppHeader'
import Board from './components/Board'
import { useBoardState } from './hooks/useBoardState'

export default function HomePage() {
  const { board, renameColumn, addCard, deleteCard, moveCard } = useBoardState()

  return (
    <div className="flex flex-col h-full min-h-screen bg-[#f0f2f5]">
      <AppHeader />
      <main className="flex-1 pt-4">
        <Board
          board={board}
          onRename={renameColumn}
          onAddCard={addCard}
          onDeleteCard={deleteCard}
          onMoveCard={moveCard}
        />
      </main>
    </div>
  )
}
