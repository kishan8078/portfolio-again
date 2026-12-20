import { Chapter, Panel } from './Chapter'
import { profile } from '../data/profile'

export default function Beats() {
  const sc = profile.soundcloud
  return (
    <Chapter id="beats" scene={4} align="right">
      <Panel tag="05 · BEATS" title="The studio" accent="pink">
        <p className="mb-4">{profile.beats}</p>
        {sc ? (
          <iframe
            title="SoundCloud"
            className="h-40 w-full rounded-lg"
            allow="autoplay"
            src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(sc)}&color=%23ff3d81&visual=false`}
          />
        ) : (
          <p className="text-pink-300">Tracks on SoundCloud coming up…</p>
        )}
      </Panel>
    </Chapter>
  )
}