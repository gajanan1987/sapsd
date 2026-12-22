import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra1() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          {" "}
          <Link to="/lectures/extra/lect-2">Next: Extra 2 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA on-premise</p>
        <h1>Extra 1 — Text Determination</h1>
        <p>
          Automatically proposes business texts from master data or preceding
          documents into sales, delivery and billing documents. Header texts
          apply to the document; item texts apply to individual items.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Text Determination</h2>
        <p>
          Balkem wants a storage instruction from customer master and a
          cold-chain instruction from the material to appear automatically in
          sales orders.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Text objects and text IDs</li>
          <li>Access sequence and text source</li>
          <li>Procedure assignment</li>
          <li>Master data and language test</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Text objects and text IDs</h2>
        <p>
          SPRO → Sales and Distribution → Basic Functions → Text Control. Choose
          the relevant text object and header or item level.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Access sequence and text source</h2>
        <p>
          Define text IDs and an access sequence with suitable source texts,
          language and partner rules. Inspect standard entries rather than
          changing them.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Procedure assignment</h2>
        <p>
          Define the text determination procedure, assign text types and access
          sequences, then assign the procedure to the relevant document type or
          item category.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Master data and language test</h2>
        <p>
          Maintain the source text in the customer or material master. Create
          VA01; inspect header/item Texts. Check reference versus copy behavior
          and transfer to subsequent documents.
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
                  <span className="tcode">VOTXN</span>
                </td>
                <td>Text determination</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA01</span>
                </td>
                <td>Create sales order</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA02</span>
                </td>
                <td>Change order</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">BP</span>
                </td>
                <td>Maintain BP (S/4HANA)</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">SE75</span>
                </td>
                <td>Text objects and IDs</td>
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
                  <span className="extra-code">STXH</span>
                </td>
                <td>Text header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">STXL</span>
                </td>
                <td>Compressed text lines</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAK</span>
                </td>
                <td>Sales document header</td>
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
          Maintain a test instruction for customer 71002. Create an order and
          check that the correct language and source text appear; change the
          source and compare a new order with the existing one.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Text missing: verify procedure assignment, access source, text ID,
          partner and language. Text stored in STXL is compressed; use standard
          text APIs rather than direct SQL.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: Which control determines a source text?</summary>
          <p>The text access sequence in the assigned procedure.</p>
        </details>
        <details>
          <summary>
            Question 2: What is the difference between header and item text?
          </summary>
          <p>
            Header applies to the entire document; item text applies to one
            sales item.
          </p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Automatically proposes business texts from master data or preceding
          documents into sales, delivery and billing documents. Header texts
          apply to the document; item texts apply to individual items.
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
          {" "}
          <Link to="/lectures/extra/lect-2">Next: Extra 2 →</Link>
        </div>
      </nav>
    </main>
  );
}
