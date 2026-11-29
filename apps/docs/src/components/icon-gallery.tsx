"use client";

import { useDeferredValue, useMemo, useState } from "react";

import { Input } from "@allfitone/react/components/input";
import { FoundationIcon, iconCatalog, type IconCategory, type IconName } from "@allfitone/react/icons";

import { CopyCode } from "@/components/copy-code";

const categoryLabels: Record<IconCategory, string> = {
  navigation: "Navigation",
  action: "Action",
  status: "Status",
  object: "Object",
};

const categories = Object.keys(categoryLabels) as IconCategory[];
const iconNames = Object.keys(iconCatalog) as IconName[];

export function IconGallery() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const groups = useMemo(() => {
    const term = deferredQuery.trim().toLocaleLowerCase("en");
    const matches = (name: IconName) =>
      !term ||
      name.toLocaleLowerCase("en").includes(term) ||
      iconCatalog[name].source.toLocaleLowerCase("en").includes(term);

    return categories
      .map((category) => ({
        category,
        names: iconNames.filter((name) => iconCatalog[name].category === category && matches(name)),
      }))
      .filter((group) => group.names.length > 0);
  }, [deferredQuery]);

  const total = groups.reduce((count, group) => count + group.names.length, 0);

  return (
    <div className="icon-gallery">
      <form className="icon-gallery__search" role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="icon-search">Search by semantic or Lucide name</label>
        <div className="search-control">
          <FoundationIcon name="search" decorative />
          <Input
            id="icon-search"
            type="search"
            placeholder="training, Dumbbell…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </form>

      <p className="icon-gallery__count" role="status">
        {total === iconNames.length ? `${total} icons` : `${total} of ${iconNames.length} icons`}
      </p>

      {groups.length > 0 ? (
        groups.map(({ category, names }) => (
          <section className="icon-group" key={category} aria-labelledby={`icons-${category}`}>
            <h3 className="page-subheading" id={`icons-${category}`}>{categoryLabels[category]}</h3>
            <ul className="icon-grid">
              {names.map((name) => (
                <li className="icon-token" key={name}>
                  <FoundationIcon name={name} size="lg" decorative />
                  <CopyCode value={name} />
                  <span className="icon-token__source">{iconCatalog[name].source}</span>
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : (
        <p className="page-empty">No icons match this search. Try a semantic name such as “training”.</p>
      )}
    </div>
  );
}
