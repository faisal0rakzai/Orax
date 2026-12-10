export default function Loading() {
  return (
    <section className="route-loading" role="status" aria-live="polite">
      <span className="route-loading__wordmark">ORAX<i aria-hidden="true" /></span>
      <span className="route-loading__line" />
      <span className="route-loading__label">Preparing the next view</span>
    </section>
  );
}
