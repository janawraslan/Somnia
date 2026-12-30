import { useState, type SyntheticEvent } from 'react'
import { sleepMinutes, formatDuration } from './sleep'

export default function App() {
  const [bed, setBed] = useState('')
  const [wake, setWake] = useState('')
  const [result, setResult] = useState('')

  function handleSubmit(e: SyntheticEvent) {
    e.preventDefault() // stop the page reloading
    const minutes = sleepMinutes(bed, wake)
    if (minutes <= 0 || minutes > 24 * 60) {
      setResult('Wake-up must be after bedtime, within 24 hours.')
    } else {
      setResult(`You slept ${formatDuration(minutes)}`)
    }
  }

  return (
    <main>
      <h1>SleepSense</h1>
      <form onSubmit={handleSubmit}>
        <label>Bedtime
          <input type="datetime-local" required value={bed} onChange={e => setBed(e.target.value)} />
        </label>
        <label>Wake-up
          <input type="datetime-local" required value={wake} onChange={e => setWake(e.target.value)} />
        </label>
        <button>Calculate</button>
      </form>
      <p>{result}</p>
    </main>
  )
}