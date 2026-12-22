import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra11() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-10">← Extra 10</Link>{" "}
          <Link to="/lectures/extra/lect-12">Next: Extra 12 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA (FI integration)</p>
        <h1>Extra 11 — Customer Down Payment</h1>
        <p>
          An advance payment is received before final invoicing. A down-payment
          request, receipt and final clearing are distinct events; special G/L
          postings are configured by FI.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Customer Down Payment</h2>
        <p>
          A dealer orders goods worth 100000 and pays 30000 in advance; final
          receivable should reflect approved clearing.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Special G/L prerequisites</li>
          <li>Down payment request</li>
          <li>Actual receipt</li>
          <li>Final invoice and clearing</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Special G/L prerequisites</h2>
        <p>
          With FI, review special G/L indicators, reconciliation accounts and
          permitted down-payment process. For SD-integrated scenarios review
          billing plan and down-payment billing types/rules.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Down payment request</h2>
        <p>
          Create sales order/contract and request advance using the chosen
          SD-integrated or FI-only process; keep references aligned.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Actual receipt</h2>
        <p>
          Post actual incoming down payment in a sandbox using F-29 with correct
          customer, company code and reference.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Final invoice and clearing</h2>
        <p>
          Create final billing and clear the advance through configured SD or FI
          clearing; verify remaining balance in customer line items.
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
                  <span className="tcode">F-37</span>
                </td>
                <td>Down payment request (FI)</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">F-29</span>
                </td>
                <td>Post customer down payment</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">F-39</span>
                </td>
                <td>Clear customer down payment</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA02</span>
                </td>
                <td>Sales order</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF01</span>
                </td>
                <td>Billing</td>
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
                <td>Accounting line items</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">BSID</span>
                </td>
                <td>Open customer items (classic)</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">ACDOCA</span>
                </td>
                <td>S/4HANA universal journal</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Assume no tax for illustration: invoice 100000 and received advance
          30000; after correct clearing outstanding principal is 70000. Compare
          accounting documents.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Advance not deducted: check customer/reference, special G/L indicator,
          billing plan settings, actual payment status and clearing process.
          Confirm tax treatment with FI/localization team.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>
            Question 1: Is a down-payment request an actual incoming payment?
          </summary>
          <p>No; posting the receipt is separate.</p>
        </details>
        <details>
          <summary>Question 2: What controls special G/L accounting?</summary>
          <p>FI special G/L configuration, not SD pricing alone.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          An advance payment is received before final invoicing. A down-payment
          request, receipt and final clearing are distinct events; special G/L
          postings are configured by FI.
        </p>
        <p>
          Validate transaction codes, configuration paths and table availability
          in your installed SAP edition and release. Test in a development or
          training client before production changes.
        </p>
      </section>
      <p className="extra-reference">
        <a
          href="https://learning.sap.com/courses/configuring-billing-in-sap-s-4hana-sales/getting-more-information-on-output-management-technical-information-and-basics-of-accounting-principles_bda9da6a-25a6-41b5-9371-0e2e1058a28e"
          target="_blank"
          rel="noreferrer"
        >
          SAP documentation / learning reference
        </a>
      </p>
      <nav className="extra-nav">
        <Link to="/lectures">All lectures</Link>
        <div>
          <Link to="/lectures/extra/lect-10">← Extra 10</Link>{" "}
          <Link to="/lectures/extra/lect-12">Next: Extra 12 →</Link>
        </div>
      </nav>
    </main>
  );
}
