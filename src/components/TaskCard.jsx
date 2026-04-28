import { CalendarDays, Pencil, Trash2 } from 'lucide-react'

const priorityClasses = {
  High: 'bg-red-50 text-red-600 ring-red-100',
  Medium: 'bg-amber-50 text-amber-600 ring-amber-100',
  Low: 'bg-emerald-50 text-emerald-600 ring-emerald-100'
}

export default function TaskCard({ task, onEdit, onDelete, onDragStart }) {
  return (
    <article
      draggable
      onDragStart={event => onDragStart(event, task.id)}
      className="group cursor-grab rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-3">
        <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${priorityClasses[task.priority]}`}>
          {task.priority}
        </span>
        <div className="flex opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
          <button onClick={() => onEdit(task)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-indigo-600" title="Edit">
            <Pencil className="h-4 w-4" />
          </button>
          <button onClick={() => onDelete(task.id)} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600" title="Delete">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <h3 className="mt-4 text-base font-bold text-slate-950">{task.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{task.description}</p>

      <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
        <CalendarDays className="h-4 w-4" />
        Due {task.dueDate || 'Not set'}
      </div>
    </article>
  )
}
