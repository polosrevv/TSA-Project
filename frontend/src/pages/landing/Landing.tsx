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
          titleLines={['Write code.', 'Your pace.']}
          body="Put each reading into practice. Write and run Python in the browser, get instant test results, and use a tutor hint when you need help before building your lesson project."
          points={[
            'Runs in your browser, nothing to install',
            'Instant feedback from real test cases',
            'Hints that explain the idea without giving away the answer',
          ]}
        />
        <FeatureSection
          id="projects"
          background="surface"
          demoSide="right"
          demo={<ProjectBrief />}
          label="Build on what you know"
          line="yellow"
          titleLines={['Small projects.', 'Bigger possibilities.']}
          body="Each lesson ends with a project using its new skills. Unit projects go further, combining everything from that unit with concepts from earlier ones."
          points={[
            'A skill project after each learning cycle',
            'Unit projects connect new and earlier skills',
            'Your teacher sets the pace and the projects',
          ]}
        />
        <ModelSection />
        <FeatureSection
          id="for-teachers"
          background="paper"
          demoSide="below"
          demo={<DashboardDemo />}
          label="For teachers"
          line="green"
          titleLines={['Your classroom.', 'Your direction.']}
          body="Codify assists, it does not replace you. Assign lessons and projects, see who needs help, and review the model’s suggestions. You decide what happens next."
          points={[
            'One class code brings everyone together',
            'See mastery for every student and skill',
            'Approve or override every recommendation',
          ]}
        />
        <JoinBand />
      </main>
      <Footer />
    </>
  )
}
