const items = [
  { degree: 'B.Tech in Computer Science', school: 'Graphic Era Hill University', link: '#', years: '2024–2028' },
  { degree: '12th Grade (CBSE)', school: 'Bhartiyam International School', link: '#', years: '' },
  { degree: '10th Grade (CBSE)', school: 'Shelley School', link: '#', years: '' },
]

export default function Education() {
  return (
    <section id="education" className="px-6 py-16 bg-[#1b1b1b] md:px-12">
      <h2 className="font-serif text-3xl font-bold text-[#FDBA1E] md:text-4xl">Education</h2>
      <div className="mt-8 space-y-6 max-w-3xl">
        {items.map((item) => (
          <div key={item.degree} className="rounded-2xl bg-[#2a2a2a] p-6">
            <h3 className="text-lg font-semibold text-white">{item.degree}</h3>
            <a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-[#FDBA1E] hover:underline">
              {item.school} ↗
            </a>
            {item.years && <p className="mt-2 text-[#C5C1B9]">{item.years}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}
