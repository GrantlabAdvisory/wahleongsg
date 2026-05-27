const steps = [
  {
    title: 'Submit enquiry',
    description: 'Share the basic information needed to understand the request.',
  },
  {
    title: 'Initial review',
    description: 'The enquiry is reviewed so the next conversation can be focused.',
  },
  {
    title: 'Discussion and confirmation',
    description: 'Relevant details are clarified before any service arrangement is made.',
  },
  {
    title: 'Service arrangement',
    description: 'The confirmed support can then be arranged according to the agreed scope.',
  },
]

function Process() {
  return (
    <section id="process" className="bg-[#f8f1e3] px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#8a6124]">
            Process
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#24170f] sm:text-4xl">
            A simple enquiry path
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-lg border border-[#eadfca] bg-white p-6 shadow-sm"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#3c281a] text-sm font-bold text-[#f1d88c]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-[#24170f]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#614737]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
