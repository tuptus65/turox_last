import {Head} from '@inertiajs/react'
import TuroxLayout from '~/layouts/TuroxLayout'
import Article from './article'
import FolderMenu from "./folder_menu";

export default function Show({article, articles, flash}) {
    return (
        <TuroxLayout>
            <Head title={article.title}/>

            <div className="mx-auto md:max-w-7xl w-full md:px-8 pt-8">
                <div className="mx-auto">
                    <div className="flex flex-row gap-4">
                        <aside className="min-w-3xs">
                            <FolderMenu articles={articles}/>
                        </aside>
                        <div className="mx-auto">
                            {flash.notice && (
                                <p className="py-2 px-3 bg-green-50 mb-5 text-green-500 font-medium rounded-lg inline-block">
                                    {flash.notice}
                                </p>
                            )}

                            <Article article={article}/>

                        </div>
                    </div>
                </div>
            </div>
        </TuroxLayout>
    )
}
