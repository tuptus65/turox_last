import React, { useState, useRef } from 'react'
import InputError from '~/components/InputError'

export default function FileField({ id, label, error, hint, className = '', ...inputProps }) {
  const [fileList, setFileList] = useState([])
  const inputRef = useRef(null)

  const errorId = `${id}-error`
  const hintId = hint ? `${id}-hint` : undefined
  const describedBy = [error ? errorId : null, hintId].filter(Boolean).join(' ') || undefined

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files)

    // Filtrujemy duplikaty (np. gdyby ktoś wybrał ten sam plik dwa razy)
    const existingNames = new Set(fileList.map(f => f.name + f.size))
    const uniqueNewFiles = newFiles.filter(f => !existingNames.has(f.name + f.size))

    const updatedFiles = [...fileList, ...uniqueNewFiles]
    updateFilesAndInput(updatedFiles)
  }

  const removeFile = (indexToRemove) => {
    const updatedFiles = fileList.filter((_, index) => index !== indexToRemove)
    updateFilesAndInput(updatedFiles)
  }

  const updateFilesAndInput = (files) => {
    setFileList(files)

    // Synchronizujemy stan z natywnym inputem bez wywoływania eventów change
    if (inputRef.current) {
      const dataTransfer = new DataTransfer()
      files.forEach(file => dataTransfer.items.add(file))
      inputRef.current.files = dataTransfer.files
    }
  }

  return (
      <div className={className}>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
        {hint && (
            <p id={hintId} className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
              {hint}
            </p>
        )}
        <input
            ref={inputRef}
            id={id}
            name={id}
            type="file"
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={describedBy}
            className={`mt-1 block w-full text-sm text-gray-500 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 dark:file:bg-gray-800 dark:file:text-primary-300 hover:file:bg-blue-100 dark:hover:file:bg-gray-700 cursor-pointer rounded-md shadow-sm dark:bg-gray-900 ${
                error
                    ? 'border-red-400 focus:border-red-600 focus:ring-red-600 dark:border-red-500 dark:focus:border-red-400 dark:focus:ring-red-400'
                    : 'border-gray-300 focus:border-primary-600 focus:ring-primary-600 dark:border-gray-400 dark:focus:border-primary-300 dark:focus:ring-primary-300'
            }`}
            onChange={handleFileChange}
            {...inputProps}
        />

        {fileList.length > 0 && (
            <ul className="mt-2 space-y-1.5">
              {fileList.map((file, index) => (
                  <li
                      key={`${file.name}-${index}`}
                      className="flex items-center justify-between text-xs bg-gray-50 dark:bg-gray-800/60 px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300"
                  >
              <span className="truncate max-w-[85%] font-medium" title={file.name}>
                {file.name} <span className="text-gray-400 font-normal">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
              </span>
                    <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="text-red-500 hover:text-red-700 dark:hover:text-red-400 font-bold px-1.5 py-0.5 rounded transition-colors"
                        title="Usuń plik z listy"
                    >
                      ✕
                    </button>
                  </li>
              ))}
            </ul>
        )}

        <InputError id={errorId} error={error} />
      </div>
  )
}