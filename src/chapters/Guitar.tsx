import { Chapter, Panel } from './Chapter'
import { profile } from '../data/profile'

export default function Guitar() {
  return (
    <Chapter id="guitar" scene={3} align="left">
      <Panel tag="04 · GUITAR" title="One chord at a time" accent="orange">
        <p>{profile.guitar}</p>
      </Panel>
    </Chapter>
  )
}