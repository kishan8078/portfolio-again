import { Chapter, Panel } from './Chapter'
import { skillGroups } from '../data/skills'

export default function Toolbox() {
  return (
    <Chapter id="toolbox" align="right">
      <Panel>
        <p className="mb-2 font-display text-xs tracking-[0.3em]">// 02 · TOOLBOX</p>
        <h2 className="mb-5 font-display text-2xl md:text-3xl">The programs I run</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((g) => (
            <div key={g.title}>
              <h3 className="mb-2 font-display text-xs tracking-widest text-neon">{g.title}</h3>
              <ul className="space-y-1">
                {g.items.map((s) => (
                  <li key={s}>▸ {s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Panel>
    </Chapter>
  )
}