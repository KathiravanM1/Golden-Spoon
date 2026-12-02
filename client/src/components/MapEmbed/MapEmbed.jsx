import { siteConfig } from '../../data/siteConfig'
import { Reveal } from '../ui/Reveal'

export function MapEmbed() {
  const { map } = siteConfig

  return (
    <Reveal variant="zoom" className="block h-[375px] w-full overflow-hidden max-[767px]:h-[300px]">
      <iframe
        src={map.embedUrl}
        title="Golden Spoon location map"
        className="block h-full w-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </Reveal>
  )
}
