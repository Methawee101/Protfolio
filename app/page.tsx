"use client";

import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const skills = {
  Languages: ["Java", "JavaScript", "TypeScript", "Python", "C"],
  frontend: ["React", "React Native", "Next.js", "Flutter", "Tailwind CSS"],
  backend: ["Node.js", "Express.js", "Spring Boot", "REST API"],
  databases: ["MongoDB", "PostgreSQL", "SQLite"],
  tools: ["Git", "GitHub", "Postman", "Figma", "Draw.io"],
};

const projects = [
  {
    title:
      "Centralized Feature Guide System CMS + Knowledge Management Platform",
    description:
      "ระบบ Centralized Feature Guide System สำหรับรวบรวมและจัดการคู่มือฟีเจอร์ต่าง ๆ ภายในทีมไว้ในศูนย์กลางเดียว",
    image: "/projectImage/Tutorial.png",
    tech: ["Next.js", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Methawee101/Tutorial",
    demo: "https://tutorial-eeowpe4ya-methawees-projects-75b62a46.vercel.app/",
  },
  {
    title: "Financial Management System for mobile application",
    description: "แอปจัดการรายรับรายจ่าย พร้อม OCR อ่านข้อมูลจากสลิปอัตโนมัติ",
    image: "/projectImage/imageFinance.png",
    tech: ["Flutter", "Node.js", "Express", "SQLite"],
    github:
      "https://github.com/auhmaugmaufm/financial-management-with-transfer-slip",
    // demo: "#",
  },
  {
    title: "Van Booking Mobile Application (RodTuu)",
    description:
      "ระบบจัดการการจองรถตู้ สร้างขึ้นมาเพื่อความสะดวกในการจองรถตู้ซึ่งช่วยลดความยุ่งยากในการจองผ่านช่องทางเดิม เช่น การจองหน้างานหรือจองผ่านโทรศัพท์ และผู้จองสามารถตรวจสอบรอบรถผ่านบนแอปพลิเคชั่นได้ด้วยตนเอง",
    image: "/projectImage/rodtuu.png",
    tech: ["React Native", "Node.js", "Express", "SQLite"],
    github: "https://github.com/auhmaugmaufm/bus-booking-app",
    // demo: "#",
  },
  {
    title: "ระบบสารสนเทศสวนผลไม้ตามฤดูการ",
    description:
      "เป็นการวิเคราะห์และออกแบบระบบสารสนเทศสำหรับสวนผลไม้ตามฤดูการ เพื่อเป็นประโยชน์ในการจัดการสวนผลไม้ตามฤดูการ",
    image: "/projectImage/image1.png",
    tools: ["Draw.io", "Figma"],
  },
  {
    title: "ระบบฐานข้อมูลสำหรับการขนส่งพัสดุ",
    description:
      "เป็นการวิเคราะห์ระบบฐานข้อมูลสำหรับการขนส่งพัสดุ เพื่อเป็นประโยชน์ในการจัดการข้อมูลและการดำเนินงานของบริษัทขนส่งพัสดุ",
    image: "/projectImage/image.png",
    tools: ["Draw.io"],
  },
];

const certificates = [
  {
    title:
      "Software Engineering workshop featuring teamwork and knowledge sharing with Bangkok Bank technology experts",
    issuer: "Bangkok Bank",
    year: "2026",
    link: "/cer/Certificate_BBL.pdf",
  },
  {
    title:
      "ทักษะด้านปัญญาประดิษฐ์และประยุกต์ใช้แพลตฟอร์ม AI for Thai ประจำปี 2568",
    issuer: "ศูนย์อิเล็กทรอนิกส์และคอมพิวเตอร์แห่งชาติ (NECTEC)",
    year: "2025",
    link: "/cer/AI.pdf",
  },
  {
    title: "CS401: Operating Systems",
    issuer: "Saylor Academy",
    year: "2024",
    link: "/cer/7673844060MT_OS.pdf",
  },
  {
    title: "Response Web Design",
    issuer: "freeCodeCamp",
    year: "2024",
    link: "/cer/ResponsiveWebDesign.png",
  },
];

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#1e1611] text-[#f5ede6]">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#c9a27e]">
            Front-end Developer
          </p> */}

          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
            Methawee <br /> Thayai
          </h1>

          <p className="max-w-2xl text-lg leading-8 text-[#d6c7bb]">
            Recent Computer Science graduate with experience in software
            development, system analysis, and application testing through
            academic and internship projects. Skilled in requirement gathering,
            workflow design, API integration, and developing web and mobile
            applications. Familiar with SDLC processes, CMS platforms, dashboard
            systems, and cross-functional collaboration. Strong analytical and
            problem-solving skills with the ability to bridge business
            requirements and technical solutions to deliver effective software
            products.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://github.com"
              className="flex items-center gap-2 rounded-2xl bg-[#c9a27e] px-6 py-3 font-medium text-black transition hover:scale-105"
            >
              GitHub
            </a>

            <a
              href="/resume/Methawee-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-2xl border border-[#5f4634] px-6 py-3 transition hover:bg-[#2d221b]"
            >
              <span>📄</span>
              Resume
            </a>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-12 text-4xl font-bold">Skills</h2>

        <div className="grid gap-6 md:grid-cols-3">
          <SkillCard title="Languages" items={skills.Languages} />
          <SkillCard title="Frontend" items={skills.frontend} />
          <SkillCard title="Backend" items={skills.backend} />
          <SkillCard title="Databases" items={skills.databases} />
          <SkillCard title="Tools" items={skills.tools} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 flex items-center justify-between">
          <h2 className="text-4xl font-bold">Projects</h2>
          {/* <p className="text-[#c9a27e]">Screenshot Portfolio</p> */}
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="overflow-hidden rounded-3xl border border-[#3a2b21] bg-[#261c16] shadow-2xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="mb-3 text-2xl font-semibold">{project.title}</h3>

                <p className="mb-5 leading-7 text-[#d8cfc8]">
                  {project.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tech &&
                    project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#3b2a20] px-3 py-1 text-sm text-[#d8b08b]"
                      >
                        {item}
                      </span>
                    ))}
                </div>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tools &&
                    project.tools.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#3b2a20] px-3 py-1 text-sm text-[#d8b08b]"
                      >
                        {item}
                      </span>
                    ))}
                </div>

                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      className="flex items-center gap-2 rounded-xl bg-[#c9a27e] px-4 py-2 text-sm font-medium text-black transition hover:scale-105"
                    >
                      <FaGithub size={16} />
                      GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      className="flex items-center gap-2 rounded-xl border border-[#5f4634] px-4 py-2 text-sm transition hover:bg-[#2d221b]"
                    >
                      <span>↗</span>
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-12 text-4xl font-bold">Certificates</h2>

        <div className="grid gap-6 md:grid-cols-3">
          {certificates.map((cert) => (
            <div
              key={cert.title}
              className="rounded-3xl border border-[#3a2b21] bg-[#261c16] p-6"
            >
              <div className="mb-4 inline-flex rounded-2xl bg-[#3b2a20] p-3 text-[#d8b08b]">
                <span className="text-2xl">📜</span>
              </div>

              <h3 className="mb-2 text-2xl font-semibold">{cert.title}</h3>

              <p className="mb-1 text-[#c9a27e]">{cert.issuer}</p>

              <p className="mb-6 text-sm text-[#d8cfc8]">
                Completed in {cert.year}
              </p>

              <a href={cert.link} target="_blank" rel="noopener noreferrer">
                <button className="rounded-xl bg-[#c9a27e] px-4 py-2 text-sm font-medium text-black transition hover:scale-105">
                  View Certificate
                </button>
              </a>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#3a2b21] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <p className="text-[#d8cfc8]">© 2026 Methawee Portfolio</p>
{/* 
          <div className="flex gap-4">
            <a
              href="mailto:yourmail@gmail.com"
              className="rounded-full border border-[#5f4634] p-3 transition hover:bg-[#2d221b]"
            >
              <span>✉️</span>
            </a>

            <a
              href="https://github.com"
              className="rounded-full border border-[#5f4634] p-3 transition hover:bg-[#2d221b]"
            >
              <span>🐙</span>
            </a>
          </div> */}
        </div>
      </footer>
    </main>
  );
}

function SkillCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl border border-[#3a2b21] bg-[#261c16] p-8">
      <h3 className="mb-6 text-2xl font-semibold text-[#d8b08b]">{title}</h3>

      <div className="flex flex-wrap gap-3">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full bg-[#3b2a20] px-4 py-2 text-sm"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
