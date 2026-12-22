import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra23() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-22">← Extra 22</Link>{" "}
          <Link to="/lectures/extra/lect-24">Next: Extra 24 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · S/4HANA / scope-dependent</p>
        <h1>Extra 23 — SAP Migration Cockpit</h1>
        <p>
          Migrates supported initial business data objects through project-based
          mapping, simulation, migration and monitoring. It is not a universal
          history migration tool.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — SAP Migration Cockpit</h2>
        <p>
          During greenfield setup, migrate customer/BP records, products and
          supported open sales orders into the new system.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Migration scope and objects</li>
          <li>Data mapping and cleansing</li>
          <li>Simulation and execution</li>
          <li>Reconciliation and sign-off</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Migration scope and objects</h2>
        <p>
          Identify target edition/release and supported migration objects;
          confirm dependencies, authorization, templates and migration approach
          (staging or supported direct transfer).
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Data mapping and cleansing</h2>
        <p>
          Cleanse source records, map business keys/organizational values and
          load test data into the migration project. Resolve mapping tasks.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Simulation and execution</h2>
        <p>
          Run simulation, correct field/master dependencies, then execute
          migration on the approved test environment.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Reconciliation and sign-off</h2>
        <p>
          Validate counts, key fields, partner assignments, open document
          balances and errors against source; obtain sign-off before cutover.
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
                  <span className="tcode">Migrate Your Data</span>
                </td>
                <td>Migration Cockpit app</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">BP</span>
                </td>
                <td>Validate customers</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">MM03</span>
                </td>
                <td>Validate products</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA03</span>
                </td>
                <td>Validate migrated orders</td>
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
                  <span className="extra-code">BUT000</span>
                </td>
                <td>BP data</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">CVI_CUST_LINK</span>
                </td>
                <td>BP-customer link</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">MARA</span>
                </td>
                <td>Material general data</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAK</span>
                </td>
                <td>Sales document header</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Load five test BPs and three materials, then supported dependent open
          documents. Reconcile count, sales area and references; prove error
          resolution with one invalid mapping.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Simulation failure: inspect migration log, mandatory fields, duplicate
          identifiers and missing organizational/master dependencies. LTMC is
          legacy/deprecated in newer releases.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>
            Question 1: Can migration cockpit transfer all historical data?
          </summary>
          <p>No, scope depends on supported migration objects.</p>
        </details>
        <details>
          <summary>Question 2: Why simulate?</summary>
          <p>To catch mapping/validation errors before execution.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Migrates supported initial business data objects through project-based
          mapping, simulation, migration and monitoring. It is not a universal
          history migration tool.
        </p>
        <p>
          Validate transaction codes, configuration paths and table availability
          in your installed SAP edition and release. Test in a development or
          training client before production changes.
        </p>
      </section>
      <p className="extra-reference">
        <a
          href="https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/29193bf0ebdd4583930b2176cb993268/2f0dbe4111214bcf9b2d57eca26f0525.html"
          target="_blank"
          rel="noreferrer"
        >
          SAP documentation / learning reference
        </a>
      </p>
      <nav className="extra-nav">
        <Link to="/lectures">All lectures</Link>
        <div>
          <Link to="/lectures/extra/lect-22">← Extra 22</Link>{" "}
          <Link to="/lectures/extra/lect-24">Next: Extra 24 →</Link>
        </div>
      </nav>
    </main>
  );
}
