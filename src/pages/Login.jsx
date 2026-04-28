import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, KanbanSquare } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: 'admin@taskflow.com', password: 'admin123' })
  const [error, setError] = useState('')

  const handleSubmit = event => {
    event.preventDefault()
    setError('')
    try {
      login(form)
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-8 text-white">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-10 lg:grid-cols-2">
        <section className="space-y-6">
          <div className="inline-flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/10">
            <KanbanSquare className="h-6 w-6 text-indigo-300" />
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-100">TaskFlow</span>
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-black leading-tight md:text-6xl">Plan, track, and finish work faster.</h1>
            <p className="max-w-xl text-lg text-slate-300">
              A professional Trello-style full-stack portfolio project UI built with React, Vite, Tailwind CSS, routing, auth flow, CRUD, filtering, and drag/drop.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
            {['React Hooks', 'Protected Route', 'Task CRUD', 'Drag & Drop'].map(item => (
              <div key={item} className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] bg-white p-6 text-slate-900 shadow-2xl md:p-8">
          <h2 className="text-2xl font-bold">Sign in</h2>
          <p className="mt-2 text-sm text-slate-500">Use demo credentials or edit them later for real backend auth.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block text-sm font-semibold">
              Email
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                value={form.email}
                onChange={event => setForm({ ...form, email: event.target.value })}
                type="email"
                required
              />
            </label>
            <label className="block text-sm font-semibold">
              Password
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                value={form.password}
                onChange={event => setForm({ ...form, password: event.target.value })}
                type="password"
                required
              />
            </label>

            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>}

            <button className="w-full rounded-2xl bg-indigo-600 px-5 py-3 font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700">
              Login to Dashboard
            </button>
          </form>

          <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            <p><strong>Admin:</strong> admin@taskflow.com / admin123</p>
            <p><strong>User:</strong> user@taskflow.com / user123</p>
          </div>
        </section>
      </div>
    </main>
  )
}
