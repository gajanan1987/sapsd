import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra22() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-21">← Extra 21</Link>{" "}
          <Link to="/lectures/extra/lect-23">Next: Extra 23 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · S/4HANA / scope-dependent</p>
        <h1>Extra 22 — Condition Contract and Settlement Management</h1>
        <p>
          Condition Contract Management centralizes agreements, relevant
          business volume, accruals and periodic/final settlement, replacing
          classic SD rebate settlement in S/4HANA.
        </p>
      </header>
      <section className="extra-card">
        <h2>
          Business scenario — Condition Contract and Settlement Management
        </h2>
        <p>
          A distributor receives a 2% sales-volume rebate for eligible billed
          sales over a quarter.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Condition contract types and business volume</li>
          <li>Agreement and accrual terms</li>
          <li>Sales volume validation</li>
          <li>Partial and final settlement</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Condition contract types and business volume</h2>
        <p>
          Review Settlement Management IMG, contract types, settlement types,
          condition types, business-volume selection and account determination.
          Confirm scope and process variant.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Agreement and accrual terms</h2>
        <p>
          Create customer condition contract with validity, eligible
          partner/products, rebate rate and settlement calendar; maintain
          accrual settings if applicable.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Sales volume validation</h2>
        <p>
          Create eligible billing documents, review business volume and
          accruals; exclude cancelled/ineligible documents as configured.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Partial and final settlement</h2>
        <p>
          Run partial/final settlement in test system and reconcile settlement
          document, amount and FI postings; test reversal and adjustment rules.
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
                  <span className="tcode">WCOCO</span>
                </td>
                <td>Condition contract maintenance where available</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">WB2R_SC</span>
                </td>
                <td>Settlement execution where available</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">Condition Contract</span>
                </td>
                <td>Fiori app</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF03</span>
                </td>
                <td>Display underlying invoices</td>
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
                  <span className="extra-code">WCOCOH</span>
                </td>
                <td>Condition contract header</td>
              </tr>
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
                  <span className="extra-code">ACDOCA</span>
                </td>
                <td>Accounting journal</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Eligible quarterly sales 1000000; illustrative rebate 20000 at 2%,
          before exclusions, tax and configured settlement calculation.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Settlement value incorrect: check contract validity, business volume
          selection, condition rate/base, prior settlement, accruals and
          cancellation processing.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: Why use condition contracts?</summary>
          <p>To link agreement terms, business volume and settlement.</p>
        </details>
        <details>
          <summary>Question 2: Is VBO1 the S/4HANA successor?</summary>
          <p>No; classic SD rebates are replaced by Settlement Management.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Condition Contract Management centralizes agreements, relevant
          business volume, accruals and periodic/final settlement, replacing
          classic SD rebate settlement in S/4HANA.
        </p>
        <p>
          Validate transaction codes, configuration paths and table availability
          in your installed SAP edition and release. Test in a development or
          training client before production changes.
        </p>
      </section>
      <p className="extra-reference">
        <a
          href="https://help.sap.com/docs/SUPPORT_CONTENT/ssm"
          target="_blank"
          rel="noreferrer"
        >
          SAP documentation / learning reference
        </a>
      </p>
      <nav className="extra-nav">
        <Link to="/lectures">All lectures</Link>
        <div>
          <Link to="/lectures/extra/lect-21">← Extra 21</Link>{" "}
          <Link to="/lectures/extra/lect-23">Next: Extra 23 →</Link>
        </div>
      </nav>
    </main>
  );
}
