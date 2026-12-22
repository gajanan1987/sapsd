import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra5() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-4">← Extra 4</Link>{" "}
          <Link to="/lectures/extra/lect-6">Next: Extra 6 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA on-premise</p>
        <h1>Extra 5 — Proof of Delivery (POD)</h1>
        <p>
          Captures actual customer receipt quantities and discrepancies after
          goods issue. Billing can depend on POD confirmation for relevant
          deliveries.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Proof of Delivery (POD)</h2>
        <p>
          Balkem dispatches 100 medicine boxes but customer receives 98; billing
          should use confirmed quantities where configured.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>POD settings and difference reasons</li>
          <li>Ship-to and billing relevance</li>
          <li>Dispatch and PGI</li>
          <li>Receipt confirmation and billing test</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — POD settings and difference reasons</h2>
        <p>
          Review SPRO → Logistics Execution → Shipping → Deliveries → Proof of
          Delivery. Maintain difference reasons and POD relevance for relevant
          delivery item categories.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Ship-to and billing relevance</h2>
        <p>
          Maintain POD relevance for the ship-to party where applicable and
          review billing/copy controls.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Dispatch and PGI</h2>
        <p>
          Create order and outbound delivery; pick, pack and post goods issue in
          a practice client.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Receipt confirmation and billing test</h2>
        <p>
          Use VLPOD to confirm actual received quantities and discrepancy
          reasons; check POD status and billing eligibility. Billing quantity
          depends on process configuration.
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
                  <span className="tcode">VLPOD</span>
                </td>
                <td>Confirm proof of delivery</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VL02N</span>
                </td>
                <td>Change delivery</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VL03N</span>
                </td>
                <td>Display delivery</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF01</span>
                </td>
                <td>Create billing</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">BP</span>
                </td>
                <td>Customer sales-area data</td>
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
                  <span className="extra-code">LIKP</span>
                </td>
                <td>Delivery header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">LIPS</span>
                </td>
                <td>Delivery item</td>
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
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Dispatch 100, confirm 98 with an approved difference reason, and
          compare delivery quantity, POD quantity and billing quantity.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Billing blocked: check POD relevance, confirmation/status, difference
          reasons and VTFL requirement. Reversing a confirmation after
          subsequent billing is restricted.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: Is POD the same as PGI?</summary>
          <p>No. PGI posts goods movement; POD confirms receipt by customer.</p>
        </details>
        <details>
          <summary>Question 2: Which transaction can confirm POD?</summary>
          <p>VLPOD.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Captures actual customer receipt quantities and discrepancies after
          goods issue. Billing can depend on POD confirmation for relevant
          deliveries.
        </p>
        <p>
          Validate transaction codes, configuration paths and table availability
          in your installed SAP edition and release. Test in a development or
          training client before production changes.
        </p>
      </section>
      <p className="extra-reference">
        <a
          href="https://help.sap.com/docs/PRODUCT_ID/aff0b3f5f46c42a2b2c0fabfc233bab2/55b94ee313b34c6eb32f6cae0447fd62.html"
          target="_blank"
          rel="noreferrer"
        >
          SAP documentation / learning reference
        </a>
      </p>
      <nav className="extra-nav">
        <Link to="/lectures">All lectures</Link>
        <div>
          <Link to="/lectures/extra/lect-4">← Extra 4</Link>{" "}
          <Link to="/lectures/extra/lect-6">Next: Extra 6 →</Link>
        </div>
      </nav>
    </main>
  );
}
