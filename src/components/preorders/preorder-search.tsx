"use client";

import {
  useId,
  useEffect,
  useRef,
  useState,
  useTransition,
  type KeyboardEvent,
} from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  Loader2Icon,
  PackageSearchIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { searchPreorderSuggestions } from "@/lib/actions/preorders";
import { cn } from "@/lib/utils";
import {
  PREORDER_WHEN_LABELS,
  type PreorderSuggestion,
} from "@/types/preorder";

const DEBOUNCE_MS = 300;

export function PreorderSearch({
  initialValue,
}: {
  /** The `search` value currently applied to the list (from the URL). */
  initialValue: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const listboxId = useId();

  const [value, setValue] = useState(initialValue);
  // Tracks the `initialValue` we last synced `value` from, so we can
  // detect "the URL changed under us" (e.g. browser back/forward) during
  // render and adjust `value` without a setState-in-effect round trip.
  const [syncedInitialValue, setSyncedInitialValue] = useState(initialValue);
  if (initialValue !== syncedInitialValue) {
    setSyncedInitialValue(initialValue);
    setValue(initialValue);
  }

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [suggestions, setSuggestions] = useState<PreorderSuggestion[]>([]);
  const [isFetching, startFetch] = useTransition();

  const containerRef = useRef<HTMLDivElement>(null);
  // Tracks the most recent query we issued, so a slow, stale response
  // can't clobber the dropdown after the user has kept typing.
  const latestQueryRef = useRef("");

  const debouncedValue = useDebouncedValue(value.trim(), DEBOUNCE_MS);

  // Fire the suggestions lookup whenever the debounced value changes. An
  // empty query just means "nothing to fetch" — the dropdown itself stays
  // closed for an empty value via `showDropdown` below, so there's no need
  // to separately clear `suggestions` in that case.
  useEffect(() => {
    const query = debouncedValue;
    latestQueryRef.current = query;

    if (!query) return;

    startFetch(async () => {
      const results = await searchPreorderSuggestions(query);
      // Ignore out-of-date responses from a query that's since changed.
      if (latestQueryRef.current !== query) return;
      setSuggestions(results);
      setIsOpen(true);
      setActiveIndex(-1);
    });
  }, [debouncedValue]);

  // Close the dropdown on outside click.
  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  function applySearchToList(query: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (query) {
      params.set("search", query);
    } else {
      params.delete("search");
    }
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
    setIsOpen(false);
  }

  function goToPreorder(id: string) {
    setIsOpen(false);
    router.push(`/preorders/${id}`);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!isOpen || suggestions.length === 0) {
      if (event.key === "Enter") {
        event.preventDefault();
        applySearchToList(value.trim());
      }
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (index) => (index - 1 + suggestions.length) % suggestions.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (activeIndex >= 0) {
        goToPreorder(suggestions[activeIndex].id);
      } else {
        applySearchToList(value.trim());
      }
    } else if (event.key === "Escape") {
      setIsOpen(false);
    }
  }

  function handleClear() {
    setValue("");
    setSuggestions([]);
    setIsOpen(false);
    applySearchToList("");
  }

  const showDropdown = isOpen && value.trim().length > 0;

  return (
    <div ref={containerRef} className="relative w-full max-w-sm">
      <div className="relative">
        <SearchIcon className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
        <Input
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls={listboxId}
          aria-autocomplete="list"
          placeholder="Search by product name…"
          className="pr-8 pl-8"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onFocus={() => {
            if (suggestions.length > 0) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
        />
        {isFetching ? (
          <Loader2Icon className="text-muted-foreground absolute top-1/2 right-2.5 size-4 -translate-y-1/2 animate-spin" />
        ) : value ? (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2.5 -translate-y-1/2"
          >
            <XIcon className="size-4" />
          </button>
        ) : null}
      </div>

      {showDropdown && (
        <ul
          id={listboxId}
          role="listbox"
          className="bg-popover text-popover-foreground absolute z-20 mt-1 w-full overflow-hidden rounded-md border py-1 shadow-md"
        >
          {suggestions.length === 0 ? (
            <li className="text-muted-foreground flex items-center gap-2 px-3 py-3 text-sm">
              <PackageSearchIcon className="size-4" />
              No preorders match &ldquo;{value.trim()}&rdquo;
            </li>
          ) : (
            suggestions.map((suggestion, index) => (
              <li
                key={suggestion.id}
                role="option"
                aria-selected={index === activeIndex}
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => goToPreorder(suggestion.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm",
                    index === activeIndex
                      ? "bg-accent text-accent-foreground"
                      : "hover:bg-accent hover:text-accent-foreground",
                  )}
                >
                  <span className="truncate font-medium">
                    {suggestion.name}
                  </span>
                  <span className="text-muted-foreground shrink-0 text-xs">
                    {PREORDER_WHEN_LABELS[suggestion.preorderWhen]}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
