import { Chapter, Panel } from './Chapter'
import { profile } from '../data/profile'

export default function Origin() {
  return (
    <Chapter id="origin" scene={0} align="left">
      <Panel tag="01 · ORIGIN" title="Where it began" accent="amber">
        <p>{profile.origin}</p>
      </Panel>
    </Chapter>
  )
}