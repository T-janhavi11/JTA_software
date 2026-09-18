import { COOKIE_POLICY } from "@/lib/constants";
import CookieSettingsLink from "./CookieSettingsLink";

export default function CookiePolicyPage() {
  return (
    <main className="flex-1">
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="mx-auto max-w-3xl px-5 md:px-8 flex flex-col gap-6">
          <div className="flex flex-col gap-5">
            <span className="heading-accent" aria-hidden="true" />
            <span className="mono-label section-num">{COOKIE_POLICY.eyebrow}</span>
            <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-extrabold leading-[1.08] text-ink">
              {COOKIE_POLICY.title}
            </h1>
            <p className="text-base md:text-lg font-light text-ink/70 leading-relaxed">{COOKIE_POLICY.intro}</p>
          </div>
        </div>
      </section>

      <section className="relative py-16 md:py-24 border-t border-emerald/10">
        <div className="mx-auto max-w-3xl px-5 md:px-8 flex flex-col gap-10">
          {COOKIE_POLICY.categories.map((category) => (
            <article key={category.key} className="flex flex-col gap-3 border-t border-emerald/12 pt-6">
              <h2 className="text-xl font-extrabold text-ink">{category.title}</h2>
              <p className="text-sm md:text-base font-light text-ink/65 leading-relaxed">{category.copy}</p>
            </article>
          ))}
          <p className="text-sm md:text-base font-light text-ink/65 leading-relaxed">{COOKIE_POLICY.changeCopy}</p>
          <p className="text-sm md:text-base font-light text-ink/65 leading-relaxed">{COOKIE_POLICY.thirdPartyCopy}</p>
          <CookieSettingsLink className="focus-ring w-fit text-sm text-emerald underline-offset-2 hover:underline" />
        </div>
      </section>
    </main>
  );
}
