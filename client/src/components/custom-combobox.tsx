import * as React from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

/**
 * CONTEXT
 * Provides the shared state between the Root and Sub-components
 */
const ComboboxContext = React.createContext<{
  items: any[];
  onSelect: (item: any) => void;
  selectedValue: any;
} | null>(null);

/**
 * ROOT: <Combobox />
 */
export const Combobox = ({
  items = [],
  value,
  onValueChange,
  children,
}: any) => {
  const [open, setOpen] = React.useState(false);

  // We set the context so deep items can trigger changes and show checkmarks
  const contextValue = React.useMemo(
    () => ({
      items,
      onSelect: (item: any) => {
        onValueChange(item);
        setOpen(false);
      },
      selectedValue: value?.value,
    }),
    [items, value, onValueChange],
  );

  return (
    <ComboboxContext.Provider value={contextValue}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="truncate">
              {value ? value.label : "Select item..."}
            </span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[var(--radix-popover-trigger-width)] p-0 z-[9999]"
          align="start"
        >
          <Command className="w-full h-full overflow-hidden">
            {children}
          </Command>
        </PopoverContent>
      </Popover>
    </ComboboxContext.Provider>
  );
};

/**
 * INPUT: <ComboboxInput />
 */
export const ComboboxInput = ({ placeholder }: { placeholder?: string }) => (
  <div className="flex items-center border-b px-3" cmpl-part="input-wrapper">
    <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
    <CommandInput
      placeholder={placeholder}
      className="flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
    />
  </div>
);

/**
 * CONTENT: <ComboboxContent />
 */
export const ComboboxContent = ({
  children,
}: {
  children: React.ReactNode;
}) => <>{children}</>;

/**
 * EMPTY: <ComboboxEmpty />
 */
export const ComboboxEmpty = ({ children }: { children: React.ReactNode }) => (
  <CommandEmpty className="py-6 text-center text-sm">{children}</CommandEmpty>
);

/**
 * LIST: <ComboboxList />
 * Handles both Function-children (Simple) and Node-children (Grouped)
 */
export const ComboboxList = ({ children, className }: any) => {
  const context = React.useContext(ComboboxContext);

  return (
    <CommandList
      className={cn(
        "max-h-[300px] overflow-y-auto overflow-x-hidden p-1",
        className,
      )}
    >
      {typeof children === "function"
        ? context?.items.map((item: any) => children(item))
        : children}
    </CommandList>
  );
};

/**
 * GROUP: <ComboboxGroup />
 */
export const ComboboxGroup = ({ children }: { children: React.ReactNode }) => (
  <CommandGroup className="overflow-hidden p-1 text-foreground">
    {children}
  </CommandGroup>
);

/**
 * LABEL: <ComboboxLabel />
 */
export const ComboboxLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
    {children}
  </div>
);

/**
 * ITEM: <ComboboxItem />
 */
export const ComboboxItem = ({
  value,
  children,
}: {
  value: any;
  children: React.ReactNode;
}) => {
  const context = React.useContext(ComboboxContext);
  if (!context) return null;

  return (
    <CommandItem
      value={value.label} // Search keywords
      onSelect={() => context.onSelect(value)}
      className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-accent aria-selected:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
    >
      <div className="flex items-center justify-between w-full">
        {children}
        <Check
          className={cn(
            "ml-2 h-4 w-4 shrink-0",
            context.selectedValue === value.value ? "opacity-100" : "opacity-0",
          )}
        />
      </div>
    </CommandItem>
  );
};
