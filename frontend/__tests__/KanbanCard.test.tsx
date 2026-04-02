import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { DragDropContext, Droppable } from '@hello-pangea/dnd'
import KanbanCard from '../app/components/KanbanCard'

function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <DragDropContext onDragEnd={() => {}}>
      <Droppable droppableId="test-col">
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps}>
            {children}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  )
}

const card = { id: 'c1', title: 'Test Card', details: 'Some details here' }

describe('KanbanCard', () => {
  it('renders title and details', () => {
    render(
      <Wrapper>
        <KanbanCard card={card} index={0} onDelete={() => {}} />
      </Wrapper>
    )
    expect(screen.getByText('Test Card')).toBeTruthy()
    expect(screen.getByText('Some details here')).toBeTruthy()
  })

  it('calls onDelete when delete button is clicked', () => {
    const onDelete = vi.fn()
    render(
      <Wrapper>
        <KanbanCard card={card} index={0} onDelete={onDelete} />
      </Wrapper>
    )
    const cardEl = screen.getByTestId('kanban-card')
    fireEvent.mouseEnter(cardEl)
    const deleteBtn = screen.getByTestId('delete-card-btn')
    fireEvent.click(deleteBtn)
    expect(onDelete).toHaveBeenCalledWith('c1')
  })
})
