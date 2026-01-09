import { useState, useRef } from 'react'
import { Icons } from '@nexus/icons'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  Button,
  Input,
} from '../index'
import { cn } from '@nexus/lib'

export interface FilterOption {
  id: string
  label: string
  count?: number
  icon?: any
  options?: FilterOption[]
}

interface UnifiedSearchProps {
  placeholder?: string
  query: string
  onSearch: (query: string) => void
  resultsCount?: number
  filterOptions?: FilterOption[]
  selectedFilters?: string[]
  onFilterChange?: (filters: string[]) => void
  className?: string
}

export function UnifiedSearchBox({
  placeholder = 'Search...',
  query,
  onSearch,
  resultsCount,
  filterOptions = [],
  selectedFilters = [],
  onFilterChange,
  className,
}: UnifiedSearchProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const activeFilterCount = selectedFilters.length
  const isFilterActive = activeFilterCount > 0

  const handleInputRightClick = (e: React.MouseEvent) => {
    e.preventDefault()
    onSearch('')
    inputRef.current?.focus()
  }

  const handleFilterRightClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (onFilterChange) {
      onFilterChange([])
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      onSearch('')
      inputRef.current?.blur()
    }
  }

  const toggleFilter = (id: string) => {
    if (!onFilterChange) return
    const newSelected = selectedFilters.includes(id)
      ? selectedFilters.filter((s) => s !== id)
      : [...selectedFilters, id]
    onFilterChange(newSelected)
  }

  const renderFilterOption = (opt: FilterOption) => {
    const isSelected = selectedFilters.includes(opt.id)
    const hasSubMenu = opt.options && opt.options.length > 0

    if (hasSubMenu) {
      return (
        <DropdownMenuSub key={opt.id}>
          <DropdownMenuSubTrigger className="py-1.5 px-2 text-xs h-8 mb-0.5 rounded-lg">
            <div className="flex items-center gap-2.5 flex-1">
              {opt.icon && <opt.icon size={15} className="text-muted-foreground" />}
              <span>{opt.label}</span>
              {opt.count !== undefined && (
                <span className="ml-auto text-[10px] text-muted-foreground">{opt.count}</span>
              )}
            </div>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-48 rounded-xl p-1.5">
            {opt.options!.map((subOpt) => renderFilterOption(subOpt))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      )
    }

    return (
      <DropdownMenuItem
        key={opt.id}
        className={cn(
          'py-1.5 px-2 text-xs h-8 mb-0.5 rounded-lg cursor-pointer flex items-center justify-between',
          isSelected && 'bg-accent text-accent-foreground font-medium'
        )}
        onClick={(e) => {
          e.preventDefault()
          toggleFilter(opt.id)
        }}
      >
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          {opt.icon && (
            <opt.icon
              size={15}
              className={cn('shrink-0', isSelected ? 'text-primary' : 'text-muted-foreground')}
            />
          )}
          <span className="truncate">{opt.label}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-2">
          {opt.count !== undefined && (
            <span className="text-[10px] text-muted-foreground/60">{opt.count}</span>
          )}
          {isSelected && <Icons.Check size={14} className="text-primary" />}
        </div>
      </DropdownMenuItem>
    )
  }

  return (
    <div className={cn('relative flex items-center group/search', className)}>
      <div className="absolute left-3 text-muted-foreground/50 group-focus-within/search:text-primary/70 transition-colors pointer-events-none">
        <Icons.Search size={15} strokeWidth={2.5} />
      </div>

      <Input
        ref={inputRef}
        value={query}
        onChange={(e) => onSearch(e.target.value)}
        onKeyDown={handleKeyDown}
        onContextMenu={handleInputRightClick}
        placeholder={placeholder}
        className="pl-9 pr-12 h-9 bg-muted/20 border-border/40 hover:bg-muted/30 focus:bg-background focus:ring-1 focus:ring-primary/20 focus:border-primary/30 transition-all rounded-xl text-sm"
      />

      <div className="absolute right-1 flex items-center gap-0.5 pr-1">
        <DropdownMenu open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onContextMenu={handleFilterRightClick}
              className={cn(
                'h-7 w-7 rounded-lg transition-all',
                isFilterActive
                  ? 'bg-primary/10 text-primary hover:bg-primary/20'
                  : 'text-muted-foreground/40 hover:text-foreground hover:bg-muted/50'
              )}
            >
              <div className="relative">
                <Icons.Filter size={14} strokeWidth={isFilterActive ? 2.5 : 2} />
                {isFilterActive && (
                  <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-primary rounded-full ring-2 ring-background" />
                )}
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 shadow-2xl border-border/40">
            <div className="px-2 py-1.5 mb-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                  Filter Results
                </span>
                {isFilterActive && (
                  <button
                    onClick={() => onFilterChange?.([])}
                    className="text-[10px] text-primary hover:underline font-medium"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>
            {filterOptions.map((opt) => renderFilterOption(opt))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
