import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { MASHRIC } from "@/static/home/10-mashric";
import CheckCircleIcon from "@/assets/icons/check-circle.svg";
import ArrowUpRightIcon from "@/assets/icons/arrow-up-right.svg";
import { SectionHeader } from "@/components/home/SectionHeader";
import { Card } from "@/components/home/Card";

// The middle phone sits higher and in front of the two side phones.
const screenClasses = [
  "hidden sm:block w-36 md:w-40 translate-y-8 -rotate-6 -mr-6 opacity-80",
  "w-48 md:w-52 z-10",
  "hidden sm:block w-36 md:w-40 translate-y-8 rotate-6 -ml-6 opacity-80",
];

export const MashricSection = () => {
  return (
    <section className="pb-16 lg:py-24" id="mashric">
      <div className="container">
        <SectionHeader {...MASHRIC.sectionHeader} />

        <Card className="mt-10 md:mt-20 px-8 py-8 md:py-12 md:px-10 lg:py-16 lg:px-20">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div>
              <div className="flex items-center gap-4">
                <Image
                  src={MASHRIC.appIcon}
                  alt="Mashric app icon"
                  className="size-14 rounded-2xl"
                />
                <div className="bg-gradient-to-r from-emerald-300 to-sky-400 inline-flex flex-wrap gap-x-2 font-bold uppercase tracking-widest text-sm text-transparent bg-clip-text">
                  <span>{MASHRIC.company}</span>
                  <span>&bull;</span>
                  <span>{MASHRIC.year}</span>
                </div>
              </div>
              <h3 className="font-serif text-2xl mt-4 md:text-4xl md:mt-6">
                {MASHRIC.title}
              </h3>
              <p className="text-sm text-white/60 mt-4 md:text-base">
                {MASHRIC.summary}
              </p>
              <hr className="border-t-2 border-white/5 mt-4 md:mt-5" />
              <ul className="flex flex-col gap-4 mt-4 md:mt-5">
                {MASHRIC.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm text-white/50 md:text-base"
                  >
                    <span className="w-6 flex justify-center items-center mt-1">
                      <CheckCircleIcon className="w-5 h-5 shrink-0" />
                    </span>
                    <span className="flex-1">{highlight}</span>
                  </li>
                ))}
              </ul>
              <ul className="flex flex-wrap gap-2 mt-6">
                {MASHRIC.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="text-xs md:text-sm text-white/70 border border-white/15 rounded-full px-3 py-1"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col md:flex-row gap-3 mt-8">
                {MASHRIC.links.map((link) => (
                  <a
                    key={link.title}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={twMerge(
                      "h-12 px-5 rounded-xl font-semibold whitespace-nowrap inline-flex items-center justify-center gap-2",
                      link.primary
                        ? "bg-white text-gray-950"
                        : "border border-white/15 text-white"
                    )}
                  >
                    <span>{link.title}</span>
                    <ArrowUpRightIcon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex justify-center items-start mt-12 pb-8 lg:mt-0">
              {MASHRIC.screens.map((screen, index) => (
                <Image
                  key={screen.alt}
                  src={screen.image}
                  alt={screen.alt}
                  sizes="(min-width: 768px) 208px, 192px"
                  className={twMerge(
                    "h-auto rounded-3xl border-4 border-gray-950 shadow-2xl shadow-black/50",
                    screenClasses[index]
                  )}
                />
              ))}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
