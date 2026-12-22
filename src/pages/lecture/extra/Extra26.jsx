import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra26() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-25">← Extra 25</Link>{" "}
          <Link to="/lectures/extra/lect-27">Next: Extra 27 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA (private/on-premise)</p>
        <h1>Extra 26 — Debugging for Functional Consultants</h1>
        <p>
          Traces runtime values and configuration decisions to find why an SD
          transaction differs from the expected behavior without changing
          production data.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Debugging for Functional Consultants</h2>
        <p>
          Pricing procedure exists but one custom insurance condition is missing
          for a particular customer.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Problem reproduction</li>
          <li>Standard logs and debugger entry</li>
          <li>Read-only root cause analysis</li>
          <li>Fix and regression</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Problem reproduction</h2>
        <p>
          Reproduce issue in development/test using same business inputs; first
          use pricing analysis, document status, logs and master data checks.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Standard logs and debugger entry</h2>
        <p>
          Collect transaction/message, expected/actual behavior and source
          document. With ABAP team set a breakpoint at an agreed routine or
          relevant enhancement.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Read-only root cause analysis</h2>
        <p>
          Inspect read-only variables, call stack and decision branches. Observe
          field values, do not change variables or bypass controls.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Fix and regression</h2>
        <p>
          Document root cause and agreed fix; repeat positive, negative and
          regression tests with trace evidence.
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
                  <span className="tcode">/h</span>
                </td>
                <td>Start classic debugger in authorized session</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">SE11</span>
                </td>
                <td>Data Dictionary</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">SE16N</span>
                </td>
                <td>Display tables</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">ST22</span>
                </td>
                <td>Runtime errors</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">SLG1</span>
                </td>
                <td>Application logs</td>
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
                  <span className="extra-code">KOMK</span>
                </td>
                <td>Pricing communication header structure</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">KOMP</span>
                </td>
                <td>Pricing communication item structure</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">KONV</span>
                </td>
                <td>ECC pricing elements</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">PRCD_ELEMENTS</span>
                </td>
                <td>S/4HANA pricing data</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Compare pricing analysis for two customers, identify different key or
          requirement result and reproduce with correct condition record.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Cannot debug: verify system authorization and correct execution
          context. For update/background/external processing ask developer for
          authorized trace technique.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: When should debugger be used?</summary>
          <p>
            After standard analysis cannot explain behavior and authorized
            troubleshooting is needed.
          </p>
        </details>
        <details>
          <summary>Question 2: Can debug change values in production?</summary>
          <p>Do not do that; use controlled test methods.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Traces runtime values and configuration decisions to find why an SD
          transaction differs from the expected behavior without changing
          production data.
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
          <Link to="/lectures/extra/lect-25">← Extra 25</Link>{" "}
          <Link to="/lectures/extra/lect-27">Next: Extra 27 →</Link>
        </div>
      </nav>
    </main>
  );
}
