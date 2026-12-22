import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra12() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-11">← Extra 11</Link>{" "}
          <Link to="/lectures/extra/lect-13">Next: Extra 13 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA (FI integration)</p>
        <h1>Extra 12 — Customer Payment and Clearing</h1>
        <p>
          FI records receipt of customer payment and clears open receivable
          items; SD billing alone does not complete the cash collection process.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Customer Payment and Clearing</h2>
        <p>Customer 71002 pays an open invoice of 10000 by bank transfer.</p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Customer receivable and reference</li>
          <li>Incoming payment</li>
          <li>Full, partial and residual clearing</li>
          <li>FI and credit reconciliation</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Customer receivable and reference</h2>
        <p>
          Confirm invoice accounting document and customer open item; identify
          amount, currency, company code and reference.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Incoming payment</h2>
        <p>
          In a practice client use F-28 with posting date, test bank G/L and
          customer. Select the matching open invoice; verify differences and
          simulate before posting.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Full, partial and residual clearing</h2>
        <p>
          For unmatched receipts, use approved clearing in F-32; distinguish
          full settlement, partial payment and residual item.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — FI and credit reconciliation</h2>
        <p>
          Display payment and clearing document; compare open/cleared line items
          and credit exposure as applicable.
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
                  <span className="tcode">F-28</span>
                </td>
                <td>Post incoming payments</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">F-32</span>
                </td>
                <td>Clear customer</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">FBL5N</span>
                </td>
                <td>Customer line items</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">FB03</span>
                </td>
                <td>Display accounting document</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF03</span>
                </td>
                <td>Display invoice</td>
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
                  <span className="extra-code">BSID</span>
                </td>
                <td>Classic open items</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">BSAD</span>
                </td>
                <td>Classic cleared items</td>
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
          Invoice 10000; full payment 10000 should clear it. For 6000 payment,
          test partial versus residual handling according to FI policy.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Cannot clear: check company code, currency, posting period, open-item
          status, tolerance and matching reference. Do not post a dummy payment
          in production.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: Which T-code receives payment?</summary>
          <p>F-28 in classic GUI.</p>
        </details>
        <details>
          <summary>
            Question 2: Does a payment automatically clear every invoice for a
            customer?
          </summary>
          <p>No, open items must be matched according to clearing rules.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          FI records receipt of customer payment and clears open receivable
          items; SD billing alone does not complete the cash collection process.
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
          <Link to="/lectures/extra/lect-11">← Extra 11</Link>{" "}
          <Link to="/lectures/extra/lect-13">Next: Extra 13 →</Link>
        </div>
      </nav>
    </main>
  );
}
