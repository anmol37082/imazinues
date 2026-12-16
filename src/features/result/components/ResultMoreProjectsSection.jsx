import Link from "next/link";
import Image from "next/image";
import resultsData from "@/features/result/data/resultsData";
import styles from "./ResultMoreProjectsSection.module.css";

function ResultCard({ result }) {
  return (
    <article className={styles.card} tabIndex={0}>
      <Link className={styles.cardLink} href={result.resultHref} aria-label={`Open ${result.brandName} result`}>
        <div className={styles.mediaWrap}>
          <Image
            className={styles.media}
            src={result.image}
            alt={result.brandName}
            fill
            quality={92}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className={styles.content}>
          <h3 className={styles.projectTitle}>{result.brandName}</h3>
          <p className={styles.projectMeta}>{result.description}</p>
        </div>
      </Link>
    </article>
  );
}

export default function ResultMoreProjectsSection({ currentSlug }) {
  const relatedResults = resultsData.filter((result) => result.slug !== currentSlug).slice(0, 2);

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.shell}>
          <div className={styles.leftPane}>
            <h2 className={styles.title}>More results</h2>
          </div>
          <div className={styles.rightPane}>
            {relatedResults.map((result) => (
              <ResultCard key={result.id} result={result} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
