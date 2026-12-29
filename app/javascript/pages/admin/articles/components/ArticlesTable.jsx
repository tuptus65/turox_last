import { Link, router } from '@inertiajs/react';
import { useI18n } from "@/utils/useI18n";
import Table from "@/components/Table";
import TableHead from "@/components/TableHead";
import { admin_article_path, edit_admin_article_path } from "~/routes.js";
import { LiaEdit, LiaTrashAlt } from "react-icons/lia";

export default function ArticleTable({ articles }) {
  const { t, h } = useI18n();

  const handleDelete = (id) => {
    if (window.confirm(t('common.Are_you_sure'))) {
      router.delete(admin_article_path(id), { preserveScroll: true });
    }
  };

  if (!articles || articles.length === 0) {
    return <p className="text-gray-500 italic p-4 text-center">{t('articles.index.empty')}</p>;
  }

  return (
      <Table>
        <TableHead>
          <tr>
            <th className="px-6 py-3 text-left">{h('article', 'title')}</th>
            <th className="px-6 py-3 text-left">{h('article', 'user')}</th>
            <th className="px-6 py-3 text-left">{h('article', 'created_at')}</th>
            <th></th>
          </tr>
        </TableHead>
        <tbody>
        {articles.map((article) => (
            <tr key={article.id} className="odd:bg-white even:bg-gray-100 hover:bg-gray-300 transition-colors">
              <td className="px-6 py-3 text-left font-medium">{article.title}</td>
              <td className="px-6 py-3 text-left">{article.user?.name}</td>
              <td className="px-6 py-3 text-left">{article.created_at}</td>
              <td className="text-2xl">
                <div className="flex gap-2">
                  {article.canEdit && (
                      <Link href={edit_admin_article_path(article.id)} className="text-blue-500 hover:text-blue-700">
                        <LiaEdit />
                      </Link>
                  )}
                  {article.canDelete && (
                      <button onClick={() => handleDelete(article.id)} className="text-red-500 hover:text-red-700">
                        <LiaTrashAlt />
                      </button>
                  )}
                </div>
              </td>
            </tr>
        ))}
        </tbody>
      </Table>
  );
}