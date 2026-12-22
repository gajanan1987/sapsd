import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra19() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-18">← Extra 18</Link>{" "}
          <Link to="/lectures/extra/lect-20">Next: Extra 20 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · S/4HANA / scope-dependent</p>
        <h1>Extra 19 — Alternative-Based Confirmation (aATP)</h1>
        <p>
          Calculates alternative products, plants or storage locations to
          improve confirmations when requested fulfillment cannot be satisfied.
          Alternatives must meet business restrictions.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Alternative-Based Confirmation (aATP)</h2>
        <p>
          T100 cannot supply 100 boxes before requested date, but T200 can cover
          demand if authorized.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>ABC scope and alternatives</li>
          <li>Substitution strategy and restrictions</li>
          <li>Alternative confirmation review</li>
          <li>Supply and document verification</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — ABC scope and alternatives</h2>
        <p>
          Confirm ABC scope, checking configuration and applicable order types.
          Model permitted alternative plants/products and substitution
          restrictions.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Substitution strategy and restrictions</h2>
        <p>
          Maintain substitution strategy and relevant master data; evaluate
          transport, legal entity, product equivalence and pricing implications.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Alternative confirmation review</h2>
        <p>
          Create order against plant T100 with insufficient available quantity;
          review alternatives proposed by availability check.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Supply and document verification</h2>
        <p>
          Select or confirm the permitted alternative according to process;
          verify schedule lines, document item/plant and integration effects.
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
                  <span className="tcode">ATP_IMG</span>
                </td>
                <td>aATP customizing where supported</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">
                    Configure Alternative-Based Confirmation
                  </span>
                </td>
                <td>Release-dependent apps</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA01</span>
                </td>
                <td>Test sales order</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">
                    Review Availability Check Result
                  </span>
                </td>
                <td>Confirmation review</td>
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
                  <span className="extra-code">VBAP</span>
                </td>
                <td>Order items</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBEP</span>
                </td>
                <td>Schedule lines</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">MARC</span>
                </td>
                <td>Material/plant data</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">Released aATP APIs</span>
                </td>
                <td>Release-specific</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          50 units available at T100 and 100 at T200. Request 100 by same date;
          verify which allowed alternative offers a better confirmation.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          No alternative: check strategy, assignments, validity, alternative
          stock and cross-company restrictions. Do not substitute regulated
          products without approved business rules.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: Is ABC just material determination?</summary>
          <p>No; it evaluates alternative fulfillment in aATP.</p>
        </details>
        <details>
          <summary>Question 2: Can it substitute plants?</summary>
          <p>Yes where supported and permitted by the strategy.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Calculates alternative products, plants or storage locations to
          improve confirmations when requested fulfillment cannot be satisfied.
          Alternatives must meet business restrictions.
        </p>
        <p>
          Validate transaction codes, configuration paths and table availability
          in your installed SAP edition and release. Test in a development or
          training client before production changes.
        </p>
      </section>
      <p className="extra-reference">
        <a
          href="https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/f132c385e0234fe68ae9ff35b2da178c/61ce286def63461487ee039b7c375070.html"
          target="_blank"
          rel="noreferrer"
        >
          SAP documentation / learning reference
        </a>
      </p>
      <nav className="extra-nav">
        <Link to="/lectures">All lectures</Link>
        <div>
          <Link to="/lectures/extra/lect-18">← Extra 18</Link>{" "}
          <Link to="/lectures/extra/lect-20">Next: Extra 20 →</Link>
        </div>
      </nav>
    </main>
  );
}
