import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra15() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-14">← Extra 14</Link>{" "}
          <Link to="/lectures/extra/lect-16">Next: Extra 16 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA on-premise</p>
        <h1>Extra 15 — Customer Hierarchy</h1>
        <p>
          Represents parent-child customer relationships for sales area and
          validity dates. It can support hierarchy-based pricing and reporting.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Customer Hierarchy</h2>
        <p>
          A pharmacy chain has corporate parent and several local branches
          eligible for a centrally negotiated discount.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Hierarchy type and allowed groups</li>
          <li>Parent-child assignment</li>
          <li>Hierarchy pricing</li>
          <li>Branch order verification</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Hierarchy type and allowed groups</h2>
        <p>
          Review SPRO → Sales and Distribution → Master Data → Business Partners
          → Customers → Customer Hierarchy. Define hierarchy type and allowed
          account groups/sales areas as required.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Parent-child assignment</h2>
        <p>
          Maintain valid parent-child assignment in VDH1N and check
          organizational/validity restrictions.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Hierarchy pricing</h2>
        <p>
          Where pricing is required, configure an appropriate condition access
          using hierarchy fields and maintain a pricing record; do not assume
          assignment alone determines a discount.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Branch order verification</h2>
        <p>
          Create sales orders for branches and non-member customer, inspect
          pricing analysis and effective hierarchy date.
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
                  <span className="tcode">VDH1N</span>
                </td>
                <td>Maintain customer hierarchy</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VDH2N</span>
                </td>
                <td>Display hierarchy where installed</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">BP</span>
                </td>
                <td>Customer master</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VK11</span>
                </td>
                <td>Create pricing record</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA01</span>
                </td>
                <td>Test sales</td>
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
                  <span className="extra-code">KNVH</span>
                </td>
                <td>Customer hierarchy</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">KNA1</span>
                </td>
                <td>Customer general data</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">KNVV</span>
                </td>
                <td>Sales-area customer data</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">KONP</span>
                </td>
                <td>Condition items</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Create head-office customer and two branches; maintain parent-level
          discount, test both eligible branches and one unrelated customer.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Discount missing: check hierarchy type, validity, sales area, partner
          used, pricing access and condition record. Check for invalid or
          conflicting assignments.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: Can hierarchy support pricing?</summary>
          <p>
            Yes, when pricing condition access is configured for hierarchy data.
          </p>
        </details>
        <details>
          <summary>
            Question 2: Is customer hierarchy the same as BP relationship?
          </summary>
          <p>No; these represent different application models and uses.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Represents parent-child customer relationships for sales area and
          validity dates. It can support hierarchy-based pricing and reporting.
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
          <Link to="/lectures/extra/lect-14">← Extra 14</Link>{" "}
          <Link to="/lectures/extra/lect-16">Next: Extra 16 →</Link>
        </div>
      </nav>
    </main>
  );
}
