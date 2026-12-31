import React from 'react';
import {turox_article_path, turox_folder_path} from "@/routes";
import {FaFolder} from "react-icons/fa6";
import { Link } from '@inertiajs/react';

function SubfolderMenu({folder}) {
  const articles = folder?.articles
  return (
      <>
        <li key={folder.id} className='p-2 pl-4'>
          <Link href={turox_folder_path(folder.slug)}>
            <div className="flex items-center justify-start">
              <FaFolder
                  className={`mr-2 h-5 w-5 shrink-0`}
                  aria-hidden="true"
              />
              {folder.name}
            </div>
          </Link>
        </li>
        {articles && (
            <ul className='ml-5'>
              {articles.map((a) => (
                  <li key={a.id} className='p-2 pl-4'><a href={turox_article_path(a.slug)}>{a.title}</a></li>
              ))}
            </ul>
        )}
      </>
  );
}

export default SubfolderMenu;