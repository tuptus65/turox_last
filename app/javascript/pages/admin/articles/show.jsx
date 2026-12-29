import { Head, Link } from '@inertiajs/react'
import Article from './article'

export default function Show({ article, flash }) {
  return (
    <>
      <Head title={`Article #${article.id}`} />

      <div className="mx-auto md:w-2/3 w-full px-8 pt-8">
        <div className="mx-auto">
          {flash.notice && (
            <p className="py-2 px-3 bg-green-50 mb-5 text-green-500 font-medium rounded-lg inline-block">
              {flash.notice}
            </p>
          )}

          <h1 className="font-bold text-4xl">Article #{article.id}</h1>

          <Article article={article} />

          <Link
            href={`/articles/${article.id}/edit`}
            className="mt-2 rounded-lg py-3 px-5 bg-gray-100 inline-block font-medium"
          >
            Edit this article
          </Link>
          <Link
            href="/articles"
            className="ml-2 rounded-lg py-3 px-5 bg-gray-100 inline-block font-medium"
          >
            Back to articles
          </Link>
          <div className="inline-block ml-2">
            <Link
              href={`/articles/${article.id}`}
              as="button"
              method="delete"
              className="mt-2 rounded-lg py-3 px-5 bg-gray-100 font-medium"
            >
              Destroy this article
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
