import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra27() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-26">← Extra 26</Link>{" "}
          <Link to="/lectures/extra/lect-28">Next: Extra 28 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · S/4HANA / release-dependent</p>
        <h1>Extra 27 — CDS Views and OData APIs</h1>
        <p>
          CDS defines semantic data models and annotations; released APIs
          provide supported interfaces for consuming or integrating business
          objects without direct database writes.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — CDS Views and OData APIs</h2>
        <p>
          React dashboard reads sales order status and invoice data for
          authorized sales users.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>API use case and release scope</li>
          <li>CDS view and communication setup</li>
          <li>Authenticated read test</li>
          <li>Data and authorization validation</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — API use case and release scope</h2>
        <p>
          Define reporting/integration need, keys, filters, field security and
          required freshness. Search released CDS/API catalog for installed
          edition.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — CDS view and communication setup</h2>
        <p>
          For analytics choose released views and associations; define
          cardinality, currency/quantity semantics and authorizations. For
          integration select supported service/API communication arrangement.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Authenticated read test</h2>
        <p>
          Use authenticated read-only API test in sandbox; select fields, filter
          and page results with released service metadata. Never embed service
          credentials in browser source.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Data and authorization validation</h2>
        <p>
          Reconcile returned order/item totals with GUI/Fiori and test
          authorized/unauthorized cases, error handling and rate limits.
        </p>
      </section>
      <section className="extra-card">
        <h2>Important T-codes and tools</h2>
        <div className="extra-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Transaction / tool</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span className="tcode">ADT</span>
                </td>
                <td>ABAP Development Tools</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">SE11</span>
                </td>
                <td>Dictionary reference</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">SAP Business Accelerator Hub</span>
                </td>
                <td>Released API catalog</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">View Browser</span>
                </td>
                <td>View discovery where available</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Important SAP tables and structures</h2>
        <div className="extra-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Table / structure</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span className="extra-code">I_SalesOrder</span>
                </td>
                <td>
                  Example released/interface CDS view; verify release status
                </td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">I_SalesOrderItem</span>
                </td>
                <td>Example item view</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAK/VBAP</span>
                </td>
                <td>Underlying classic objects</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Read two known sales orders by number, compare quantities and
          statuses; verify user can see only authorized sales organization and
          pagination works.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          403/401: check roles and communication setup. Wrong totals: check
          association cardinality, filtering, currency, and item/header
          aggregation.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: CDS vs OData?</summary>
          <p>
            CDS models data; OData is an interface protocol that can expose
            business data.
          </p>
        </details>
        <details>
          <summary>Question 2: Why use released APIs?</summary>
          <p>Stable supported integration and controlled access.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          CDS defines semantic data models and annotations; released APIs
          provide supported interfaces for consuming or integrating business
          objects without direct database writes.
        </p>
        <p>
          Validate transaction codes, configuration paths and table availability
          in your installed SAP edition and release. Test in a development or
          training client before production changes.
        </p>
      </section>

      <nav className="extra-nav">
        <Link to="/lectures">All lectures</Link>
        <div>
          <Link to="/lectures/extra/lect-26">← Extra 26</Link>{" "}
          <Link to="/lectures/extra/lect-28">Next: Extra 28 →</Link>
        </div>
      </nav>
    </main>
  );
}
