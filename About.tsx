import { useState } from 'react'

export default function About() {
  const [imgError, setImgError] = useState(false)
  return (
    <section id="about" className="px-6 py-16 bg-[#1b1b1b] md:px-12">
      <h2 className="font-serif text-3xl font-bold text-[#FDBA1E] md:text-4xl">About Me</h2>
      <div className="mx-auto mt-8 max-w-4xl rounded-2xl bg-[#2a2a2a] p-8 md:flex md:items-center md:gap-10">
        <div className="flex justify-center md:shrink-0">
          <div className="h-48 w-48 rounded-full border-2 border-[#FDBA1E] overflow-hidden flex items-center justify-center">
            {!imgError ? (
              <img
                src="/anshika.png"
                alt="Anshika Garg"
                className="h-full w-full min-h-full min-w-full scale-125 object-cover object-[32%_50%]"
                onError={() => setImgError(true)}
              />
            ) : (
              <span className="text-4xl font-bold text-[#FDBA1E]">AG</span>
            )}
          </div>
        </div>
        <p className="mt-6 text-white md:mt-0 md:text-lg leading-relaxed">
          I'm <strong>Anshika Garg</strong>, a passionate and disciplined learner who loves solving problems creatively. I am a forward-thinking developer building meaningful solutions with clean design, strong logic, and purpose-driven innovation. I'm constantly exploring new technologies and enhancing my skills.
        </p>
      </div>
    </section>
  )
}
