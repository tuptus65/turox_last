import { Link } from '@inertiajs/react';
import { turox_folder_path, root_path, turox_root_path } from "@/routes.js";
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/20/solid';

export default function Breadcrumbs({ breadcrumbs, turox=false }) {
  return (
      <nav className="pl-2 md:pl-0 flex mb-4 text-sm text-brand" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href={turox ? turox_root_path() : root_path()} className="hover:text-gray-700">
              <HomeIcon className="w-4 h-4" />
            </Link>
          </li>

          {breadcrumbs && breadcrumbs.map((crumb) => (
              <li key={crumb.slug} className="flex items-center space-x-2">
                <ChevronRightIcon className="w-4 h-4 text-gray-400" />
                <Link
                    href={turox_folder_path(crumb.slug)}
                    className="hover:text-gray-700 font-medium"
                >
                  {crumb.name}
                </Link>
              </li>
          ))}
        </ol>
      </nav>
  );
}