import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra24() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-23">← Extra 23</Link>{" "}
          <Link to="/lectures/extra/lect-25">Next: Extra 25 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA projects</p>
        <h1>Extra 24 — Functional Specification (FS)</h1>
        <p>
          A functional specification documents the business need, standard
          fit/gap, proposed behavior, data mapping, acceptance criteria and
          testing responsibility before development.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Functional Specification (FS)</h2>
        <p>
          Client wants a custom delivery instruction in sales order output and
          rejection when mandatory data is blank.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Requirement and fit-gap</li>
          <li>Functional rules and mapping</li>
          <li>Development handoff</li>
          <li>Acceptance and test cases</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Requirement and fit-gap</h2>
        <p>
          Document requirement ID, business rationale, process, scope and
          out-of-scope. Demonstrate existing standard behavior before requesting
          custom work.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Functional rules and mapping</h2>
        <p>
          Specify proposed user interaction, inputs/outputs, field mappings,
          business rules, authorization, messages and performance/error
          expectations.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Development handoff</h2>
        <p>
          Include technical handoff questions without dictating unsupported
          implementation; agree on extension option with developer and security
          team.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Acceptance and test cases</h2>
        <p>
          Write positive, negative, boundary and regression test cases, expected
          results and acceptance sign-off; track change requests.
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
                  <span className="tcode">SE11</span>
                </td>
                <td>Dictionary display</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VA03</span>
                </td>
                <td>Display sales order</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VOTXN</span>
                </td>
                <td>Evaluate standard text solution</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">Jira/SolMan/Cloud ALM</span>
                </td>
                <td>Project-specific tracking</td>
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
                <td>Sales header example</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBAP</span>
                </td>
                <td>Sales item example</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">VBKD</span>
                </td>
                <td>Business data example</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Example acceptance: special instruction appears in output for selected
          customer, missing text raises agreed error only for relevant order
          type, unrelated orders stay unchanged.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          Ambiguous specification: add field origin, default values, exception
          handling, data ownership and test evidence. Avoid hard-coded company
          logic unless explicitly required.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: FS vs TS?</summary>
          <p>
            FS defines functional behavior; technical specification describes
            technical implementation.
          </p>
        </details>
        <details>
          <summary>Question 2: Who approves FS?</summary>
          <p>
            Business/process owner and project reviewers according to
            governance.
          </p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          A functional specification documents the business need, standard
          fit/gap, proposed behavior, data mapping, acceptance criteria and
          testing responsibility before development.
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
          <Link to="/lectures/extra/lect-23">← Extra 23</Link>{" "}
          <Link to="/lectures/extra/lect-25">Next: Extra 25 →</Link>
        </div>
      </nav>
    </main>
  );
}
