const officePhotos = [
  {
    src: '/office-meeting-room.jpeg',
    title: 'Meeting Room',
    description:
      'A dedicated meeting space for discussions, reviews, and business coordination.',
  },
  {
    src: '/office-administrative-area.jpeg',
    title: 'Administrative Office',
    description:
      'A practical workspace for enquiry handling and administrative support.',
  },
]

function OfficeGallery() {
  return (
    <section className="bg-white px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#8a6124]">
            Office Environment
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#24170f] sm:text-4xl">
            Professional spaces for everyday business work
          </h2>
          <p className="mt-4 text-base leading-7 text-[#614737]">
            A simple look at the meeting and administrative areas used for
            business coordination and enquiry handling.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {officePhotos.map((photo) => (
            <article
              key={photo.src}
              className="overflow-hidden rounded-lg border border-[#eadfca] bg-[#fffdf8] shadow-sm"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#f3ead8]">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#24170f]">
                  {photo.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#614737]">
                  {photo.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OfficeGallery
