import { BriefcaseBusiness, ClipboardList, Handshake, Settings } from 'lucide-react'

const services = [
  {
    icon: BriefcaseBusiness,
    title: 'Business Support',
    description:
      'General support for business enquiries, coordination, and day-to-day operational needs.',
  },
  {
    icon: ClipboardList,
    title: 'Corporate Coordination',
    description:
      'Organized handling of information, schedules, and communication between relevant parties.',
  },
  {
    icon: Handshake,
    title: 'Client Service Handling',
    description:
      'Professional enquiry handling with clear follow-up and a consistent service experience.',
  },
  {
    icon: Settings,
    title: 'Operational Assistance',
    description:
      'Structured assistance for routine business workflows and practical service arrangements.',
  },
]

function Services() {
  return (
    <section id="services" className="bg-[#fffaf0] px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#8a6124]">
            Services
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#24170f] sm:text-4xl">
            Practical support for professional business needs
          </h2>
          <p className="mt-4 text-base leading-7 text-[#614737]">
            The scope below is intentionally general until the company’s exact
            business activities are confirmed.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <article
                key={service.title}
                className="rounded-lg border border-[#eadfca] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#3c281a]/10"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#3c281a] text-[#f1d88c]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[#24170f]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#614737]">
                  {service.description}
                </p>
              </article>
            )
          })}
        </div>

        <p className="mt-8 rounded-lg border border-[#d8b35f]/50 bg-[#fff6dd] p-4 text-sm font-medium text-[#5b3d1c]">
          Service details can be customized based on the company’s actual business
          scope.
        </p>
      </div>
    </section>
  )
}

export default Services
