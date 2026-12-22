import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra14() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-13">← Extra 13</Link>{" "}
          <Link to="/lectures/extra/lect-15">Next: Extra 15 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA</p>
        <h1>Extra 14 — Sales and Profitability Reporting</h1>
        <p>
          Provides operational and financial views of orders, deliveries,
          invoices, open quantities and margin. Use document flow and
          appropriate data sources to reconcile reports.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Sales and Profitability Reporting</h2>
        <p>
          Manager wants open orders, invoices and margin for domestic sales
          organization T100.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Report scope and data filters</li>
          <li>Order delivery billing comparison</li>
          <li>FI margin reconciliation</li>
          <li>Variants and reporting definitions</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Report scope and data filters</h2>
        <p>
          Define report scope: company code, sales area, time dimension,
          currency, rejected/cancelled documents and units.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Order delivery billing comparison</h2>
        <p>
          Use order/delivery/billing reports to extract comparable documents.
          Follow VBFA/document flow instead of joining unrelated document
          numbers.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — FI margin reconciliation</h2>
        <p>
          Reconcile net sales with FI and margin using configured cost and
          profitability dimensions; in S/4HANA use released analytical CDS or
          Fiori apps when available.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Variants and reporting definitions</h2>
        <p>
          Document variants and filters; distinguish quantity backlog from
          invoice value and cash collections.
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
                  <span className="tcode">VA05</span>
                </td>
                <td>Sales order list</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VL06O</span>
                </td>
                <td>Outbound delivery monitor</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF05</span>
                </td>
                <td>Billing list</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">FBL5N</span>
                </td>
                <td>Customer items</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">KE24</span>
                </td>
                <td>CO-PA line items (where applicable)</td>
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
                  <span className="extra-code">VBAK</span>
                </td>
                <td>Sales header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAP</span>
                </td>
                <td>Sales items</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBEP</span>
                </td>
                <td>Schedule lines</td>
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
                <td>Billing items</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">ACDOCA</span>
                </td>
                <td>Universal journal for S/4HANA</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Run report for T100 and one customer. Reconcile order quantity,
          delivered quantity and invoiced value for three known orders.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Totals mismatch: check date field, currency conversion, cancellation,
          partial processing, duplicate joins and authorizations.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>
            Question 1: Why do sales order value and invoice totals differ?
          </summary>
          <p>
            Orders can be partially delivered or cancelled; prices, tax and
            timing can differ.
          </p>
        </details>
        <details>
          <summary>Question 2: What is gross margin?</summary>
          <p>
            Net sales less the relevant cost measure for the defined reporting
            scope.
          </p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Provides operational and financial views of orders, deliveries,
          invoices, open quantities and margin. Use document flow and
          appropriate data sources to reconcile reports.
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
          <Link to="/lectures/extra/lect-13">← Extra 13</Link>{" "}
          <Link to="/lectures/extra/lect-15">Next: Extra 15 →</Link>
        </div>
      </nav>
    </main>
  );
}
