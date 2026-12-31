import React from 'react';
import {turox_article_path} from "@/routes";
import SubfolderMenu from './subfolder_menu';

function FolderMenu({articles, folders}) {
  return (
      <>
        {articles && (
            <ul>
              {folders.map((f) => 
                <SubfolderMenu folder={f} key={f.id} />
              )}

              {articles.map((a) => (
                  <li key={a.id} className='p-2 pl-4'><a href={turox_article_path(a.slug)}>{a.title}</a></li>
              ))}
            </ul>
        )}
      </>
  );
}

export default FolderMenu;