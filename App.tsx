import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import SelfIntro from './components/SelfIntro'
import Education from './components/Education'
import SkillsExpertise from './components/SkillsExpertise'
import ProjectsLearnings from './components/ProjectsLearnings'
import TechnicalSkills from './components/TechnicalSkills'
import PESELearnings from './components/PESELearnings'
import AssignmentsResume from './components/AssignmentsResume'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#1b1b1b]">
      <Header />
      <Hero />
      <About />
      <SelfIntro />
      <Education />
      <SkillsExpertise />
      <ProjectsLearnings />
      <TechnicalSkills />
      <PESELearnings />
      <AssignmentsResume />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
