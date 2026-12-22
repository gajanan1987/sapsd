import { Link } from "react-router-dom";
import "./ExtraLecture.scss";

export default function Extra4() {
  return (
    <main className="extra-lecture">
      <nav className="extra-nav">
        <Link to="/lectures">← Lecture index</Link>
        <div>
          <Link to="/lectures/extra/lect-3">← Extra 3</Link>{" "}
          <Link to="/lectures/extra/lect-5">Next: Extra 5 →</Link>
        </div>
      </nav>
      <header className="extra-hero">
        <p>Extra topics · ECC / S/4HANA on-premise</p>
        <h1>Extra 4 — Batch Determination</h1>
        <p>
          Automatically selects suitable material batches based on a search
          strategy, classification characteristics and sort rules. Delivery may
          split quantities across batches.
        </p>
      </header>
      <section className="extra-card">
        <h2>Business scenario — Batch Determination</h2>
        <p>
          A cold-chain medicine must be supplied from batches with acceptable
          remaining shelf life, selecting the earliest qualifying expiry first.
        </p>
      </section>
      <section className="extra-card">
        <h2>Configuration and process overview</h2>
        <ol className="extra-flow">
          <li>Batch management and classification</li>
          <li>Search strategy and sort rule</li>
          <li>Strategy records and application</li>
          <li>Batch split and stock verification</li>
        </ol>
      </section>
      <section className="extra-card">
        <h2>Step 1 — Batch management and classification</h2>
        <p>
          Enable batch management for the material and confirm batch level
          configuration with MM. Create characteristics, class type 023 and
          classification values as required.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 2 — Search strategy and sort rule</h2>
        <p>
          Review Logistics-General → Batch Management → Batch Determination and
          Batch Check; configure search procedure, strategy types, access and
          sort rules.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 3 — Strategy records and application</h2>
        <p>
          Assign or activate determination in the relevant SD scenario and
          maintain a strategy record via VCH1. Define shelf-life selection and
          expiry sorting with MM/QM.
        </p>
      </section>
      <section className="extra-card">
        <h2>Step 4 — Batch split and stock verification</h2>
        <p>
          Post test batches, create an order/delivery, run batch determination
          and inspect assigned quantities. Test insufficient qualifying batch
          stock and delivery batch split.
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
                  <span className="tcode">MSC1N</span>
                </td>
                <td>Create batch</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">MSC2N</span>
                </td>
                <td>Change batch</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">CL02</span>
                </td>
                <td>Maintain class</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">CT04</span>
                </td>
                <td>Characteristics</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VCH1</span>
                </td>
                <td>Maintain SD batch strategy</td>
              </tr>
              <tr>
                <td>
                  <span className="tcode">VL02N</span>
                </td>
                <td>Change delivery</td>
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
                  <span className="extra-code">MCHA</span>
                </td>
                <td>Plant-level batch data (where applicable)</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">MCH1</span>
                </td>
                <td>Cross-plant batch data</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">MCHB</span>
                </td>
                <td>Batch stock</td>
              </tr>
              <tr>
                <td>
                  <span className="extra-code">LIPS</span>
                </td>
                <td>Delivery items</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="extra-card">
        <h2>Hands-on practice and expected result</h2>
        <p>
          Batch A has 60 units and an earlier valid expiry; B has 80 units.
          Order 100 and verify permitted delivery allocation of 60 plus 40, if
          batch split is enabled.
        </p>
      </section>
      <section className="extra-card">
        <h2>Common errors and troubleshooting</h2>
        <p>
          No batch proposed: check stock, batch classification, strategy record
          validity, search procedure and shelf-life selection. Sales order and
          delivery batch behavior may differ.
        </p>
      </section>
      <section className="extra-card">
        <h2>Scenario-based interview questions and answers</h2>
        <details>
          <summary>Question 1: Why determine batches in delivery?</summary>
          <p>
            It permits operational selection and batch splits where supported.
          </p>
        </details>
        <details>
          <summary>Question 2: What is FEFO?</summary>
          <p>
            First expiry first out among batches that satisfy selection
            criteria.
          </p>
        </details>
      </section>
      <section className="extra-card">
        <h2>Summary</h2>
        <p>
          Automatically selects suitable material batches based on a search
          strategy, classification characteristics and sort rules. Delivery may
          split quantities across batches.
        </p>
        <p>
          Validate transaction codes, configuration paths and table availability
          in your installed SAP edition and release. Test in a development or
          training client before production changes.
        </p>
      </section>
      <p className="extra-reference">
        <a
          href="https://learning.sap.com/courses/exploring-business-processes-in-sap-ewm-for-sap-s-4hana-cloud-private-edition/processing-batches-1"
          target="_blank"
          rel="noreferrer"
        >
          SAP documentation / learning reference
        </a>
      </p>
      <nav className="extra-nav">
        <Link to="/lectures">All lectures</Link>
        <div>
          <Link to="/lectures/extra/lect-3">← Extra 3</Link>{" "}
          <Link to="/lectures/extra/lect-5">Next: Extra 5 →</Link>
        </div>
      </nav>
    </main>
  );
}
