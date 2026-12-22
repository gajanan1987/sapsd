import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra2() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-1">← Extra 1</Link>{" "}
          <Link to="/lectures/extra/lect-3">Next: Extra 3 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA on-premise</p>
        <h1>Extra 2 — Incompletion Procedure</h1>
        <p>
          Checks whether required business data is missing and determines which
          follow-on activities are blocked. Unlike field status, saving and
          downstream processing can be controlled separately.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Incompletion Procedure</h2>
        <p>
          The client permits order entry without customer PO number but must
          prevent billing until it is entered.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Status groups and completion</li>
          <li>Mandatory field procedure</li>
          <li>Assignment to sales controls</li>
          <li>Incompletion log test</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Status groups and completion</h2>
        <p>
          SPRO → Sales and Distribution → Basic Functions → Log of Incomplete
          Items. Review status groups for general, delivery and billing
          completion.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Mandatory field procedure</h2>
        <p>
          Define or copy a procedure at header, item or schedule-line level; add
          the relevant field and status group.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Assignment to sales controls</h2>
        <p>
          Assign the procedure to the document type, item category or
          schedule-line category as appropriate. Check the order-type
          incompletion message control.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Incompletion log test</h2>
        <p>
          Create a sales order without PO number. Inspect Edit → Incompletion
          Log and document statuses; complete the field and retest the
          downstream process.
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
                  <span className="tcode">OVA2</span>
                </td>
                <td>Define incompletion procedures</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VOV8</span>
                </td>
                <td>Sales document type</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VOV7</span>
                </td>
                <td>Item category</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VOV6</span>
                </td>
                <td>Schedule line category</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA02</span>
                </td>
                <td>Change sales order</td>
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
                  <span className="extra-code">TVAK</span>
                </td>
                <td>Sales document type</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">TVAP</span>
                </td>
                <td>Item category</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBUV</span>
                </td>
                <td>Incompletion log (classic)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Test orders with and without PO number; confirm the intended blocked
          activity and that completing the field clears the incompletion.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Order still delivers/bills: status group may not block that activity,
          or the wrong procedure is assigned. Check the correct document level.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: Where is incompletion configured?</summary>
          <p>OVA2 and the relevant procedure assignment.</p>
        </details>
        <details>
          <summary>
            Question 2: Can a document be complete for delivery but incomplete
            for billing?
          </summary>
          <p>Yes, the assigned status groups can control these separately.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Checks whether required business data is missing and determines which
          follow-on activities are blocked. Unlike field status, saving and
          downstream processing can be controlled separately.
        </p>
        <p>
          Validate transaction codes, configuration paths and table availability
          in your installed SAP edition and release. Test in a development or
          training client before production changes.
        </p>
      </section>
      <p className="extra-reference">
        <a
          href="https://learning.sap.com/courses/implementing-sap-s-4hana-cloud-public-edition-sales-configuration/understanding-the-main-concepts-of-incompleteness_a533af33-a6e6-444e-8a6c-ca1eca40ad6e"
          target="_blank"
          rel="noreferrer"
        >
          SAP documentation / learning reference
        </a>
      </p>
      <nav className="extra-nav">
        <Link to="/lectures">All lectures</Link>
        <div>
          <Link to="/lectures/extra/lect-1">← Extra 1</Link>{" "}
          <Link to="/lectures/extra/lect-3">Next: Extra 3 →</Link>
        </div>
      </nav>
    </main>
  );
}
