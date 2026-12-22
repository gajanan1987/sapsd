import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra9() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-8">← Extra 8</Link>{" "}
          <Link to="/lectures/extra/lect-10">Next: Extra 10 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA on-premise</p>
        <h1>Extra 9 — Periodic Billing Plan</h1>
        <p>
          Schedules repeated billing dates for a contract or service, usually
          recurring amounts over a period. It is not a material delivery
          schedule.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Periodic Billing Plan</h2>
        <p>
          A hospital has a maintenance contract of 12000 monthly for 12 months.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Periodic plan types and date rules</li>
          <li>Item category assignment</li>
          <li>Contract dates and recurring amounts</li>
          <li>Billing due list test</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Periodic plan types and date rules</h2>
        <p>
          SPRO → Sales and Distribution → Billing → Billing Plan. Review
          periodic plan types, date categories, date rules and billing blocks.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Item category assignment</h2>
        <p>
          Assign the billing plan type to the relevant item category; maintain
          billing relevance and copy control for order-related billing.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Contract dates and recurring amounts</h2>
        <p>
          Create a suitable contract/order, open Billing Plan, enter start/end
          dates and periodic amounts; review calculated dates.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Billing due list test</h2>
        <p>
          Run due list for one date and create invoice. Check remaining dates,
          completion and document flow.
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
                  <span className="tcode">VA41</span>
                </td>
                <td>Create contract</td>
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
                <td>Billing due list</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF01</span>
                </td>
                <td>Create invoice</td>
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
                <td>Billing plan dates</td>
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
          Enter a monthly plan at 12000 for 12 periods; verify planned total
          144000 and that only due eligible dates bill.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          No billing dates: check plan type, item category, date proposal,
          validity and plan assignment. Due date missing: check date-level
          billing block and billing relevance.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: What is periodic billing?</summary>
          <p>Recurring billing according to time intervals.</p>
        </details>
        <details>
          <summary>
            Question 2: Does every periodic billing date require PGI?
          </summary>
          <p>
            No, order-related service billing can be independent of delivery.
          </p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Schedules repeated billing dates for a contract or service, usually
          recurring amounts over a period. It is not a material delivery
          schedule.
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
          <Link to="/lectures/extra/lect-8">← Extra 8</Link>{" "}
          <Link to="/lectures/extra/lect-10">Next: Extra 10 →</Link>
        </div>
      </nav>
    </main>
  );
}
