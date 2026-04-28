export const initialTasks = [
  {
    id: crypto.randomUUID(),
    title: 'Create project wireframe',
    description: 'Sketch dashboard, board columns, and task card states.',
    status: 'todo',
    priority: 'High',
    dueDate: '2026-05-02'
  },
  {
    id: crypto.randomUUID(),
    title: 'Build reusable components',
    description: 'Create Navbar, BoardColumn, TaskCard, and TaskForm components.',
    status: 'in-progress',
    priority: 'Medium',
    dueDate: '2026-05-05'
  },
  {
    id: crypto.randomUUID(),
    title: 'Prepare CV project notes',
    description: 'Write project summary, tech stack, and key features for CV.',
    status: 'done',
    priority: 'Low',
    dueDate: '2026-05-08'
  }
]

export const columns = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' }
]
