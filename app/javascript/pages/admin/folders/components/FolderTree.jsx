import {Link, router, usePage} from "@inertiajs/react";
import {admin_folder_path, edit_admin_folder_path} from "@/routes.js";
import {FaFolderOpen, FaFolder, FaInbox} from "react-icons/fa6";
import {LiaEdit, LiaTrashAlt} from "react-icons/lia";
import {useI18n} from "@/utils/useI18n";

export default function FolderTree({folders, selected_folder}) {
  const {url} = usePage();
  const {t} = useI18n();

  const getDepth = (ancestry) => {
    if (!ancestry) return 0;
    return ancestry.split('/').length;
  };

  const isFolderExpanded = (folder) => {
    if (!selected_folder) return false;
    if (selected_folder.id === folder.id) return true;

    const ancestorIds = selected_folder.ancestry
        ? selected_folder.ancestry.split('/').map(Number)
        : [];

    return ancestorIds.includes(folder.id);
  };

  const isVisible = (folder) => {
    if (!folder.ancestry) return true;

    const parentId = parseInt(folder.ancestry.split('/').pop());
    const parent = folders.find(f => f.id === parentId);

    return parent && isFolderExpanded(parent);
  };

  const handleDelete = (id) => {
    if (window.confirm(t('common.Are_you_sure'))) {
      router.delete(admin_folder_path(id), {preserveScroll: true});
    }
  };


  return (
      <nav className="space-y-1">
        {folders.filter(isVisible).map((folder) => {
          const depth = getDepth(folder.ancestry);
          const expanded = isFolderExpanded(folder);
          const isSelected = selected_folder?.id === folder.id;

          return (
              <div
                  key={folder.id}
                  className="flex justify-between items-center"
              >
                <Link
                    href={admin_folder_path(folder.slug)}
                    aria-current={isSelected ? 'page' : undefined}
                    aria-expanded={expanded}
                    className={`
                    group flex items-center px-2 py-1 text-sm font-medium rounded-md transition-colors
                    ${isSelected
                        ? 'bg-indigo-100 text-indigo-900'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}
                    `}
                    style={{marginLeft: `${depth * 1.25}rem`}}
                >
                  <div className="flex items-center justify-start">
                    {expanded ? (
                        <FaFolderOpen
                            className={`mr-2 h-5 w-5 shrink-0 ${isSelected ? 'text-white' : 'text-amber-500'}`}
                            aria-hidden="true"
                        />
                    ) : (
                        <FaFolder
                            className={`mr-2 h-5 w-5 shrink-0 ${isSelected ? 'text-white' : 'text-amber-500'}`}
                            aria-hidden="true"
                        />
                    )}
                    <span className={isSelected ? 'font-bold' : ''}>
                  {folder.name}
                </span>
                    <span className="sr-only">
                  {expanded ? 'rozwinięty' : 'zwinięty'}
                </span>
                  </div>
                </Link>
                <div className="flex gap-1">
                  {folder.canEdit && (
                      <Link href={edit_admin_folder_path(folder.id)} className="text-blue-500 hover:text-blue-700" aria-label={t('folders.edit.title')}>
                        <LiaEdit size={24}/>
                      </Link>
                  )}
                  {folder.canDelete && (
                      <button onClick={() => handleDelete(folder.id)} className="text-red-500 hover:text-red-700" aria-label={t('folders.index.delete_folder')}>
                        <LiaTrashAlt size={24}/>
                      </button>
                  )}
                </div>
              </div>
          );
        })}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <Link
              href={admin_folder_path('uncategorized')}
              aria-current={selected_folder?.id === 'uncategorized' ? 'page' : undefined}
              className={`
                group flex items-center px-2 py-1.5 text-sm font-medium rounded-md transition-all
                ${selected_folder?.id === 'uncategorized'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-700 hover:bg-gray-200'}
              `}
          >
            <FaInbox
                className={`mr-2 h-5 w-5 ${selected_folder?.id === 'uncategorized' ? 'text-white' : 'text-amber-500'}`}
                aria-hidden="true"
            />
            <span>{t('folders.uncategorized')}</span>
          </Link>
        </div>
      </nav>
  );
}