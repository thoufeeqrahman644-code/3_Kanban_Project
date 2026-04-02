import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import AddCardModal from '../app/components/AddCardModal'

describe('AddCardModal', () => {
  it('renders title and details inputs', () => {
    render(<AddCardModal onAdd={() => {}} onClose={() => {}} />)
    expect(screen.getByTestId('card-title-input')).toBeTruthy()
    expect(screen.getByTestId('card-details-input')).toBeTruthy()
  })

  it('does not submit with empty title', () => {
    const onAdd = vi.fn()
    render(<AddCardModal onAdd={onAdd} onClose={() => {}} />)
    fireEvent.click(screen.getByTestId('submit-card-btn'))
    expect(onAdd).not.toHaveBeenCalled()
    expect(screen.getByTestId('add-card-modal')).toBeTruthy()
  })

  it('calls onAdd with title and details on valid submit', () => {
    const onAdd = vi.fn()
    const onClose = vi.fn()
    render(<AddCardModal onAdd={onAdd} onClose={onClose} />)
    fireEvent.change(screen.getByTestId('card-title-input'), {
      target: { value: 'My Card' },
    })
    fireEvent.change(screen.getByTestId('card-details-input'), {
      target: { value: 'My details' },
    })
    fireEvent.click(screen.getByTestId('submit-card-btn'))
    expect(onAdd).toHaveBeenCalledWith('My Card', 'My details')
    expect(onClose).toHaveBeenCalled()
  })

  it('calls onClose when cancel is clicked', () => {
    const onClose = vi.fn()
    render(<AddCardModal onAdd={() => {}} onClose={onClose} />)
    fireEvent.click(screen.getByText('Cancel'))
    expect(onClose).toHaveBeenCalled()
  })
})
