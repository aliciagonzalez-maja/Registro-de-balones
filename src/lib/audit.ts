/**
 * Events that can be written to the audit log.  Every value follows the
 * convention `domain.action`.
 */
export type AuditEvent =
  | "folio.search"
  | "folio.register"
  | "folio.register_duplicate"
  | "auth.login"
  | "auth.login_failed"
  | "auth.login_domain_rejected"
  | "auth.logout"
  | "rate_limit.hit"
  | "turnstile.failed";

/**
 * Records an audit event.  In production the entry is emitted as a JSON line on
 * stdout for ingestion by a log aggregator; in development it is logged with a
 * `[AUDIT]` prefix.
 */
export function audit(event: AuditEvent, metadata?: Record<string, unknown>): void {
  const entry = {
    event,
    timestamp: new Date().toISOString(),
    metadata: metadata ?? {},
  };

  if (process.env.NODE_ENV === "production") {
    console.log(JSON.stringify(entry));
  } else {
    console.log(`[AUDIT] ${event}`, JSON.stringify(metadata ?? {}));
  }
}
