export default function AssignmentsResume() {
  return (
    <section className="px-6 py-16 bg-[#1b1b1b] md:px-12">
      <h2 className="font-serif text-3xl font-bold text-[#FDBA1E] md:text-4xl">Assignments & Resume</h2>

      <div className="mt-8 space-y-6">
        <div className="rounded-2xl bg-[#2a2a2a] p-6">
          <h3 className="text-lg font-semibold text-white">Assignments</h3>
          <p className="mt-2 text-[#C5C1B9]">Click below to open my PDFs from my local files.</p>
          <a
            href="/Profiling_Sheet.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-[#FDBA1E] hover:underline"
          >
            Profiling Sheet PDF
          </a>
          <p className="mt-1 text-sm text-[#C5C1B9]">Click to open profiling sheet document.</p>
        </div>

        <div className="rounded-2xl bg-[#2a2a2a] p-6">
          <h3 className="text-lg font-semibold text-white">Resume</h3>
          <a href="#" className="mt-2 inline-block text-[#FDBA1E] hover:underline">
            View Resume
          </a>
          <p className="mt-1 text-sm text-[#C5C1B9]">Click to open my resume.</p>
        </div>
      </div>
    </section>
  )
}
