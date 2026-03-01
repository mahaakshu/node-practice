export default function Home() {
  return (
    <main className="bg-white text-black">

{/* HERO */}
<section
  id="home"
  className="min-h-screen flex items-center bg-white"
>
  <div className="max-w-6xl mx-auto px-6">

    <h1 className="text-6xl md:text-7xl font-bold tracking-tight leading-[1.1]">
      Akshay Mahadik
    </h1>

    <p className="mt-8 text-2xl text-gray-700 max-w-3xl leading-relaxed font-medium">
      Building Revenue Engines for Enterprise Tech & Digital Infrastructure
    </p>

    <p className="mt-6 text-lg text-gray-500 max-w-2xl leading-relaxed">
      Revenue Marketing & ABM Leader with 10+ years of experience aligning 
      demand generation, marketing operations, and executive strategy 
      to measurable pipeline impact.
    </p>

    <div className="mt-12 flex gap-6">
      <a
        href="https://www.linkedin.com/in/mahaakshu/"
        target="_blank"
        rel="noopener noreferrer"
        className="px-8 py-4 bg-black text-white rounded-lg hover:bg-gray-900 transition-all duration-300"
      >
        Connect on LinkedIn
      </a>

      <a
        href="#about"
        className="px-8 py-4 border border-gray-300 rounded-lg hover:border-black hover:text-black transition-all duration-300"
      >
        Explore Work
      </a>
    </div>

  </div>
</section>
      {/* ABOUT */}
      <section id="about" className="py-28 md:py-36 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              From Campaign Execution to Revenue Architecture
            </h2>
          </div>
          <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
            <p>
              I specialize in transforming marketing into a measurable revenue engine 
              for enterprise technology and digital infrastructure companies.
            </p>
            <p>
              Over the past decade, I’ve evolved from hands-on digital execution 
              to building scalable growth systems spanning demand generation, 
              ABM, automation, funnel analytics, and executive reporting.
            </p>
            <p>
              My focus today is aligning marketing investments with pipeline impact — 
              ensuring strategy, execution, and leadership visibility operate 
              as one integrated growth system.
            </p>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="py-28 md:py-36 bg-gray-50/70">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16">
            Core Capabilities
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                title: "Revenue & Demand Engine Design",
                desc: "Architecting full-funnel growth systems aligned to pipeline contribution and measurable ROI."
              },
              {
                title: "Account-Based Marketing (ABM)",
                desc: "Enterprise targeting aligned with sales strategy and revenue outcomes."
              },
              {
                title: "Marketing Operations & Analytics",
                desc: "CRM workflows, automation systems, segmentation, and executive dashboards."
              },
              {
                title: "Paid Media & Growth Strategy",
                desc: "Google & LinkedIn campaigns optimized for quality pipeline and scale."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
              >
                <h3 className="text-2xl font-semibold mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section id="impact" className="py-28 md:py-36 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16">
            Impact & Leadership
          </h2>

          <div className="grid md:grid-cols-2 gap-12 text-lg text-gray-600">
            <div>
              <p className="mb-6">
                Led enterprise ABM programs targeting high-value accounts in the digital infrastructure ecosystem.
              </p>
              <p className="mb-6">
                Delivered 50+ industry events with measurable ROI ownership.
              </p>
              <p>
                Built structured nurture journeys across geo and solution segments.
              </p>
            </div>

            <div>
              <p className="mb-6">
                Designed executive dashboards translating marketing investments into pipeline insights.
              </p>
              <p className="mb-6">
                Optimized paid acquisition for quality lead benchmarks and cost efficiency.
              </p>
              <p>
                Partnered cross-functionally with sales and leadership for revenue-aligned execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-28 md:py-36 bg-gray-50/70">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16">
            Experience Snapshot
          </h2>

          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-semibold">
                Assistant Manager – Digital Marketing & Growth
              </h3>
              <p className="text-gray-500">
                CtrlS Datacenters Ltd. | 2024 – Present
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold">
                Assistant Manager – Marketing
              </h3>
              <p className="text-gray-500">
                Network Techlab (I) Pvt. Ltd. | 2020 – 2024
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold">
                Digital Marketing Specialist
              </h3>
              <p className="text-gray-500">
                Capricot Technologies Pvt. Ltd. | 2017 – 2019
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section id="tools" className="py-28 md:py-36 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12">
            Tools & Platforms
          </h2>

          <div className="flex flex-wrap gap-4">
            {[
              "Google Ads",
              "LinkedIn Ads",
              "Zoho Marketing Platform",
              "Zoho CRM",
              "LeadSquared",
              "GA4",
              "SEO / SEM",
              "Email Automation",
              "Funnel Analytics",
              "WordPress"
            ].map((tool, index) => (
              <span
                key={index}
                className="px-6 py-3 bg-gray-100 rounded-full text-gray-700 text-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 md:py-36 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
            Let’s Build Scalable Growth
          </h2>

          <p className="text-gray-400 mb-8">
            Open to conversations around revenue marketing, ABM strategy, 
            and enterprise growth transformation.
          </p>

          <div className="flex justify-center gap-6">
            <a
              href="mailto:mahaakshu@gmail.com"
              className="px-8 py-4 bg-white text-black rounded-xl hover:opacity-90 transition-all duration-300"
            >
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/mahaakshu/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white rounded-xl hover:bg-white hover:text-black transition-all duration-300"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}