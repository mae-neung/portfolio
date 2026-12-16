import { overview } from '../data/overview'
import { about } from '../data/about'

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-sub">
      <span className="text-accent">{index}</span>
      <span className="uppercase">{children}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-hair" />
    </div>
  )
}

export function HomePage() {
  return (
    <main id="main" className="max-w-[1040px] mx-auto px-7 max-[600px]:px-[18px]">
      {/* Hero */}
      <header id="top" className="pt-16 pb-14 max-[600px]:pt-10">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] tracking-[0.14em] text-sub uppercase">
          <span>Frontend Engineer</span>
          <span aria-hidden="true" className="text-hair">/</span>
          <span>2021 — Now</span>
          <span aria-hidden="true" className="text-hair">/</span>
          <span>Seoul, KR</span>
        </div>
        <h1 className="font-disp font-extrabold text-[clamp(44px,8vw,86px)] leading-[1.02] tracking-[-.035em] mt-6">
          프론트엔드 개발자<br />이강욱입니다.
        </h1>
        <p className="mt-7 max-w-[54ch] text-[15.5px] leading-[1.8] text-sub">{overview.hero.intro}</p>
        <div className="flex flex-wrap gap-2.5 mt-9">
          <a href="./projects/" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] text-sm font-bold bg-coal text-paper transition hover:bg-accent">
            프로젝트 보기 <span aria-hidden="true">→</span>
          </a>
          <a href="https://github.com/mae-neung" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] text-sm font-bold border border-hair text-coal transition hover:border-coal">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href={overview.contact.link.href} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] text-sm font-bold border border-hair text-coal transition hover:border-coal">
            이메일 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      {/* 자기소개서 */}
      <section id="about" className="py-14 border-t border-hair">
        <SectionLabel index="01">About · 자기소개서</SectionLabel>
        <div className="flex flex-wrap items-end justify-between gap-4 mt-5">
          <h2 className="font-disp font-extrabold text-[clamp(26px,3.6vw,40px)] tracking-[-.02em] max-w-[22ch]">{about.intro}</h2>
          <span className="font-mono text-[11px] text-sub px-2.5 py-1 rounded-[4px] border border-hair whitespace-nowrap">최신 업데이트 {about.updated}</span>
        </div>
        <div className="mt-9 border border-hair rounded-[6px] overflow-hidden bg-panel">
          {about.qa.map((item, index) => (
            <details key={item.label} open={index === 0} className="group border-hair [&:not(:first-child)]:border-t">
              <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-5 max-[600px]:px-5 transition hover:bg-faint [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-xs text-accent">{item.label}</span>
                <span className="font-disp font-bold text-[clamp(16px,2.4vw,20px)] flex-1 break-keep">{item.question}</span>
                <span aria-hidden="true" className="shrink-0 text-xl text-sub leading-none transition-transform duration-200 group-open:rotate-45">+</span>
              </summary>
              <div className="px-6 pb-7 max-[600px]:px-5 border-t border-hair pt-5">
                {item.answer.map((paragraph) => (
                  <p key={paragraph} className="max-w-[72ch] mb-3.5 last:mb-0 text-[14.5px] leading-[1.85] text-sub">{paragraph}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="py-14 border-t border-hair">
        <SectionLabel index="02">Stack · 기술</SectionLabel>
        <div className="grid grid-cols-3 gap-0 mt-7 border border-hair rounded-[6px] overflow-hidden bg-panel max-[720px]:grid-cols-1">
          {overview.skills.groups.map((group) => (
            <div key={group.heading} className="p-6 border-hair [&:not(:first-child)]:border-l max-[720px]:[&:not(:first-child)]:border-l-0 max-[720px]:[&:not(:first-child)]:border-t">
              <h3 className="font-mono text-[11px] tracking-[0.1em] uppercase text-sub mb-4">{group.heading}</h3>
              <div className="flex flex-wrap gap-2 text-[13px] font-semibold">
                {group.items.map((item) => <span key={item} className="rounded-[4px] px-2.5 py-1 border border-hair bg-paper">{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="py-14 border-t border-hair">
        <div className="flex items-end justify-between gap-4">
          <div className="flex-1">
            <SectionLabel index="03">Selected Work · 대표 프로젝트</SectionLabel>
            <h2 className="font-disp font-extrabold text-[clamp(26px,3.6vw,40px)] tracking-[-.02em] mt-4">대표 프로젝트</h2>
          </div>
          <a href="./projects/" className="shrink-0 font-mono text-[11px] tracking-[0.08em] text-sub border-b border-hair pb-0.5 transition hover:text-accent hover:border-accent">
            ALL ({overview.archive.length}) →
          </a>
        </div>
        <div className="grid grid-cols-2 gap-0 mt-7 border-l border-t border-hair rounded-[6px] overflow-hidden bg-panel max-[720px]:grid-cols-1">
          {overview.work.featured.map((project) => (
            <a key={project.index} href={project.href} aria-label={project.linkLabel} className="group relative block p-7 border-r border-b border-hair transition hover:bg-faint">
              <div className="flex justify-between items-center font-mono text-[11px] text-sub">
                <span className="text-accent">{project.index}</span>
                <span className="tracking-[0.04em]">{project.meta.join(' · ')}</span>
              </div>
              <h3 className="font-disp font-bold text-[21px] mt-4 mb-2 break-keep transition group-hover:text-accent">{project.heading}</h3>
              <p className="text-sm text-sub leading-[1.7]">{project.summary}</p>
              {project.proof ? <div className="inline-block mt-4 font-mono text-[11px] px-2.5 py-1 rounded-[4px] border border-hair text-coal">{project.proof}</div> : null}
              <span aria-hidden="true" className="absolute right-6 bottom-6 text-sub opacity-0 transition group-hover:opacity-100 group-hover:text-accent">→</span>
            </a>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section className="py-14 border-t border-hair">
        <SectionLabel index="04">Approach · 작업 방식</SectionLabel>
        <div className="grid grid-cols-3 gap-5 mt-7 max-[720px]:grid-cols-1">
          {overview.approach.steps.map((step) => (
            <div key={step.number} className="border border-hair rounded-[6px] p-6 bg-panel">
              <div className="font-mono text-[13px] text-accent mb-4">{step.number}</div>
              <h3 className="font-disp font-bold text-lg mb-2 break-keep">{step.heading}</h3>
              <p className="text-sm text-sub leading-[1.7]">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-14 border-t border-hair">
        <SectionLabel index="05">Contact</SectionLabel>
        <div className="flex flex-wrap items-center gap-3 mt-7">
          <a href={overview.contact.link.href} className="inline-flex items-center gap-3 h-[50px] px-5 rounded-[4px] bg-coal text-paper font-bold text-[15px] transition hover:bg-accent">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            {overview.contact.link.label}
          </a>
          <a href="https://github.com/mae-neung" target="_blank" rel="noopener noreferrer" aria-label="GitHub (새 탭에서 열기)" className="inline-grid place-items-center w-[50px] h-[50px] rounded-[4px] border border-hair text-coal transition hover:border-coal hover:text-accent">
            <svg viewBox="0 0 16 16" width="21" height="21" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </a>
        </div>
      </section>
    </main>
  )
}
