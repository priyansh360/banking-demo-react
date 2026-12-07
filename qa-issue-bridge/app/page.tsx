import styles from "./page.module.css";

// Shows whether the local QA issue bridge has enough configuration to accept MCP requests.
export default function HomePage() {
  const configured = Boolean(
    process.env.GITHUB_PERSONAL_ACCESS_TOKEN &&
      process.env.GITHUB_OWNER &&
      process.env.GITHUB_REPO,
  );

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <span className={styles.eyebrow}>LOCAL DEVELOPER SERVICE</span>
        <h1>QA GitHub Issue Bridge</h1>
        <p>
          This local Next.js service exposes one MCP tool for creating GitHub issues from
          confirmed QA findings.
        </p>
        <div className={configured ? styles.ready : styles.needsSetup} role="status">
          <span className={styles.dot} />
          {configured ? "Configuration detected" : "Add the required values to .env.local"}
        </div>
        <dl className={styles.details}>
          <div>
            <dt>MCP endpoint</dt>
            <dd>http://127.0.0.1:3210/api/mcp</dd>
          </div>
          <div>
            <dt>Exposed tool</dt>
            <dd>create_github_issue</dd>
          </div>
        </dl>
        <p className={styles.notice}>
          The service binds to this computer only. Keep the PAT in the ignored local
          environment file and never commit it.
        </p>
      </section>
    </main>
  );
}
