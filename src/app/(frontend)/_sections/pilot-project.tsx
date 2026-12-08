import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { buttonVariants } from "@/components/ui/button-variants";
import TagTitle from "@/components/ui/tag-title";

const pilotProjectImage =
  "https://cdn.sanity.io/images/wj2okvbq/production/bf5359dbaaabe2a723a66fd982db42a7196a52af-2400x1600.webp";

export default function PilotProject() {
  return (
    <div className="container-site flex h-full flex-col items-start justify-center gap-5 md:flex-row">
      <div className="relative h-full w-full rounded md:w-1/2">
        <AspectRatio ratio={5 / 4}>
          <Image
            alt="Aerial view of the disused brick gasworks buildings and chimney of Bovisa, surrounded by the spontaneous forest that grew around them"
            className="h-full w-full rounded object-cover object-center"
            fill
            quality={75}
            sizes="(min-width: 768px) 50vw, 100vw"
            src={pilotProjectImage}
          />
        </AspectRatio>
      </div>

      <div className="h-full w-full space-y-8 md:w-1/2">
        <div className="space-y-1.5">
          <TagTitle tag="Our pilot project" title="Osservatorio La Goccia" />
          <p className="text-balance text-lg text-stone-400">
            Osservatorio La Goccia is an open-air laboratory testing
            bioremediation methods at the former Bovisa gasworks. Its aim is to
            restore contaminated soil while protecting the biodiversity and
            ecosystem services of the forest that grew there after the site
            closed.
          </p>
        </div>
        <Link
          className={buttonVariants()}
          href="https://osservatorio-goccia.org/"
          rel="noopener"
          target="_blank"
        >
          Explore the pilot project
        </Link>
      </div>
    </div>
  );
}
