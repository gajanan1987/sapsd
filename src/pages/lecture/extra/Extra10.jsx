import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra10() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-9">← Extra 9</Link>{" "}
          <Link to="/lectures/extra/lect-11">Next: Extra 11 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA on-premise</p>
        <h1>Extra 10 — Milestone Billing Plan</h1>
        <p>
          Divides a contract value across agreed events or milestones. Date
          categories, billing rules and blocks govern when amounts can be
          invoiced.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Milestone Billing Plan</h2>
        <p>
          A 100000 project is billed 30% on acceptance, 40% on installation and
          30% at handover.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Milestone types and rules</li>
          <li>Plan assignment and billing relevance</li>
          <li>Milestone dates and percentages</li>
          <li>Approval and due billing</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Milestone types and rules</h2>
        <p>
          Configure a milestone billing plan type, date categories, billing
          rules and date-dependent blocks under Billing Plan in IMG.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Plan assignment and billing relevance</h2>
        <p>
          Assign plan type to the appropriate order item category; verify
          order-related billing relevance and copy control.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Milestone dates and percentages</h2>
        <p>
          Create an order with the plan; maintain milestone dates and
          percentages/amounts, or use project integration if implemented.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Approval and due billing</h2>
        <p>
          Release an approved milestone after evidence of completion; create due
          billing and check remaining plan dates.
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
                  <span className="tcode">VOV7</span>
                </td>
                <td>Item category</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA01</span>
                </td>
                <td>Create order</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA02</span>
                </td>
                <td>Change order</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF04</span>
                </td>
                <td>Due list</td>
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
                  <span className="extra-code">FPLA</span>
                </td>
                <td>Billing plan header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">FPLT</span>
                </td>
                <td>Billing dates and rules</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBKD</span>
                </td>
                <td>Sales business data</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBRP</span>
                </td>
                <td>Billing item</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          For 100000, verify 30000, 40000 and 30000 planned. Block the second
          milestone until approved and confirm it is not billed early.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Wrong amount: check billing rule, percentage/base, cumulative
          rounding, changes to order value and prior partial invoices. Missing
          due item: inspect milestone completion and block.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: Milestone vs periodic billing?</summary>
          <p>
            Milestone depends on agreed events or installments; periodic billing
            repeats by time interval.
          </p>
        </details>
        <details>
          <summary>Question 2: Where is plan assigned?</summary>
          <p>Typically via item category and its billing plan type.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Divides a contract value across agreed events or milestones. Date
          categories, billing rules and blocks govern when amounts can be
          invoiced.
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
          <Link to="/lectures/extra/lect-9">← Extra 9</Link>{" "}
          <Link to="/lectures/extra/lect-11">Next: Extra 11 →</Link>
        </div>
      </nav>
    </main>
  );
}
