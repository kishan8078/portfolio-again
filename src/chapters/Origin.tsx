import { Chapter, Panel } from './Chapter'

export default function Origin() {
  return (
    <Chapter id="origin" align="left">
      <Panel>
        <p className="mb-2 font-display text-xs tracking-[0.3em]">// 01 · ORIGIN</p>
        <h2 className="mb-4 font-display text-2xl md:text-3xl">Where it began</h2>
        <p>
          [Write your story here: what pulled you into code, your first project, the moment it clicked.
          Keep it to 3 to 4 sentences. Short and personal beats long and polished.]
        </p>
      </Panel>
    </Chapter>
  )
}