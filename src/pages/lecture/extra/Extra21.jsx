import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra21() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-20">← Extra 20</Link>{" "}
          <Link to="/lectures/extra/lect-22">Next: Extra 22 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · S/4HANA / scope-dependent</p>
        <h1>Extra 21 — Credit Decisions in FSCM</h1>
        <p>
          SAP Credit Management checks exposure against credit limits and rules.
          A documented credit decision can be used to review and approve or
          reject a blocked sales document.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Credit Decisions in FSCM</h2>
        <p>
          Dealer has a 500000 credit limit, existing exposure 460000 and
          requests a new order worth 70000.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Credit profile and credit segment</li>
          <li>Credit decision workflow</li>
          <li>Blocked order review</li>
          <li>Release and exposure reconciliation</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Credit profile and credit segment</h2>
        <p>
          Review FSCM Credit Management IMG; configure credit segments, risk
          classes, check rules, credit group/integration and relevant reactions.
          Verify BP role UKM000 and segment credit limit.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Credit decision workflow</h2>
        <p>
          Set up an approved credit-decision workflow/roles and release
          procedure; define what users may authorize.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Blocked order review</h2>
        <p>
          Create test order exceeding available limit; inspect credit status and
          exposure components, then create/review the documented decision
          through available app.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Release and exposure reconciliation</h2>
        <p>
          Approve or reject only in your practice environment; retest
          delivery/billing eligibility and monitor exposure after
          payment/clearing.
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
                  <span className="tcode">BP</span>
                </td>
                <td>Maintain UKM000 credit role</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">UKM_BP</span>
                </td>
                <td>Credit master data where available</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">UKM_COMMITMENTS</span>
                </td>
                <td>Display exposure</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">Manage Credit Decisions</span>
                </td>
                <td>Release-dependent Fiori app</td>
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
                  <span className="extra-code">UKMBP_CMS</span>
                </td>
                <td>Credit profile</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">UKMBP_CMS_SGM</span>
                </td>
                <td>Credit segment</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAK</span>
                </td>
                <td>Sales document header</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">ACDOCA</span>
                </td>
                <td>FI journal</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Existing exposure 460000 plus 70000 equals 530000, exceeding 500000 by
          30000 before other rule calculations. Verify block and review
          decision.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          No credit block: check BP credit segment/role, determination, check
          rule/risk class, item credit relevance and sales-document credit
          integration. Exposure may differ from simple arithmetic.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>
            Question 1: Where is S/4HANA credit limit maintained?
          </summary>
          <p>BP credit segment data in SAP Credit Management.</p>
        </details>
        <details>
          <summary>Question 2: Can credit release replace payment?</summary>
          <p>No; release is a credit decision, not receipt of funds.</p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          SAP Credit Management checks exposure against credit limits and rules.
          A documented credit decision can be used to review and approve or
          reject a blocked sales document.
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
          <Link to="/lectures/extra/lect-20">← Extra 20</Link>{" "}
          <Link to="/lectures/extra/lect-22">Next: Extra 22 →</Link>
        </div>
      </nav>
    </main>
  );
}
