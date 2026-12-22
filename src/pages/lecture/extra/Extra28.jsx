import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra28() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-27">← Extra 27</Link>{" "}
          <Link to="/lectures/extra/lect-29">Next: Extra 29 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · India localization / release-dependent</p>
        <h1>Extra 28 — India GST E-Invoice and E-Way Bill</h1>
        <p>
          Electronic invoicing registers eligible invoice data with the Invoice
          Registration Portal for an IRN; e-way bill supports eligible goods
          movement. Applicability depends on current law and business scenario.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — India GST E-Invoice and E-Way Bill</h2>
        <p>
          Balkem invoices a domestic B2B customer and ships taxable goods;
          compliance team needs successful electronic registration and transport
          document tracking.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Localization and compliance prerequisites</li>
          <li>GST and transport master data</li>
          <li>Electronic invoice submission</li>
          <li>E-way bill and reconciliation</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Localization and compliance prerequisites</h2>
        <p>
          With tax/compliance team confirm statutory applicability, country
          localization, licensed/in-scope DRC or legacy integration, document
          mapping, source types and communication setup.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — GST and transport master data</h2>
        <p>
          Validate supplier/customer GSTIN, place of supply, material HSN/SAC,
          tax codes, invoice amounts and transport data. Configure
          source-to-electronic-document process and output as per release.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Electronic invoice submission</h2>
        <p>
          In a non-production integration test, create eligible billing
          document, submit eDocument through approved interface and inspect
          response/status; record returned IRN/QR where applicable.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — E-way bill and reconciliation</h2>
        <p>
          Process e-way bill separately for eligible goods movement and test
          permitted cancellation/retry paths. Reconcile accounting and
          compliance status; never send fictitious tax documents to live
          authorities.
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
                  <span className="tcode">EDOC_COCKPIT</span>
                </td>
                <td>eDocument Cockpit where supported</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">Manage Electronic Documents</span>
                </td>
                <td>Fiori app</td>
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
                <td>GST master data</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">FTXP</span>
                </td>
                <td>Tax code (FI GUI)</td>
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
                  <span className="extra-code">VBRK</span>
                </td>
                <td>Billing header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBRP</span>
                </td>
                <td>Billing item</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">LIKP</span>
                </td>
                <td>Delivery header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">EDOCUMENT</span>
                </td>
                <td>Electronic document object; verify storage in release</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Use dummy data in test endpoint for intra-state and inter-state
          examples; verify tax code, payload mapping, accepted/rejected status
          and correction workflow.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Rejected payload: inspect authority response, GSTIN, HSN/SAC, place of
          supply, rounding/mapping and document duplication. Do not bypass
          statutory rules or blindly retry.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: IRN vs e-way bill?</summary>
          <p>
            IRN identifies registered eligible electronic invoice; e-way bill
            supports movement compliance.
          </p>
        </details>
        <details>
          <summary>Question 2: Where monitor failures?</summary>
          <p>
            eDocument Cockpit or Manage Electronic Documents, depending on
            release.
          </p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Electronic invoicing registers eligible invoice data with the Invoice
          Registration Portal for an IRN; e-way bill supports eligible goods
          movement. Applicability depends on current law and business scenario.
        </p>
        <p>
          Validate transaction codes, configuration paths and table availability
          in your installed SAP edition and release. Test in a development or
          training client before production changes.
        </p>
      </section>
      <p className="extra-reference">
        <a
          href="https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/240fcdcc71c640ea9aa9691500b34889/50d531acb26048f5b7b8d3555a1f0d46.html"
          target="_blank"
          rel="noreferrer"
        >
          SAP documentation / learning reference
        </a>
      </p>
      <nav className="extra-nav">
        <Link to="/lectures">All lectures</Link>
        <div>
          <Link to="/lectures/extra/lect-27">← Extra 27</Link>{" "}
          <Link to="/lectures/extra/lect-29">Next: Extra 29 →</Link>
        </div>
      </nav>
    </main>
  );
}
