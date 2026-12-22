import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra17() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-16">← Extra 16</Link>{" "}
          <Link to="/lectures/extra/lect-18">Next: Extra 18 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · S/4HANA / scope-dependent</p>
        <h1>Extra 17 — Advanced Intercompany Sales</h1>
        <p>
          Coordinates selling and delivering companies with an orchestrated
          chain of external sale, internal purchase/sales documents and
          intercompany billing. It differs from classic intercompany billing.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Advanced Intercompany Sales</h2>
        <p>
          Selling company T100 sells goods supplied by plant belonging to a
          separate company T200.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Cross-company organizational setup</li>
          <li>Internal partner and pricing data</li>
          <li>Orchestrated document chain</li>
          <li>Internal and external accounting</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Cross-company organizational setup</h2>
        <p>
          Verify advanced intercompany sales scope and release, legal entities,
          company codes, plant and sales organization assignments.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Internal partner and pricing data</h2>
        <p>
          Maintain internal customer/supplier BP roles, materials and
          purchasing/sales organizational data; review pricing, tax and
          value-chain orchestration configuration.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Orchestrated document chain</h2>
        <p>
          Create external sales order with another company supplying plant;
          monitor generated internal purchase and sales documents, delivery and
          goods movement.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Internal and external accounting</h2>
        <p>
          Complete external/customer and internal intercompany billing according
          to process; reconcile transfer pricing, stock and accounting with
          FI/MM.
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
                  <span className="tcode">Manage Sales Orders</span>
                </td>
                <td>Sales app</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">Monitor Value Chains</span>
                </td>
                <td>Orchestration monitoring where available</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF03</span>
                </td>
                <td>Display billing</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">BP</span>
                </td>
                <td>Maintain internal business partners</td>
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
                <td>Sales order header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAP</span>
                </td>
                <td>Sales item</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">EKKO</span>
                </td>
                <td>Purchase order header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">EKPO</span>
                </td>
                <td>Purchase order items</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBFA</span>
                </td>
                <td>Document flow</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Order 100 from cross-company plant; compare document-chain
          completeness and internal versus external invoice values. Do not use a
          production plant.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Chain incomplete: check scope activation, internal partners,
          purchasing/sales data, sourcing and orchestration error logs. Classic
          process may not generate the same documents.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: What is advanced intercompany sales?</summary>
          <p>
            A coordinated cross-company sales process with orchestrated internal
            documents.
          </p>
        </details>
        <details>
          <summary>Question 2: Is it identical to STO?</summary>
          <p>
            No; it begins with an external customer sale, while STO is primarily
            stock transfer.
          </p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Coordinates selling and delivering companies with an orchestrated
          chain of external sale, internal purchase/sales documents and
          intercompany billing. It differs from classic intercompany billing.
        </p>
        <p>
          Validate transaction codes, configuration paths and table availability
          in your installed SAP edition and release. Test in a development or
          training client before production changes.
        </p>
      </section>
      <p className="extra-reference">
        <a
          href="https://help.sap.com/docs/SAP_S4HANA_CLOUD/a376cd9ea00d476b96f18dea1247e6a5/6c2684455628425fbc5db2d0f0721f31.html"
          target="_blank"
          rel="noreferrer"
        >
          SAP documentation / learning reference
        </a>
      </p>
      <nav className="extra-nav">
        <Link to="/lectures">All lectures</Link>
        <div>
          <Link to="/lectures/extra/lect-16">← Extra 16</Link>{" "}
          <Link to="/lectures/extra/lect-18">Next: Extra 18 →</Link>
        </div>
      </nav>
    </main>
  );
}
