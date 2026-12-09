import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { FeatureSection } from '../../components/FeatureSection'
import { Nav } from './Nav'
import { Hero } from './Hero'
import { SkillsMarquee } from './SkillsMarquee'
import { CodeEditorDemo } from './CodeEditorDemo'
import { ProjectBrief } from './ProjectBrief'
import { DashboardDemo } from './DashboardDemo'
import { ModelSection } from './ModelSection'
import { JoinBand } from './JoinBand'
import { Footer } from './Footer'

export default function Landing() {
  // Links like /#the-model arrive before the sections exist, so scroll once they've rendered.
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [hash])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <SkillsMarquee />
        <FeatureSection
          id="how-it-works"
          background="paper"
          demoSide="left"
          demo={<CodeEditorDemo />}
          label="Learn by doing"
          line="blue"
          titleLines={['Get stuck,', 'then get unstuck.']}
          body="After each reading you solve a few small problems right in the browser. Press Run and the tests show you what works. If you’re stuck, ask for a hint. It points you at the bug and leaves the fix to you."
        />
        <FeatureSection
          id="projects"
          background="surface"
          demoSide="right"
          demo={<ProjectBrief />}
          label="Projects"
          line="yellow"
          titleLines={['Every lesson', 'ends in a project.']}
          body="Lesson projects are small, like a guess-the-number game. Unit projects are bigger and pull in skills from earlier units too, so nothing you learned gets left behind."
        />
        <ModelSection />
        <FeatureSection
          id="for-teachers"
          background="paper"
          demoSide="below"
          demo={<DashboardDemo />}
          label="For teachers"
          line="green"
          titleLines={['You decide', 'what happens next.']}
          body="Codify suggests a next step for each student. You can approve it, pick something else, or ignore it. Big moves, like skipping ahead or going back for review, wait for your OK."
          points={[
            'Students join with one class code',
            'See where each student is, skill by skill',
            'Every suggestion comes with a reason',
          ]}
        />
        <JoinBand />
      </main>
      <Footer />
    </>
  )
}
