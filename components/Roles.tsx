const ROLES = [
  ["Healthcare", "Dental & medical RCM", "Insurance verification, claims, billing, AR follow-up, and patient support."],
  ["Operations", "Virtual admin & EA", "Scheduling, inbox and calendar management, data entry, and coordination."],
  ["Service", "Customer support", "Phone, chat, and email support for clients across time zones."],
  ["Finance", "Accounting & bookkeeping", "Reconciliations, invoicing, payables and receivables, and reporting."],
  ["Insurance", "Claims & verification", "Quoting support, renewals, claims intake, and policy administration."],
  ["Real estate", "Transaction support", "Lead follow-up, transaction coordination, and CRM management."],
];

export default function Roles() {
  return (
    <section id="roles" className="roles-sec">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Roles we hire for</span>
          <h2>Where you&apos;ll <em>fit in.</em></h2>
          <p>We place skilled professionals across the back-office functions North American businesses rely on most. New roles open every week.</p>
        </div>
        <div className="roles">
          {ROLES.map(([tag, title, desc]) => (
            <div className="role" key={title}>
              <span className="tag">{tag}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
