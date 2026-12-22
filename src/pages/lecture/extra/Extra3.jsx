import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra3() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-2">← Extra 2</Link>{" "}
          <Link to="/lectures/extra/lect-4">Next: Extra 4 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA on-premise</p>
        <h1>Extra 3 — Material Listing and Exclusion</h1>
        <p>
          Listing permits only specified products for a customer or combination;
          exclusion prevents specified products from being sold. Both are based
          on condition technique.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Material Listing and Exclusion</h2>
        <p>
          Dealer 71002 can purchase VAXI but must not purchase RIVI restricted
          to institutions.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Condition technique and key combinations</li>
          <li>Procedure assignment</li>
          <li>Listing and exclusion records</li>
          <li>Positive and negative order tests</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Condition technique and key combinations</h2>
        <p>
          SPRO → Sales and Distribution → Basic Functions → Listing/Exclusion.
          Review condition tables, access sequences, listing and exclusion
          types, and procedure.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Procedure assignment</h2>
        <p>
          Maintain the procedure and assign it to the relevant sales document
          type according to the release.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Listing and exclusion records</h2>
        <p>
          Create valid customer/material records using VB01; select the
          appropriate listing or exclusion type.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Positive and negative order tests</h2>
        <p>
          Test one permitted material, one unlisted material and one excluded
          material in VA01; check validity and order messages.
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
                  <span className="tcode">VB01</span>
                </td>
                <td>Create listing/exclusion record</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VB02</span>
                </td>
                <td>Change record</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VB03</span>
                </td>
                <td>Display record</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA01</span>
                </td>
                <td>Test order</td>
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
                  <span className="extra-code">KOTGxxx</span>
                </td>
                <td>
                  Generated listing/exclusion condition tables (check actual
                  name in SE11)
                </td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">KONH</span>
                </td>
                <td>Condition header where applicable</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAP</span>
                </td>
                <td>Sales item</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Order permitted VAXI and a restricted RIVI for dealer 71002. Compare
          with the institutional customer and record expected rejection or
          warning according to configuration.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Record ignored: check procedure assignment, key combination, validity,
          customer partner used, and condition access. Do not assume listing and
          exclusion have the same behavior.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>
            Question 1: Does material listing allow all products?
          </summary>
          <p>
            When listing applies, only permitted listed products are allowed
            subject to the procedure.
          </p>
        </details>
        <details>
          <summary>Question 2: Where are records maintained?</summary>
          <p>VB01/VB02/VB03 in classic GUI.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Listing permits only specified products for a customer or combination;
          exclusion prevents specified products from being sold. Both are based
          on condition technique.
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
          <Link to="/lectures/extra/lect-2">← Extra 2</Link>{" "}
          <Link to="/lectures/extra/lect-4">Next: Extra 4 →</Link>
        </div>
      </nav>
    </main>
  );
}
