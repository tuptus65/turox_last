import Article from "~/pages/turox/articles/article"
import FolderMenu from "~/pages/turox/articles/folder_menu";
import SubfolderMenu from "~/pages/turox/articles/subfolder_menu";

export default function Folder({ folder, folders }) {
  return (
    <div>
      {folder && (
          <div className="flex flex-row gap-4">
            <aside className="min-w-3xs">
              <nav id="folder-menu">
                <FolderMenu articles={folder.articles} folders={folders}/>
              </nav>
            </aside>
            <Article article={folder.article} />
          </div>
      )}
    </div>
  )
}
