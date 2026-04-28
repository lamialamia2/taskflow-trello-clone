import { useMemo, useState } from 'react'
import { Filter } from 'lucide-react'
import BoardColumn from '../components/BoardColumn.jsx'
import Navbar from '../components/Navbar.jsx'
import TaskFormModal from '../components/TaskFormModal.jsx'
import { columns, initialTasks } from '../data/initialTasks.js'

export default function Dashboard() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('taskflow_tasks')
    return savedTasks ? JSON.parse(savedTasks) : initialTasks
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [activeTask, setActiveTask] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const saveTasks = updatedTasks => {
    setTasks(updatedTasks)
    localStorage.setItem('taskflow_tasks', JSON.stringify(updatedTasks))
  }

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = `${task.title} ${task.description}`.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter
      return matchesSearch && matchesPriority
    })
  }, [tasks, searchTerm, priorityFilter])

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      high: tasks.filter(task => task.priority === 'High').length,
      done: tasks.filter(task => task.status === 'done').length
    }
  }, [tasks])

  const openCreateModal = () => {
    setActiveTask(null)
    setIsModalOpen(true)
  }

  const openEditModal = task => {
    setActiveTask(task)
    setIsModalOpen(true)
  }

  const handleSaveTask = task => {
    const exists = tasks.some(item => item.id === task.id)
    const updatedTasks = exists ? tasks.map(item => (item.id === task.id ? task : item)) : [task, ...tasks]
    saveTasks(updatedTasks)
    setIsModalOpen(false)
    setActiveTask(null)
  }

  const handleDeleteTask = id => {
    saveTasks(tasks.filter(task => task.id !== id))
  }

  const handleDragStart = (event, taskId) => {
    event.dataTransfer.setData('taskId', taskId)
  }

  const handleDropTask = (event, status) => {
    const taskId = event.dataTransfer.getData('taskId')
    if (!taskId) return
    saveTasks(tasks.map(task => (task.id === taskId ? { ...task, status } : task)))
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} onAddTask={openCreateModal} />

      <section className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Total Tasks</p>
            <h3 className="mt-2 text-3xl font-black text-slate-950">{stats.total}</h3>
          </div>
          <div className="rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">High Priority</p>
            <h3 className="mt-2 text-3xl font-black text-red-600">{stats.high}</h3>
          </div>
          <div className="rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Completed</p>
            <h3 className="mt-2 text-3xl font-black text-emerald-600">{stats.done}</h3>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-[1.5rem] bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
            <Filter className="h-4 w-4 text-indigo-600" /> Filter by priority
          </div>
          <select
            value={priorityFilter}
            onChange={event => setPriorityFilter(event.target.value)}
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          >
            <option>All</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {columns.map(column => (
            <BoardColumn
              key={column.id}
              column={column}
              tasks={filteredTasks.filter(task => task.status === column.id)}
              onEdit={openEditModal}
              onDelete={handleDeleteTask}
              onDragStart={handleDragStart}
              onDropTask={handleDropTask}
            />
          ))}
        </div>
      </section>

      <TaskFormModal
        isOpen={isModalOpen}
        task={activeTask}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
      />
    </main>
  )
}
