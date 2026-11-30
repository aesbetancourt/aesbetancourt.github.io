import { Contact } from "@/components/contact"
import { Education } from "@/components/education"
import { Engraving } from "@/components/engraving"
import { Experience } from "@/components/experience"
import { Hero } from "@/components/hero"
import { HowIWork } from "@/components/how-i-work"
import { Projects } from "@/components/projects"
import { Scrollbar } from "@/components/scrollbar"
import { Stack } from "@/components/stack"

function App() {
  return (
    <>
      <Engraving />
      <main>
        <Hero />
        <HowIWork />
        <Experience />
        <Projects />
        <Stack />
        <Education />
        <Contact />
      </main>
      <Scrollbar />
    </>
  )
}

export default App
