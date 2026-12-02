import { TwoLineHeading } from '../ui/TwoLineHeading'
import { LinkButton } from '../ui/LinkButton'
import { LazyImage } from '../ui/LazyImage'
import { Reveal } from '../ui/Reveal'
import { useSiteContent } from '../../context/SiteContentContext'

export function Story() {
  const { story } = useSiteContent()
  const photoVariants = ['left', 'right']

  return (
    <section id="story" className="scroll-mt-[75px] bg-white py-[90px]" aria-labelledby="story-heading">
      <div className="mx-auto flex max-w-[1480px] items-start gap-12 px-8 max-[1024px]:flex-col max-[1024px]:items-center">

        <div className="flex flex-[0_0_710px] max-w-[710px] flex-col items-center text-center max-[1280px]:flex-[0_0_500px] max-[1280px]:max-w-[500px] max-[1024px]:flex-none max-[1024px]:w-full max-[1024px]:max-w-[690px]">
          <Reveal variant="up">
            <TwoLineHeading script={story.script} bold={story.bold} />
          </Reveal>
          <Reveal variant="up" delay={200}>
            <p className="my-5 mb-7 max-w-[690px] font-body text-lg font-light leading-[35px] tracking-[0.01em] text-black max-[480px]:text-base max-[480px]:leading-[1.9]">{story.paragraph}</p>
          </Reveal>
          <Reveal variant="up" delay={350}>
            <LinkButton href="/about-us">{story.cta}</LinkButton>
          </Reveal>
        </div>

        <div className="grid flex-1 grid-cols-2 items-start gap-[42px] max-[1024px]:w-full max-[1024px]:justify-center max-[480px]:grid-cols-1 max-[480px]:justify-items-center max-[480px]:gap-6">
          {story.images.map((image, index) => (
            <Reveal
              key={`${image.src}-${index}`}
              variant={photoVariants[index % photoVariants.length]}
              delay={index * 150}
              className="group w-full max-w-[333px] overflow-hidden max-[1280px]:max-w-[260px] max-[480px]:max-w-[333px]"
            >
              <LazyImage
                src={image.src}
                alt={image.alt}
                width={333}
                height={500}
                className="aspect-[2/3] w-full"
                imageClassName="transition-transform duration-[600ms] group-hover:scale-[1.04]"
              />
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}
