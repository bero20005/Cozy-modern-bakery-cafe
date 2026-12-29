"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import type { Copy } from "@/content/en/copy";
import { filterItems, filterToSearch, parseFilter, type MenuFilter } from "@/lib/menu-filter";
import type { AllergenCode, MenuCategory } from "@/types";

export type MenuRow = {
  id: string;
  category: MenuCategory;
  vegan: boolean;
  allergens: AllergenCode[];
  price: string;
  name: string;
  description: string;
  photo: ReactNode;
};

type Props = {
  copy: Copy["menu"];
  rows: MenuRow[];
  categories: { id: MenuCategory; name: string }[];
  allergens: { code: AllergenCode; name: string }[];
  locale: string;
};

const FILTER_EVENT = "menu-filter";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(FILTER_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(FILTER_EVENT, onChange);
  };
}

const HEADER_HEIGHT = 72;

/** The address bar holds the filter, so a filtered menu can be shared as a link. */
function applyFilter(filter: MenuFilter) {
  const { pathname, search } = window.location;
  window.history.replaceState(null, "", `${pathname}${filterToSearch(filter, search)}#menu`);
  window.dispatchEvent(new Event(FILTER_EVENT));
}

export function MenuExplorer({ copy, rows, categories, allergens, locale }: Props) {
  const results = useRef<HTMLDivElement>(null);
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  const filter = parseFilter(search);
  const visible = filterItems(rows, filter);
  const allergenName = new Map(allergens.map(({ code, name }) => [code, name]));
  const categoryName = categories.find(({ id }) => id === filter.category)?.name ?? "";
  const plural = new Intl.PluralRules(locale).select(visible.length) === "one" ? "one" : "other";

  /** On wide screens the filters stay in view, so bring a shorter list back into view too. */
  function changeFilter(next: MenuFilter) {
    applyFilter(next);
    requestAnimationFrame(() => {
      const list = results.current;
      if (list && list.getBoundingClientRect().top < HEADER_HEIGHT) {
        list.closest("section")?.scrollIntoView({ behavior: "instant", block: "start" });
      }
    });
  }

  return (
    <div className="grid gap-x-16 lg:grid-cols-[19rem_1fr]">
      <div className="self-start lg:sticky lg:top-28">
        <h2 id="menu-title" className="text-title">{copy.title}</h2>
        <div role="group" aria-label={copy.filters} className="mt-6 flex flex-wrap gap-2 md:mt-8">
          {[{ id: null, name: copy.all }, ...categories].map(({ id, name }) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter.category === id}
              onClick={() => changeFilter({ ...filter, category: id })}
              className="min-h-11 cursor-pointer rounded-full border-[1.5px] border-control px-4.5 text-[0.9375rem] font-semibold transition-colors duration-150 hover:border-ink aria-pressed:border-terracotta aria-pressed:bg-terracotta aria-pressed:text-white"
            >
              {name}
            </button>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between lg:mt-6">
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[0.9375rem] font-semibold">
            <input
              type="checkbox"
              checked={filter.vegan}
              onChange={(event) => changeFilter({ ...filter, vegan: event.target.checked })}
              className="size-5 cursor-pointer accent-terracotta"
            />
            {copy.veganOnly}
          </label>
          <p aria-live="polite" aria-atomic="true" className="text-sm font-medium tabular-nums text-muted">
            {copy.count[plural].replace("{count}", String(visible.length))}
          </p>
        </div>
      </div>

      <div ref={results} className="mt-4 lg:mt-0">
        {visible.length > 0 ? (
          <ul className="divide-y divide-line border-y border-line">
            {visible.map((row) => (
              <li key={row.id} className="flex items-center gap-4 py-4 motion-safe:animate-row-in sm:gap-6 sm:py-5">
                {row.photo}
                <div className="min-w-0 flex-1">
                  <h3 className="text-[1.0625rem] font-semibold leading-snug sm:text-lg">{row.name}</h3>
                  <p className="mt-0.5 text-sm font-medium text-muted">{row.description}</p>
                  <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold">
                    {row.vegan && <span className="text-terracotta-deep">{copy.vegan}</span>}
                    <span className="text-muted">
                      <span className="sr-only">
                        {copy.allergens}: {row.allergens.map((code) => allergenName.get(code)).join(", ")}
                      </span>
                      <span aria-hidden="true">{row.allergens.join(", ")}</span>
                    </span>
                  </p>
                </div>
                <p className="text-[1.0625rem] font-semibold tabular-nums sm:text-lg">{row.price}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="border-y border-line py-12">
            <p className="text-lg font-semibold">{copy.empty.replace("{category}", categoryName.toLocaleLowerCase(locale))}</p>
            <button
              type="button"
              onClick={() => changeFilter({ ...filter, vegan: false })}
              className="mt-3 min-h-11 cursor-pointer font-semibold text-terracotta-deep underline decoration-2 underline-offset-4"
            >
              {copy.emptyAction.replace("{category}", categoryName.toLocaleLowerCase(locale))}
            </button>
          </div>
        )}

        <div className="mt-8 rounded-card bg-linen p-5 sm:p-6">
          <h3 className="font-semibold">{copy.allergens}</h3>
          <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            {allergens.map(({ code, name }) => (
              <div key={code} className="flex gap-2">
                <dt className="font-semibold text-terracotta-deep">{code}</dt>
                <dd>{name}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-xl text-sm font-medium text-muted">{copy.allergenNote}</p>
        </div>
      </div>
    </div>
  );
}
