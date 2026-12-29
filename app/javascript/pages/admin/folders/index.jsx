import {Head, Link} from '@inertiajs/react'
import AdminLayout from "~/layouts/AdminLayout";
import {useI18n} from "~/utils/useI18n";
import FolderTree from "@/pages/admin/folders/components/FolderTree";
import {FaGlobe} from "react-icons/fa6";
import ArticlesTable from "~/pages/admin/articles/components/ArticlesTable";
import ImagesGrid from "~/pages/admin/images/components/ImagesGrid";

import {new_admin_folder_path, new_admin_article_path, new_admin_image_path} from "~/routes.js";

export default function Index({folders, selected_folder, articles, images, flash}) {
  const {t, h} = useI18n()
  return (
      <AdminLayout>
        <Head title={t('menu.Documents')}/>
        <div className="mx-auto w-full px-8 pt-8 flex">
          <aside className="w-80 border-r border-gray-200 bg-gray-50 overflow-y-auto p-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-xl">{t('menu.Folders')}</h2>
              <Link
                  href={new_admin_folder_path()}
                  className="text-sm bg-indigo-600 text-white px-2 py-1 rounded hover:bg-indigo-700"
                  aria-label={t('folders.index.new_folder')}
              >
                +
              </Link>
            </div>
            <FolderTree folders={folders} selected_folder={selected_folder}/>
          </aside>
          <main className="flex-1 overflow-y-auto p-8">
            {selected_folder ? (
                <div className="space-y-6">
                  <header className="flex justify-between items-end border-b pb-4">
                    <div>
                      <h1 className="text-4xl font-extrabold text-gray-900 flex items-center gap-3">
                        <span>{selected_folder.name}</span>
                        {selected_folder.is_public && (
                            <FaGlobe
                                className="text-blue-500 h-8 w-8 shrink-0"
                                aria-label={h('folder', 'is_public')}
                                role="img"
                            />
                        )}
                      </h1>
                      <p className="text-gray-500 mt-2">ID: {selected_folder.slug}</p>
                    </div>
                  </header>

                  <section>
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-lg font-semibold mb-4">{t('folders.index.articles_in_folder')}</h3>
                      <Link
                          href={new_admin_article_path({folder_id: selected_folder.id})}
                          className="rounded-lg py-3 px-5 bg-blue-600 text-white block font-medium"
                          aria-label={t('folders.index.new_article')}
                      >
                        {t('folders.index.new_article')}
                      </Link>
                    </div>
                    {articles && articles.length > 0 ? (
                        <ArticlesTable articles={articles}/>
                    ) : (
                        <p className="text-gray-400 italic">{t('folders.index.no_articles')}</p>
                    )}
                  </section>
                  <section>
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-lg font-semibold mb-4">{t('folders.index.images_in_folder')}</h3>
                      <Link
                          href={new_admin_image_path({folder_id: selected_folder.id})}
                          className="rounded-lg py-3 px-5 bg-blue-600 text-white block font-medium"
                          aria-label={t('folders.index.new_image')}
                      >
                        {t('folders.index.new_image')}
                      </Link>
                    </div>
                    {images && images.length > 0 ? (
                        <ImagesGrid images={images}/>
                    ) : (
                        <p className="text-gray-400 italic">{t('folders.index.no_images')}</p>
                    )}
                  </section>
                </div>
            ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  <p>{t('folders.index.select_folder')}</p>
                </div>
            )}
          </main>
        </div>
      </AdminLayout>
  )
}
