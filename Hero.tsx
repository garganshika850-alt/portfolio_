export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center px-6 bg-[#1b1b1b] text-center"
    >
      <h1 className="font-serif text-4xl font-bold text-white md:text-5xl lg:text-6xl xl:text-7xl">
        Hi, I'm <span className="text-[#FDBA1E]">Anshika</span> Garg
      </h1>
      <p className="mt-6 text-lg text-[#C5C1B9] md:text-xl">
        Web Developer | AI & ML Enthusiast | Forward Thinker
      </p>
      <a
        href="#contact"
        className="mt-10 inline-block rounded-lg bg-[#FDBA1E] px-8 py-3.5 text-base font-semibold text-[#1b1b1b] transition-opacity hover:opacity-90"
      >
        Contact Me
      </a>
    </section>
  )
}
