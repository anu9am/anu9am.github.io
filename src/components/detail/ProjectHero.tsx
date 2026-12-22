import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";

export default function ProjectHero({
  title,
  image,
  alt,
}: {
  title: string;
  image: string;
  alt: string;
}) {
  return (
    <section id="hero" className="mt-8 md:mt-10">
      <div className="mx-auto w-full space-y-8">
        <div className="gap-4 flex flex-col items-start">
          <BlurFade>
            <div className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted flex items-center justify-center overflow-hidden">
              <img alt={alt} src={image} className="w-full h-full object-cover" />
            </div>
          </BlurFade>
          <div className="gap-2 flex flex-col">
            <BlurFadeText
              className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
              text={title}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
