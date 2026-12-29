import { useState, useRef, useEffect, useMemo, forwardRef } from 'react'
import { LiaPlusSolid, LiaSearchSolid, LiaSpinnerSolid } from 'react-icons/lia'
import { debounce } from '~/utils/helpers'
import InputError from '~/components/InputError'

const ComboboxField = forwardRef(function ComboboxField({
                                                          id,
                                                          label,
                                                          error,
                                                          className = '',
                                                          value,
                                                          initialLabel = '',
                                                          onSearch,
                                                          onChange,
                                                          onCreateNew,
                                                          placeholder = 'Wpisz min. 3 znaki...',
                                                          required = false
                                                        }, ref) {
  const [query, setQuery] = useState('')
  const [options, setOptions] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const containerRef = useRef(null)

  const errorId = `${id}-error`

  useEffect(() => {
    if (initialLabel && !query) {
      setQuery(initialLabel)
    }
  }, [initialLabel])

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const debouncedSearch = useMemo(
      () =>
          debounce(async (searchTerm) => {
            if (searchTerm.trim().length < 3) {
              setOptions([])
              setIsLoading(false)
              setIsOpen(false)
              return
            }

            setIsLoading(true)
            try {
              if (onSearch) {
                const results = await onSearch(searchTerm.trim())
                setOptions(results || [])
                setIsOpen(true)
              }
            } catch (err) {
              console.error("Błąd podczas wyszukiwania:", err)
              setOptions([])
            } finally {
              setIsLoading(false)
            }
          }, 400),
      [onSearch]
  )

  function handleInputChange(e) {
    const val = e.target.value
    setQuery(val)
    setHighlightedIndex(-1)

    if (!val) {
      onChange('')
      setOptions([])
      setIsOpen(false)
    } else {
      debouncedSearch(val)
    }
  }

  function handleSelect(option) {
    setIsOpen(false)
    setQuery(option.label)
    onChange(option.value)
    setHighlightedIndex(-1)
  }

  function handleCreate() {
    setIsOpen(false)
    if (query.trim().length >= 3 && onCreateNew) {
      onCreateNew(query.trim())
    }
  }

  function handleKeyDown(e) {
    if (!isOpen) {
      if (e.key === 'ArrowDown' && query.trim().length >= 3) {
        setIsOpen(true)
      }
      return
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlightedIndex(prev => (prev < options.length - 1 ? prev + 1 : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlightedIndex(prev => (prev > 0 ? prev - 1 : options.length - 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      e.stopPropagation()
      if (highlightedIndex >= 0 && options[highlightedIndex]) {
        handleSelect(options[highlightedIndex])
      } else if (showCreateOption) {
        handleCreate()
      }
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setIsOpen(false)
    }
  }

  const showCreateOption = query.trim().length >= 3 && !options.some(o => o.label.toLowerCase() === query.trim().toLowerCase())

  return (
      <div className={`relative ${className}`} ref={containerRef}>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label} {required && <span className="text-red-500">*</span>}
        </label>

        <div className="relative mt-1 flex items-center">
          <div className="relative flex-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              {isLoading ? (
                  <LiaSpinnerSolid className="h-4 w-4 animate-spin text-gray-400" />
              ) : (
                  <LiaSearchSolid className="h-4 w-4 text-gray-400" />
              )}
            </div>
            <input
                ref={ref}
                id={id}
                type="text"
                value={query}
                onChange={handleInputChange}
                onFocus={() => {
                  if (query.trim().length >= 3 && options.length > 0) setIsOpen(true)
                }}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                autoComplete="off"
                data-lpignore="true"
                role="combobox"
                aria-expanded={isOpen}
                aria-autocomplete="list"
                aria-controls={`${id}-listbox`}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? errorId : undefined}
                className={`block w-full rounded-md pl-9 pr-3 py-2 text-sm shadow-sm dark:bg-gray-900 dark:text-gray-100 ${
                    error
                        ? 'border-red-400 focus:border-red-600 focus:ring-red-600 dark:border-red-500 dark:focus:border-red-400 dark:focus:ring-red-400'
                        : 'border-gray-300 focus:border-primary-600 focus:ring-primary-600 dark:border-gray-400 dark:focus:border-primary-300 dark:focus:ring-primary-300'
                }`}
            />
          </div>

          {query.trim().length >= 3 && (
              <button
                  type="button"
                  onClick={handleCreate}
                  className="ml-2 inline-flex items-center justify-center rounded-md bg-primary-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 dark:bg-primary-500 dark:hover:bg-primary-400"
                  title={`Dodaj "${query}" jako nowy składnik`}
              >
                <LiaPlusSolid className="h-5 w-5" />
                <span className="sr-only">Dodaj nowy</span>
              </button>
          )}
        </div>

        {isOpen && query.trim().length >= 3 && (
            <ul
                id={`${id}-listbox`}
                role="listbox"
                className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:bg-gray-800 dark:ring-gray-700 sm:text-sm"
            >
              {options.length > 0 ? (
                  options.map((option, index) => {
                    const isHighlighted = index === highlightedIndex
                    return (
                        <li
                            key={option.value}
                            role="option"
                            aria-selected={String(option.value) === String(value)}
                            onClick={() => handleSelect(option)}
                            onMouseEnter={() => setHighlightedIndex(index)}
                            className={`cursor-pointer select-none px-4 py-2 ${
                                isHighlighted
                                    ? 'bg-primary-600 text-white dark:bg-primary-700 dark:text-white'
                                    : 'text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700'
                            }`}
                        >
                          {option.label}
                        </li>
                    )
                  })
              ) : !isLoading ? (
                  <li className="select-none px-4 py-2 text-gray-500 dark:text-gray-400">
                    Brak pasujących składników.
                  </li>
              ) : (
                  <li className="select-none px-4 py-2 text-gray-500 dark:text-gray-400">
                    Wyszukiwanie...
                  </li>
              )}

              {showCreateOption && (
                  <li
                      onClick={handleCreate}
                      className="cursor-pointer select-none border-t border-gray-100 px-4 py-2.5 text-primary-600 hover:bg-primary-50 dark:border-gray-700 dark:text-primary-400 dark:hover:bg-gray-900 font-medium flex items-center gap-2"
                  >
                    <LiaPlusSolid className="h-4 w-4" />
                    <span>Dodaj nowy składnik: &quot;<strong>{query}</strong>&quot;</span>
                  </li>
              )}
            </ul>
        )}

        <InputError id={errorId} error={error} />
      </div>
  )
})

export default ComboboxField