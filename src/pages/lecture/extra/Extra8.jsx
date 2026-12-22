import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra8() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-7">← Extra 7</Link>{" "}
          <Link to="/lectures/extra/lect-9">Next: Extra 9 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA on-premise</p>
        <h1>Extra 8 — Invoice List Processing</h1>
        <p>
          Groups eligible billing documents into an invoice-list document for a
          payer according to commercial agreement. It is distinct from combining
          source deliveries into one invoice.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Invoice List Processing</h2>
        <p>
          Distributor needs a consolidated list of weekly invoices while
          individual invoices remain traceable.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Payer and invoice calendar</li>
          <li>Invoice-list billing configuration</li>
          <li>Eligible invoice list processing</li>
          <li>Total and output verification</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Payer and invoice calendar</h2>
        <p>
          Review invoice-list fields in payer master, including invoice list
          calendar and billing settings.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Invoice-list billing configuration</h2>
        <p>
          Review billing type configuration and invoice-list type assignment,
          such as standard LR where supported, including copy control/output and
          any factoring discount setup.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Eligible invoice list processing</h2>
        <p>
          Create individual billing documents with compatible payer and
          invoice-list criteria; process them using VF21 or the due worklist.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Total and output verification</h2>
        <p>
          Display invoice list and underlying billing documents; reconcile
          totals and any discount/accounting implications with FI.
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
                  <span className="tcode">VF21</span>
                </td>
                <td>Create invoice list</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF22</span>
                </td>
                <td>Change invoice list</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF23</span>
                </td>
                <td>Display invoice list</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF24</span>
                </td>
                <td>Invoice list worklist</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VOFA</span>
                </td>
                <td>Billing types</td>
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
                  <span className="extra-code">VBRK</span>
                </td>
                <td>Billing document header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBRP</span>
                </td>
                <td>Billing items</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBFA</span>
                </td>
                <td>Document flow</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Create three invoices of 5000, 7000 and 8000 for one payer; create a
          list and reconcile gross total 20000 before any configured discount.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Invoice missing: check payer, due date/calendar, eligibility,
          posting/cancellation status and invoice-list type. Avoid duplicate
          processing.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: Invoice list vs collective invoice?</summary>
          <p>
            Invoice list references existing invoices; collective billing builds
            an invoice from compatible source documents.
          </p>
        </details>
        <details>
          <summary>
            Question 2: Which classic transaction creates a list?
          </summary>
          <p>VF21.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Groups eligible billing documents into an invoice-list document for a
          payer according to commercial agreement. It is distinct from combining
          source deliveries into one invoice.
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
          <Link to="/lectures/extra/lect-7">← Extra 7</Link>{" "}
          <Link to="/lectures/extra/lect-9">Next: Extra 9 →</Link>
        </div>
      </nav>
    </main>
  );
}
