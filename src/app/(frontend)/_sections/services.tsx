import { Plus } from "lucide-react";
import Link from "next/link";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import SanityImage from "@/components/ui/sanity-image";
import TagTitle from "@/components/ui/tag-title";
import type { StegaAware } from "@/lib/sanity-stega";
import { hasSanityImage } from "@/sanity/lib/image";
import {
  getSanityRequestState,
  PUBLISHED_SANITY_FETCH_OPTIONS,
  renderSanityCacheBoundary,
  type SanityFetchOptions,
  sanityFetch,
} from "@/sanity/lib/live";
import { SERVICES_QUERY } from "@/sanity/lib/queries";
import type { SERVICES_QUERY_RESULT } from "@/sanity/types";

interface ServiceCardProps {
  name: string;
  mainImage: SERVICES_QUERY_RESULT[number]["mainImage"];
  shortDescription: string;
  slug: string;
}

function ServiceCard({
  name,
  mainImage,
  shortDescription,
  slug,
}: ServiceCardProps) {
  const titleId = `service-${slug}-title`;

  return (
    <div className="relative flex aspect-3/2 w-full items-end gap-5 rounded bg-stone-800 p-7.5">
      <div className="absolute inset-0 z-1 h-full w-full bg-stone-950/20" />
      <SanityImage
        alt={name}
        className="z-0 h-full w-full rounded object-cover object-center"
        fill
        quality={75}
        sizes="(min-width: 768px) 50vw, 100vw"
        source={mainImage}
      />

      <div className="z-10 flex w-full items-baseline gap-5">
        <Dialog>
          <DialogTrigger
            aria-labelledby={titleId}
            className="absolute inset-0 z-20 cursor-pointer rounded outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          />
          <div className="pointer-events-none flex h-fit w-full justify-between gap-5 md:items-center">
            <h3 className="text-lg" id={titleId}>
              {name}
            </h3>
            <span
              aria-hidden="true"
              className={buttonVariants({ size: "icon", variant: "outline" })}
            >
              <Plus />
            </span>
          </div>
          <DialogContent className="container-article p-0!">
            <div className="space-y-1.5">
              <DialogHeader>
                <div className="space-y-10">
                  <AspectRatio ratio={3 / 2}>
                    <div className="absolute right-0 bottom-0 left-0 z-1 h-[45%] w-full bg-linear-to-t from-stone-950 to-transparent" />
                    <SanityImage
                      alt={name}
                      className="h-full w-full rounded object-cover object-center"
                      fill
                      quality={75}
                      sizes="(min-width: 864px) 864px, 100vw"
                      source={mainImage}
                    />
                  </AspectRatio>
                  <DialogTitle className="px-5 text-left font-light text-2xl text-stone-50 md:px-10 md:text-3xl">
                    {name}
                  </DialogTitle>
                </div>
              </DialogHeader>
              <div className="px-5 text-stone-400 text-xl md:px-10">
                {shortDescription}
              </div>
            </div>

            <div className="p-5 pb-10 md:p-10">
              <Link className={buttonVariants()} href={`/services/${slug}`}>
                Discover more
              </Link>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

function ServicesContent({
  services,
}: {
  services: StegaAware<SERVICES_QUERY_RESULT> | null;
}) {
  return (
    <div className="container-site flex flex-col items-start justify-center gap-10">
      <hgroup className="flex w-full flex-col gap-1.5">
        <TagTitle tag="Services" title="Soil-based solutions" />
        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
          <p className="col-span-2 text-balance text-stone-400 text-xl">
            We pioneer ecological restoration providing full-service design and
            consultancy, helping public and private clients realize complex,
            innovative projects. Our research-driven approach allows us to
            deliver transformative solutions at any scale.
          </p>
          <Link
            className={buttonVariants({
              className: "w-fit md:justify-self-end",
            })}
            href="/contacts"
          >
            Book a discovery call
          </Link>
        </div>
      </hgroup>

      <div className="grid w-full gap-5 md:grid-cols-2">
        {services
          ?.filter(
            (
              service
            ): service is StegaAware<SERVICES_QUERY_RESULT>[number] & {
              name: string;
              slug: { current: string };
              mainImage: NonNullable<
                SERVICES_QUERY_RESULT[number]["mainImage"]
              >;
            } =>
              Boolean(
                service.name &&
                  service.slug?.current &&
                  hasSanityImage(service.mainImage)
              )
          )
          .map((service) => (
            <ServiceCard
              key={service._id}
              mainImage={service.mainImage}
              name={service.name}
              shortDescription={service.shortDescription || ""}
              slug={service.slug.current}
            />
          ))}
      </div>
    </div>
  );
}

async function CachedServices({ perspective, stega }: SanityFetchOptions) {
  "use cache";

  const { data: services } = await sanityFetch({
    query: SERVICES_QUERY,
    perspective,
    stega,
  });

  return <ServicesContent services={services} />;
}

async function DynamicServices() {
  const { fetchOptions } = await getSanityRequestState();
  return <CachedServices {...fetchOptions} />;
}

export default function Services() {
  return renderSanityCacheBoundary({
    draft: <DynamicServices />,
    fallback: <ServicesContent services={null} />,
    published: <CachedServices {...PUBLISHED_SANITY_FETCH_OPTIONS} />,
  });
}
