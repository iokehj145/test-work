import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent, waitFor, within, cleanup } from '@testing-library/vue'
import App from '../src/App.vue'
import { createPinia, setActivePinia } from 'pinia'
import { useToDo } from '../src/store'

describe('ToDo App - Full User Journey (Pseudo-E2E)', () => {

  it('complete user workflow: add, complete, filter, and manage multiple tasks', async () => {
    render(App)
    const store = useToDo()

    // Step 1: Verify that the list is initially empty
    expect(store.getToDoList.length).toBe(0)
    expect(screen.getByPlaceholderText('Add task')).toBeInTheDocument()

    // Step 2: Add three tasks
    const input = screen.getByPlaceholderText('Add task')
    const addButton = screen.getByLabelText('Add task')

    const tasks = [
      'Buy groceries',
      'Walk the dog', 
      'Finish homework'
    ]

    for (const taskText of tasks) {
      await fireEvent.update(input, taskText)
      await fireEvent.click(addButton)
      
      // Verify that the task has been added
      await screen.findByText(taskText)
    }

    expect(store.getToDoList.length).toBe(3)

    // Step 3: Complete the first task
    const task1Item = screen.getByTestId('task-item-0')
    const task1Checkbox = within(task1Item).getByRole('checkbox')
    await fireEvent.click(task1Checkbox)

    await waitFor(() => {
      const task1Text = screen.getByText('Buy groceries')
      expect(task1Text).toHaveClass('text-white/50')
    })

    expect(store.getToDoList[0].done).toBe(true)

    // Step 4: Complete the third task
    const task3Item = screen.getByTestId('task-item-2')
    const task3Checkbox = within(task3Item).getByRole('checkbox')
    await fireEvent.click(task3Checkbox)

    await waitFor(() => {
      expect(store.getToDoList[2].done).toBe(true)
    })

    // Step 5: Verify that the second task is not completed
    expect(store.getToDoList[1].done).toBe(false)
    const task2Text = screen.getByText('Walk the dog')
    expect(task2Text).toHaveClass('text-white')

    // Step 6: Delete the completed task (first)
    const task1DeleteButton = within(task1Item).getByLabelText('Delete task')
    await fireEvent.click(task1DeleteButton)

    await waitFor(() => {
      expect(screen.queryByText('Buy groceries')).toBeNull()
    })

    expect(store.getToDoList.length).toBe(2)

    // Step 7: Toggle the second task as completed and then uncompleted
    const newFirstItem = screen.getByTestId('task-item-0')
    const newFirstCheckbox = within(newFirstItem).getByRole('checkbox')
    
    // Initially unchecked
    expect(newFirstCheckbox).not.toBeChecked()
    
    // Toggle to completed
    await fireEvent.click(newFirstCheckbox)
    await waitFor(() => {
      expect(newFirstCheckbox).toBeChecked()
    })
    
    // Toggle back to uncompleted
    await fireEvent.click(newFirstCheckbox)
    await waitFor(() => {
      expect(newFirstCheckbox).not.toBeChecked()
    })

    // Step 8: Verify that localStorage persistence works
    const storedData = localStorage.getItem('toDo')
    expect(storedData).toBeTruthy()
    
    const parsed = JSON.parse(storedData!)
    expect(parsed).toHaveLength(2)
    expect(parsed[0].text).toBe('Walk the dog')
    expect(parsed[1].text).toBe('Finish homework')

    // Step 9: Add one more task
    await fireEvent.update(input, 'Call mom')
    await fireEvent.click(addButton)

    await waitFor(() => {
      expect(store.getToDoList.length).toBe(3)
    })

    // Step 10: Verify that the final state is correct
    const finalTasks = screen.getAllByRole('listitem')
    expect(finalTasks).toHaveLength(3)

    // Verify that all tasks are on the screen
    expect(screen.getByText('Walk the dog')).toBeInTheDocument()
    expect(screen.getByText('Finish homework')).toBeInTheDocument()
    expect(screen.getByText('Call mom')).toBeInTheDocument()

    console.log('User journey completed successfully!')
  }, 30000)

  it('should persist tasks after "page reload" (remount)', async () => {
    // Script: The user adds tasks and reloads the page

    // First render - add tasks
    const { unmount } = render(App)
    
    const input = screen.getByPlaceholderText('Add task')
    const addButton = screen.getByLabelText('Add task')

    await fireEvent.update(input, 'Persistent task')
    await fireEvent.click(addButton)

    // Verify that localStorage is populated
    const stored = localStorage.getItem('toDo')
    expect(stored).toBeTruthy()

    // "Reloading the page" – unmount and new render
    unmount()
    cleanup()

    // Create new Pinia (which reads from localStorage)
    setActivePinia(createPinia())
    render(App)

    // Verify that the task is still there after "page reload"
    await screen.findByText('Persistent task')
    
    const store = useToDo()
    expect(store.getToDoList.length).toBe(1)
    expect(store.getToDoList[0].text).toBe('Persistent task')

    console.log('Persistence test passed!')
  })
})