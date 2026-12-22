import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra18() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-17">← Extra 17</Link>{" "}
          <Link to="/lectures/extra/lect-19">Next: Extra 19 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · S/4HANA / scope-dependent</p>
        <h1>Extra 18 — Product Allocation (aATP)</h1>
        <p>
          Restricts confirmation according to allocation quantities over
          characteristics such as customers, markets or periods. Physical
          availability remains a separate consideration.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Product Allocation (aATP)</h2>
        <p>
          Only 100 insulin units may be allocated to a dealer channel this week
          although 300 are physically available.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>aATP allocation prerequisites</li>
          <li>Planning quantities and assignment</li>
          <li>Sales allocation check</li>
          <li>Consumption and period testing</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — aATP allocation prerequisites</h2>
        <p>
          Verify aATP capability and prerequisites for product availability and
          allocation. Define allocation object, characteristic catalog and
          period structure.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Planning quantities and assignment</h2>
        <p>
          Maintain allocation planning quantities and relevant characteristic
          combinations; define allocation sequence and assign relevant
          product/plant or scope.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Sales allocation check</h2>
        <p>
          Create test sales order for a limited customer group. Review
          allocation check and availability result.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Consumption and period testing</h2>
        <p>
          Test consumption across multiple orders and periods, then adjust
          planning data through approved planning procedure.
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
                <td>
                  aATP customizing on supported private/on-premise systems
                </td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">Configure Product Allocation</span>
                </td>
                <td>Release-dependent Fiori app</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">
                    Manage Product Allocation Planning Data
                  </span>
                </td>
                <td>Planning app</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA01</span>
                </td>
                <td>Test order</td>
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
                  <span className="extra-code">VBEP</span>
                </td>
                <td>Schedule line confirmation</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">MARC</span>
                </td>
                <td>Material plant settings</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">
                    Released allocation CDS/apps
                  </span>
                </td>
                <td>Release-specific reference</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Set weekly quota 100 for group A; order 70 then request 50. Verify
          remaining allocation restriction, subject to configured
          sequence/rules.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Allocation ignored: check activation, object assignment,
          characteristic values, period and planning quantity. ATP may also
          limit confirmation due to stock.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: Does allocation create stock?</summary>
          <p>No; it limits the allocation against availability.</p>
        </details>
        <details>
          <summary>
            Question 2: Can abundant stock still result in limited confirmation?
          </summary>
          <p>Yes, due to allocation and other checks.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Restricts confirmation according to allocation quantities over
          characteristics such as customers, markets or periods. Physical
          availability remains a separate consideration.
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
          <Link to="/lectures/extra/lect-17">← Extra 17</Link>{" "}
          <Link to="/lectures/extra/lect-19">Next: Extra 19 →</Link>
        </div>
      </nav>
    </main>
  );
}
