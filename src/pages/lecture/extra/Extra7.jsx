import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra7() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-6">← Extra 6</Link>{" "}
          <Link to="/lectures/extra/lect-8">Next: Extra 8 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA</p>
        <h1>Extra 7 — Delivery Split</h1>
        <p>
          One order or several orders may generate multiple outbound deliveries
          because shipping or business header data is incompatible. Partial
          delivery rules and schedule lines also influence delivery creation.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Delivery Split</h2>
        <p>
          Two ordered medicines are supplied from shipping points Mumbai and
          Vapi, so logistics requires two deliveries.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Plant and shipping point</li>
          <li>Delivery header criteria</li>
          <li>Combination and copy controls</li>
          <li>Due list and split diagnosis</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Plant and shipping point</h2>
        <p>
          Check plant and shipping point determination using material loading
          group, shipping condition and delivering plant.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Delivery header criteria</h2>
        <p>
          Compare ship-to, shipping point, route, requested delivery dates and
          other delivery header data.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Combination and copy controls</h2>
        <p>
          Review order combination and partial delivery master/document controls
          and copy-control data transfer.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Due list and split diagnosis</h2>
        <p>
          Create delivery individually or via due list; inspect resulting
          deliveries and compare relevant header data or available split
          analysis.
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
                  <span className="tcode">VA02</span>
                </td>
                <td>Change order</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VL01N</span>
                </td>
                <td>Create outbound delivery</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VL10A</span>
                </td>
                <td>Orders due for delivery</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VL03N</span>
                </td>
                <td>Display delivery</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VTLA</span>
                </td>
                <td>Order-to-delivery copy control</td>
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
                <td>Sales item</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBEP</span>
                </td>
                <td>Schedule line</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">LIKP</span>
                </td>
                <td>Delivery header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">LIPS</span>
                </td>
                <td>Delivery item</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Create one order with two items assigned to different shipping points.
          Compare with two items in the same shipping point and compatible
          dates.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Unexpected split: verify shipping point and partner, dates, delivery
          combination rules and custom routines. Do not manually merge
          incompatible organizational data.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>
            Question 1: Can one order produce multiple deliveries?
          </summary>
          <p>
            Yes, because of different shipping criteria or partial confirmation.
          </p>
        </details>
        <details>
          <summary>
            Question 2: Does delivery split always mean configuration error?
          </summary>
          <p>No, different delivery requirements may be legitimate.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          One order or several orders may generate multiple outbound deliveries
          because shipping or business header data is incompatible. Partial
          delivery rules and schedule lines also influence delivery creation.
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
          <Link to="/lectures/extra/lect-6">← Extra 6</Link>{" "}
          <Link to="/lectures/extra/lect-8">Next: Extra 8 →</Link>
        </div>
      </nav>
    </main>
  );
}
