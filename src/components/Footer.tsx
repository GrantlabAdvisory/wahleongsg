import { company } from '../config/company'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#eadfca] bg-white px-5 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <img
            src={company.logoSrc}
            alt={`${company.name} logo`}
            className="mb-4 h-16 w-16 rounded-md border border-[#eadfca] bg-white object-contain p-1"
          />
          <p className="font-semibold text-[#24170f]">{company.name}</p>
          <p className="mt-2 text-sm text-[#614737]">
            Registration No.: {company.registrationNo}
          </p>
        </div>
        <p className="text-sm text-[#614737]">
          © {year} {company.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
