'use client'

import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CustomSelectOption {
  value: string
  label: string
  description?: string
  badge?: string
  disabled?: boolean
}

export interface CustomSelectProps {
  id?: string
  name?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  options: CustomSelectOption[]
  placeholder?: string
  panelTitle?: string
  disabled?: boolean
  required?: boolean
  ariaLabel?: string
  ariaDescribedBy?: string
  ariaInvalid?: boolean
  title?: string
  align?: 'start' | 'end'
  variant?: 'default' | 'header'
  wrapperClassName?: string
  triggerClassName?: string
  panelClassName?: string
  chevronClassName?: string
  renderValue?: (option: CustomSelectOption | undefined) => ReactNode
}

export function CustomSelect({
  id,
  name,
  value,
  defaultValue,
  onValueChange,
  options,
  placeholder = 'Select',
  panelTitle,
  disabled = false,
  required = false,
  ariaLabel,
  ariaDescribedBy,
  ariaInvalid = false,
  title,
  align = 'start',
  variant = 'default',
  wrapperClassName,
  triggerClassName,
  panelClassName,
  chevronClassName,
  renderValue,
}: CustomSelectProps) {
  const generatedId = useId()
  const triggerId = id ?? `${generatedId}-trigger`
  const listboxId = `${generatedId}-listbox`

  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = useState<string>(
    () => defaultValue ?? options[0]?.value ?? '',
  )
  const currentValue = isControlled ? value : internalValue

  const [open, setOpen] = useState(false)
  const [openAbove, setOpenAbove] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  const containerRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([])

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === currentValue),
    [options, currentValue],
  )

  const selectedIndex = useMemo(
    () => options.findIndex((opt) => opt.value === currentValue),
    [options, currentValue],
  )

  useEffect(() => {
    if (!open) return

    function handleOutsideMouseDown(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function handleCaptureKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        event.stopPropagation()
        setOpen(false)
        document.getElementById(triggerId)?.focus()
      }
    }

    document.addEventListener('mousedown', handleOutsideMouseDown)
    document.addEventListener('keydown', handleCaptureKeyDown, true)
    return () => {
      document.removeEventListener('mousedown', handleOutsideMouseDown)
      document.removeEventListener('keydown', handleCaptureKeyDown, true)
    }
  }, [open, triggerId])

  useLayoutEffect(() => {
    const panel = panelRef.current
    const container = containerRef.current
    if (!open || !panel || !container) {
      setOpenAbove(false)
      return
    }

    function updatePosition() {
      const el = panelRef.current
      const wrap = containerRef.current
      if (!el || !wrap) return

      const triggerRect = wrap.getBoundingClientRect()
      const panelHeight = el.offsetHeight
      const spaceBelow = window.innerHeight - triggerRect.bottom - 12
      const spaceAbove = triggerRect.top - 12
      setOpenAbove(spaceBelow < panelHeight && spaceAbove > panelHeight)

      el.style.transform = ''
      const rect = el.getBoundingClientRect()
      const padding = 12
      let deltaX = 0
      if (rect.right > window.innerWidth - padding) {
        deltaX = window.innerWidth - padding - rect.right
      }
      if (rect.left + deltaX < padding) {
        deltaX = padding - rect.left
      }
      if (Math.abs(deltaX) > 0.5) {
        el.style.transform = `translateX(${Math.round(deltaX)}px)`
      }
    }

    updatePosition()
    window.addEventListener('resize', updatePosition)
    return () => window.removeEventListener('resize', updatePosition)
  }, [open, options.length])

  useEffect(() => {
    if (!open) return
    const idx = activeIndex >= 0 ? activeIndex : selectedIndex
    if (idx >= 0) {
      optionRefs.current[idx]?.scrollIntoView({ block: 'nearest' })
    }
  }, [open, activeIndex, selectedIndex])

  function selectValue(nextValue: string) {
    if (!isControlled) {
      setInternalValue(nextValue)
    }
    onValueChange?.(nextValue)
    setOpen(false)
    setActiveIndex(-1)
  }

  function findNextEnabled(start: number, step: 1 | -1) {
    if (options.length === 0) return -1
    for (let offset = 1; offset <= options.length; offset += 1) {
      const idx = (start + step * offset + options.length * 2) % options.length
      if (!options[idx]?.disabled) return idx
    }
    return -1
  }

  function openDropdown() {
    if (disabled) return
    const initialIdx =
      selectedIndex >= 0 && !options[selectedIndex]?.disabled
        ? selectedIndex
        : options.findIndex((o) => !o.disabled)
    setActiveIndex(initialIdx)
    setOpen(true)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (!open) {
        openDropdown()
      } else {
        setActiveIndex((cur) => findNextEnabled(cur < 0 ? selectedIndex : cur, 1))
      }
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) {
        openDropdown()
      } else {
        setActiveIndex((cur) => findNextEnabled(cur < 0 ? 0 : cur, -1))
      }
      return
    }

    if (event.key === 'Home' && open) {
      event.preventDefault()
      setActiveIndex(options.findIndex((o) => !o.disabled))
      return
    }

    if (event.key === 'End' && open) {
      event.preventDefault()
      for (let i = options.length - 1; i >= 0; i -= 1) {
        if (!options[i]?.disabled) {
          setActiveIndex(i)
          break
        }
      }
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!open) {
        openDropdown()
      } else if (activeIndex >= 0 && options[activeIndex] && !options[activeIndex].disabled) {
        selectValue(options[activeIndex].value)
      } else {
        setOpen(false)
      }
      return
    }

    if (event.key === 'Tab' && open) {
      setOpen(false)
      return
    }

    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const char = event.key.toLocaleLowerCase()
      const startFrom = open ? Math.max(0, activeIndex + 1) : 0
      const ordered = [...options.slice(startFrom), ...options.slice(0, startFrom)]
      const match = ordered.find(
        (opt) => !opt.disabled && opt.label.toLocaleLowerCase().startsWith(char),
      )
      if (match) {
        const idx = options.indexOf(match)
        if (open) {
          setActiveIndex(idx)
        } else {
          selectValue(match.value)
        }
      }
    }
  }

  return (
    <div ref={containerRef} className={cn('relative w-full', wrapperClassName)}>
      {name && (
        <input
          type="hidden"
          name={name}
          value={currentValue}
          required={required}
        />
      )}

      <button
        id={triggerId}
        type="button"
        disabled={disabled}
        title={title}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={open && activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined}
        aria-invalid={ariaInvalid}
        onClick={() => (open ? setOpen(false) : openDropdown())}
        onKeyDown={handleKeyDown}
        className={cn(
          'flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border text-start text-sm font-medium outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-60',
          variant === 'default' && [
            'h-12 border-input bg-card px-3 text-foreground hover:border-[#3c8ea5]/60 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30',
            open && 'border-[#3c8ea5] ring-2 ring-[#3c8ea5]/20',
            ariaInvalid && 'border-destructive text-destructive ring-destructive/20',
          ],
          variant === 'header' && [
            'h-9 border-white/20 bg-white/5 px-2.5 text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/80',
            open && 'border-white/60 bg-white/15 ring-2 ring-white/35',
          ],
          triggerClassName,
        )}
      >
        <span
          className={cn(
            'min-w-0 flex-1 truncate',
            !selectedOption && variant === 'default' && 'text-muted-foreground',
          )}
        >
          {renderValue
            ? renderValue(selectedOption)
            : selectedOption
              ? selectedOption.label
              : placeholder}
        </span>
        <ChevronDown
          className={cn(
            'size-4 shrink-0 transition-transform duration-150',
            variant === 'header' ? 'text-white/80' : 'text-muted-foreground',
            open && (variant === 'header' ? 'rotate-180 text-white' : 'rotate-180 text-[#3c8ea5]'),
            chevronClassName,
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          ref={panelRef}
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel ?? panelTitle}
          className={cn(
            'absolute z-[60] w-max min-w-full max-w-[min(92vw,340px)] overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl',
            openAbove ? 'bottom-[calc(100%+8px)]' : 'top-[calc(100%+8px)]',
            align === 'end' ? 'end-0' : 'start-0',
            panelClassName,
          )}
        >
          {panelTitle && (
            <div className="border-b border-border px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {panelTitle}
            </div>
          )}
          <div className="max-h-[420px] overflow-y-auto p-1.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {options.map((option, index) => {
              const isSelected = option.value === currentValue
              const isHighlighted = activeIndex === index
              return (
                <button
                  key={`${option.value}-${index}`}
                  ref={(el) => {
                    optionRefs.current[index] = el
                  }}
                  id={`${listboxId}-opt-${index}`}
                  type="button"
                  role="option"
                  disabled={option.disabled}
                  aria-selected={isSelected}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => {
                    if (!option.disabled) setActiveIndex(index)
                  }}
                  onClick={() => {
                    if (!option.disabled) selectValue(option.value)
                  }}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-start text-sm transition-colors outline-none',
                    isSelected
                      ? 'bg-[#ebf7fa] font-semibold text-[#286c80]'
                      : isHighlighted
                        ? 'bg-[#ebf7fa]/70 text-[#286c80]'
                        : 'font-medium text-foreground hover:bg-[#ebf7fa]/70 hover:text-[#286c80]',
                    option.disabled &&
                      'cursor-not-allowed opacity-45 hover:bg-transparent hover:text-foreground',
                  )}
                >
                  <span className="flex min-w-0 flex-1 items-center gap-2.5">
                    {option.badge && (
                      <span
                        className={cn(
                          'inline-flex shrink-0 items-center justify-center rounded-md px-1.5 py-0.5 text-xs font-bold tracking-wide',
                          isSelected
                            ? 'bg-[#3c8ea5] text-white'
                            : 'bg-secondary text-secondary-foreground',
                        )}
                      >
                        {option.badge}
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{option.label}</span>
                      {option.description && (
                        <span className="block truncate text-xs font-normal text-muted-foreground">
                          {option.description}
                        </span>
                      )}
                    </span>
                  </span>
                  {isSelected && (
                    <Check className="size-4 shrink-0 text-[#3c8ea5]" aria-hidden="true" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
