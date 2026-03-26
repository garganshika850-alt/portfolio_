const skills = [
  { name: 'Python', level: 'Advanced' },
  { name: 'Machine Learning', level: 'Intermediate' },
  { name: 'Data Analysis', level: 'Intermediate' },
  { name: 'Git & GitHub', level: 'Advanced' },
]

export default function TechnicalSkills() {
  return (
    <section className="px-6 py-16 bg-[#1b1b1b] md:px-12">
      <h2 className="font-serif text-3xl font-bold text-[#FDBA1E] md:text-4xl">Technical Skills</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s) => (
          <div key={s.name} className="rounded-2xl bg-[#2a2a2a] p-6">
            <p className="font-semibold text-white">{s.name}</p>
            <p className="mt-1 text-[#FDBA1E]">{s.level}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
