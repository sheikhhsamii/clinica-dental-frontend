'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Clock3, Mail, MapPin, Phone, Sparkles } from 'lucide-react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8fcfc] text-slate-700">
      <header className="border-b border-[#e3ecef] bg-[#f8fcfc]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="Back to Clinica Dental home">
            <span className="grid size-10 place-items-center rounded-2xl bg-[#087e8b] text-white"><Sparkles className="size-5" /></span>
            <span className="leading-none"><span className="block font-semibold tracking-tight text-[#173042]">Clinica Dental</span><span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.24em] text-[#087e8b]">of Texas</span></span>
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#173042] hover:text-[#087e8b]"><ArrowLeft className="size-4" /> Back home</Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-8 lg:pb-28 lg:pt-20">
        <div>
          <p className="eyebrow">We are here to help</p>
          <h1 className="mt-4 max-w-xl text-5xl font-semibold leading-[1.06] tracking-[-0.06em] text-[#173042] md:text-6xl">Let&apos;s start a conversation about your smile.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-500">Have a question, want to request an appointment, or simply want to learn more? Send us a note and our team will get back to you.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {[[Mail, 'Email us', 'hello@clinicadental.example'], [Phone, 'Call us', '(512) 555-0187'], [MapPin, 'Visit us', 'Texas, USA'], [Clock3, 'Hours', 'Mon–Fri, 8:00 AM–5:00 PM']].map(([Icon, label, value]) => <div className="flex items-start gap-3" key={label as string}><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#dff5f2] text-[#087e8b]"><Icon className="size-4" /></span><div><p className="text-sm font-semibold text-[#173042]">{label as string}</p><p className="mt-1 text-sm leading-5 text-slate-500">{value as string}</p></div></div>)}
          </div>
        </div>
        <div className="relative min-h-[320px] sm:min-h-[430px]">
          <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] rounded-bl-[7rem] bg-[#d6f3f1] shadow-[0_24px_70px_rgba(23,48,66,0.14)]"><Image src="/clinic-hero.png" alt="Dentist welcoming a patient in a bright dental clinic" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" /></div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div><p className="eyebrow">Contact our team</p><h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[#173042] md:text-5xl">Tell us how we can help.</h2><p className="mt-5 max-w-md text-lg leading-8 text-slate-500">This request form is ready for your clinic details and appointment workflow.</p></div>
          <form className="rounded-[2rem] border border-[#e3ecef] bg-[#fbfdfd] p-6 sm:p-8" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
            {submitted ? <div className="flex min-h-[360px] flex-col items-center justify-center text-center"><span className="grid size-14 place-items-center rounded-full bg-[#dff5f2] text-[#087e8b]"><Check className="size-7" /></span><h3 className="mt-6 text-2xl font-semibold text-[#173042]">Thank you for reaching out.</h3><p className="mt-3 max-w-sm leading-7 text-slate-500">Your message is ready for the Clinica Dental team. We&apos;ll be in touch soon.</p><button type="button" onClick={() => setSubmitted(false)} className="mt-7 text-sm font-semibold text-[#087e8b]">Send another message</button></div> : <div className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 text-sm font-semibold text-[#173042]">First name<input required name="firstName" className="h-12 rounded-xl border border-[#dbe8ea] bg-white px-4 font-normal outline-none ring-[#087e8b] focus:ring-2" placeholder="Your first name" /></label><label className="grid gap-2 text-sm font-semibold text-[#173042]">Last name<input required name="lastName" className="h-12 rounded-xl border border-[#dbe8ea] bg-white px-4 font-normal outline-none ring-[#087e8b] focus:ring-2" placeholder="Your last name" /></label><label className="grid gap-2 text-sm font-semibold text-[#173042] sm:col-span-2">Email address<input required type="email" name="email" className="h-12 rounded-xl border border-[#dbe8ea] bg-white px-4 font-normal outline-none ring-[#087e8b] focus:ring-2" placeholder="you@example.com" /></label><label className="grid gap-2 text-sm font-semibold text-[#173042] sm:col-span-2">How can we help?<textarea required name="message" rows={5} className="resize-y rounded-xl border border-[#dbe8ea] bg-white px-4 py-3 font-normal outline-none ring-[#087e8b] focus:ring-2" placeholder="Tell us a little about your question or appointment request" /></label><button type="submit" className="inline-flex w-fit items-center rounded-full bg-[#087e8b] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(8,126,139,0.2)] transition hover:bg-[#075d68]">Send message <ArrowRight className="ml-2 size-4" /></button></div>}
          </form>
        </div>
      </section>
    </main>
  )
}
