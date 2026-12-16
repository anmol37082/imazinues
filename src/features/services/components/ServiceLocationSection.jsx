import Link from "next/link";
import styles from "./ServiceLocationSection.module.css";

const defaultLocations = ["Chandigarh", "Mohali", "Panchkula", "Zirakpur"];

function slugifyLocation(label) {
  return label
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function ServiceLocationSection({
  title = "LOCATIONS",
  locations = defaultLocations,
  serviceSlug,
}) {
  return (
    <details className={styles.widget}>
      <summary className={styles.trigger} aria-label="Browse service locations">
        <svg
          className={styles.pin}
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="10"
            r="2.3"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      </summary>

      <div className={styles.menu}>
        <p className={styles.menuTitle}>{title}</p>
        <ul className={styles.list}>
          {locations.map((location) => {
            const label = typeof location === "string" ? location : location.label;
            const slug =
              typeof location === "string"
                ? slugifyLocation(location)
                : location.slug || slugifyLocation(location.label);

            return (
              <li key={label}>
                <Link
                  href={`/services/${serviceSlug}/${slug}`}
                  className={styles.locationLink}
                >
                  <span>{label}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </details>
  );
}
