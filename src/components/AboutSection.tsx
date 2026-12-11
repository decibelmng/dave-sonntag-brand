import { motion } from "framer-motion";
import SectionHeadingAccent from "./SectionHeadingAccent";
import headshot from "@/assets/headshot.jpg";

const DecibelLink = ({ children }: { children: React.ReactNode }) => (
  <a
    href="https://decibelevents.com"
    target="_blank"
    rel="noopener noreferrer"
    className="text-foreground hover:underline decoration-primary underline-offset-2 transition-colors duration-300"
  >
    {children}
  </a>
);

const recognition = [
  "11 Telly Awards, including two Gold, for the Library of Congress National Book Festival",
  "9 PRSA Silver Anvil honors (8 Silver Anvil Awards and an Award of Excellence), 2006 to 2017",
  "Event Technology Award, 2014 Silver, Best Audience Interaction",
  "Production credits on campaigns recognized by the Peabody Awards, the News & Documentary Emmys, PRWeek and PR Daily",
];

const companies = [
  {
    name: "Decibel Events",
    desc: "Washington, DC event production and management for federal agencies, Fortune 500 companies and associations since 2007.",
    site: "decibelevents.com",
    href: "https://decibelevents.com",
  },
  {
    name: "Decibel Studios",
    desc: "Video and podcast studio across the street from the Walter E. Washington Convention Center, at Industrious Mt. Vernon Triangle. Branded video, podcasts, live hits and media appearances. Opening January 2027.",
    site: "dbstudios.com",
    href: "https://dbstudios.com",
  },
  {
    name: "Decibel Experiential (dBX)",
    desc: "Sister agency for brand activations in the real world, with a focus on sports and entertainment.",
    site: "decibelexperiential.com",
    href: "https://decibelexperiential.com",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-36 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          {/* Left column: 40% */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="md:w-[40%] flex-shrink-0"
          >
            <div className="relative">
              <img
                src={headshot}
                alt="Dave Sonntag, Founder & CEO of Decibel Events, professional headshot"
                className="w-full md:max-w-[350px] md:max-h-[480px] rounded-lg object-cover object-top"
              />
              {/* Red accent border on bottom */}
              <div className="absolute bottom-0 left-0 right-0 md:right-auto md:w-[350px] h-1 bg-primary rounded-b-lg" />
            </div>
          </motion.div>

          {/* Right column: 60% */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:w-[60%]"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">About Dave</h2>
            <SectionHeadingAccent />
            <div className="mb-8" />

            <div className="space-y-6 text-base leading-[1.7] text-muted-foreground">
              <p>
                Dave Sonntag has spent over two decades producing high-stakes live events for federal agencies, Fortune 500 corporations, and national associations. As Founder & CEO of <DecibelLink>Decibel Events</DecibelLink>, a Washington, DC-based event production firm continuously ranked on the Washington Business Journal's Largest Meeting & Event Planners list since 2019, he has led work ranging from operations and logistics for the Library of Congress National Book Festival to Department of Defense trade shows, presidential campaign events, and Fortune 500 leadership conferences. He is also Founder of Decibel Studios and Co-Founder of Decibel Experiential (dBX).
              </p>
              <p>
                Before founding <DecibelLink>Decibel Events</DecibelLink>, Dave served as Vice President at FleishmanHillard, where he produced multi-million-dollar programs for the Library of Congress, AARP, and the Social Security Administration. He served as Lead Site Advance for the 2008 Presidential Campaign and as Personal Aide to Senator Fred Thompson during his presidential run, experiences that built the operational rigor and zero-margin-for-error standard that define Decibel's approach today.
              </p>
              <div>
                <ul className="list-disc pl-5 space-y-2 marker:text-primary">
                  {recognition.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-4">
                  Produced the 70-day AARP Voices of Civil Rights bus tour, which built the nation's largest oral history archive of the civil rights movement, now housed at the Library of Congress. The resulting History Channel documentary won a Peabody Award and a News &amp; Documentary Emmy for Outstanding Research.
                </p>
                <p className="mt-4">
                  Continuously ranked on the Washington Business Journal's largest event companies list since 2019, #17 in 2026. Triangle Business Journal 40 Under 40.
                </p>
              </div>
              <p>
                Dave holds a BA in Economics from Wake Forest University and a Marketing Advantage Certificate from Georgetown University. He was named to Triangle Business Journal's 40 Under 40 and is a founding investor in the Triangle Tweener Fund. He is available for podcast appearances, industry speaking engagements, and mentorship conversations.
              </p>
            </div>
          </motion.div>
        </div>

        {/* The Decibel Companies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mt-20 md:mt-24"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">The Decibel Companies</h3>
          <SectionHeadingAccent />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {companies.map((company) => (
              <div
                key={company.name}
                className="p-6 rounded-lg border border-border/40 hover:border-primary/40 transition-colors duration-300 h-full flex flex-col"
                style={{ backgroundColor: "hsl(0 0% 15%)" }}
              >
                <h4 className="text-lg font-bold text-foreground mb-2">{company.name}</h4>
                <p className="text-sm leading-[1.7] text-muted-foreground flex-grow">{company.desc}</p>
                <a
                  href={company.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-sm font-semibold text-primary hover:underline underline-offset-2"
                >
                  {company.site}
                </a>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
