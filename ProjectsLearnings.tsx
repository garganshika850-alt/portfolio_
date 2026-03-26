const completed = [
  {
    title: 'Pharmacy Management System',
    desc: 'A complete management solution designed to streamline pharmacy operations.',
    features: ['Secure inventory management', 'Automated billing and invoice generation', 'Expiry-date tracking', 'User authentication and role management'],
    learned: ['Full-stack application development', 'Database design (ER models, relational mapping)', 'Developing clean and maintainable backend logic', 'Working with UI/UX for efficient workflow design'],
  },
  {
    title: 'Vanishing Messages – Crypto-based Secure Messaging',
    desc: 'A secure communication system where messages automatically disappear after a set time using cryptographic techniques.',
    features: ['Time-bound message visibility', 'End-to-end encryption', 'Secure user authentication', 'Lightweight, privacy-focused UI'],
    learned: ['Applied modern cryptography (hashing, encryption algorithms)', 'Built secure communication flows', 'Learned how to handle message lifecycles and timed events', 'Strengthened security-first development skills'],
  },
]

const ongoing = [
  {
    title: 'Smart Traffic Rule Violation Detection System',
    subtitle: 'Deep Learning Model',
    desc: 'An AI-powered system that automatically detects traffic violations such as helmet absence, signal jumping, and triple-riding using computer vision.',
    focus: ['Object detection using YOLO/RCNN models', 'Training custom datasets for traffic scenarios', 'Improving accuracy with augmentation & hyperparameter tuning'],
    learning: ['Applying deep learning to real-world problems', 'Model optimization and deployment', 'Video analytics and real-time inference', 'Understanding OpenCV + TensorFlow/PyTorch pipelines'],
  },
  {
    title: 'AlgoViz — An Interactive Algorithm Simulator',
    subtitle: 'DAA Project',
    desc: 'A visualization tool that helps users understand how algorithms work step-by-step.',
    focus: ['Simulations for sorting, searching, graph algorithms', 'Real-time visual representation of data structure changes', 'Time & space complexity dashboards', 'Interactive controls to pause, step, or replay algorithm execution'],
    learning: ['Turning theoretical DAA concepts into visual tools', 'Designing intuitive, educational UI/UX', 'Implementing algorithms efficiently', 'Strengthening problem-solving & debugging skills'],
  },
]

const overall = [
  'Full-stack development',
  'Deep learning & computer vision',
  'Cryptography & privacy-focused design',
  'Interactive UI/UX development',
  'Data structures & algorithms',
  'Clean, maintainable, and optimized code',
  'Deploying real-world applications',
  'Collaborative software engineering practices',
]

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-[#2a2a2a] p-6 ${className}`}>{children}</div>
}


export default function ProjectsLearnings() {
  return (
    <section id="learnings" className="px-6 py-16 bg-[#1b1b1b] md:px-12">
      <h2 className="font-serif text-3xl font-bold text-[#FDBA1E] md:text-4xl">My Projects & Learnings</h2>

      <h3 className="mt-10 text-xl font-semibold text-white">Completed Projects</h3>
      <div className="mt-4 space-y-8">
        {completed.map((p) => (
          <Card key={p.title}>
            <h4 className="text-lg font-semibold text-white">{p.title}</h4>
            <p className="mt-2 text-[#C5C1B9]">{p.desc}</p>
            <p className="mt-4 font-medium text-white">Key Features</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-[#C5C1B9]">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="mt-4 font-medium text-white">What I Learned</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-[#C5C1B9]">
              {p.learned.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <h3 className="mt-12 text-xl font-semibold text-white">Ongoing Projects</h3>
      <div className="mt-4 space-y-8">
        {ongoing.map((p) => (
          <Card key={p.title}>
            <h4 className="text-lg font-semibold text-white">{p.title}</h4>
            <p className="text-[#FDBA1E]">{p.subtitle}</p>
            <p className="mt-2 text-[#C5C1B9]">{p.desc}</p>
            <p className="mt-4 font-medium text-white">Current Focus</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-[#C5C1B9]">
              {p.focus.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="mt-4 font-medium text-white">What I'm Learning</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-[#C5C1B9]">
              {p.learning.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <h3 className="mt-12 text-xl font-semibold text-white">Overall Learnings</h3>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[#C5C1B9]">
        {overall.map((l) => (
          <li key={l} className="flex items-center gap-2">
            <span className="text-[#FDBA1E]">✦</span> {l}
          </li>
        ))}
      </ul>
    </section>
  )
}
