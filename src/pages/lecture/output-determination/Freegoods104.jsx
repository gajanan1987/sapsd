const Freegoods104 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-orange">
        <h1>
          💳 Lecture 104 — Output Forms, Output Requirement &amp; Credit
          Management Begins
        </h1>
        <p>
          SAP SD | Finishing Output Determination (the form, and the output
          requirement with live requirement 62), then a new concept: Credit
          Management — simple vs. automatic credit check, credit exposure and
          worked examples with FD32
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 103 explained the controls of output type
            <code>PA01</code> up to the <strong>print program</strong>. Today
            completes the output type with the <strong>form</strong>, adds the
            <strong>output requirement</strong> in the output procedure (the
            last field of output determination), and then opens
            <strong>Credit Management</strong>.
          </div>
        </div>

        {/* <!-- Section 1: Form --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Form — The Design of the Output</h2>
          <div className="callout teal">
            💡 <strong>Form</strong> means the <strong>design or layout of the
              output</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Type of Form</th>
                <th>T-Code</th>
                <th>Nature</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Script Form</td><td><span className="tcode">SE71</span></td><td>Old method of developing forms; <strong>not cross client</strong></td></tr>
              <tr><td>Smart Form</td><td><span className="tcode">SMARTFORMS</span></td><td>New method; <strong>cross client</strong>; does <strong>not</strong> automatically convert the output to PDF</td></tr>
              <tr><td>Adobe Form (PDF)</td><td><span className="tcode">SFP</span></td><td>New method; <strong>cross client</strong>; <strong>automatically converts</strong> the output into PDF format</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔗 <strong>Cross client</strong> means that what you do in one
            client is updated automatically in the other clients. A script form
            has to be done again in every client, which is difficult.
          </div>
          <div className="callout gold">
            📖 <strong>In the output type (Processing Routines):</strong> for a
            <strong>script form</strong>, maintain it in the <strong>Form</strong>
            field. For a <strong>smart form or Adobe form</strong>, maintain the
            <strong>form name</strong> and, on the right side, differentiate
            whether it is a Smart Form or a PDF (Adobe) form.
          </div>
        </div>

        {/* <!-- Section 2: Functional consultant role --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Functional Consultant's Role in Developing Forms</h2>
          <div className="callout orange">
            ❓ <strong>Common interview question.</strong> The
            <strong>ABAPer is responsible</strong> for developing forms. The
            functional consultant's job is to feed the ABAPer correctly.
          </div>
          <div className="stepper">
            <div className="step">Collect the <strong>sample output</strong> from the core users.</div>
            <div className="step">Prepare the <strong>FS — Functional Specification</strong> document.</div>
            <div className="step">Prepare an <strong>Excel sheet</strong> listing every piece of information in the output, in sequence (e.g., order number, order date, PO number, delivery date, customer number, incoterms, payment terms, material, quantity) with its <strong>technical name</strong> — table name and field name. The ABAPer understands only technical names.</div>
            <div className="step">Attach <strong>all three</strong> (sample output, FS, Excel sheet) and send them to the ABAPer.</div>
            <div className="step">The ABAPer develops the smart form or Adobe form and <strong>sends the form name</strong> back.</div>
            <div className="step">Go to the output type and <strong>mention the form name</strong>.</div>
          </div>
        </div>

        {/* <!-- Section 3: Output requirement --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Output Requirement</h2>
          <div className="callout purple">
            💡 Open the output procedure (<code>P10000</code>) → select it →
            <strong>Control Data</strong>. The field <strong>Requirement</strong>
            is a <strong>condition the system checks every time</strong> it
            determines the output type into the sales document. If the
            requirement is <strong>fulfilled</strong>, the output type is
            determined; if <strong>not fulfilled</strong>, the output type is
            not determined. It works like the requirement in pricing.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Requirement</th>
                <th>Use</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>2</code></td><td>Order confirmation — do not determine the output if the order is <strong>not confirmed</strong> (interview question)</td></tr>
              <tr><td><code>5</code></td><td>Quotation output</td></tr>
              <tr><td><code>11</code></td><td>Do not determine the output if the order is <strong>blocked for credit</strong></td></tr>
              <tr><td><code>62</code> (billing, V3)</td><td>Do not determine the billing output if the <strong>accounting document is not generated</strong> (interview question)</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Other requirements exist in the range 2 to 21 — e.g., for
            scheduling agreements and contracts, cash sales, and to block
            output for an incomplete order. Press F4 and take down the
            description of each when you need it.
          </p>
        </div>

        {/* <!-- Section 4: Live demo requirement 62 --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Live Demo — Requirement 62 on Billing Output</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">NACE</span> → <code>V3</code> (billing) → Procedures → your procedure → Control → enter <strong>requirement 62</strong> on the output step.</div>
            <div className="step"><span className="tcode">VOFA</span> → your billing type (<code>PPF2</code>) → check <strong>Posting Block</strong> so accounting is <strong>not generated automatically</strong> — the user must post it manually → Save.</div>
            <div className="step">Create order → delivery → invoice. The system says <em>"No accounting document generated."</em></div>
            <div className="step"><span className="tcode">VF02</span> → <strong>Header → Output</strong>: there is <strong>no output type</strong>. Use <strong>Determination Analysis</strong> from the menu → <em>"Requirement 62 not fulfilled."</em></div>
            <div className="step">Post to accounting (the accounting flag in VF02) → <strong>accounting is generated</strong> → Enter → Header → Output: the output type (<code>PD00</code> in the class system) is now determined.</div>
          </div>
          <div className="callout gold">
            🔧 <strong>Troubleshooting tip:</strong> when an output is missing,
            use <strong>Determination Analysis</strong> in the document — it
            states which requirement was not fulfilled.
          </div>
        </div>

        {/* <!-- Section 5: Credit management intro --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> Credit Management — Concept</h2>
          <div className="callout indigo">
            💡 <strong>Credit Management</strong> is a process of
            <strong>managing the credit limits of the customers</strong>. It is
            an <strong>integration between SD and FI</strong>.
          </div>
          <div className="callout blue">
            🔗 Credit checks are of <strong>two types</strong>:
            <strong>Simple Credit Check</strong> and
            <strong>Automatic Credit Check</strong>.
          </div>
        </div>

        {/* <!-- Section 6: Terminology --> */}
        <div className="card cyan">
          <h2><span className="badge">6</span> Key Terms &amp; the Credit Master (FD32)</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Term</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Open Order</td><td>Order created, but <strong>delivery not created</strong></td></tr>
              <tr><td>Open Delivery</td><td>Delivery created, but <strong>invoice not created</strong></td></tr>
              <tr><td>Open Invoice</td><td>Invoice created, but <strong>accounting document not generated</strong></td></tr>
              <tr><td>Open Item (Receivables)</td><td>Invoice created, accounting document generated, <strong>but not yet paid</strong></td></tr>
              <tr><td>Sales Value</td><td>Open order value + open delivery value + open invoice value</td></tr>
              <tr><td>Receivables</td><td>Open item value — also called outstanding, due amount (all FI terminology for the same thing)</td></tr>
              <tr><td>Credit Exposure</td><td><strong>Sales Value + Receivables</strong></td></tr>
            </tbody>
          </table>
          <div className="callout cyan">
            📖 <span className="tcode">FD32</span> — the <strong>Credit Master</strong>:
            maintain the <strong>Credit Limit</strong> (CL) here; on the right it
            shows <strong>Receivables</strong> (REC), <strong>Sales Value</strong>
            and <strong>Credit Exposure</strong>. Receivables update only after
            the invoice is created <em>and</em> the accounting document is
            generated; before that the value sits in the sales value.
          </div>
        </div>

        {/* <!-- Section 7: Differences --> */}
        <div className="card brown">
          <h2><span className="badge">7</span> Simple vs. Automatic Credit Check</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Aspect</th>
                <th>Simple Credit Check</th>
                <th>Automatic Credit Check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Where it blocks</td>
                <td>Only at <strong>order level</strong></td>
                <td>At <strong>order, delivery or PGI level</strong></td>
              </tr>
              <tr>
                <td>Risk categories</td>
                <td>No concept of risk categories</td>
                <td>Three: <strong>high</strong> risk → blocks at order level; <strong>medium</strong> risk → blocks at delivery level; <strong>low</strong> risk → blocks at PGI level</td>
              </tr>
              <tr>
                <td>What it considers</td>
                <td>Only <strong>receivables</strong> (open items)</td>
                <td>All open order, open delivery, open invoice and open item values</td>
              </tr>
              <tr>
                <td>Working</td>
                <td><strong>Present order value + Receivables</strong> checked against the credit limit</td>
                <td><strong>Present order value + Credit Exposure</strong> checked against the credit limit</td>
              </tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ If the check exceeds the credit limit, the system <strong>blocks
              the order</strong>. In practice clients go for the
            <strong>automatic credit check</strong>; simple credit check is
            studied for its logic and for interviews.
          </div>
        </div>

        {/* <!-- Section 8: Simple worked example --> */}
        <div className="card green">
          <h2><span className="badge">8</span> Worked Example — Simple Credit Check</h2>
          <div className="callout green">
            📊 Assume each item costs <code>₹1,000</code>. In FD32 the credit
            limit is first shown as <code>₹20,00,000</code>; the blocking
            examples use a credit limit of <code>₹5,00,000</code>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Sales Value</th>
                <th>Receivables</th>
                <th>Credit Exposure</th>
                <th>Breakdown</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Start</td><td>0</td><td>0</td><td>0</td><td>—</td></tr>
              <tr><td>Order 1 for 400 units (₹4,00,000)</td><td>4,00,000</td><td>0</td><td>4,00,000</td><td>Open order 4,00,000</td></tr>
              <tr><td>Delivery for 250 units (₹2,50,000)</td><td>4,00,000</td><td>0</td><td>4,00,000</td><td>Open order 1,50,000; open delivery 2,50,000</td></tr>
              <tr><td>Invoice for 250 units — accounting not generated</td><td>4,00,000</td><td>0</td><td>4,00,000</td><td>Open order 1,50,000; open invoice 2,50,000</td></tr>
              <tr><td>Accounting document generated</td><td>1,50,000</td><td>2,50,000</td><td>4,00,000</td><td>Open order 1,50,000; receivables 2,50,000</td></tr>
            </tbody>
          </table>
          <h3>Will the Next Order Be Blocked? (Credit Limit ₹5,00,000)</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Situation</th>
                <th>Present Order</th>
                <th>Receivables</th>
                <th>Total</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Another order for 200 units, receivables still 0</td><td>2,00,000</td><td>0</td><td>2,00,000</td><td>Not blocked (≤ 5,00,000)</td></tr>
              <tr><td>Order for 300 units after receivables of 2,50,000</td><td>3,00,000</td><td>2,50,000</td><td>5,50,000</td><td>Blocked (&gt; 5,00,000)</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Simple credit check ignores the open order of ₹4,00,000 — it
            looks only at the present order and the receivables. That is its
            weakness compared to automatic credit check.
          </p>
        </div>

        {/* <!-- Section 9: Automatic worked example --> */}
        <div className="card pink">
          <h2><span className="badge">9</span> Worked Example — Automatic Credit Check</h2>
          <div className="callout pink">
            📊 Same material and credit limit (₹5,00,000). Order 1 for 400 units
            = <code>₹4,00,000</code>: sales value 4,00,000 (all open order),
            receivables 0, credit exposure <code>4,00,000</code>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>New Order</th>
                <th>Present Order</th>
                <th>Credit Exposure</th>
                <th>Total</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Order for 300 units</td><td>3,00,000</td><td>4,00,000</td><td>7,00,000</td><td>Blocked (&gt; 5,00,000)</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            🔗 <strong>Contrast:</strong> the same ₹3,00,000 order would pass
            under simple credit check (3,00,000 + receivables 0 = 3,00,000), but
            is blocked under automatic credit check because the existing open
            order is included in the credit exposure. The configuration of both
            checks starts next class.
          </div>
        </div>

        {/* <!-- Extra: Interview Questions --> */}
        <div className="card purple">
          <h2>
            <span className="badge">❓</span> Important Interview Questions &amp;
            Answers
          </h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>What is a form, and what are the three types?</td><td>The design or layout of the output: Script Form (SE71), Smart Form (SMARTFORMS) and Adobe Form/PDF (SFP)</td></tr>
              <tr><td>What is the difference between script form and the new forms?</td><td>Script form is the old method and not cross client; smart form and Adobe form are the new methods and are cross client</td></tr>
              <tr><td>What is the difference between smart form and Adobe form?</td><td>A smart form does not automatically convert the output into PDF; an Adobe form does</td></tr>
              <tr><td>Who develops forms, and what is the functional consultant's role?</td><td>The ABAPer develops them. The functional consultant collects the sample output from core users, prepares the FS and an Excel sheet of fields with technical names, sends all three to the ABAPer, and then enters the form name received in the output type</td></tr>
              <tr><td>What does FS stand for?</td><td>Functional Specification document</td></tr>
              <tr><td>What is an output requirement?</td><td>A condition the system checks every time while determining the output type into the document; the output type is determined only if the requirement is fulfilled</td></tr>
              <tr><td>Which requirement stops the output when an order is not confirmed?</td><td>Requirement 2</td></tr>
              <tr><td>Which requirement stops billing output if the accounting document is not generated?</td><td>Requirement 62</td></tr>
              <tr><td>How do you find out why an output was not determined?</td><td>Determination Analysis from the document menu — it states, e.g., "Requirement 62 not fulfilled"</td></tr>
              <tr><td>What is Credit Management, and which modules does it integrate?</td><td>Managing the credit limits of customers; an integration between SD and FI</td></tr>
              <tr><td>What is credit exposure?</td><td>Sales value (open orders + open deliveries + open invoices) plus receivables</td></tr>
              <tr><td>What are receivables, open item, outstanding and due amount?</td><td>The same thing: invoice created, accounting document generated, but not yet paid</td></tr>
              <tr><td>Which T-code maintains the customer's credit limit?</td><td>FD32 (Credit Master)</td></tr>
              <tr><td>What does simple credit check compare with the credit limit?</td><td>Present order value plus receivables, only</td></tr>
              <tr><td>What does automatic credit check compare with the credit limit?</td><td>Present order value plus credit exposure</td></tr>
              <tr><td>At which levels do high, medium and low risk customers get blocked in automatic credit check?</td><td>High risk: order level; medium risk: delivery level; low risk: PGI level</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: T-codes --> */}
        <div className="card teal">
          <h2>
            <span className="badge">🔢</span> Important Transaction Codes &amp;
            Purpose
          </h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>T-Code</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">SE71</span></td><td>Script form</td></tr>
              <tr><td><span className="tcode">SMARTFORMS</span></td><td>Smart form</td></tr>
              <tr><td><span className="tcode">SFP</span></td><td>Adobe form (PDF)</td></tr>
              <tr><td><span className="tcode">NACE</span></td><td>Output procedures — V1 sales, V3 billing; Control Data holds the output requirement</td></tr>
              <tr><td><span className="tcode">VOFA</span></td><td>Billing types — Posting Block checked so accounting is not generated automatically</td></tr>
              <tr><td><span className="tcode">VF02</span></td><td>Change billing document — header output, determination analysis, post to accounting</td></tr>
              <tr><td><span className="tcode">FD32</span></td><td>Credit Master — credit limit, receivables, sales value, credit exposure</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Config Topics --> */}
        <div className="card gold">
          <h2>
            <span className="badge">⚙️</span> Important Configuration Topics &amp;
            Values
          </h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Value / Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Forms</td><td>Script (SE71, not cross client); Smart (SMARTFORMS) and Adobe (SFP) are cross client; only Adobe auto-converts to PDF</td></tr>
              <tr><td>Form entry in output type</td><td>Script: Form field; Smart/Adobe: form name plus smart-form/PDF indicator</td></tr>
              <tr><td>Documents sent to the ABAPer</td><td>Sample output, FS, Excel sheet with technical names (table and field)</td></tr>
              <tr><td>Output requirements</td><td>2 order not confirmed; 5 quotation; 11 credit block; 62 billing output only with accounting document</td></tr>
              <tr><td>Requirement 62 demo</td><td>Billing type PPF2 with Posting Block checked; Determination Analysis shows "Requirement 62 not fulfilled" until accounting is posted</td></tr>
              <tr><td>Credit exposure</td><td>Sales value + receivables; sales value = open order + open delivery + open invoice</td></tr>
              <tr><td>Simple credit check</td><td>Order level only; no risk categories; present order + receivables</td></tr>
              <tr><td>Automatic credit check</td><td>Order, delivery or PGI level; three risk categories; present order + credit exposure</td></tr>
              <tr><td>Worked example values</td><td>₹1,000 per item; order 400 units = ₹4,00,000; delivery/invoice 250 units = ₹2,50,000; credit limit ₹5,00,000</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture completed output determination with the
            <strong>form</strong> (script form SE71 — old and not cross client;
            smart form SMARTFORMS and Adobe form SFP — new and cross client,
            with only Adobe converting to PDF automatically) and the role of
            the functional consultant, who passes the sample output, an FS and
            an Excel sheet of technical names to the ABAPer, who builds the form
            and returns its name. It then covered the <strong>output
              requirement</strong> in the output procedure (requirement 2 for
            unconfirmed orders, 5 for quotations, 11 for credit blocks) and
            demonstrated requirement 62 on billing output, found with
            Determination Analysis. The lecture then began
            <strong>Credit Management</strong>, an SD–FI integration, with
            simple and automatic credit checks: simple blocks only at order
            level, has no risk categories and compares present order value plus
            receivables with the credit limit; automatic can block at order,
            delivery or PGI level by risk category and compares present order
            value plus credit exposure. FD32 holds the credit limit and shows
            receivables, sales value and credit exposure, and worked examples
            with a ₹5,00,000 limit showed how each check behaves. The
            configuration of both checks follows next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>The ABAPer builds the form; you supply the inputs</strong> — sample output, FS and a technical-name Excel sheet</li>
            <li><strong>Output requirement</strong> is the last gate in output determination; use Determination Analysis when output is missing</li>
            <li><strong>Credit exposure = sales value + receivables</strong> — memorize this</li>
            <li><strong>Receivables update only after the accounting document</strong>; until then the value sits in sales value</li>
            <li><strong>Simple vs. automatic</strong>: the difference is what is compared (present order + receivables vs. present order + credit exposure)</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> configuration of simple credit check and automatic credit check.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 104 Notes — Output Forms, Output Requirement &amp; Credit Management Begins 🎓
      </p>
    </div>
  );
};

export default Freegoods104;
