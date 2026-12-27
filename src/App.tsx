import { useState } from "react";
import Header from "./components/Header";
import ProjectCard from "./components/ProjectCard";
import ThermalScene from "./components/ThermalScene";
import { about, education, experience, featured, leadership, learning, profile, skills, smaller } from "./content";

export default function App() {
  const more = smaller.filter((p) => p.published);
  return (
    <>
      <a href="#projects" className="absolute left-3 z-30 -translate-y-24 rounded bg-accent px-4 py-2 text-on-accent focus:translate-y-3">Skip to projects</a>
      <Header />
      <main id="top">
        <div className="grid lg:min-h-[min(calc(100svh-4rem),56rem)] lg:grid-cols-2">
          <div className="flex flex-col justify-center px-[clamp(1.25rem,4vw,2.5rem)] py-12 lg:ml-auto lg:w-full lg:max-w-[37rem] lg:pr-14">
            {__PORTRAIT__ && <img src={`./${__PORTRAIT__}`} alt="Rachana Sannidhi" width="144" height="144" className="mb-7 size-36 rounded-lg object-cover" />}
            <h1 className="text-[clamp(2.7rem,6vw,4.4rem)] leading-none">{profile.name}</h1>
            <p className="mt-6 text-xl leading-normal">{profile.intro}</p>
            <p className="mt-4 text-soft">{profile.looking}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-main" href="#projects">See projects</a>
              {__RESUME__ && <a className="btn" href={`./${__RESUME__}`} download="Rachana_Sannidhi_Resume.pdf">Download résumé</a>}
              <a className="btn" href={profile.github}>GitHub</a>
              <a className="btn" href={profile.linkedin}>LinkedIn</a>
            </div>
          </div>
          <div className="flex min-h-[30rem] flex-col">
            <div className="relative flex-1"><ThermalScene /></div>
            <p className="bg-[#1c1440] px-5 py-4 text-[0.95rem] text-white">
              Illustration: drag to see the street in infrared. My research tests whether a model can predict that view from an ordinary photo.
            </p>
          </div>
        </div>

        <section id="projects" className="wrap py-20 md:py-28">
          <h2>Featured projects</h2>
          <div className="mt-14 grid gap-24 md:gap-32">
            {featured.map((p, i) => <ProjectCard key={p.id} project={p} flip={i % 2 === 1} />)}
          </div>
          {more.length > 0 && (
            <>
              <h3 className="mt-28 text-[1.7rem]">More on GitHub</h3>
              <ul className="mt-6 grid gap-x-16 md:grid-cols-2">
                {more.map((p) => (
                  <li key={p.name} className="border-t border-line py-7">
                    <h4 className="text-xl font-bold"><a className="link" href={p.href}>{p.name}</a></h4>
                    <p className="text-[0.95rem] text-soft">{p.domain}</p>
                    <p className="mt-3">{p.text}</p>
                    <p className="mt-3 text-[0.95rem] text-soft">{p.tools.join(", ")}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section id="experience" className="bg-panel py-20 md:py-28">
          <div className="wrap grid gap-16 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div>
              <h2>Experience</h2>
              <ol className="mt-10 grid gap-11">
                {experience.map((j) => (
                  <li key={j.role}>
                    <h3 className="text-[1.35rem]">{j.role}</h3>
                    <p className="mt-1">{j.place}</p>
                    <p className="text-[0.95rem] text-soft">{j.dates}</p>
                    <ul className="mt-3 grid list-disc gap-2 pl-5 marker:text-accent">{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
                  </li>
                ))}
              </ol>
            </div>
            <div id="education">
              <h2>Education</h2>
              <ol className="mt-10 grid gap-11">
                {education.map((e) => (
                  <li key={e.degree}>
                    <h3 className="text-[1.35rem]">{e.degree}</h3>
                    <p className="mt-1">{e.school}</p>
                    <p className="text-[0.95rem] text-soft">{e.dates}</p>
                    <p className="mt-3">{e.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="skills" className="wrap py-20 md:py-28">
          <h2>Skills</h2>
          <dl className="mt-10">
            {skills.map((s) => (
              <div key={s.area} className="grid gap-x-10 gap-y-1 border-t border-line py-5 md:grid-cols-[14rem_1fr_17rem]">
                <dt className="font-bold">{s.area}</dt>
                <dd>{s.items.join(", ")}</dd>
                <dd className="text-[0.95rem] text-soft">{s.where}</dd>
              </div>
            ))}
            <div className="grid gap-x-10 gap-y-1 rounded-md bg-panel px-5 py-5 md:-mx-5 md:grid-cols-[14rem_1fr_17rem]">
              <dt className="font-bold text-accent">Learning now</dt>
              <dd>{learning.join(", ")}</dd>
              <dd className="text-[0.95rem] text-soft">Basic familiarity, still building experience</dd>
            </div>
          </dl>
        </section>

        <section id="about" className="wrap grid gap-16 pb-20 md:pb-28 lg:grid-cols-2">
          <div>
            <h2>About me</h2>
            <div className="mt-8 grid gap-5 text-lg">{about.map((x) => <p key={x}>{x}</p>)}</div>
          </div>
          <div>
            <h2>Leadership and activities</h2>
            <ul className="mt-8 grid gap-7">
              {leadership.map((l) => <li key={l.title}><h3 className="text-[1.2rem]">{l.title}</h3><p className="mt-1.5">{l.text}</p></li>)}
            </ul>
          </div>
        </section>

        <Contact />
      </main>
    </>
  );
}

function Contact() {
  const [copyLabel, setCopyLabel] = useState("Copy address");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select the address to copy it");
    }
    setTimeout(() => setCopyLabel("Copy address"), 2500);
  }
  const plain = "flex min-h-11 items-center underline underline-offset-4";
  const big = "mt-8 inline-block text-[clamp(1.15rem,5vw,2.4rem)] font-bold tracking-tight underline decoration-[#f58a1f] decoration-[3px] underline-offset-8";
  return (
    <section id="contact" className="bg-[#1c1440] text-white">
      <div className="wrap py-20 md:py-24">
        <h2>Contact</h2>
        <p className="mt-5 max-w-[38rem] text-lg text-[#d6d0ea]">I’d like to hear about internships, new-grad roles and research positions anywhere in the United States.</p>
        {profile.email
          ? <a href={`mailto:${profile.email}`} className={big}>{profile.email}</a>
          : <a href={profile.linkedin} className={big}>Message me on LinkedIn</a>}
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-semibold">
          {profile.email && <button type="button" onClick={copy} className="min-h-11 rounded-md bg-white px-5 text-[#1c1440]"><span aria-live="polite">{copyLabel}</span></button>}
          {profile.email && <a className={plain} href={profile.linkedin}>LinkedIn</a>}
          <a className={plain} href={profile.github}>GitHub</a>
          {__RESUME__ && <a className={plain} href={`./${__RESUME__}`} download="Rachana_Sannidhi_Resume.pdf">Download résumé (PDF)</a>}
        </div>
      </div>
    </section>
  );
}
