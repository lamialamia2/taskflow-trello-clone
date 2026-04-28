import { LogOut, Plus, Search } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar({ searchTerm, setSearchTerm, onAddTask }) {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">TaskFlow</p>
          <h1 className="text-2xl font-black text-slate-950">Project Task Board</h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={searchTerm}
              onChange={event => setSearchTerm(event.target.value)}
              placeholder="Search tasks..."
              className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 sm:w-64"
            />
          </div>

          <button
            onClick={onAddTask}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" /> Add Task
          </button>

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2">
            <div className="text-sm">
              <p className="font-bold text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500">{user.role}</p>
            </div>
            <button onClick={logout} className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-red-600" title="Logout">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
