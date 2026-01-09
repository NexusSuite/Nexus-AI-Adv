import { Icons } from '@nexus/icons'
import { cn } from '@nexus/lib'

interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size'> {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  className?: string
  size?: 'sm' | 'md'
  endAdornment?: React.ReactNode
}

const sizeMap = {
  sm: { input: 'py-1 pl-7 text-xs', icon: 14, iconLeft: 'left-2' },
  md: { input: 'py-1.5 pl-8 text-xs', icon: 16, iconLeft: 'left-2.5' },
}

export function SearchInput({
  placeholder = 'Search...',
  value,
  onChange,
  className,
  size = 'md',
  endAdornment,
  ...props
}: SearchInputProps) {
  const sizes = sizeMap[size]

  return (
    <div className="relative w-full group">
      <Icons.Search
        size={sizes.icon}
        className={cn('absolute top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none', sizes.iconLeft)}
      />

      <input
        {...props}
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'w-full rounded-md border border-input bg-muted/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring transition-colors focus:bg-transparent',
          sizes.input,
          endAdornment ? 'pr-9' : 'pr-2',
          className
        )}
      />

      {endAdornment && (
        <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [&:has([data-state=open])]:opacity-100 transition-opacity duration-200">
          {endAdornment}
        </div>
      )}
    </div>
  )
}
