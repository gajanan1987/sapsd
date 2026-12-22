import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra13() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-12">← Extra 12</Link>{" "}
          <Link to="/lectures/extra/lect-14">Next: Extra 14 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA</p>
        <h1>Extra 13 — Accounting Document Release</h1>
        <p>
          A billing document may exist without an FI posting because of a
          configured posting block or accounting errors. Release transfers
          eligible billing data to accounting.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Accounting Document Release</h2>
        <p>
          Invoice is created successfully but sales revenue is missing from FI.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Posting block and accounting status</li>
          <li>Release blocked invoice</li>
          <li>Correct error and account determination</li>
          <li>FI document verification</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Posting block and accounting status</h2>
        <p>
          Inspect billing type posting block in VOFA and billing document
          accounting status/document flow.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Release blocked invoice</h2>
        <p>
          Use VFX3 or VF02 release-to-accounting function to identify blocked
          documents and details of errors.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Correct error and account determination</h2>
        <p>
          Correct legitimate missing account determination in VKOA, FI posting
          period, tax account or master/configuration issue in the proper team
          process.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — FI document verification</h2>
        <p>
          Release billing document once corrected; verify FI document link,
          customer receivable, revenue and relevant taxes.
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
                  <span className="tcode">VF02</span>
                </td>
                <td>Change/release invoice</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VFX3</span>
                </td>
                <td>Billing documents blocked for accounting</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF03</span>
                </td>
                <td>Display invoice</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VKOA</span>
                </td>
                <td>Revenue account determination</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">FB03</span>
                </td>
                <td>Display FI document</td>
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
                <td>Billing header and accounting transfer status</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBRP</span>
                </td>
                <td>Billing items</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">BKPF</span>
                </td>
                <td>Accounting header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">BSEG</span>
                </td>
                <td>Accounting items</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">ACDOCA</span>
                </td>
                <td>Universal journal</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Create a test invoice with intentional posting block. Verify no FI
          document, then release after approval and check accounting flow.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Common causes: missing G/L, invalid tax configuration, closed period,
          profit center or authorization. Do not recreate invoice before
          analyzing status.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>
            Question 1: Where can blocked billing documents be listed?
          </summary>
          <p>VFX3 in classic GUI.</p>
        </details>
        <details>
          <summary>
            Question 2: Does creating billing guarantee an accounting document?
          </summary>
          <p>No; posting relevance, block and error status matter.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          A billing document may exist without an FI posting because of a
          configured posting block or accounting errors. Release transfers
          eligible billing data to accounting.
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
          <Link to="/lectures/extra/lect-12">← Extra 12</Link>{" "}
          <Link to="/lectures/extra/lect-14">Next: Extra 14 →</Link>
        </div>
      </nav>
    </main>
  );
}
