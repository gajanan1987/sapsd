import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra25() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-24">← Extra 24</Link>{" "}
          <Link to="/lectures/extra/lect-26">Next: Extra 26 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA (extensibility varies)</p>
        <h1>Extra 25 — User Exits, BAdIs and Enhancements</h1>
        <p>
          Extensions add approved custom behavior when standard configuration
          cannot satisfy a requirement. Classic exits, BAdIs and released cloud
          extension points differ by edition.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — User Exits, BAdIs and Enhancements</h2>
        <p>
          Price must be editable in quotation but protected in a subsequent
          sales order according to role and document status.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Standard fit assessment</li>
          <li>Supported enhancement selection</li>
          <li>Developer implementation</li>
          <li>Regression and transport</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Standard fit assessment</h2>
        <p>
          Investigate standard field control, pricing condition settings, copy
          control and authorization first; write functional specification if a
          gap remains.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Supported enhancement selection</h2>
        <p>
          Identify supported enhancement point for edition; classic MV45AFZZ
          exits or VOFM are on-premise examples, while public cloud uses
          released extension mechanisms.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Developer implementation</h2>
        <p>
          Ask ABAP team to implement minimal logic with configuration-driven
          rules, authorization where needed and controlled messages; do not
          modify SAP standard.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Regression and transport</h2>
        <p>
          Test quotation, copied order, change transaction,
          authorized/unauthorized cases and repricing regression; review
          transports and upgrade compatibility.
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
                  <span className="tcode">SE18</span>
                </td>
                <td>Display BAdI definition</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">SE19</span>
                </td>
                <td>Maintain BAdI implementation</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">SE80</span>
                </td>
                <td>Development environment</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">CMOD</span>
                </td>
                <td>Classic enhancement project</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VOFM</span>
                </td>
                <td>SD routines (supported systems)</td>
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
                <td>Pricing header communication structure</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">KOMP</span>
                </td>
                <td>Pricing item communication structure</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAK</span>
                </td>
                <td>Sales document header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAP</span>
                </td>
                <td>Sales item</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Try price edit in quotation, then create order with reference. Verify
          allowed/blocked behavior for designated users and other order types
          unaffected.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Exit not called: check enhancement activation, execution context and
          release, and debug in test. Avoid modifying database tables or
          bypassing validation.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: User exit vs BAdI?</summary>
          <p>
            Classic exit is a predefined enhancement mechanism; BAdI provides an
            object-oriented enhancement interface.
          </p>
        </details>
        <details>
          <summary>
            Question 2: Why prefer standard or released extensions?
          </summary>
          <p>Maintainability, support and upgrade compatibility.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Extensions add approved custom behavior when standard configuration
          cannot satisfy a requirement. Classic exits, BAdIs and released cloud
          extension points differ by edition.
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
          <Link to="/lectures/extra/lect-24">← Extra 24</Link>{" "}
          <Link to="/lectures/extra/lect-26">Next: Extra 26 →</Link>
        </div>
      </nav>
    </main>
  );
}
