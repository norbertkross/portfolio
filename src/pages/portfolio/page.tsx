import Header from "../../components/header";
import Footer from "../../components/footer";
import { Mail, Github, Linkedin, MapPin, Briefcase, ExternalLink, Code2, Cpu, FlaskConical, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../utils/content";
import ProjectCard from "../../components/ProjectCard";
import ProfileImg from "../../assets/images/norbert-aberor.jpeg";

const SkillCategory = ({ title, skills, icon: Icon }: { title: string, skills: string[], icon: React.ElementType }) => (
  <div className="flex flex-col gap-4 p-6 rounded-2xl border border-neutral-200 bg-white transition-all hover:border-neutral-400">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-neutral-100 rounded-lg">
        <Icon className="w-5 h-5 text-neutral-700" />
      </div>
      <h3 className="font-semibold text-neutral-900">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span key={skill} className="px-3 py-1 text-sm bg-neutral-50 text-neutral-600 rounded-full border border-neutral-100">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const ExperienceItem = ({ company, role, period, highlights }: { company: string; role: string; period: string; highlights: string[] }) => (
  <div className="relative pl-8 pb-12 last:pb-0 border-l border-neutral-200">
    <div className="absolute left-[-5px] top-1.5 w-[9px] h-[9px] rounded-full bg-neutral-900 border-2 border-white" />
    <div className="flex flex-col gap-1">
      <span className="text-sm font-medium text-neutral-400">{period}</span>
      <h3 className="text-lg font-bold text-neutral-900">{role}</h3>
      <span className="text-neutral-600 font-medium">{company}</span>
      {highlights.map((highlight) => (
        <p key={highlight} className="mt-2 text-sm leading-relaxed text-neutral-500">{highlight}</p>
      ))}
    </div>
  </div>
);

const experience = [
  {
    company: "NewRedo",
    role: "Software Engineer",
    period: "Dec 2024 – Present",
    highlights: [
      "Lead mobile engineering for Watchful Retail and contribute to web products including CV Valet and Love Exploring. Improved a legacy healthcare administration search workflow by 20%.",
      "Fine-tuned a custom Gemma 4 model with Unsloth and QLoRA for content moderation research. Build LLM evaluations, LangGraph agents, MCP integrations, and reusable pull request review skills.",
    ],
  },
  {
    company: "Really Great Tech",
    role: "Flutter Developer",
    period: "Jan 2024 – Dec 2024",
    highlights: ["Shipped features and performance improvements for the Mediboard mobile application."],
  },
  {
    company: "Finance Mobile",
    role: "Flutter Developer",
    period: "Sep 2022 – Oct 2023",
    highlights: ["Rebuilt MetaSchool for iOS and Android, built a reusable identity verification package for BillPrompt, and helped deliver TaxQR."],
  },
  {
    company: "Bismuth Technologies",
    role: "Software Engineer",
    period: "Sep 2021 – Oct 2022",
    highlights: ["Rebuilt the company website, contributing to an approximately 70% increase in client engagement. Supported product validation and mentored aspiring developers."],
  },
  {
    company: "Insurerity Digital",
    role: "Mobile Application Developer",
    period: "Mar 2021 – Aug 2022",
    highlights: ["Built and deployed the Twealth mobile app and automated insurance policy creation with Firebase Cloud Functions and scheduled jobs."],
  },
];

const skillCategories = [
  {
    title: "Mobile & Web",
    icon: Code2,
    skills: ["Flutter", "Dart", "React", "Next.js", "TypeScript", "Node.js", "FastAPI", "Firebase", "REST APIs", "Apple Push Notifications (APNs)"],
  },
  {
    title: "AI Engineering",
    icon: Cpu,
    skills: ["Python", "LangGraph", "MCP", "LLM evaluations", "OpenAI API", "Unsloth", "QLoRA", "Model quantization"],
  },
  {
    title: "Testing & Releases",
    icon: FlaskConical,
    skills: ["Appium", "Playwright", "End-to-end testing", "CI/CD pipelines", "App store releases", "Docker", "PostHog", "Google Analytics"],
  },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <Header />

      <main className="flex-grow container mx-auto px-6 py-20 max-w-5xl">
        {/* Hero Section */}
        <section className="flex flex-col md:flex-row gap-12 items-center md:items-start mb-24">
          <div className="flex-grow text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-bold text-neutral-900 tracking-tight mb-6">
              Norbert Aberor
            </h1>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8 text-neutral-600 font-medium">
              <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-neutral-200 shadow-sm">
                <Briefcase className="w-4 h-4" /> Software Engineer
              </span>
              <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-neutral-200 shadow-sm">
                <MapPin className="w-4 h-4" /> Accra, Ghana
              </span>
              <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-neutral-200 shadow-sm">
                <Code2 className="w-4 h-4" /> 5+ Years Exp.
              </span>
            </div>
            <p className="text-xl text-neutral-500 leading-relaxed max-w-2xl mx-auto md:mx-0">
              I build mobile apps, web products, and AI tools. I lead mobile engineering for Watchful Retail at NewRedo, where I also work on AI agents, LLM evaluations, and model fine-tuning.
            </p>
            <div className="flex flex-wrap gap-4 mt-10 justify-center md:justify-start">
              <a href="mailto:norbertaberor@gmail.com" className="bg-neutral-900 text-white px-8 py-3 rounded-full font-semibold hover:bg-neutral-800 transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" /> Get in touch
              </a>

              <div className="flex gap-2">
                <a href="https://github.com/norbertkross" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full border border-neutral-200 hover:border-neutral-400 transition-colors" aria-label="GitHub" title="GitHub">
                  <Github className="w-5 h-5 text-neutral-700" />
                </a>
                <a href="https://www.linkedin.com/in/norbert-aberor/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full border border-neutral-200 hover:border-neutral-400 transition-colors" aria-label="LinkedIn" title="LinkedIn">
                  <Linkedin className="w-5 h-5 text-neutral-700" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex-shrink-0 w-64 h-64 md:w-80 md:h-80 relative">
            <div className="absolute inset-0 bg-neutral-200 rounded-3xl rotate-3"></div>
            <img
              src={ProfileImg}
              alt="Norbert Aberor"
              className="relative z-10 w-full h-full object-cover rounded-3xl shadow-xl border-4 border-white"
            />
          </div>
        </section>

        {/* Arsenal / Skills Section */}
        <section className="mb-24">
          <div className="flex flex-col gap-2 mb-12">
            <h2 className="text-3xl font-bold text-neutral-900">Technical Arsenal</h2>
            <p className="text-neutral-500">The tools and technologies I use to bring ideas to life.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {skillCategories.map((cat) => (
              <SkillCategory key={cat.title} {...cat} />
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className="mb-24">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-1">
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">Experience</h2>
              <p className="text-neutral-500 leading-relaxed">
                5+ years across mobile, web, and AI engineering.
              </p>
            </div>
            <div className="md:col-span-2">
              {experience.map((exp) => (
                <ExperienceItem key={exp.company} {...exp} />
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="mb-24">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-1">
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">Education</h2>
            </div>
            <div className="md:col-span-2">
              <div className="relative pl-8 border-l border-neutral-200">
                <div className="absolute left-[-5px] top-1.5 w-[9px] h-[9px] rounded-full bg-neutral-900 border-2 border-white" />
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-neutral-400">2017 - 2021</span>
                  <h3 className="text-lg font-bold text-neutral-900">BSc. Computer Science</h3>
                  <span className="text-neutral-600 font-medium">Kwame Nkrumah University of Science and Technology</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Works Section */}
        <section className="mb-24">
          <div className="flex items-end justify-between mb-12">
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl font-bold text-neutral-900">Selected Works</h2>
              <p className="text-neutral-500">Selected mobile and AI projects.</p>
            </div>
            <Link to="/works" className="text-sm font-bold text-neutral-900 hover:underline flex items-center gap-2">
              View all works <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-neutral-900 rounded-3xl p-6 sm:p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-6 italic tracking-tight">Let's build something intelligent together.</h2>
          <p className="text-neutral-400 mb-10 max-w-lg mx-auto">
            Open to software engineering roles and collaborations across mobile, web, and AI.
          </p>
          <div className="flex flex-col md:flex-row flex-wrap gap-4 justify-center items-center">
            <a href="mailto:norbertaberor@gmail.com" className="inline-block bg-white text-neutral-900 px-6 lg:px-10 py-4 rounded-full font-bold hover:bg-neutral-100 transition-colors">
              Start a Conversation
            </a>
            <a href="tel:+233557340556" className="inline-block bg-white text-neutral-900 px-6 lg:px-10 py-4 rounded-full font-bold hover:bg-neutral-100 transition-colors">
              +233 557 340 556
            </a>
            <a href={`${import.meta.env.BASE_URL}Norbert_Aberor_Resume.pdf`} download className="inline-flex items-center justify-center gap-2 bg-white text-neutral-900 px-6 lg:px-10 py-4 rounded-full font-bold hover:bg-neutral-100 transition-colors">
              <Download className="h-4 w-4" aria-hidden="true" /> Download résumé
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
