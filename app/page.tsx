import Image from "next/image";

const features = [
  {
    label: "Design",
    title: "Clean layouts",
    description:
      "Professional styling that keeps your content easy to read and your message clear on every screen.",
  },
  {
    label: "Performance",
    title: "Fast delivery",
    description:
      "Optimized for speed and responsiveness so clients experience every interaction without delay.",
  },
  {
    label: "Strategy",
    title: "Focused solutions",
    description:
      "Thoughtful structure and clear messaging make it easy for visitors to understand what matters most.",
  },
];

const projects = [
  {
    title: "Brand refresh for modern startups",
    description: "Website design with polished messaging, strong typography, and mobile-first interaction.",
  },
  {
    title: "B2B product launch",
    description: "Visual storytelling and conversion-focused pages to move decision makers to action.",
  },
  {
    title: "Creative service showcase",
    description: "A refined portfolio experience for high-value offerings and professional audiences.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <header className="mb-16 rounded-[2rem] border border-white/15 bg-white/5 backdrop-blur-xl p-8 shadow-2xl shadow-black/40 ring-1 ring-white/10 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-400">
              Strategy · Design · Delivery
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Build a confident web presence with a premium black-style brand.
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Create polished, modern digital experiences with strong contrast, elegant spacing, and a refined professional presence.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-black transition hover:bg-zinc-100"
              >
                Start a project
              </a>
              <a
                href="#work"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/15 bg-transparent px-8 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
              >
                Explore work
              </a>
            </div>
          </div>
          <div className="mt-10 flex items-center justify-center sm:mt-0">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 backdrop-blur-xl px-6 py-8 shadow-2xl shadow-black/40 sm:px-8">
              <Image
                className="h-12 w-12 rounded-full object-cover"
                src="/next.svg"
                alt="Brand mark"
                width={48}
                height={48}
              />
              <div className="mt-6 space-y-3">
                <p className="text-sm font-semibold text-white">Ready to launch?</p>
                <p className="text-sm leading-6 text-zinc-400">
                  Fast, responsive, and professional digital experiences for the next phase of your business.
                </p>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-6 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-[1.75rem] border border-white/15 bg-white/5 backdrop-blur-xl p-6 shadow-lg shadow-black/20"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">{feature.label}</p>
              <h2 className="mt-4 text-xl font-semibold text-white">{feature.title}</h2>
              <p className="mt-3 text-zinc-400">{feature.description}</p>
            </article>
          ))}
        </section>

        <section id="work" className="mt-16 rounded-[2rem] border border-white/15 bg-white/5 backdrop-blur-xl p-8 shadow-2xl shadow-black/20 lg:p-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-zinc-400">
                Featured work
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Recent projects that combine clarity with high-end brand presence.
              </h2>
            </div>
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-transparent px-6 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
            >
              Request a quote
            </a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div key={project.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-sm shadow-black/20">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-zinc-400">{project.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
          <div className="rounded-[2rem] border border-white/10 bg-zinc-950/90 p-8 shadow-2xl shadow-black/20 lg:p-12">
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Grow with a thoughtful website experience.
            </h2>
            <p className="mt-5 text-base leading-8 text-zinc-400">
              Whether you need a portfolio, service page, or product launch site, the right design helps you reach your audience and turn attention into action.
            </p>
            <ul className="mt-8 space-y-4 text-zinc-400">
              <li className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-white" />
                Clear messaging and confident visual hierarchy.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-white" />
                Fast-loading pages built with modern best practices.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-white" />
                A polished brand experience that makes quality feel effortless.
              </li>
            </ul>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-zinc-900 p-8 shadow-2xl shadow-black/20 lg:p-12">
            <p className="text-sm uppercase tracking-[0.35em] text-zinc-400">Start your project</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Let’s build something you can be proud of.</h3>
            <p className="mt-4 text-zinc-400">
              Share your goals and I’ll help shape a strategy, design, and launch plan that fits your brand.
            </p>
            <div className="mt-8 space-y-4">
              <div className="rounded-3xl bg-zinc-950/90 p-5 shadow-sm shadow-black/20">
                <p className="text-sm font-semibold text-white">Timeline</p>
                <p className="mt-2 text-sm text-zinc-400">From concept to launch in 4–6 weeks.</p>
              </div>
              <div className="rounded-3xl bg-zinc-950/90 p-5 shadow-sm shadow-black/20">
                <p className="text-sm font-semibold text-white">Support</p>
                <p className="mt-2 text-sm text-zinc-400">Guidance through every design and deployment choice.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mt-16 rounded-[2rem] border border-white/10 bg-zinc-950/90 p-10 shadow-2xl shadow-black/20 lg:p-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-zinc-400">
                Let’s talk
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">
                Ready to bring your vision online?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">
                Get in touch to discuss your next website, portfolio, or product launch. I’ll help you create a site that feels polished, modern, and ready to grow.
              </p>
            </div>
            <a
              href="mailto:hello@example.com"
              className="inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-black transition hover:bg-zinc-100"
            >
              Email me
            </a>
          </div>
        </section>

        <footer className="mt-16 border-t border-white/10 pt-8 text-sm text-zinc-500">
          <p>© 2026 Your Name. Designed for clarity, speed, and professional impact.</p>
        </footer>
      </div>
    </div>
  );
}