import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra16() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-15">← Extra 15</Link>{" "}
          <Link to="/lectures/extra/lect-17">Next: Extra 17 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · S/4HANA / scope-dependent</p>
        <h1>Extra 16 — Advanced Returns Management</h1>
        <p>
          Adds inspection, logistics follow-up and refund decisions to customer
          returns. The return can be routed to stock, supplier, scrapping or
          other follow-up according to the implementation.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Advanced Returns Management</h2>
        <p>
          Hospital returns damaged or temperature-exposed medicine; inspection
          decides disposition and refund.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>ARM scope and document types</li>
          <li>Inspection and refund controls</li>
          <li>Return receipt and follow-up</li>
          <li>Refund and stock monitoring</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — ARM scope and document types</h2>
        <p>
          Confirm ARM scope and supported document types with installed edition.
          Review IMG Sales → Sales Documents → Advanced Returns Management or
          corresponding CBC configuration.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Inspection and refund controls</h2>
        <p>
          Maintain returns reasons, inspection and supported logistics
          follow-up/refund controls; configure roles and partner/master data.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Return receipt and follow-up</h2>
        <p>
          Create return with reference to the original sale, record receipt and
          inspect returned goods; select follow-up action and confirm refund
          outcome.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Refund and stock monitoring</h2>
        <p>
          Review credit memo, material movement, quantities and complete return
          monitoring; verify negative cases and responsible approvals.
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
                  <span className="tcode">Manage Customer Returns</span>
                </td>
                <td>Fiori app (release-dependent)</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA01</span>
                </td>
                <td>Returns order in supported scenarios</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VL02N</span>
                </td>
                <td>Return delivery processing</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF01</span>
                </td>
                <td>Credit memo billing where applicable</td>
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
                  <span className="extra-code">VBAK</span>
                </td>
                <td>Returns order header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAP</span>
                </td>
                <td>Returns item</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">LIKP</span>
                </td>
                <td>Return delivery header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">LIPS</span>
                </td>
                <td>Return delivery item</td>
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
          Return 10 units, accept 8 for refund and inspect 2 for alternate
          disposition, only if configured. Compare credit quantity and physical
          stock.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Refund not created: check return/inspection status, refund decision,
          follow-up controls and billing eligibility. Do not restock quarantined
          medicine automatically.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: How differs from classic returns?</summary>
          <p>
            ARM provides extended inspection, logistics follow-up and refund
            orchestration.
          </p>
        </details>
        <details>
          <summary>
            Question 2: Is every returned item automatically refunded?
          </summary>
          <p>No, refund follows decision and configuration.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Adds inspection, logistics follow-up and refund decisions to customer
          returns. The return can be routed to stock, supplier, scrapping or
          other follow-up according to the implementation.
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
          <Link to="/lectures/extra/lect-15">← Extra 15</Link>{" "}
          <Link to="/lectures/extra/lect-17">Next: Extra 17 →</Link>
        </div>
      </nav>
    </main>
  );
}
