import { useEffect, useState, type SyntheticEvent } from 'react'
import { sleepMinutes, formatDuration } from './sleep'

type SleepRecord = { id: string; bed: string; wake: string; notes: string }

export default function App() {
  const [bed, setBed] = useState('')
  const [wake, setWake] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  // Load saved records once, when the app starts
  const [records, setRecords] = useState<SleepRecord[]>(() =>
    JSON.parse(localStorage.getItem('somnia-records') ?? '[]')
  )

  // Save every time the records change
  useEffect(() => {
    localStorage.setItem('somnia-records', JSON.stringify(records))
  }, [records])

  function handleSubmit(e: SyntheticEvent) {
    e.preventDefault()
    const minutes = sleepMinutes(bed, wake)
    if (minutes <= 0 || minutes > 24 * 60) {
      setError('Wake-up must be after bedtime, within 24 hours.')
      return
    }
    setRecords([{ id: crypto.randomUUID(), bed, wake, notes }, ...records])
    setBed('')
    setWake('')
    setNotes('')
    setError('')
  }

  return (
    <main>
      <h1>Somnia</h1>
      <form onSubmit={handleSubmit}>
        <label>Bedtime
          <input type="datetime-local" required value={bed} onChange={e => setBed(e.target.value)} />
        </label>
        <label>Wake-up
          <input type="datetime-local" required value={wake} onChange={e => setWake(e.target.value)} />
        </label>
        <label>Notes (optional)
          <input value={notes} onChange={e => setNotes(e.target.value)} />
        </label>
        <button>Save sleep</button>
      </form>
      <p>{error}</p>

      {records.map(r => (
        <article key={r.id}>
          <h3>{formatDuration(sleepMinutes(r.bed, r.wake))}</h3>
          <p>{new Date(r.bed).toLocaleString()} to {new Date(r.wake).toLocaleString()}</p>
          <p>{r.notes}</p>
          <button onClick={() => setRecords(records.filter(x => x.id !== r.id))}>Delete</button>
        </article>
      ))}
    </main>
  )
}