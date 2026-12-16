interface HeaderProps {
  page: 'home' | 'archive' | 'detail'
}

export function Header({ page }: HeaderProps) {
  const homeHref = page === 'home' ? '#top' : page === 'archive' ? '../' : '../../'
  const projectsHref = page === 'home' ? './projects/' : page === 'archive' ? '#archive' : '../'
  const contactHref = page === 'home' ? '#contact' : page === 'archive' ? '../#contact' : '../../#contact'

  return (
    <header className="max-w-[1040px] mx-auto px-7 max-[600px]:px-[18px]">
      <div className="flex items-center justify-between py-5 border-b border-hair">
        <a href={homeHref} aria-label="이강욱 포트폴리오 처음으로" className="font-disp font-extrabold text-lg flex items-center gap-2.5">
          <span className="w-7 h-7 grid place-items-center bg-coal text-paper rounded-[4px] text-[13px]">강</span>이강욱
        </a>
        <nav aria-label="주요 메뉴" className="flex items-center gap-1.5 text-[13px] font-bold">
          <a
            href={projectsHref}
            aria-current={page === 'archive' ? 'page' : undefined}
            className="px-3 py-2 rounded-[4px] text-sub transition hover:text-coal hover:bg-faint aria-[current=page]:text-accent aria-[current=page]:bg-accentwash"
          >
            Project
          </a>
          <a href={contactHref} className="px-4 py-2 rounded-[4px] bg-coal text-paper transition hover:bg-accent">Contact</a>
        </nav>
      </div>
    </header>
  )
}
