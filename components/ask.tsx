"use client"

import { FormEvent, useState } from "react"

export function Ask() {
  const [question, setQuestion] = useState("")
  const [hint, setHint] = useState("")
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = question.trim()
    if (!text) { setHint("Write something first."); return }
    window.location.href = `mailto:vchugh@uwaterloo.ca?subject=${encodeURIComponent("Question from vivaanchugh.com")}&body=${encodeURIComponent(text)}`
    setHint("Opening your email app…")
  }
  return (
    <section id="ask" className="content-block ask-block" aria-labelledby="ask-heading">
      <h2 id="ask-heading">Ask</h2>
      <p>Have a question about co-op, engineering, or building something? Send it my way.</p>
      <form onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="question">Your question</label>
        <textarea id="question" rows={2} value={question} onChange={(event) => { setQuestion(event.target.value); setHint("") }} placeholder="Type a question…" />
        <div><span aria-live="polite">{hint}</span><button type="submit">send ↵</button></div>
      </form>
    </section>
  )
}
