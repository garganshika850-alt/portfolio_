export default function SelfIntro() {
  return (
    <section id="self-intro" className="px-6 py-16 bg-[#1b1b1b] md:px-12">
      <h2 className="font-serif text-3xl font-bold text-[#FDBA1E] text-center md:text-4xl">Self Introduction</h2>
      <div className="mx-auto mt-8 max-w-4xl rounded-2xl bg-[#2a2a2a] overflow-hidden p-4">
        <video
          src="/intro.mp4"
          controls
          className="w-full rounded-lg"
        >
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  )
}
