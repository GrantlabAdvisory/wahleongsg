import { CheckCircle2, MessageSquareText, Rows3, Sprout } from 'lucide-react'

const reasons = [
  {
    icon: MessageSquareText,
    title: 'Clear communication',
    description: 'Enquiries are handled with direct wording and practical next steps.',
  },
  {
    icon: CheckCircle2,
    title: 'Professional handling',
    description: 'Requests are managed with a measured and business-focused approach.',
  },
  {
    icon: Rows3,
    title: 'Structured process',
    description: 'Each enquiry can move through an organized review and confirmation flow.',
  },
  {
    icon: Sprout,
    title: 'Long-term relationship focus',
    description: 'Service conversations are framed around clarity and ongoing trust.',
  },
]

function WhyChooseUs() {
  return (
    <section className="bg-white px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#8a6124]">
            Why Choose Us
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#24170f] sm:text-4xl">
            A calm, clear way to begin a business conversation
          </h2>
          <p className="mt-5 text-base leading-7 text-[#614737]">
            Each enquiry can begin with practical communication, organized
            handling, and a service conversation shaped around the confirmed
            business scope.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {reasons.map((reason) => {
            const Icon = reason.icon

            return (
              <article
                key={reason.title}
                className="rounded-lg border border-[#eadfca] bg-[#fffdf8] p-6"
              >
                <Icon className="h-6 w-6 text-[#9b712f]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold text-[#24170f]">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#614737]">
                  {reason.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
