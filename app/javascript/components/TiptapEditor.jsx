import {useEditor, EditorContent} from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import {
  LuBold, LuImage, LuItalic, LuHeading2, LuHeading3, LuHeading4,
  LuLink, LuUnlink,LuList, LuListOrdered, LuQuote, LuUndo, LuRedo, LuCode
} from "react-icons/lu"
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import { common, createLowlight } from 'lowlight'
import ImageSelectorModal from "~/components/ImageSelectorModal"
import {useState} from "react";

const lowlight = createLowlight(common)

const SUPPORTED_LANGUAGES = [
  { label: 'Auto', value: null },
  { label: 'Ruby', value: 'ruby' },
  { label: 'PHP', value: 'php' },
  { label: 'Phyton', value: 'phyton' },
  { label: 'JavaScript', value: 'javascript' },
  { label: 'HTML', value: 'xml' }, // highlight.js używa xml dla HTML
  { label: 'CSS', value: 'css' },
  { label: 'SQL', value: 'sql' },
  { label: 'Shell', value: 'bash' },
  { label: 'DNS', value: 'dns' },
  { label: 'Dockerfile', value: 'dockerfile' },
  { label: 'JSON', value: 'json' },
  { label: 'Nginx', value: 'nginx' },
  { label: 'Typescript', value: 'typescript' },
  { label: 'YAML', value: 'yaml' },
];

const CustomImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      class: {
        default: 'w-full h-auto rounded-lg',
        renderHTML: attributes => ({
          class: attributes.class,
        }),
      },
    }
  },
})

export default function TiptapEditor({value, onChange, folderId= null}) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [initialImageData, setInitialImageData] = useState(null)
  const editor = useEditor({
    extensions: [
        StarterKit.configure({
          codeBlock: false,
        }),
        CodeBlockLowlight.configure({
          lowlight,
          languageClassPrefix: 'language-',
          exitOnTripleEnter: true,
        }),
        CustomImage,
        Link.configure({
          openOnClick: false,
          linkOnPaste: true,
        }),
    ],
    content: value,
    onUpdate: ({editor}) => {
      onChange(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class: 'prose prose-slate max-w-none focus:outline-none min-h-[300px] p-4 border rounded-md shadow-sm bg-white flow-root',
      },
      handleClick: (view, pos, event) => {
        const { target } = event;

        // Jeśli kliknięty element to link (lub dziecko linku)
        if (target.tagName === 'A' || target.closest('a')) {
          event.preventDefault();
          return true;
        }
        return false;
      },
    },
  })

  if (!editor) return null

  const setLanguage = (lang) => {
    editor.chain().focus().updateAttributes('codeBlock', { language: lang }).run()
  }

  const openImageModal = () => {
    const attrs = editor.getAttributes('image')

    const currentData = attrs.src ? {
      url: attrs.src,
      alt: attrs.alt,
      alignment: attrs.class?.includes('float-left') ? 'left' :
          attrs.class?.includes('float-right') ? 'right' : 'full'
    } : null

    setInitialImageData(currentData)
    setIsModalOpen(true)
  }

  const handleImageInsert = ({ url, alt, alignment }) => {
    let className = "rounded-lg shadow-sm !mt-0 mb-4 "
    if (alignment === 'left') className += "md:float-left !mr-6 md:w-1/3"
    else if (alignment === 'right') className += "md:float-right !ml-6 md:w-1/3"
    else className += "w-full block mx-auto"

    // Jeśli edytujemy zaznaczony obrazek, używamy updateAttributes
    if (editor.isActive('image')) {
      editor.chain().focus().updateAttributes('image', {
        src: url,
        alt: alt,
        class: className
      }).run()
    } else {
      // Jeśli nie, wstawiamy nowy
      editor.chain().focus().setImage({
        src: url,
        alt: alt,
        class: className
      }).run()
    }

    setIsModalOpen(false)
  }
  const setLink = () => {
    const previousUrl = editor.getAttributes('link').href
    const url = window.prompt('Podaj URL adresu:', previousUrl)

    if (url === null) return

    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      return
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
  }

  return (
      <div className="tiptap-container border border-gray-400 rounded-md overflow-hidden">
        <div className="bg-gray-50 border-gray-400 p-2 flex gap-2 flex-wrap">
          <MenuButton
              onClick={() => editor.chain().focus().toggleBold().run()}
              active={editor.isActive('bold')}
              icon={<LuBold/>}
          />
          <MenuButton
              onClick={() => editor.chain().focus().toggleItalic().run()}
              active={editor.isActive('italic')}
              icon={<LuItalic/>}
          />
          <div className="w-[1px] h-6 bg-gray-300 mx-1"/>
          <MenuButton
              onClick={() => editor.chain().focus().toggleHeading({level: 2}).run()}
              active={editor.isActive('heading', {level: 2})}
              icon={<LuHeading2/>}
          />
          <MenuButton
              onClick={() => editor.chain().focus().toggleHeading({level: 3}).run()}
              active={editor.isActive('heading', {level: 3})}
              icon={<LuHeading3/>}
          />
          <MenuButton
              onClick={() => editor.chain().focus().toggleHeading({level: 4}).run()}
              active={editor.isActive('heading', {level: 4})}
              icon={<LuHeading4/>}
          />
          <div className="w-[1px] h-6 bg-gray-300 mx-1"/>
          <MenuButton
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              active={editor.isActive('bulletList')}
              icon={<LuList/>}
          />
          <MenuButton
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              active={editor.isActive('orderedList')}
              icon={<LuListOrdered/>}
          />
          <MenuButton
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
              active={editor.isActive('blockquote')}
              icon={<LuQuote/>}
          />
          <div className="w-[1px] h-6 bg-gray-300 mx-1"/>
          <MenuButton
              onClick={() => editor.chain().focus().undo().run()}
              disabled={!editor.can().undo()}
              icon={<LuUndo/>}
          />
          <MenuButton
              onClick={() => editor.chain().focus().redo().run()}
              disabled={!editor.can().redo()}
              icon={<LuRedo/>}
          />
          <div className="w-[1px] h-6 bg-gray-300 mx-1"/>
          <MenuButton
              onClick={() => editor.chain().focus().toggleCodeBlock().run()}
              active={editor.isActive('codeBlock')}
              icon={<LuCode />}
          />
          {editor.isActive('codeBlock') && (
              <select
                  className="ml-2 bg-white border border-gray-300 rounded px-2 py-1 text-xs font-sans outline-none focus:ring-1 focus:ring-brand"
                  value={editor.getAttributes('codeBlock').language || ''}
                  onChange={(e) => setLanguage(e.target.value)}
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                    <option key={lang.value || 'auto'} value={lang.value || ''}>
                      {lang.label}
                    </option>
                ))}
              </select>
          )}
          <MenuButton
              onClick={() => openImageModal()}
              icon={<LuImage />}
              active={isModalOpen}
          />
          <MenuButton
              onClick={setLink}
              active={editor.isActive('link')}
              icon={<LuLink />}
          />

          {/* Przycisk do szybkiego usuwania linku */}
          {editor.isActive('link') && (
              <MenuButton
                  onClick={() => editor.chain().focus().unsetLink().run()}
                  icon={<LuUnlink />}
              />
          )}
        </div>

        <EditorContent editor={editor} className="font-serif"/>

        {isModalOpen && (
            <ImageSelectorModal
                folderId={folderId}
                initialData={initialImageData}
                onClose={() => setIsModalOpen(false)}
                onSelect={handleImageInsert}
            />
        )}
      </div>
  )
}

function MenuButton({onClick, active, icon, disabled}) {
  return (
      <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          className={`
            p-2 rounded transition-all
            ${active ? 'bg-brand text-white' : 'bg-transparent text-gray-600 hover:bg-gray-200'}
            ${disabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
          `}
      >
        <span className="text-lg">{icon}</span>
      </button>
  )
}