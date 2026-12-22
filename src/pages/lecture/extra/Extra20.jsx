import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra20() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-19">← Extra 19</Link>{" "}
          <Link to="/lectures/extra/lect-21">Next: Extra 21 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · S/4HANA / scope-dependent</p>
        <h1>Extra 20 — Backorder Processing in aATP</h1>
        <p>
          Re-evaluates existing confirmations when demand or supply changes.
          Configurable segmentation and confirmation strategies prioritize
          selected requirements.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Backorder Processing in aATP</h2>
        <p>
          A delayed production receipt reduces supply, and urgent hospital
          orders have priority over low-priority dealer orders.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Backorder segments</li>
          <li>BOP variant and priority</li>
          <li>Simulation and execution</li>
          <li>Results and exception review</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Backorder segments</h2>
        <p>
          Verify aATP availability checks and relevant requirement selection.
          Define segments using business attributes such as customer priority
          and dates.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — BOP variant and priority</h2>
        <p>
          Configure BOP variant including sorting, segments and strategies.
          Establish approved fairness and priority rules.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Simulation and execution</h2>
        <p>
          Schedule simulation where available; review predicted changes before
          executing a real run in a test client.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Results and exception review</h2>
        <p>
          Monitor run logs, exceptions and before/after confirmation dates;
          notify affected business users according to process.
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
                  <span className="tcode">Configure BOP Segment</span>
                </td>
                <td>Fiori app</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">Configure BOP Variant</span>
                </td>
                <td>Fiori app</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">Schedule BOP Run</span>
                </td>
                <td>Fiori app</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">Monitor BOP Run</span>
                </td>
                <td>Fiori app</td>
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
                <td>Confirmed schedule-line quantities/dates</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAP</span>
                </td>
                <td>Sales item</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">
                    Released BOP monitoring apps
                  </span>
                </td>
                <td>Release-specific details</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Create two orders competing for 100 units and reduce supply; verify
          permitted prioritization and re-confirmation based on the configured
          strategy.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          BOP does not change order: inspect segment selection, strategy, scope,
          locked documents and run logs. Avoid changing production commitments
          without authorization.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: What is BOP?</summary>
          <p>Reassessment of confirmations when supply or demand changes.</p>
        </details>
        <details>
          <summary>Question 2: Does BOP create availability?</summary>
          <p>No; it reallocates/recalculates confirmations.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Re-evaluates existing confirmations when demand or supply changes.
          Configurable segmentation and confirmation strategies prioritize
          selected requirements.
        </p>
        <p>
          Validate transaction codes, configuration paths and table availability
          in your installed SAP edition and release. Test in a development or
          training client before production changes.
        </p>
      </section>
      <p className="extra-reference">
        <a
          href="https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/f132c385e0234fe68ae9ff35b2da178c/73a1a457ef816b10e10000000a441470.html"
          target="_blank"
          rel="noreferrer"
        >
          SAP documentation / learning reference
        </a>
      </p>
      <nav className="extra-nav">
        <Link to="/lectures">All lectures</Link>
        <div>
          <Link to="/lectures/extra/lect-19">← Extra 19</Link>{" "}
          <Link to="/lectures/extra/lect-21">Next: Extra 21 →</Link>
        </div>
      </nav>
    </main>
  );
}
