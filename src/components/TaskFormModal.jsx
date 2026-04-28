import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const emptyForm = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'Medium',
  dueDate: ''
}

export default function TaskFormModal({ isOpen, task, onClose, onSave }) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    setForm(task || emptyForm)
  }, [task, isOpen])

  if (!isOpen) return null

  const handleSubmit = event => {
    event.preventDefault()
    onSave({ ...form, id: task?.id || crypto.randomUUID() })
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-[2rem] bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-950">{task ? 'Edit Task' : 'Create Task'}</h2>
            <p className="mt-1 text-sm text-slate-500">Manage task title, priority, status, and deadline.</p>
          </div>
          <button onClick={onClose} className="rounded-2xl p-2 text-slate-500 transition hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm font-bold text-slate-700">
            Task title
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 font-medium outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              value={form.title}
              onChange={event => setForm({ ...form, title: event.target.value })}
              required
            />
          </label>

          <label className="block text-sm font-bold text-slate-700">
            Description
            <textarea
              className="mt-2 min-h-28 w-full rounded-2xl border border-slate-200 px-4 py-3 font-medium outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              value={form.description}
              onChange={event => setForm({ ...form, description: event.target.value })}
              required
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block text-sm font-bold text-slate-700">
              Status
              <select
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                value={form.status}
                onChange={event => setForm({ ...form, status: event.target.value })}
              >
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </label>

            <label className="block text-sm font-bold text-slate-700">
              Priority
              <select
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                value={form.priority}
                onChange={event => setForm({ ...form, priority: event.target.value })}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </label>

            <label className="block text-sm font-bold text-slate-700">
              Due date
              <input
                type="date"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                value={form.dueDate}
                onChange={event => setForm({ ...form, dueDate: event.target.value })}
              />
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <button type="button" onClick={onClose} className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">
              Cancel
            </button>
            <button className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700">
              Save Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
