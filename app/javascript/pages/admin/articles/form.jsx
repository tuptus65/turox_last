import {useI18n} from "~/utils/useI18n"
import InputLabel from "~/components/InputLabel"
import TextInput from "~/components/TextInput"
import InputError from "~/components/InputError"
import PrimaryButton from "~/components/PrimaryButton"
import Checkbox from "~/components/Checkbox"
import TiptapEditor from "~/components/TiptapEditor"
import Select from "@/components/Select";

export default function Form({data, setData, errors, processing, submit, folder_options=[]}) {
  const {t, h} = useI18n()
  const enhancedFolderOptions = [
    { value: '', label: t('folders.uncategorized') },
    ...folder_options
  ]

  return (
      <form onSubmit={submit} className="shadow-md rounded-md p-4 mt-4">
        <div className="my-5">
          <InputLabel htmlFor="folder_id">{h('article', 'folder')}</InputLabel>
          <Select
              name="folder_id"
              options={enhancedFolderOptions}
              selectedValues={data.article.folder_id || ''}
              onChange={(e) => setData('article.folder_id', e.target.value)}
              className="mt-2 w-full bg-white"
              includeBlank={false}
          />
          <InputError message={errors?.folder_id?.join(', ')} className="mt-2"/>
        </div>
        <div className="my-5">
          <InputLabel htmlFor="title">{h('article', 'title')}</InputLabel>
          <TextInput
              type="text"
              name="title"
              id="title"
              value={data.article.title}
              className="block shadow rounded-md border border-gray-400 outline-none px-3 py-2 mt-2 w-full"
              onChange={(e) => setData('article.title', e.target.value)}
          />
          <InputError message={errors?.title?.join(', ')} className="mt-2"/>
        </div>

        <div className="my-5">
          <InputLabel htmlFor="content">{h('article', 'content')}</InputLabel>
          <TiptapEditor value={data.article.content} folderId={data.article.folder_id} onChange={(value) => setData('article.content', value)} />
          <InputError message={errors?.content?.join(', ')} className="mt-2"/>
        </div>

        <div className="my-5">
          <InputLabel htmlFor="sandbox">
            <Checkbox
                name="sandbox"
                id="sandbox"
                checked={data.article.sandbox}
                onChange={(e) => setData('article.sandbox', e.target.checked)}
            />
            <span className='ms-2'>
              {h('article', 'sandbox')}
            </span>
          </InputLabel>
          <InputError message={errors?.sandbox?.join(', ')} className="mt-2"/>
        </div>

        <div className="mt-4">
          <PrimaryButton className="ms-4" disabled={processing}>
            {t('common.Save')}
          </PrimaryButton>
        </div>
      </form>
  )
}
