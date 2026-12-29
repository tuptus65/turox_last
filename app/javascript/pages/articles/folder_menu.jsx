import React from 'react';
import {article_path} from "@/routes";

function FolderMenu({articles}) {
  return (
      <nav id="folder-menu">
        {articles && (
            <ul>
              {articles.map((a) => (
                  <li key={a.id} className='p-2 pl-4'><a href={article_path(a.slug)}>{a.title}</a></li>
              ))}
            </ul>
        )}
      </nav>
  );
}

export default FolderMenu;