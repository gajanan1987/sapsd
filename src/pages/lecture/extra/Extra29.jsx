import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra29() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-28">← Extra 28</Link>{" "}
          <Link to="/lectures/extra/lect-30">Next: Extra 30 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · S/4HANA / edition-dependent</p>
        <h1>Extra 29 — SAP Fiori Sales Applications</h1>
        <p>
          Role-based applications expose sales tasks, analytical tiles and
          monitoring in a browser. App access and capabilities depend on
          release, scope and authorizations.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — SAP Fiori Sales Applications</h2>
        <p>
          Sales executive needs order creation, fulfillment monitoring and
          billing worklist without switching repeatedly between classic GUI
          transactions.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Role and app selection</li>
          <li>Catalog and Launchpad setup</li>
          <li>Fiori OTC execution</li>
          <li>Authorization and regression</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Role and app selection</h2>
        <p>
          Identify persona and business tasks. Search Fiori Apps Reference
          Library for target edition/release; confirm scope, catalogs, services
          and backend prerequisites.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Catalog and Launchpad setup</h2>
        <p>
          Assign authorized business roles/catalogs/spaces and pages; coordinate
          launchpad and service setup with Basis/security team.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Fiori OTC execution</h2>
        <p>
          Test create/display order, monitor fulfillment, create or inspect
          billing and navigate document flow. Compare supported features with
          SAP GUI.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Authorization and regression</h2>
        <p>
          Validate organization-based authorization, read/write roles and
          analytics filters; document app IDs and training instructions for the
          installed release.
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
                  <span className="tcode">Fiori Launchpad</span>
                </td>
                <td>Entry shell</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">Manage Sales Orders</span>
                </td>
                <td>Order processing</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">Manage Billing Documents</span>
                </td>
                <td>Billing app</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">Sales Order Fulfillment</span>
                </td>
                <td>Fulfillment monitoring where available</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">
                    SAP Fiori Apps Reference Library
                  </span>
                </td>
                <td>App availability</td>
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
                  <span className="extra-code">VBAK/VBAP</span>
                </td>
                <td>Sales document data</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBEP</span>
                </td>
                <td>Schedule lines</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBRK/VBRP</span>
                </td>
                <td>Billing data</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">Released CDS views</span>
                </td>
                <td>App-dependent data source</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Sales user creates test order and checks confirmed
          quantities/fulfillment; billing user processes eligible invoice.
          Verify access restrictions for each persona.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Tile missing: check role/catalog, spaces/pages and scope. App errors:
          check authorization, services and backend logs with administrator.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>
            Question 1: Is every GUI T-code available as native Fiori app?
          </summary>
          <p>No, capabilities and apps vary by release.</p>
        </details>
        <details>
          <summary>Question 2: What controls tile visibility?</summary>
          <p>
            Roles, catalogs and launchpad assignment, among other prerequisites.
          </p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Role-based applications expose sales tasks, analytical tiles and
          monitoring in a browser. App access and capabilities depend on
          release, scope and authorizations.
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
          <Link to="/lectures/extra/lect-28">← Extra 28</Link>{" "}
          <Link to="/lectures/extra/lect-30">Next: Extra 30 →</Link>
        </div>
      </nav>
    </main>
  );
}
