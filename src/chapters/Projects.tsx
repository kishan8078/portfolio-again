import { Chapter, Panel } from './Chapter'
import { profile } from '../data/profile'

export default function Projects() {
  return (
    <Chapter id="projects" scene={2} align="left">
      <Panel tag="03 · PROJECTS" title="Things I've shipped" accent="lime" wide>
        <div className="space-y-5">
          {profile.projects.map((p) => (
            <div key={p.name} className="border-l-2 border-lime-300/60 pl-4">
              <h3 className="font-bold text-white">{p.name}</h3>
              <p className="text-slate-300">{p.desc}</p>
              <p className="mt-1 text-sm text-lime-300">{p.stack.join(' · ')}</p>
            </div>
          ))}
        </div>
      </Panel>
    </Chapter>
  )
}