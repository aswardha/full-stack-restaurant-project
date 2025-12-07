import React, { useState } from 'react'
import axios from 'axios'

export default function Contact(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(null)

  async function submit(e){
    e.preventDefault()
    setStatus('sending')
    try{
      await axios.post('/api/contact', { name, email, message })
      setStatus('sent'); setName(''); setEmail(''); setMessage('')
    } catch(err){
      setStatus('error'); alert(err.response?.data?.error || 'Error sending')
    }
  }

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Contact</h2>
      <form className="max-w-lg" onSubmit={submit}>
        <input className="w-full p-2 mb-2 rounded border" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="w-full p-2 mb-2 rounded border" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <textarea className="w-full p-2 mb-2 rounded border" placeholder="Message" value={message} onChange={e=>setMessage(e.target.value)} />
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-amber-700 text-white rounded">Send</button>
          {status==='sending' && <span>Sending...</span>}
          {status==='sent' && <span className="text-green-600">Thanks — we'll reply!</span>}
        </div>
      </form>
    </section>
  )
}
