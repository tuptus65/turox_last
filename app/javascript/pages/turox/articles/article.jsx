import hljs from 'highlight.js'
import { useLayoutEffect, useState, memo, useRef } from "react";
import Breadcrumb from "~/components/Breadcrumbs";

const ArticleContent = memo(({ html }) => {
  const contentRef = useRef(null)
  return (
      <main
          ref={contentRef}
          className="prose text-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: html }}
      />
  )
})

export default function Article({ article }) {
  const [toc, setToc] = useState([])
  const containerRef = useRef(null)

  const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .normalize('NFD') // Usuwa polskie znaki
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .replace(/\s+/g, '-') // Spacje na myślniki
        .replace(/[^\w-]+/g, '') // Usuwa znaki specjalne
        .replace(/--+/g, '-'); // Usuwa podwójne myślniki
  }

  useLayoutEffect(() => {
    hljs.highlightAll()

    const mainElement = document.querySelector('main.prose')
    if (!mainElement) return

    const headings = containerRef.current.querySelectorAll('h2, h3, h4, h5, h6')

    const tocItems = Array.from(headings).map((heading) => {
      const id = slugify(heading.innerText)
      heading.id = id

      return {
        id,
        text: heading.innerText,
        level: parseInt(heading.tagName.replace('H', '')),
      }
    })

    setToc(tocItems)
  }, [article.content])

  return (
      <div>
        <Breadcrumb breadcrumbs={article.breadcrumbs} turox={true}/>
        <article className="font-serif flow-root" ref={containerRef}>
          <header className="mb-10">
            <h1>{article.title}</h1>
          </header>
          {toc.length > 0 && (
              <aside className="hidden lg:block float-right w-64 ml-8 mb-8 px-4 py-1 rounded-lg top-4">
                <nav aria-label="Spis treści">
                  <ul className="space-y-2 text-sm font-sans">
                    {toc.map((item) => (
                        <li
                            key={item.id}
                            style={{ paddingLeft: `${(item.level - 2) * 1}rem` }}
                        >
                          <a
                              href={`#${item.id}`}
                          >
                            {item.text}
                          </a>
                        </li>
                    ))}
                  </ul>
                </nav>
              </aside>
          )}
          <ArticleContent html={article.content}/>
          <footer className="text-sm border-t-1 border-amber-950/20 pt-2 pb-2 mt-2">
            Authored by {article.user?.name?.toString()}
          </footer>
        </article>
      </div>
  )
}
