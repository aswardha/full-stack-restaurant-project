import React, { useState } from 'react'

export default function Reservations(){
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [people, setPeople] = useState(2)
  const [status, setStatus] = useState(null)

  function submit(e){ e.preventDefault(); setStatus(`Reserved for ${name} on ${date} at ${time}`); setName(''); setDate(''); setTime(''); setPeople(2) }

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Reservations</h2>
      <form className="max-w-md" onSubmit={submit}>
        <input className="w-full p-2 mb-2 rounded border" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <div className="flex gap-2">
          <input type="date" className="p-2 rounded border" value={date} onChange={e=>setDate(e.target.value)} />
          <input type="time" className="p-2 rounded border" value={time} onChange={e=>setTime(e.target.value)} />
        </div>
        <input type="number" min="1" className="w-full p-2 mb-2 rounded border" value={people} onChange={e=>setPeople(e.target.value)} />
        <button className="px-4 py-2 bg-amber-700 text-white rounded">Reserve</button>
        {status && <p className="mt-2 text-green-600">{status}</p>}
      </form>
    </section>
  )
}
