import { ContourPattern, HorizonScene } from "@/components/illustrations";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function Hero() {
  return (
    <section aria-labelledby="home-title" className="relative overflow-hidden">
      <Container className="grid items-center gap-10 py-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <h1 id="home-title" className="max-w-[20ch] font-heading text-[clamp(2.1rem,4.6vw,3.75rem)] font-semibold leading-[1.08] tracking-tight sm:max-w-[22ch]">
            Mental Health Awareness: Understanding, Supporting, and Promoting Mental Well-Being
          </h1>
          <p className="mt-6 max-w-[56ch] text-lg text-ink-muted">
            Explore clear and reliable mental health information, learn about awareness campaigns, understand common mental health
            challenges, and discover ways to support yourself and others.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <LinkButton href="/mental-health-basics">
              Explore Mental Health Topics
              <Icon name="ArrowRight" size={20} />
            </LinkButton>
            <LinkButton href="/awareness-calendar" variant="secondary">
              Browse Awareness Calendar
            </LinkButton>
          </div>
          <p className="mt-6 text-sm text-ink-muted">Independent and educational. No ads for treatment, no sign-up.</p>
        </div>
        <div className="relative isolate rounded-[12px] bg-mist-100 text-teal-700">
          <ContourPattern className="absolute inset-0 -z-10 h-full w-full opacity-30" />
          <HorizonScene className="relative mx-auto h-auto w-full max-w-[520px] p-4 sm:p-8" />
        </div>
      </Container>
    </section>
  );
}
