import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import ImagingVideoPlayer from "@/components/imaging/ImagingVideoPlayer";
import ScanMotif from "@/components/imaging/ScanMotif";
import { IMAGING_PATH, IMAGING_REFERRAL_EMAIL, IMAGING_REFERRAL_FAX, SITE_ORIGIN, imagingPages, type ImagingPageContent } from "@/lib/imaging-content";
import type { SiteSettings } from "@/lib/types";

function Arrow({ className = "" }: { className?: string }) {
  return <svg className={`h-5 w-5 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg>;
}

function DetailCards({ details, headingLevel: Heading, links = [], className = "" }: { details: ImagingPageContent["details"]; headingLevel: "h3" | "h4"; links?: ImagingPageContent["detailLinks"]; className?: string }) {
  const linkByCard = new Map(links.map((link) => [details.findIndex((detail) => detail.title.toLowerCase().includes(link.match)), link]));
  return (
    <div className={`grid gap-5 md:grid-cols-2 ${className}`}>
      {details.map((detail, index) => {
        const link = linkByCard.get(index);
        return <article key={detail.title} className="border border-navy/10 bg-warm-white p-6 md:p-8 md:last:odd:col-span-2">
          <span className="mb-5 block text-xs font-sans font-medium tracking-widest text-[#276c73]">{String(index + 1).padStart(2, "0")}</span>
          <Heading className="mb-4 text-2xl text-navy">{detail.title}</Heading>
          <p className="text-base leading-relaxed text-text-muted">{detail.body}</p>
          {link && <Link href={link.href} className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-medium text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy">{link.label}<Arrow className="shrink-0" /></Link>}
        </article>;
      })}
    </div>
  );
}

export default function ImagingServicePage({ content, siteSettings }: { content: ImagingPageContent; siteSettings: SiteSettings | null }) {
  const examGroups = content.examGroups ?? [];
  const related = imagingPages[content.relatedKey];
  const parent = content.parentKey ? imagingPages[content.parentKey] : undefined;
  const glance = content.glance ?? [];
  const uses = content.uses ?? [];
  const showExamNav = !content.highlight && examGroups.length > 0;
  const prepGroups = content.prepGroups ?? [];
  const isFlyer = content.posterKind !== "photo";
  const phone = siteSettings?.phone || "(561) 847-3797";
  const address = siteSettings?.address || "431 University Blvd.\nJupiter, FL 33458";
  const referralEmail = siteSettings?.imagingReferralEmail?.trim() || IMAGING_REFERRAL_EMAIL;
  const referralFax = siteSettings?.imagingReferralFax?.trim() || IMAGING_REFERRAL_FAX;
  const phoneHref = `tel:${phone.replace(/\D/g, "")}`;
  const url = `${SITE_ORIGIN}${IMAGING_PATH}/${content.key}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "MedicalWebPage", "@id": `${url}#webpage`, url, name: content.seoTitle, description: content.seoDescription, inLanguage: "en-US", about: { "@type": "MedicalProcedure", name: content.title }, publisher: { "@type": "MedicalClinic", name: "Florida Theranostics", url: SITE_ORIGIN, telephone: phone, address } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
        { "@type": "ListItem", position: 2, name: "Advanced Imaging", item: `${SITE_ORIGIN}${IMAGING_PATH}` },
        ...(parent ? [{ "@type": "ListItem", position: 3, name: parent.shortTitle, item: `${SITE_ORIGIN}${IMAGING_PATH}/${parent.key}` }] : []),
        { "@type": "ListItem", position: parent ? 4 : 3, name: content.title, item: url },
      ] },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="relative overflow-hidden border-b border-navy/10 bg-[#edf3f3]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(34,112,128,0.13),transparent_65%)]" aria-hidden="true" />
        <Container className="relative py-7 md:py-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-sans text-text-muted">
            <Link href="/" className="hover:text-navy hover:underline">Home</Link><span aria-hidden="true">/</span>
            <Link href={IMAGING_PATH} className="hover:text-navy hover:underline">Advanced Imaging</Link><span aria-hidden="true">/</span>
            {parent && <><Link href={`${IMAGING_PATH}/${parent.key}`} className="hover:text-navy hover:underline">{parent.shortTitle}</Link><span aria-hidden="true">/</span></>}
            <span aria-current="page" className="text-navy">{content.shortTitle}</span>
          </nav>
          <div className="grid items-center gap-10 py-10 md:py-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
            <div className="max-w-2xl">
              <p className="mb-6 inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.16em] text-[#276c73]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#388c8d]" aria-hidden="true" />{content.eyebrow}
              </p>
              <h1 className="text-4xl font-serif lining-nums [text-wrap:balance] leading-[1.12] text-navy sm:text-5xl lg:text-6xl">{content.title}</h1>
              {!content.schedulingOpen && content.openingNote && <p className="mt-4 text-lg font-sans font-medium text-[#276c73] md:text-xl">{content.openingNote}</p>}
              <div className="my-7 h-px w-16 bg-[#388c8d]" aria-hidden="true" />
              <p className="max-w-xl text-base leading-relaxed text-text-muted md:text-lg">{content.intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {content.schedulingOpen
                  ? <Button href={content.referralHref}>Refer a Patient <Arrow className="ml-3" /></Button>
                  : <Button href={phoneHref}>Call About Availability <Arrow className="ml-3" /></Button>}
                {content.showCallToSchedule && <Button href={phoneHref} variant="secondary">Call to Schedule</Button>}
                <Button href="#physician-referrals" variant="secondary">Discuss a Case</Button>
              </div>
              <p className="mt-5 text-sm font-sans text-text-muted">Physician referrals & patient inquiries: <a href={phoneHref} className="whitespace-nowrap font-medium text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy">{phone}</a></p>
            </div>
            {(content.posterSrc || content.highlight || showExamNav || glance.length > 0) && <div className="space-y-8">
            {content.posterSrc && <figure className={`mx-auto w-full ${isFlyer ? "max-w-[390px] lg:max-w-[420px]" : "max-w-xl"}`}>
              <a href={content.posterFullSrc ?? content.posterSrc} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-sm border border-navy/10 bg-white p-2 shadow-[0_16px_50px_-20px_rgba(26,35,50,0.35)] focus:outline-none focus:ring-2 focus:ring-navy focus:ring-offset-4" aria-label={`View the full-size ${content.shortTitle} ${isFlyer ? `physician ${content.posterKind}` : "photo"} (opens in a new tab)`}>
                <Image src={content.posterSrc} alt={content.posterAlt ?? content.title} width={content.posterWidth} height={content.posterHeight} priority sizes={isFlyer ? "(max-width: 640px) 90vw, 420px" : "(max-width: 640px) 90vw, 576px"} className="h-auto w-full" />
                {isFlyer && <span className="flex items-center justify-between gap-3 px-3 py-3 text-xs font-sans text-navy">View the full-size physician {content.posterKind}<Arrow className="shrink-0 transition-transform group-hover:translate-x-1" /></span>}
              </a>
              {content.posterCaption && <figcaption className="mt-3 text-xs leading-relaxed text-text-muted">{content.posterCaption}</figcaption>}
            </figure>}
            {content.highlight && <aside aria-label={content.highlight.title} className="mx-auto w-full max-w-xl bg-navy p-7 text-warm-white shadow-[0_16px_50px_-20px_rgba(26,35,50,0.5)] sm:p-9">
              <p className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-[#9bd1cc]">{content.highlight.label}</p>
              <h2 className="mt-4 text-3xl leading-tight">{content.highlight.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-warm-white/85">{content.highlight.body}</p>
              <p className="mt-6 border-t border-warm-white/20 pt-6 text-base leading-relaxed text-warm-white/85">{content.highlight.explainer}</p>
              {examGroups.length > 0 && <a href="#exams" className="mt-6 inline-flex items-center gap-2 font-sans text-sm text-[#9bd1cc] underline-offset-4 hover:underline">See the {content.examsTitle}<Arrow className="rotate-90" /></a>}
            </aside>}
            {glance.length > 0 && <aside aria-labelledby="imaging-glance-title" className="mx-auto w-full max-w-xl border border-navy/10 bg-warm-white p-6 shadow-[0_16px_50px_-20px_rgba(26,35,50,0.35)] sm:p-8">
              <h2 id="imaging-glance-title" className="mb-5 font-serif text-2xl text-navy">{content.glanceTitle}</h2>
              <dl className="font-sans text-sm">
                {glance.map((item) => <div key={item.label} className="grid gap-1 border-t border-navy/10 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <dt className="font-medium text-[#276c73]">{item.label}</dt>
                  <dd className="leading-relaxed text-navy">{item.value}</dd>
                </div>)}
              </dl>
            </aside>}
            {showExamNav && <nav aria-label="Exam areas" className="mx-auto w-full max-w-md border border-navy/10 bg-warm-white p-6 shadow-[0_16px_50px_-20px_rgba(26,35,50,0.35)] sm:p-8">
              <div className="mb-5 flex items-center gap-4">
                <ScanMotif className="h-14 w-14 shrink-0" />
                <p className="font-serif text-2xl text-navy">{content.examsTitle}</p>
              </div>
              <ul>
                {examGroups.map((group, index) => <li key={group.title} className="border-t border-navy/10">
                  <a href={`#exams-${index + 1}`} className="group flex items-center justify-between gap-4 py-4 font-sans text-sm text-navy hover:text-[#276c73] focus:outline-none focus:ring-2 focus:ring-navy">{group.title}<Arrow className="shrink-0 transition-transform group-hover:translate-x-1" /></a>
                </li>)}
              </ul>
            </nav>}
            </div>}
          </div>
        </Container>
      </section>

      {content.video && <section className="bg-navy py-14 text-warm-white md:py-20" aria-labelledby="imaging-video-title">
        <Container>
          <h2 id="imaging-video-title" className="mb-8 text-center text-3xl md:mb-10 md:text-4xl">{content.video.title}</h2>
          <div className="mx-auto max-w-5xl"><ImagingVideoPlayer video={content.video} /></div>
        </Container>
      </section>}

      <section className="bg-warm-white py-14 md:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-[0.38fr_0.62fr] md:gap-16">
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#276c73]">{content.leadLabel}</p>
            <div className="max-w-3xl">
              <h2 className="mb-6 text-3xl font-serif text-navy md:text-4xl">{content.leadTitle}</h2>
              <p className="text-base leading-loose text-text-muted md:text-lg">{content.leadBody}</p>
              {content.mriComparison && content.petComparison && <div className="mt-8 grid gap-5 border-t border-navy/15 pt-6 sm:grid-cols-2">
                <div><h3 className="mb-2 text-xl text-navy">MRI</h3><p className="text-sm leading-relaxed text-text-muted">{content.mriComparison}</p></div>
                <div><h3 className="mb-2 text-xl text-navy">FET PET</h3><p className="text-sm leading-relaxed text-text-muted">{content.petComparison}</p></div>
              </div>}
            </div>
          </div>
        </Container>
      </section>

      {examGroups.length > 0 && <section id="exams" className="scroll-mt-24 border-t border-navy/10 bg-white py-14 md:py-20" aria-labelledby="imaging-exams-title">
        <Container>
          <div className="mb-10 max-w-3xl">
            <h2 id="imaging-exams-title" className="mb-4 text-3xl text-navy md:text-4xl">{content.examsTitle}</h2>
            <p className="text-base leading-relaxed text-text-muted md:text-lg">{content.examsIntro}</p>
            {!content.schedulingOpen && content.availabilityNote && <p className="mt-5 border-l-2 border-[#388c8d] pl-4 font-sans text-base font-medium text-navy">{content.availabilityNote}</p>}
          </div>
          <div className="-mb-12 md:columns-2 md:gap-16">
            {examGroups.map((group, index) => <div key={group.title} id={`exams-${index + 1}`} className="mb-12 scroll-mt-32 break-inside-avoid">
              <h3 className="border-b border-[#388c8d] pb-3 text-2xl text-navy">{group.title}</h3>
              {group.note && <p className="border-b border-navy/10 py-3.5 font-sans text-sm text-text-muted">{group.note}</p>}
              <ul>
                {group.exams.map((exam) => <li key={exam.name} className="border-b border-navy/10 py-3.5 font-sans">
                  <span className="flex items-start justify-between gap-4 text-base text-navy">
                    {exam.href ? <Link href={exam.href} className="group inline-flex items-center gap-2 underline decoration-navy/30 underline-offset-4 hover:decoration-navy focus:outline-none focus:ring-2 focus:ring-navy">{exam.name}<Arrow className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" /></Link> : exam.name}
                    {exam.tag && <span className="mt-0.5 shrink-0 rounded-sm bg-[#edf3f3] px-2 py-0.5 text-xs font-medium text-[#276c73]">{exam.tag}</span>}
                  </span>
                  {exam.note && <span className="mt-0.5 block text-sm text-text-muted">{exam.note}</span>}
                </li>)}
              </ul>
            </div>)}
          </div>
        </Container>
      </section>}

      {uses.length > 0 && <section className="border-t border-navy/10 bg-white py-14 md:py-20" aria-labelledby="imaging-uses-title">
        <Container>
          <div className="mb-10 max-w-3xl">
            <h2 id="imaging-uses-title" className="mb-4 text-3xl text-navy md:text-4xl">{content.usesTitle}</h2>
            <p className="text-base leading-relaxed text-text-muted md:text-lg">{content.usesIntro}</p>
          </div>
          <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
            {uses.map((use) => <article key={use.title} className="border-t border-[#388c8d] pt-5">
              <h3 className="mb-3 text-2xl text-navy">{use.title}</h3>
              <p className="text-base leading-relaxed text-text-muted">{use.body}</p>
              {use.href && use.linkLabel && <Link href={use.href} className="mt-4 inline-flex items-center gap-2 font-sans text-sm font-medium text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy">{use.linkLabel}<Arrow className="shrink-0" /></Link>}
            </article>)}
          </div>
        </Container>
      </section>}

      <section className="border-y border-navy/10 bg-[#edf3f3] py-14 md:py-20" aria-labelledby="imaging-details-title">
        <Container>
          <div className="mb-10 max-w-3xl">
            <h2 id="imaging-details-title" className="mb-4 text-3xl text-navy md:text-4xl">{content.detailsTitle}</h2>
            <p className="text-base leading-relaxed text-text-muted md:text-lg">{content.detailsIntro}</p>
          </div>
          {prepGroups.map((group, index) => <div key={group.title} id={`prep-${index + 1}`} className="mb-12 scroll-mt-32">
            <h3 className="mb-5 border-b border-[#388c8d] pb-3 text-2xl text-navy md:text-3xl">{group.title}</h3>
            {group.body && <p className="max-w-3xl text-base leading-relaxed text-text-muted md:text-lg">{group.body}</p>}
            {group.items && group.items.length > 0 && <DetailCards details={group.items} headingLevel="h4" className={group.body ? "mt-6" : ""} />}
          </div>)}
          {prepGroups.length > 0 && content.detailsGroupTitle && <h3 className="mb-5 border-b border-[#388c8d] pb-3 text-2xl text-navy md:text-3xl">{content.detailsGroupTitle}</h3>}
          <DetailCards details={content.details} headingLevel={prepGroups.length > 0 ? "h4" : "h3"} links={content.detailLinks} />
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-text-muted">{content.clinicalNote}</p>
        </Container>
      </section>

      <section id="physician-referrals" className="scroll-mt-32 bg-navy py-14 text-warm-white md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div>
              <p className="mb-4 text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#9bd1cc]">{content.referralLabel}</p>
              <h2 className="mb-5 text-3xl md:text-4xl">{content.referralTitle}</h2>
              <p className="max-w-xl text-base leading-relaxed text-warm-white/80">{content.referralIntro}</p>
              <Button href={content.schedulingOpen ? content.referralHref : phoneHref} className="mt-8 !bg-warm-white !text-navy hover:!bg-white">{content.schedulingOpen ? "Start a Physician Referral" : "Call About Availability"} <Arrow className="ml-3" /></Button>
            </div>
            <address className="border-t border-warm-white/20 pt-7 font-sans not-italic lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="mb-4 text-lg font-medium">Florida Theranostics</p>
              <a href={phoneHref} className="block text-2xl font-medium text-white hover:text-[#9bd1cc]">{phone}</a>
              <p className="mt-4 text-sm text-warm-white/80">Fax: <a href={`fax:${referralFax.replace(/[^+\d]/g, "")}`} className="hover:text-white">{referralFax}</a></p>
              <a href={`mailto:${referralEmail}`} className="mt-2 inline-block break-all text-sm text-[#9bd1cc] underline underline-offset-4 hover:text-white">{referralEmail}</a>
              <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-warm-white/80">{address}</p>
              <Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm text-[#9bd1cc] hover:text-white">Contact our team <Arrow /></Link>
            </address>
          </div>
        </Container>
      </section>

      <section className="bg-warm-white py-9">
        <Container className="flex flex-col justify-between gap-4 sm:flex-row sm:flex-wrap">
          <Link href={parent ? `${IMAGING_PATH}/${parent.key}` : IMAGING_PATH} className="inline-flex items-center gap-2 text-sm font-sans text-navy hover:underline"><Arrow className="rotate-180" />{parent ? `See all ${parent.shortTitle} exams` : "Explore all Advanced Imaging services"}</Link>
          <Link href={`${IMAGING_PATH}/${related.key}`} className="inline-flex items-center gap-2 text-sm font-sans text-navy hover:underline">{related.title}<Arrow /></Link>
        </Container>
      </section>
    </>
  );
}
