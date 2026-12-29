import {useI18n} from "~/utils/useI18n"
import InputLabel from "~/components/InputLabel"
import TextInput from "~/components/TextInput"
import InputError from "~/components/InputError"
import PrimaryButton from "~/components/PrimaryButton"
import Checkbox from "~/components/Checkbox"
import Select from "~/components/Select"

export default function Form({data, setData, errors, processing, submit, folder_options=[]}) {
  const {t, h} = useI18n()
  const enhancedFolderOptions = [
    { value: '', label: t('folders.uncategorized') },
    ...folder_options
  ]

  return (
      <form onSubmit={submit} className="shadow-md rounded-md p-4 mt-4">
        <div className="my-5">
          <InputLabel htmlFor="parent_id">{h('folder', 'parent')}</InputLabel>
          <Select
              name="folder_id"
              options={enhancedFolderOptions}
              selectedValues={data.folder.parent_id || ''}
              onChange={(e) => setData('folder.parent_id', e.target.value)}
              className="mt-2 w-full bg-white"
              includeBlank={false}
          />
          <InputError message={errors?.parent_id?.join(', ')} className="mt-2"/>
        </div>
        <div className="my-5">
          <InputLabel htmlFor="name">{h('folder', 'name')}</InputLabel>
          <TextInput
              type="text"
              name="name"
              id="name"
              value={data.folder.name}
              className="block shadow rounded-md border border-gray-400 outline-none px-3 py-2 mt-2 w-full"
              onChange={(e) => setData('folder.name', e.target.value)}
          />
          <InputError message={errors?.name?.join(', ')} className="mt-2"/>
        </div>

        <div className="my-5">
          <InputLabel htmlFor="is-public">
            <Checkbox
                name="is_public"
                id="is-public"
                checked={data.folder.is_public}
                onChange={(e) => setData('folder.is_public', e.target.value)}
            />
            <span className='ms-2'>
              {h('folder', 'is_public')}
            </span>
          </InputLabel>
          <InputError message={errors?.is_public?.join(', ')} className="mt-2"/>
        </div>

        <div className="mt-4">
          <PrimaryButton className="ms-4" disabled={processing}>
            {t('common.Save')}
          </PrimaryButton>
        </div>
      </form>
  )
}
