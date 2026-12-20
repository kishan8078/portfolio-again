import { Chapter, Panel } from './Chapter'
import { profile } from '../data/profile'

export default function Contact() {
  const links = [
    profile.email && { label: 'Email', href: `mailto:${profile.email}` },
    profile.github && { label: 'GitHub', href: profile.github },
    profile.linkedin && { label: 'LinkedIn', href: profile.linkedin },
    profile.soundcloud && { label: 'SoundCloud', href: profile.soundcloud },
  ].filter(Boolean) as { label: string; href: string }[]

  return (
    <Chapter id="contact" scene={5} align="left">
      <Panel tag="06 · CONTACT" title="Let's build something" accent="amber">
        <p className="mb-5">One island, both halves: code and music. Say hello.</p>
        <div className="flex flex-wrap gap-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-amber-300/60 px-5 py-2 font-medium text-amber-200 transition hover:bg-amber-300 hover:text-slate-950"
            >
              {l.label}
            </a>
          ))}
        </div>
      </Panel>
    </Chapter>
  )
}