const items = [
  {
    title: 'Technical Proficiency',
    desc: 'My expertise lies in the mechanics of creation, ensuring robust and functional solutions.',
  },
  {
    title: 'Innovative Thinking',
    desc: 'Generate fresh ideas and develop creative strategies, turning complex challenges into exciting opportunities.',
  },
  {
    title: 'Goal-Oriented',
    desc: 'I consistently hit the mark by delivering impactful results that align with strategic goals.',
  },
]

export default function SkillsExpertise() {
  return (
    <section id="skills" className="px-6 py-16 bg-[#1b1b1b] md:px-12">
      <h2 className="font-serif text-3xl font-bold text-[#FDBA1E] md:text-4xl">Skills & Expertise</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="rounded-2xl bg-[#2a2a2a] p-6">
            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-[#C5C1B9] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
