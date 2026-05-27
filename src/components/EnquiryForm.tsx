import { Send } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

const inputClass =
  'mt-2 w-full rounded-md border border-[#d8cbb6] bg-white px-4 py-3 text-[#2d2017] outline-none transition placeholder:text-[#9a8778] focus:border-[#9b712f] focus:ring-4 focus:ring-[#d8b35f]/20'

function EnquiryForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    event.currentTarget.reset()
    setIsSubmitted(true)
  }

  return (
    <section id="contact" className="bg-[#24170f] px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#f1d88c]">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Start with a clear enquiry
          </h2>
        </div>

        <form
          className="rounded-lg border border-[#d8b35f]/35 bg-[#fffaf0] p-6 shadow-2xl shadow-black/20 sm:p-8"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold text-[#3c281a]">
              Name
              <input className={inputClass} name="name" type="text" required />
            </label>
            <label className="text-sm font-semibold text-[#3c281a]">
              Company name
              <input className={inputClass} name="companyName" type="text" />
            </label>
            <label className="text-sm font-semibold text-[#3c281a]">
              Contact number
              <input className={inputClass} name="contactNumber" type="tel" />
            </label>
            <label className="text-sm font-semibold text-[#3c281a]">
              Email
              <input className={inputClass} name="email" type="email" />
            </label>
          </div>

          <label className="mt-5 block text-sm font-semibold text-[#3c281a]">
            Service required
            <select className={inputClass} name="serviceRequired" defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              <option>Business Loan</option>
              <option>Personal Loan</option>
              <option>Loan Calculator Enquiry</option>
            </select>
          </label>

          <label className="mt-5 block text-sm font-semibold text-[#3c281a]">
            Message
            <textarea className={inputClass} name="message" rows={5} />
          </label>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#3c281a] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2d1d13] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8872c] sm:w-auto"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Submit Enquiry
          </button>

          <p
            className="mt-5 rounded-md border border-[#d8b35f]/50 bg-[#fff6dd] p-4 text-sm font-semibold text-[#5b3d1c]"
            role="status"
            aria-live="polite"
            hidden={!isSubmitted}
          >
            Thank you. Your enquiry has been recorded for review.
          </p>
        </form>
      </div>
    </section>
  )
}

export default EnquiryForm
