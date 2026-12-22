import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import CountryFlag from "@/components/CountryFlag";

export default function EYantraHero({
  title,
  image,
  season,
  result,
}: {
  title: string;
  image: string;
  season: string;
  result: string;
}) {
  return (
    <section id="hero" className="mt-8 md:mt-10">
      <div className="mx-auto w-full space-y-8">
        <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="gap-2 flex flex-col order-2 md:order-1 flex-1">
            <BlurFadeText
              className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
              text={title}
            />
            <BlurFade>
              <p className="text-amber-800 dark:text-amber-400 font-medium italic text-sm mt-3">
                Demonstrated at:
              </p>
              <div className="group flex items-start gap-4 w-full text-left mt-2">
                <img
                  src="/Logos/eYantra.svg"
                  alt=""
                  className="size-14 max-sm:size-16 md:size-16 p-1 border rounded-xl shadow ring-2 ring-border overflow-hidden object-contain flex-none bg-muted"
                />
                <div className="flex-1 min-w-0 gap-1 flex flex-col justify-center">
                  <div className="font-semibold text-base md:text-lg leading-none">
                    e-Yantra Robotics Competition
                  </div>
                  <div className="font-sans text-sm font-medium text-foreground flex items-center gap-1.5">
                    IIT Bombay, India
                    <CountryFlag country="IN" compact />
                  </div>
                  <div className="font-sans text-sm italic text-muted-foreground mt-1">
                    {season} Season <span className="block sm:inline">({result})</span>
                  </div>
                </div>
              </div>
            </BlurFade>
          </div>
          <BlurFade className="order-1 md:order-2 shrink-0">
            <div className="size-28 md:size-36 border rounded-full shadow-lg ring-4 ring-muted flex items-center justify-center overflow-hidden">
              <img alt={title + " Profile"} src={image} className="w-full h-full object-cover" />
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
