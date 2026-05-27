import { Quote } from 'lucide-react'

const customerFeedback = [
  {
    label: 'Jason',
    text: 'Application process was simple and fast. I received a response within the same day.',
  },
  {
    label: 'MR FAQRUL',
    text: 'The loan helped me manage an urgent cash flow issue.',
  },
  {
    label: 'MR NARANASAMY',
    text: 'No complicated steps. The staff guided me through the process and made everything easy to understand.',
  },
]

function CustomerFeedback() {
  return (
    <section id="feedback" className="bg-[#fffaf0] px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#8a6124]">
              Customer Feedback
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#24170f] sm:text-4xl">
              What customers have shared
            </h2>
            <p className="mt-5 text-base leading-7 text-[#614737]">
              Feedback is shown with the customer names provided for this section,
              without contact details or other private identifiers.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {customerFeedback.map((feedback) => (
              <article
                key={feedback.label}
                className="rounded-lg border border-[#eadfca] bg-white p-6 shadow-sm"
              >
                <Quote className="h-6 w-6 text-[#9b712f]" aria-hidden="true" />
                <p className="mt-5 text-sm leading-6 text-[#4c3525]">
                  {feedback.text}
                </p>
                <p className="mt-6 text-sm font-semibold text-[#24170f]">
                  {feedback.label}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-[#8a6124]">
                  Customer feedback
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CustomerFeedback
