import {Head, Link, router} from '@inertiajs/react'
import AdminLayout from '~/layouts/AdminLayout'
import {useI18n} from "~/utils/useI18n"
import {new_admin_article_path} from "~/routes";
import ArticlesTable from "~/pages/admin/articles/components/ArticlesTable";

export default function Index({articles, flash}) {
  const {t}= useI18n()

  return (
      <AdminLayout>
        <Head title={t('articles.index.title')} />
        <div className="mx-auto md:w-2/3 w-full px-8 pt-8">
          {flash.notice && (
              <p className="py-2 px-3 bg-green-50 mb-5 text-green-500 font-medium rounded-lg inline-block">
                {flash.notice}
              </p>
          )}
          <div className="flex justify-between items-center mb-2">
            <h1 className="font-bold text-4xl">{t('articles.index.title')}</h1>
            <Link
                href={new_admin_article_path()}
                className="rounded-lg py-3 px-5 bg-blue-600 text-white block font-medium"
            >
              {t('articles.index.new_article')}
            </Link>
          </div>
          <ArticlesTable articles={articles} />
        </div>
      </AdminLayout>
  )
}
