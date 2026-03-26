const labs = [
  {
    title: 'Lab 1',
    name: 'JAM (Just A Minute) – 10 Learnings',
    items: [
      'Thinking on the spot – Improved spontaneous thinking.',
      'Confidence under pressure – Reduced fear of speaking without preparation.',
      'Fluency improvement – Controlled fillers like \'um\', \'actually\', etc.',
      'Time management – Learned to speak within 1 minute effectively.',
      'Idea structuring – Organized thoughts quickly (intro–body–conclusion).',
      'Vocabulary enhancement – Used better and clearer words.',
      'Active listening – Paid attention to others\' topics and ideas.',
      'Clarity of speech – Improved pronunciation and articulation.',
      'Handling nervousness – Stayed calm while speaking publicly.',
      'Logical thinking – Developed ability to connect ideas smoothly.',
    ],
  },
  {
    title: 'Lab 2',
    name: 'Presentation – 10 Learnings',
    items: [
      'Public speaking skills – Overcame stage fear.',
      'Body language awareness – Importance of posture and gestures.',
      'Eye contact maintenance – Engaging the audience properly.',
      'Slide designing skills – Keeping slides clean and minimal.',
      'Content research skills – Gathering accurate and relevant information.',
      'Structured communication – Clear introduction, body, conclusion format.',
      'Team coordination – Dividing work efficiently in group presentations.',
      'Voice modulation – Using tone variation to maintain interest.',
      'Handling questions – Answering confidently during Q&A.',
      'Professionalism – Dressing and presenting formally.',
    ],
  },
  {
    title: 'Lab 3',
    name: 'Self-Profiling Sheet – 10 Learnings',
    items: [
      'Self-awareness – Understanding who I am.',
      'Identifying strengths – Recognizing technical and personal skills.',
      'Recognizing weaknesses – Areas needing improvement.',
      'Goal clarity – Short-term and long-term career planning.',
      'Skill gap analysis – What I need to learn further.',
      'Achievement reflection – Realizing past accomplishments.',
      'Value identification – Understanding personal values and interests.',
      'Confidence building – Feeling more sure about my profile.',
      'Career direction – Aligning skills with career path.',
      'Personal branding – Knowing how to present myself professionally.',
    ],
  },
  {
    title: 'Lab 4',
    name: 'Self-Introduction – 10 Learnings',
    items: [
      'Creating strong first impression.',
      'Concise communication – Speaking clearly in 1–2 minutes.',
      'Highlighting key skills smartly.',
      'Balancing personal & professional details.',
      'Confidence while introducing myself.',
      'Proper tone and pace of speech.',
      'Avoiding unnecessary information.',
      'Customizing intro for different situations.',
      'Professional language usage.',
      'Building rapport through self-introduction.',
    ],
  },
]

export default function PESELearnings() {
  return (
    <section className="px-6 py-16 bg-[#1b1b1b] md:px-12">
      <h2 className="font-serif text-3xl font-bold text-[#FDBA1E] md:text-4xl">PESE Lab Learnings</h2>
      <div className="mt-8 space-y-8">
        {labs.map((lab) => (
          <div key={lab.title} className="rounded-2xl bg-[#2a2a2a] p-6">
            <h3 className="text-lg font-semibold text-white">{lab.title}</h3>
            <p className="mt-1 text-[#FDBA1E]">{lab.name}</p>
            <ol className="mt-4 list-decimal list-inside space-y-2 text-[#C5C1B9]">
              {lab.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}
