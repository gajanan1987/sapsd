const Freegoods110 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-pink">
        <h1>
          🔁 Lecture 110 — Copy Controls
        </h1>
        <p>
          SAP SD | What copy controls do, the six types and their VT T-codes,
          the "relevant for copy control?" prompt, and two live demonstrations
          — one where the system configures copy controls automatically (Yes)
          and one where they are configured manually in VTAA (No)
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 109 completed credit management. Today starts
            <strong>copy controls</strong> — a new concept. After copy controls
            the course moves to the third-party process, IPO, STO and
            intercompany processes. The controls <em>inside</em> copy controls
            are covered next class.
          </div>
        </div>

        {/* <!-- Section 1: Purpose --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> What Copy Controls Do</h2>
          <div className="callout teal">
            💡 Copy controls (1) <strong>copy data from a source document to a
              target document</strong>, and (2) <strong>control whether a
                document can be created with reference to another document at
                all</strong>.
          </div>
        </div>

        {/* <!-- Section 2: Types and T-codes --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Types of Copy Controls and Their T-Codes</h2>
          <div className="callout orange">
            💡 The T-code starts with <code>VT</code> (common to all). Each
            document gets a letter: <strong>A</strong> = sales document,
            <strong>L</strong> = delivery, <strong>F</strong> = invoice
            (billing document). After <code>VT</code> comes the
            <strong>target letter first</strong>, then the
            <strong>source letter</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Copy Control Between (Source → Target)</th>
                <th>T-Code</th>
                <th>Examples</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sales document → Sales document</td>
                <td><span className="tcode">VTAA</span></td>
                <td>IN → QT; QT → OR; QC → OR; WK1 → OR; WK2 → OR; OR → RE; RE → SDF</td>
              </tr>
              <tr>
                <td>Sales document → Delivery</td>
                <td><span className="tcode">VTLA</span></td>
                <td>OR → LF; RO → LF; CS → BV; RE → LR; FD → LF; SDF → LF; CF → LF; CI → LF; CONR → LR; CP → LR; DS → LF</td>
              </tr>
              <tr>
                <td>Delivery → Invoice</td>
                <td><span className="tcode">VTFL</span></td>
                <td>LF → F2; LF → F8; NL → F8; LF → IV; LF → IG; NLCC → IV</td>
              </tr>
              <tr>
                <td>Sales document → Invoice (order-related billing)</td>
                <td><span className="tcode">VTFA</span></td>
                <td>CS → BV (cash sales); RE → RE; CR → G2; DR → L2; RK → G2; CONR → RE</td>
              </tr>
              <tr>
                <td>Invoice → Sales document</td>
                <td><span className="tcode">VTAF</span></td>
                <td>F2 → RE (return order with reference to invoice); F2 → CR; F2 → RK; F2 → DR</td>
              </tr>
              <tr>
                <td>Invoice → Invoice</td>
                <td><span className="tcode">VTFF</span></td>
                <td>F2 → S1 (invoice cancellation); RE → S2; G2 → S2 (cancellations)</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Example pairs are written as dictated in class (document types
            on the source side → target side, e.g. "OR to LF").
            Memory trick: <strong>VT + Target + Source</strong> — e.g. delivery
            from a sales document is target <code>L</code>, source
            <code>A</code> → <code>VTLA</code>.
          </p>
        </div>

        {/* <!-- Section 3: Automatic vs manual --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> "Is This Entry Also Relevant for Copy Control?"</h2>
          <div className="callout purple">
            💡 Copy controls are <strong>generally not configured
              manually</strong>. When you create your own document type, item
            category, schedule line category, delivery type, billing type and
            so on by copying a standard one, the system asks:
            <em>"Is this entry also relevant for copy control?"</em>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Answer</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Yes</strong> (normal practice)</td>
                <td>The system <strong>configures copy controls automatically</strong> in the background</td>
              </tr>
              <tr>
                <td><strong>No</strong></td>
                <td>You must <strong>configure copy controls manually</strong>; otherwise the reference is not supported</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 4: Demo 1 --> */}
        <div className="card green">
          <h2><span className="badge">4</span> Demonstration 1 — Answering Yes (Automatic)</h2>
          <div className="callout green">
            📊 Scenario: create an order <strong>with reference to a
              quotation</strong> (target = sales order, source = quotation).
            Custom objects created:
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Quotation (Source)</th>
                <th>Sales Order (Target)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Document type</td><td><code>PQT1</code> (copy of <code>QT</code>)</td><td><code>POR1</code> (copy of <code>OR</code>)</td></tr>
              <tr><td>Item category</td><td><code>PGN1</code> (copy of <code>AGN</code>)</td><td><code>PAN1</code> (copy of <code>TAN</code>)</td></tr>
              <tr><td>Schedule line category</td><td><code>P1</code> (copy of <code>BN</code>)</td><td><code>P2</code> (copy of <code>CP</code>)</td></tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step"><span className="tcode">VOV8</span> → copy <code>QT</code> as <code>PQT1</code> and <code>OR</code> as <code>POR1</code> → answer <strong>Yes</strong> to the copy control prompt each time → Save.</div>
            <div className="step"><span className="tcode">VOV7</span> → copy <code>AGN</code> as <code>PGN1</code> and <code>TAN</code> as <code>PAN1</code> → <strong>Yes</strong> → Save.</div>
            <div className="step"><span className="tcode">VOV4</span> (item category determination) → <code>PQT1</code> + <code>NORM</code> + no usage + no higher level → <code>PGN1</code>; <code>POR1</code> + <code>NORM</code> → <code>PAN1</code> → Save.</div>
            <div className="step"><span className="tcode">VOV6</span> → copy <code>BN</code> as <code>P1</code> and <code>CP</code> as <code>P2</code> → <strong>Yes</strong> → Save.</div>
            <div className="step"><span className="tcode">VOV5</span> (schedule line category determination) → <code>PGN1</code> with blank MRP type: change <code>BN</code> to <code>P1</code>; <code>PAN1</code> with <code>PD</code>: change <code>CP</code> to <code>P2</code> → Save.</div>
            <div className="step"><span className="tcode">VA21</span> → create quotation <code>PQT1</code> (<code>P100</code> / <code>P1</code> / <code>P1</code>, valid from/to, material, quantity) → item category <code>PGN1</code>, schedule line category <code>P1</code>.</div>
            <div className="step"><span className="tcode">VA01</span> → order type <code>POR1</code> → <strong>Create with Reference</strong> → quotation number → Copy → <strong>allowed</strong>; item category <code>PAN1</code>, schedule line category <code>P2</code>.</div>
          </div>
          <div className="callout blue">
            🔗 <strong>Checking the auto-generated copy control in
              <span className="tcode">VTAA</span>:</strong> (the T-code is slow, wait
            until it opens.) Enter target document type <code>POR1</code> and
            source <code>PQT1</code> → the combination exists. Double-click
            <strong>Item</strong>: only the <strong>source item category
              <code>PGN1</code></strong> is listed. Double-click <strong>Schedule
                Line</strong>: only the <strong>source schedule line category
              <code>P1</code></strong> is listed.
          </div>
          <div className="callout gold">
            📖 <strong>Remember:</strong> inside copy controls you find only
            the <strong>source</strong> item category and the
            <strong>source</strong> schedule line category — the target ones
            come from item category determination (VOV4) and schedule line
            category determination (VOV5).
          </div>
        </div>

        {/* <!-- Section 5: Demo 2 --> */}
        <div className="card red">
          <h2><span className="badge">5</span> Demonstration 2 — Answering No (Manual Configuration)</h2>
          <div className="callout red">
            📊 Same scenario with a second set of objects, this time
            answering <strong>No</strong> to the copy control prompt every
            time.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Quotation (Source)</th>
                <th>Sales Order (Target)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Document type</td><td><code>PQT2</code></td><td><code>POR2</code></td></tr>
              <tr><td>Item category</td><td><code>PGN2</code></td><td><code>PAN2</code></td></tr>
              <tr><td>Schedule line category</td><td><code>P3</code> (copy of <code>BN</code>)</td><td><code>P4</code> (copy of <code>CP</code>)</td></tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step"><span className="tcode">VOV8</span> (<code>QT</code> → <code>PQT2</code>, <code>OR</code> → <code>POR2</code>), <span className="tcode">VOV7</span> (<code>AGN</code> → <code>PGN2</code>, <code>TAN</code> → <code>PAN2</code>), <span className="tcode">VOV4</span> (assign <code>PGN2</code> to <code>PQT2</code>, <code>PAN2</code> to <code>POR2</code>), <span className="tcode">VOV6</span> (<code>BN</code> → <code>P3</code>, <code>CP</code> → <code>P4</code>) and <span className="tcode">VOV5</span> (<code>PGN2</code> blank → <code>P3</code>; <code>PAN2</code> + <code>PD</code> → <code>P4</code>) — click <strong>No</strong> at every copy control prompt.</div>
            <div className="step"><span className="tcode">VA21</span> → create quotation <code>PQT2</code> (100 units) → Save.</div>
            <div className="step"><span className="tcode">VA01</span> → <code>POR2</code> → Create with Reference → quotation <code>PQT2</code> → <strong>error</strong>: <em>"Copying from sales document type PQT2 to POR2 is not supported."</em></div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Manual configuration in <span className="tcode">VTAA</span>:</strong>
            knowing this procedure is important even though real projects
            normally click Yes.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">VTAA</span> (slow — wait until it opens) → switch to <strong>Change mode</strong> (pencil icon). Check for target <code>POR2</code> / source <code>PQT2</code> — the combination does not exist.</div>
            <div className="step">Select the <strong>standard combination</strong> target <code>OR</code> / source <code>QT</code> → <strong>Copy As</strong> → change target to <code>POR2</code> and source to <code>PQT2</code> → Enter.</div>
            <div className="step">Click <strong>Copy All</strong>. Errors about positive/negative quantity entries appear — remove the flagged entry, press Enter, and repeat (about 100 entries; 103 in class) → Continue.</div>
            <div className="step">Select the new combination → double-click <strong>Item</strong> → copy the standard source item category <code>AGN</code> as <code>PGN2</code> → Enter.</div>
            <div className="step">Double-click <strong>Schedule Line</strong> → copy the standard source schedule line category <code>BN</code> as <code>P3</code> → Enter → <strong>Save</strong>.</div>
            <div className="step"><span className="tcode">VA01</span> → <code>POR2</code> → Create with Reference → quotation <code>PQT2</code> → now <strong>allowed</strong>; item category <code>PAN2</code>, schedule line category <code>P4</code>.</div>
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
              <tr><td>What is the purpose of copy controls?</td><td>To copy data from a source document to a target document, and to control whether a document can be created with reference to another document</td></tr>
              <tr><td>What are the types of copy controls and their T-codes?</td><td>Sales document → sales document VTAA; sales document → delivery VTLA; delivery → invoice VTFL; sales document → invoice VTFA; invoice → sales document VTAF; invoice → invoice VTFF</td></tr>
              <tr><td>How is the copy control T-code formed?</td><td>VT + target letter + source letter, with A = sales document, L = delivery, F = invoice</td></tr>
              <tr><td>Give examples of VTAA, VTLA and VTFL scenarios.</td><td>VTAA: QT → OR. VTLA: OR → LF. VTFL: LF → F2</td></tr>
              <tr><td>Which copy control handles a return order created with reference to an invoice, and which handles invoice cancellation?</td><td>Return order from invoice (F2 → RE): VTAF. Invoice cancellation (F2 → S1): VTFF</td></tr>
              <tr><td>Why do we answer Yes to "Is this entry also relevant for copy control?"</td><td>The system then configures copy controls automatically in the background</td></tr>
              <tr><td>What happens if you answer No?</td><td>Copy controls must be configured manually; otherwise creating with reference gives "Copying from sales document type … is not supported"</td></tr>
              <tr><td>How do you configure copy controls manually?</td><td>In the relevant VT T-code (e.g. VTAA) change mode: copy the standard combination with Copy As, change target/source to your types, Copy All, then in Item and Schedule Line copy the standard source item category and source schedule line category to your own</td></tr>
              <tr><td>Which item category and schedule line category appear inside copy controls?</td><td>Only the source item category and source schedule line category; the target ones come from VOV4 and VOV5</td></tr>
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
              <tr><td><span className="tcode">VTAA</span></td><td>Copy control: sales document → sales document</td></tr>
              <tr><td><span className="tcode">VTLA</span></td><td>Copy control: sales document → delivery</td></tr>
              <tr><td><span className="tcode">VTFL</span></td><td>Copy control: delivery → invoice</td></tr>
              <tr><td><span className="tcode">VTFA</span></td><td>Copy control: sales document → invoice</td></tr>
              <tr><td><span className="tcode">VTAF</span></td><td>Copy control: invoice → sales document</td></tr>
              <tr><td><span className="tcode">VTFF</span></td><td>Copy control: invoice → invoice</td></tr>
              <tr><td><span className="tcode">VOV8</span> / <span className="tcode">VOV7</span></td><td>Define document types / item categories (copy standard, answer Yes or No)</td></tr>
              <tr><td><span className="tcode">VOV4</span> / <span className="tcode">VOV6</span> / <span className="tcode">VOV5</span></td><td>Item category determination / define schedule line categories / schedule line category determination</td></tr>
              <tr><td><span className="tcode">VA21</span> / <span className="tcode">VA01</span></td><td>Create quotation; create order with reference to the quotation</td></tr>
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
              <tr><td>Document letters</td><td>A = sales document, L = delivery, F = invoice; T-code = VT + target + source</td></tr>
              <tr><td>Demo 1 (Yes)</td><td>PQT1/PGN1/P1 (quotation) and POR1/PAN1/P2 (order); VTAA entry created automatically; order with reference allowed</td></tr>
              <tr><td>Demo 2 (No)</td><td>PQT2/PGN2/P3 and POR2/PAN2/P4; error "Copying from sales document type PQT2 to POR2 is not supported" until manual VTAA configuration</td></tr>
              <tr><td>Determination used in both demos</td><td>VOV4: NORM → PGN/PAN; VOV5: blank MRP type → P1/P3, PD → P2/P4</td></tr>
              <tr><td>Manual copy steps</td><td>VTAA change mode → Copy As OR/QT → POR2/PQT2 → Copy All → fix quantity errors → Item: AGN → PGN2 → Schedule Line: BN → P3 → Save</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture introduced <strong>copy controls</strong>: they copy
            data from a source document to a target document and decide
            whether a document may be created with reference to another. There
            are six types, each with a T-code of the form VT + target letter +
            source letter (A sales document, L delivery, F invoice):
            <span className="tcode">VTAA</span>, <span className="tcode">VTLA</span>,
            <span className="tcode">VTFL</span>, <span className="tcode">VTFA</span>,
            <span className="tcode">VTAF</span> and <span className="tcode">VTFF</span>,
            with the standard examples listed for each. Normally you answer
            <strong>Yes</strong> to "Is this entry also relevant for copy
            control?" when creating document types, item categories, schedule
            line categories, delivery types and billing types, and the system
            configures copy controls automatically; the first demonstration
            (PQT1/PGN1/P1 → POR1/PAN1/P2) showed an order created from a
            quotation without any manual copy control work, with only the
            source item category and schedule line category visible in VTAA.
            Answering <strong>No</strong> (second demonstration,
            PQT2/PGN2/P3 → POR2/PAN2/P4) caused the error that copying is not
            supported, which was fixed by manually copying the standard
            OR/QT combination in VTAA to the new document types and copying
            the source item category (AGN → PGN2) and source schedule line
            category (BN → P3). The controls inside copy controls follow next
            class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>VT + Target + Source</strong> — the letter order is the whole trick for the six T-codes</li>
            <li><strong>Always click Yes</strong> at the copy control prompt in real projects</li>
            <li><strong>Only source categories are stored</strong> in copy controls — the target ones come from determination</li>
            <li><strong>"Copying … is not supported"</strong> means the VT combination is missing</li>
            <li><strong>Know the manual route</strong> — copy the standard combination, then change item and schedule line entries</li>
            <li><strong>VTAA is slow</strong> in the practice system — wait for it to open</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the controls inside copy controls.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 110 Notes — Copy Controls 🎓
      </p>
    </div>
  );
};

export default Freegoods110;
