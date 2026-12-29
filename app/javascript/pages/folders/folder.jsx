import Article from "~/pages/articles/article"
import FolderMenu from "@/pages/articles/folder_menu";

export default function Folder({ folder }) {
  return (
    <div>
      {folder.article && (
          <div className="flex flex-row gap-4">
            <aside className="min-w-3xs">
              <FolderMenu articles={folder.articles} />
            </aside>
            <Article article={folder.article} />
          </div>
      )}
    </div>
  )
}
