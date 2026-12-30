import type { AttributeItem } from "@/lib/content/types";
import { pickLocalized, type Locale } from "@/lib/i18n-shared";

interface KeyValueListProps {
  attributes: AttributeItem[];
  locale: Locale;
  extraRows?: React.ReactNode;
  underlineHandle?: boolean;
}

export function KeyValueList({
  attributes,
  locale,
  extraRows,
  underlineHandle = false,
}: KeyValueListProps) {
  return (
    <div className="text-sm">
      <p
        className={`mb-3 inline-block ${underlineHandle ? "link-underline" : ""}`}
        aria-hidden="true"
      >
        &amp;
      </p>
      <dl className="grid grid-cols-[minmax(6.5rem,auto)_1fr] gap-x-8 gap-y-0.5">
        {attributes.map((item) => {
          const label = pickLocalized(item.key, locale, item.key.en);
          return (
            <div key={item.id} className="contents">
              <dt className="text-ink">{label}</dt>
              <dd className="text-ink wrap-break-word">
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          );
        })}
        {extraRows}
      </dl>
    </div>
  );
}
