import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../services/storage'
import type { CollegeTask, TaskType } from '../types'

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<CollegeTask[]>(STORAGE_KEYS.tasks, [])

  const createTask = useCallback(
    (input: { title: string; type: TaskType; dueDate: string; subjectId?: string; notes?: string }) => {
      const task: CollegeTask = {
        id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        completed: false,
        createdAt: new Date().toISOString(),
        ...input,
      }
      setTasks((prev) => [...prev, task])
      return task
    },
    [setTasks],
  )

  const updateTask = useCallback(
    (
      id: string,
      changes: Partial<Pick<CollegeTask, 'title' | 'type' | 'dueDate' | 'subjectId' | 'notes'>>,
    ) => {
      setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...changes } : task)))
    },
    [setTasks],
  )

  const toggleComplete = useCallback(
    (id: string) => {
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
      )
    },
    [setTasks],
  )

  const deleteTask = useCallback(
    (id: string) => {
      setTasks((prev) => prev.filter((task) => task.id !== id))
    },
    [setTasks],
  )

  return { tasks, createTask, updateTask, toggleComplete, deleteTask }
}
