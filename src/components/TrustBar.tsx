import { Building2, FileBadge, Landmark } from 'lucide-react'
import { company } from '../config/company'

const trustItems = [
  {
    icon: Building2,
    label: 'Company',
    value: company.name,
  },
  {
    icon: FileBadge,
    label: 'Registration No.',
    value: company.registrationNo,
  },
  {
    icon: Landmark,
    label: 'Business Presence',
    value: 'Established business presence',
  },
]

function TrustBar() {
  return (
    <section id="about" className="border-y border-[#eadfca] bg-white">
      <div className="mx-auto grid max-w-7xl gap-4 px-5 py-6 sm:px-6 lg:grid-cols-3 lg:px-8">
        {trustItems.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.label}
              className="flex items-start gap-4 rounded-lg border border-[#eadfca] bg-[#fffdf8] p-5"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#f3ead8] text-[#8a6124]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#76521f]">{item.label}</p>
                <p className="mt-1 text-base font-semibold leading-6 text-[#2d2017]">
                  {item.value}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default TrustBar
