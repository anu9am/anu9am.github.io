import CountryFlag from "@/components/CountryFlag";
import SectionBadge from "@/components/SectionBadge";
import PhotoGallery from "@/components/PhotoGallery";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";

export default function eYantraInternshipPage() {
  const photos = [
    { src: "/Photos/eYantra/Photo_1.png", alt: "Measuring the distance between two ArUco markers on camera" },
    { src: "/Photos/eYantra/Photo_2.png", alt: "Two-wheeled robot on a branching line track in the lab" },
    { src: "/Photos/eYantra/Photo_3.png", alt: "Anupam at the entrance to IIT Bombay" },
  ];

  return (
    <div className="min-h-dvh flex flex-col gap-8 relative">

      <div aria-hidden="true" className="detail-watermark" data-text="INTERNSHIP">INTERNSHIP</div>
      
      {/* 1. HERO SECTION */}
      <section id="hero" className="mt-8 md:mt-10">
        <div className="mx-auto w-full space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <BlurFadeText
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                text="e-Yantra Lab"
              />
              <BlurFade>
                <p className="text-xl font-bold mt-2 flex items-center gap-2">
                  IIT Bombay, India
                  <CountryFlag country="IN" />
                </p>
                <p className="text-lg font-medium text-muted-foreground italic mt-1">
                  May 2025 - Jul 2025
                </p>
              </BlurFade>
            </div>
            <BlurFade className="order-1 md:order-2 shrink-0">
              <div className="size-24 max-sm:size-28 md:size-32 border rounded-full shadow-lg ring-4 ring-muted flex items-center justify-center overflow-hidden">
                <img 
                  alt=""
                  src="/Logos/IIT_Bombay.svg" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* 2. ABOUT THE INTERNSHIP */}
      <section id="about">
        <SectionBadge label="About the Internship" />
        <BlurFade>
          <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
            <p>
              Conducted a Research Internship at the e-Yantra Lab, IIT Bombay under Prof. Kavi Arya, focusing on autonomous navigation for a two-wheeled self-balancing robot. My work involved developing vision-based and line-based navigation techniques while the robot maintained dynamic balance using LQR and PID control.
            </p>
          </div>
        </BlurFade>
      </section>

      {/* 3. THE PROJECT */}
      <section id="project">
        <SectionBadge label="The Project" />
        <div className="flex flex-col gap-6">
          
          {/* Vision Navigation Text */}
          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <h3 className="text-foreground font-semibold mb-2">Vision-Based Navigation</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Developed an autonomous navigation system using computer vision and ArUco marker detection.</li>
                <li>Implemented camera calibration, robot localization, and real-time path planning using an overhead camera.</li>
                <li>Enabled accurate navigation in controlled environments without requiring onboard cameras or complex sensors.</li>
              </ul>
            </div>
          </BlurFade>

          {/* Vision Navigation Video */}
          <BlurFade>
            <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <video src="/Photos/eYantra/Vision_Demo.mp4" aria-label="Self-balancing robot following a route with ArUco vision guidance" controls muted playsInline
                className="w-full h-auto object-cover" 
              />
            </div>
          </BlurFade>

          {/* Line Navigation Text */}
          <BlurFade>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <h3 className="text-foreground font-semibold mt-4 mb-2">Line-Based Navigation</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Implemented autonomous path following while maintaining dynamic balance.</li>
                <li>Developed white/black line following using a 3-channel optical sensor array.</li>
                <li>Designed a 5-channel analog Hall effect sensor array for magnetic track following, providing a reliable alternative to optical tracking under varying ambient lighting conditions.</li>
              </ul>
            </div>
          </BlurFade>

          {/* Line Navigation Videos (Side-by-Side) */}
          <BlurFade>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
                <video src="/Photos/eYantra/Line_Demo1.mp4" aria-label="Self-balancing robot tracking a line, first run" controls muted playsInline
                  className="w-full h-auto object-cover" 
                />
              </div>
              <div className="w-full rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
                <video src="/Photos/eYantra/Line_Demo2.mp4" aria-label="Self-balancing robot tracking a line, second run" controls muted playsInline
                  className="w-full h-auto object-cover" 
                />
              </div>
            </div>
          </BlurFade>

          {/* Robot Platform Callout */}
          <BlurFade>
            <div className="bg-muted/50 border border-border rounded-lg p-4 mt-2">
              <p className="text-sm font-medium text-foreground">
                <strong className="text-primary">Robot Platform:</strong> Both navigation systems were developed on the same two-wheeled self-balancing robot, with balance control handled independently using LQR and PID controller.
              </p>
            </div>
          </BlurFade>

        </div>
      </section>
      
      {/* 4. PHOTOS */}
      <section id="photos">
        <SectionBadge label="Photos" />
        <PhotoGallery photos={photos} layout="photos" />
      </section>

      {/* TECH STACK SECTION */}
      <section id="tech-stack">
        <SectionBadge label="Tech Stack" />
        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          {[
            { name: "OpenCV", icon: "/Icons/opencv.png" },
            { name: "Python", icon: "/Icons/python.png" },
            { name: "C++", icon: "/Icons/cpp.png" },
            { name: "PID & LQR Control", icon: "/Icons/control.png" },
            { name: "Sensor Fusion", icon: "/Icons/sensor.png" },
          ].map((tech) => (
            <BlurFade key={tech.name}>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 hover:bg-muted transition-colors border border-border rounded-lg text-sm font-medium text-foreground">
                <img 
                  src={tech.icon} 
                  alt=""
                  className="size-5 object-contain" 
                />
                <span>{tech.name}</span>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* 5. CERTIFICATE (2 PAGES) */}
      <section id="certificate">
        <SectionBadge label="Certificate" />
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <BlurFade>
            <div className="w-full max-w-[400px] rounded-xl overflow-hidden border shadow-sm ring-2 ring-border bg-muted">
              <img 
                src="/Photos/eYantra/Certificate_Page1.png" 
                alt="e-Yantra Certificate Page 1" 
                className="w-full h-auto object-contain" 
              />
            </div>
          </BlurFade>
        </div>
      </section>

      {/* 6. REFERENCE */}
      <section id="reference">
        <SectionBadge label="Reference" />
        <div className="flex flex-col gap-2">
          
          {/* Single Reference: Prof. Kavi Arya */}
          <BlurFade>
            <div className="flex items-start md:items-center gap-4 w-full text-left py-4">
              <img
                src="/Photos/eYantra/Prof_Kavi_Arya.png"
                alt=""
                className="size-16 md:size-20 p-1 border rounded-xl shadow ring-4 ring-border overflow-hidden object-contain flex-none bg-muted"
              />
              <div className="flex-1 min-w-0 gap-1 flex flex-col">
                <div className="font-semibold text-lg leading-none">
                  Prof. Kavi Arya
                </div>
                <div className="font-sans text-sm font-medium text-foreground">
                  Professor (Rtd.), IIT Bombay
                </div>
                <a href="mailto:kavi@cse.iitb.ac.in" className="font-sans text-sm italic text-primary hover:underline mt-1 break-all w-fit">
                  kavi@cse.iitb.ac.in
                </a>
              </div>
            </div>
          </BlurFade>

        </div>
      </section>

    </div>
  );
}
