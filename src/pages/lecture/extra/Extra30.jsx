import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra30() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-29">← Extra 29</Link>{" "}
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · S/4HANA / project case study</p>
        <h1>Extra 30 — Complete S/4HANA OTC Implementation Project</h1>
        <p>
          An integrated case study from enterprise setup and master data through
          order fulfillment, billing, accounting and project deliverables. It
          combines configuration and operational testing.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Complete S/4HANA OTC Implementation Project</h2>
        <p>
          Balkem T100 domestic sales organization supplies hospitals from T100
          Mumbai; implement wholesale OTC with freight, discount, tax,
          availability and credit controls.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Discover Prepare Explore</li>
          <li>Realize and configure OTC</li>
          <li>UT SIT UAT and reconciliation</li>
          <li>Deploy and Run</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Discover Prepare Explore</h2>
        <p>
          SAP Activate: Discover scope; Prepare sandbox/project; Explore
          fit-to-standard for sales, pricing, shipping, credit and billing.
          Document gaps, acceptance and roles.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Realize and configure OTC</h2>
        <p>
          Realize enterprise definition and assignments, BP/material and
          condition data, document/item/schedule line determination, shipping,
          pricing, copy control, revenue account and credit checks. Practice
          only with authorized test datasets.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — UT SIT UAT and reconciliation</h2>
        <p>
          Execute UT/SIT/UAT: standard order, partial stock, blocked credit,
          return, missing price and billing-accounting release. Validate
          document flow, stock, tax, receivables and approvals.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Deploy and Run</h2>
        <p>
          Deploy using controlled transports, migration validation,
          cutover/rollback and user training. Run hypercare with monitoring,
          ticket ownership and reconciliation.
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
                  <span className="tcode">SPRO</span>
                </td>
                <td>Customizing</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">BP</span>
                </td>
                <td>Master data</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">MM01</span>
                </td>
                <td>Create material</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VK11</span>
                </td>
                <td>Price records</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA01</span>
                </td>
                <td>Sales order</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VL01N</span>
                </td>
                <td>Delivery</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VL02N</span>
                </td>
                <td>PGI</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VF01</span>
                </td>
                <td>Invoice</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">FB03</span>
                </td>
                <td>Accounting</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">F-28</span>
                </td>
                <td>Payment</td>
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
                  <span className="extra-code">TVKO</span>
                </td>
                <td>Sales org</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">T001W</span>
                </td>
                <td>Plant</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">KNVV</span>
                </td>
                <td>Customer sales data</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">MVKE</span>
                </td>
                <td>Material sales data</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAK/VBAP</span>
                </td>
                <td>Order</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBEP</span>
                </td>
                <td>Schedule</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">LIKP/LIPS</span>
                </td>
                <td>Delivery</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBRK/VBRP</span>
                </td>
                <td>Billing</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">ACDOCA</span>
                </td>
                <td>Journal</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Example 100 boxes × 1000 = 100000 base; 5% discount = 5000; freight
          2000; illustrative net 97000 before tax. Verify order, PGI, invoice
          and FI/payment reconciliation, including configured tax separately.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Go-live check: master data, transports, stock, FI periods, account
          determination, output, credit integration, authorization and
          end-to-end test sign-off. Escalate defects to responsible team.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: How validate OTC end to end?</summary>
          <p>
            Reconcile order confirmation, delivery/PGI, billing, FI document and
            payment with document flow.
          </p>
        </details>
        <details>
          <summary>Question 2: What is fit-to-standard?</summary>
          <p>
            Comparing business requirements against standard processes before
            deciding on configuration or extensions.
          </p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          An integrated case study from enterprise setup and master data through
          order fulfillment, billing, accounting and project deliverables. It
          combines configuration and operational testing.
        </p>
        <p>
          Validate transaction codes, configuration paths and table availability
          in your installed SAP edition and release. Test in a development or
          training client before production changes.
        </p>
      </section>
      <p className="extra-reference">
        <a
          href="https://learning.sap.com/courses/discovering-sap-activate-implementation-tools-and-methodology/describing-the-methodology-structure_d959f6fc-ebfc-4143-94b3-6b83a6339b8b"
          target="_blank"
          rel="noreferrer"
        >
          SAP documentation / learning reference
        </a>
      </p>
      <nav className="extra-nav">
        <Link to="/lectures">All lectures</Link>
        <div>
          <Link to="/lectures/extra/lect-29">← Extra 29</Link>{" "}
        </div>
      </nav>
    </main>
  );
}
