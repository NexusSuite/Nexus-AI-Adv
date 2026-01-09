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
} from '../../index'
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
        onClick={(e) => {
          e.preventDefault()
          toggleFilter(opt.id)
        }}
        className={cn(
          'py-1.5 px-2 cursor-pointer transition-colors flex items-center gap-2.5 text-xs rounded-lg mb-0.5 h-8 hover:bg-muted/50',
          isSelected && 'bg-blue-500/10 hover:bg-blue-500/15 text-blue-700 dark:text-blue-300 font-medium'
        )}
      >
        {opt.icon && (
          <opt.icon
            size={15}
            className={cn(isSelected ? 'text-blue-600 dark:text-blue-400' : 'text-muted-foreground')}
          />
        )}

        <span className="flex-1">{opt.label}</span>

        {opt.count !== undefined && (
          <span className={cn('text-[10px]', isSelected ? 'opacity-100' : 'opacity-70')}>{opt.count}</span>
        )}

        {isSelected && <Icons.Check size={12} className="text-blue-600 dark:text-blue-400" />}
      </DropdownMenuItem>
    )
  }

  return (
    <div className={cn('relative w-full group py-0', className)} onContextMenu={handleInputRightClick}>
      {/* Search Icon */}
      <Icons.Search
        size={13}
        strokeWidth={2.5}
        className={cn(
          'absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none z-10 transition-colors',
          query ? 'text-primary' : 'text-muted-foreground/50'
        )}
      />

      <Input
        ref={inputRef}
        placeholder={placeholder}
        value={query}
        onChange={(e) => onSearch(e.target.value)}
        onKeyDown={handleKeyDown}
        className={cn(
          'w-full h-7 text-xs rounded-lg pl-8 bg-muted/20 border-input transition-all placeholder:text-muted-foreground/70',
          'focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none focus:border-primary focus:bg-transparent shadow-none',
          (resultsCount !== undefined && query.length > 0) || filterOptions.length > 0 ? 'pr-16' : 'pr-2'
        )}
      />

      {/* End Adornments Container */}
      <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5 z-10">
        {/* Result Count Badge */}
        {resultsCount !== undefined && query.length > 0 && (
          <span className="text-[9px] bg-muted/80 text-foreground px-1.5 py-0.5 rounded-[4px] font-medium whitespace-nowrap tabular-nums animate-in fade-in zoom-in-50 duration-200 mr-1">
            {resultsCount > 99 ? '99+' : resultsCount}
          </span>
        )}

        {/* Filter Button & Popover */}
        {filterOptions.length > 0 && (
          <DropdownMenu open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <DropdownMenuTrigger asChild>
              <div onContextMenu={handleFilterRightClick}>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    'h-6 w-5 rounded-md text-muted-foreground/60 transition-all duration-200 relative hover:bg-transparent shadow-none',
                    isFilterActive || isFilterOpen
                      ? 'text-primary hover:text-primary opacity-100'
                      : 'hover:text-foreground opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
                  )}
                >
                  <Icons.Filter size={9} strokeWidth={2} />
                  {isFilterActive && (
                    <span className="absolute -top-[-4px] -right-[-1px] flex h-2 w-2 items-center justify-center rounded-full bg-primary text-[6px] font-bold text-primary-foreground ring-1 ring-background shadow-sm">
                      {activeFilterCount}
                    </span>
                  )}
                </Button>
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-48 p-1.5 rounded-xl shadow-xl border-border/50">
              <div className="max-h-[300px] overflow-y-auto scrollbar-thin">
                {filterOptions.length === 0 ? (
                  <div className="py-6 flex flex-col items-center justify-center text-muted-foreground opacity-50">
                    <span className="text-xs">No Filters</span>
                  </div>
                ) : (
                  <div className="space-y-1">{filterOptions.map((opt) => renderFilterOption(opt))}</div>
                )}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  )
}
