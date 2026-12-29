// app/frontend/components/TiptapEditor.jsx
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import TextAlign from '@tiptap/extension-text-align'
import {
  LiaBoldSolid,
  LiaItalicSolid,
  LiaStrikethroughSolid,
  LiaListUlSolid,
  LiaListOlSolid,
  LiaQuoteLeftSolid,
  LiaLinkSolid,
  LiaUnlinkSolid,
  LiaAlignLeftSolid,
  LiaAlignCenterSolid,
  LiaAlignRightSolid,
  LiaAlignJustifySolid,
} from 'react-icons/lia'
import {useEffect} from "react";

export default function TiptapEditor({ value, onChange, error }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          className: 'text-primary-600 underline dark:text-primary-400 cursor-pointer',
        },
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
    editorProps: {
      attributes: {
        className: 'min-h-[240px] w-full p-4 text-sm text-gray-900 outline-none focus:outline-none dark:text-gray-100',
      },
    },
  })

  useEffect(() => {
    if (editor && value !== undefined && value !== editor.getHTML()) {
      // Sprawdzamy, czy treść rzeczywiście się różni, aby nie zapętlić kursorów
      const isSame = editor.getHTML() === value
      if (!isSame) {
        editor.commands.setContent(value || '')
      }
    }
  }, [value, editor])

  if (!editor) {
    return null
  }

  // Funkcja obsługująca okno dialogowe linku
  const setLink = () => {
    const previousUrl = editor.getAttributes('link').href
    const url = window.prompt('Wprowadź adres URL linku:', previousUrl)

    if (url === null) {
      return
    }

    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      return
    }

    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
  }

  const ToolbarButton = ({ onClick, isActive, disabled, title, children }) => (
      <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          title={title}
          className={`p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed ${
              isActive ? 'bg-gray-200 dark:bg-gray-700 text-primary-700 dark:text-primary-300 font-bold' : ''
          }`}
      >
        {children}
      </button>
  )

  const ToolbarDivider = () => (
      <div className="mx-1 h-4 w-px bg-gray-300 dark:bg-gray-700" />
  )

  return (
      <div className={`w-full rounded-md border bg-white dark:bg-gray-900 overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 focus-within:border-transparent ${
          error ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'
      }`}>
        {/* Pasek narzędzi */}
        <div className="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-gray-50 px-3 py-2 dark:border-gray-700 dark:bg-gray-800/50">

          {/* Podstawowe formatowanie */}
          <ToolbarButton
              onClick={() => editor.chain().focus().toggleBold().run()}
              isActive={editor.isActive('bold')}
              title="Pogrubienie"
          >
            <LiaBoldSolid className="h-5 w-5" />
          </ToolbarButton>

          <ToolbarButton
              onClick={() => editor.chain().focus().toggleItalic().run()}
              isActive={editor.isActive('italic')}
              title="Kursywa"
          >
            <LiaItalicSolid className="h-5 w-5" />
          </ToolbarButton>

          <ToolbarButton
              onClick={() => editor.chain().focus().toggleStrike().run()}
              isActive={editor.isActive('strike')}
              title="Przekreślenie"
          >
            <LiaStrikethroughSolid className="h-5 w-5" />
          </ToolbarButton>

          <ToolbarDivider />

          {/* Nagłówki */}
          <ToolbarButton
              onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
              isActive={editor.isActive('heading', { level: 2 })}
              title="Nagłówek 2"
          >
            <span className="flex items-center text-xs font-bold px-0.5">H2</span>
          </ToolbarButton>

          <ToolbarButton
              onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
              isActive={editor.isActive('heading', { level: 3 })}
              title="Nagłówek 3"
          >
            <span className="flex items-center text-xs font-bold px-0.5">H3</span>
          </ToolbarButton>

          <ToolbarDivider />

          {/* Wyrównanie tekstu */}
          <ToolbarButton
              onClick={() => editor.chain().focus().setTextAlign('left').run()}
              isActive={editor.isActive({ textAlign: 'left' })}
              title="Wyrównaj do lewej"
          >
            <LiaAlignLeftSolid className="h-5 w-5" />
          </ToolbarButton>

          <ToolbarButton
              onClick={() => editor.chain().focus().setTextAlign('center').run()}
              isActive={editor.isActive({ textAlign: 'center' })}
              title="Wyśrodkuj"
          >
            <LiaAlignCenterSolid className="h-5 w-5" />
          </ToolbarButton>

          <ToolbarButton
              onClick={() => editor.chain().focus().setTextAlign('right').run()}
              isActive={editor.isActive({ textAlign: 'right' })}
              title="Wyrównaj do prawej"
          >
            <LiaAlignRightSolid className="h-5 w-5" />
          </ToolbarButton>

          <ToolbarButton
              onClick={() => editor.chain().focus().setTextAlign('justify').run()}
              isActive={editor.isActive({ textAlign: 'justify' })}
              title="Wyjustuj"
          >
            <LiaAlignJustifySolid className="h-5 w-5" />
          </ToolbarButton>

          <ToolbarDivider />

          {/* Listy i Cytat */}
          <ToolbarButton
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              isActive={editor.isActive('bulletList')}
              title="Lista wypunktowana"
          >
            <LiaListUlSolid className="h-5 w-5" />
          </ToolbarButton>

          <ToolbarButton
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              isActive={editor.isActive('orderedList')}
              title="Lista numerowana"
          >
            <LiaListOlSolid className="h-5 w-5" />
          </ToolbarButton>

          <ToolbarButton
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
              isActive={editor.isActive('blockquote')}
              title="Cytat"
          >
            <LiaQuoteLeftSolid className="h-5 w-5" />
          </ToolbarButton>

          <ToolbarDivider />

          {/* Linki */}
          <ToolbarButton
              onClick={setLink}
              isActive={editor.isActive('link')}
              title="Wstaw / Edytuj link"
          >
            <LiaLinkSolid className="h-5 w-5" />
          </ToolbarButton>

          <ToolbarButton
              onClick={() => editor.chain().focus().unsetLink().run()}
              disabled={!editor.isActive('link')}
              title="Usuń link"
          >
            <LiaUnlinkSolid className="h-5 w-5" />
          </ToolbarButton>

        </div>

        {/* Zawartość edytora ze stałym wrapperem prose */}
        <div className="prose dark:prose-invert max-w-none">
          <EditorContent editor={editor} />
        </div>

        {error && <p className="p-2 text-sm text-red-600 bg-red-50 dark:bg-red-950/50">{error}</p>}
      </div>
  )
}