import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra6() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-5">← Extra 5</Link>{" "}
          <Link to="/lectures/extra/lect-7">Next: Extra 7 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA</p>
        <h1>Extra 6 — Billing Split and Split Analysis</h1>
        <p>
          A collective billing run can create separate invoices when relevant
          header or transferred split criteria differ. The analysis identifies
          which fields differ.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Billing Split and Split Analysis</h2>
        <p>
          Two deliveries for the same customer must be combined when billing
          attributes match, but not when payer or currency differs.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Billing source documents</li>
          <li>Copy-control split criteria</li>
          <li>Collective billing and split analysis</li>
          <li>Approved consolidation and accounting</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Billing source documents</h2>
        <p>
          Identify the source documents and compare billing-relevant header data
          such as payer, billing date and currency.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Copy-control split criteria</h2>
        <p>
          Review VTFL/VTFA header and item copy controls, including
          data-transfer routines and any custom split fields.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Collective billing and split analysis</h2>
        <p>
          Create collective billing with compatible documents and use split
          analysis to compare invoices when more than one results.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Approved consolidation and accounting</h2>
        <p>
          If a business-approved consolidation rule is needed, evaluate standard
          settings first; custom transfer logic must preserve legal/entity and
          accounting requirements.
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
                  <span className="tcode">VF01</span>
                </td>
                <td>Create billing</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF04</span>
                </td>
                <td>Billing due list</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF03</span>
                </td>
                <td>Display billing</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VTFL</span>
                </td>
                <td>Delivery-to-billing copy control</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VOFM</span>
                </td>
                <td>Copy routines</td>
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
                <td>Billing header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBRP</span>
                </td>
                <td>Billing item</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBFA</span>
                </td>
                <td>Document flow</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBPA</span>
                </td>
                <td>Partners</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Create two compatible deliveries and two with different payer or
          billing date. Run VF04; document why invoices combine or split.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Unexpected split: compare VBRK header fields and split-analysis
          results, then investigate copy routines or custom combination
          criteria. Never force incompatible invoices together.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: Where do you check invoice split?</summary>
          <p>Billing split analysis and copy-control data transfer.</p>
        </details>
        <details>
          <summary>
            Question 2: Does identical sold-to party guarantee one invoice?
          </summary>
          <p>No, relevant header and split criteria must also agree.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          A collective billing run can create separate invoices when relevant
          header or transferred split criteria differ. The analysis identifies
          which fields differ.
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
          <Link to="/lectures/extra/lect-5">← Extra 5</Link>{" "}
          <Link to="/lectures/extra/lect-7">Next: Extra 7 →</Link>
        </div>
      </nav>
    </main>
  );
}
