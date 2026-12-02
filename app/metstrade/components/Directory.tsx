"use client";

import { useState } from "react";
import { FIELDS, TYPES, type Item } from "../data";
import { ContentCard } from "./ui";

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Select({
  label,
  all,
  options,
  value,
  onChange,
}: {
  label: string;
  all: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="yp-select">
      {label}
      <span className="yp-select__field">
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">{all}</option>
          {options.map((o, i) => (
            <option key={o} value={String(i)}>
              {o}
            </option>
          ))}
        </select>
        <Chevron />
      </span>
    </label>
  );
}

/**
 * Filterable card grid (wireframe "Explore the Industry" / "Career Stories").
 * Filter state is mirrored into the query string so a link like
 * `/metstrade?field=1#directory` opens the directory pre-filtered.
 */
export function Directory({
  items,
  showType = true,
  initialType = "",
  initialField = "",
}: {
  items: Item[];
  showType?: boolean;
  initialType?: string;
  initialField?: string;
}) {
  const [type, setType] = useState(initialType);
  const [field, setField] = useState(initialField);

  const sync = (t: string, f: string) => {
    const params = new URLSearchParams();
    if (t) params.set("type", t);
    if (f) params.set("field", f);
    const qs = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
  };

  const result = items.filter(
    (i) => (type === "" || i.type === Number(type)) && (field === "" || i.fields.includes(Number(field))),
  );

  return (
    <>
      <div className="yp-filters">
        {showType && (
          <Select
            label="Content type"
            all="All content types"
            options={TYPES}
            value={type}
            onChange={(v) => {
              setType(v);
              sync(v, field);
            }}
          />
        )}
        <Select
          label="Field of work"
          all="All work fields"
          options={FIELDS}
          value={field}
          onChange={(v) => {
            setField(v);
            sync(type, v);
          }}
        />
        <button
          type="button"
          className="yp-clear"
          disabled={type === "" && field === ""}
          onClick={() => {
            setType("");
            setField("");
            sync("", "");
          }}
        >
          Clear filters
        </button>
        <p className="yp-count" aria-live="polite">
          {result.length} result{result.length === 1 ? "" : "s"}
        </p>
      </div>
      {result.length ? (
        <div className="yp-grid3">
          {result.map((i) => (
            <ContentCard key={i.id} item={i} />
          ))}
        </div>
      ) : (
        <p className="yp-empty">No results. Try a different field or clear the filters.</p>
      )}
    </>
  );
}
