import {useI18n} from "~/utils/useI18n"
import InputLabel from "~/components/InputLabel"
import TextInput from "~/components/TextInput"
import InputError from "~/components/InputError"
import PrimaryButton from "~/components/PrimaryButton"
import Checkbox from "~/components/Checkbox"
import Select from "~/components/Select"
import FileInput from "@/components/FileInput";
import {useEffect} from "react";

export default function Form({data, setData, errors, processing, submit, folder_options=[]}) {
  const {t, h} = useI18n()
  const enhancedFolderOptions = [
    { value: '', label: t('folders.uncategorized') },
    ...folder_options
  ]

  useEffect(() => {
    return () => {
      if (data.image.file && data.image.file instanceof File) {
        URL.revokeObjectURL(URL.createObjectURL(data.image.file))
      }
    }
  }, [data.image.file])

  return (
      <form onSubmit={submit} className="shadow-md rounded-md p-4 mt-4">
        <div className="my-5">
          <InputLabel htmlFor="folder_id">{h('folder', 'name')}</InputLabel>
          <Select
              name="folder_id"
              options={enhancedFolderOptions}
              selectedValues={data.image.folder_id || ''}
              onChange={(e) => setData('image.folder_id', e.target.value)}
              className="mt-2 w-full bg-white"
              includeBlank={false}
          />
          <InputError message={errors?.folder_id?.join(', ')} className="mt-2"/>
        </div>
        <div className="my-5">
          <InputLabel htmlFor="name">{h('image', 'name')}</InputLabel>
          <TextInput
              type="text"
              name="name"
              id="name"
              value={data.image.name}
              className="block shadow rounded-md border border-gray-400 outline-none px-3 py-2 mt-2 w-full"
              onChange={(e) => setData('image.name', e.target.value)}
          />
          <InputError message={errors?.name?.join(', ')} className="mt-2"/>
        </div>

        <div className="my-5">
          <InputLabel htmlFor="alt-text">{h('image', 'alt_text')}</InputLabel>
          <TextInput
              type="text"
              name="alt_text"
              id="alt-text"
              value={data.image.alt_text}
              className="block shadow rounded-md border border-gray-400 outline-none px-3 py-2 mt-2 w-full"
              onChange={(e) => setData('image.alt_text', e.target.value)}
          />
          <InputError message={errors?.alt_text?.join(', ')} className="mt-2"/>
        </div>

        <div className="my-5">
          <InputLabel htmlFor="file">{h('image', 'file')}</InputLabel>
          <div className="flex justify-start items-center gap-2">
            {(data.image.file || data.image.thumb_url) ? (
                <div className="relative shrink-0">
                  <img
                      src={data.image.file instanceof File ? URL.createObjectURL(data.image.file) : data.image.thumb_url}
                      className="w-20 h-20 rounded-lg border object-cover shadow-sm"
                      alt="Preview"
                  />
                  { data.image.file && (
                    <div className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[10px] px-1 rounded shadow">
                      New
                    </div>
                  )}
                </div>
            ) : (
                <div className="w-20 h-20 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-xs text-center p-1">
                  {t('images.new.no_file')}
                </div>
            )}
            <FileInput
                name="file"
                id="file"
                className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-md file:border-0
                file:text-sm file:font-semibold
                file:bg-indigo-50 file:text-indigo-700
                hover:file:bg-indigo-100 cursor-pointer border rounded-md p-1"
                onChange={(e) =>
                    setData(
                        'image.file',
                        e.target.files[0],
                    )
                }
            />
          </div>
          <InputError message={errors.image?.file?.join(', ')} className="mt-2"/>
        </div>

        <div className="mt-4">
          <PrimaryButton className="ms-4" disabled={processing}>
            {t('common.Save')}
          </PrimaryButton>
        </div>
      </form>
  )
}
