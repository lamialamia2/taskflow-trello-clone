import TaskCard from './TaskCard.jsx'

export default function BoardColumn({ column, tasks, onEdit, onDelete, onDragStart, onDropTask }) {
  return (
    <section
      onDragOver={event => event.preventDefault()}
      onDrop={event => onDropTask(event, column.id)}
      className="min-h-[28rem] rounded-[1.75rem] border border-slate-200 bg-slate-100/70 p-4 shadow-sm"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-black text-slate-900">{column.title}</h2>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-500 ring-1 ring-slate-200">{tasks.length}</span>
      </div>

      <div className="space-y-4">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onDragStart={onDragStart}
          />
        ))}

        {tasks.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-6 text-center text-sm font-medium text-slate-400">
            Drop tasks here
          </div>
        )}
      </div>
    </section>
  )
}
