const Freegoods111 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-gold">
        <h1>
          🎛️ Lecture 111 — Copy Controls, Part 2
        </h1>
        <p>
          SAP SD | The controls inside a copy control entry (VTAA, target
          <code>POR2</code> / source <code>PQT2</code>): Copy Requirement 001
          vs. 002, Data Transfer Routines, Copy Item Number, Complete
          Reference, and at item level Copy Requirement 301 — each shown live
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 110 introduced <strong>copy controls</strong> — what
            they do, the six VT T-codes, and the Yes/No prompt that decides
            whether the system configures them automatically. Today opens the
            combination created last class (target <code>POR2</code>, source
            <code>PQT2</code>) in <span className="tcode">VTAA</span> → select it
            → <strong>Details</strong>, and works through the controls
            <em>inside</em> it. Item-level controls start today; the rest of
            copy controls finish next class.
          </div>
        </div>

        {/* <!-- Section 1: Copy requirement --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Copy Requirement (Header Level)</h2>
          <div className="callout teal">
            💡 <strong>Copy requirement</strong> is a <strong>condition the
              system checks every time</strong> a document is created with
            reference to another document. If the requirement is
            <strong>fulfilled</strong>, the system allows the document to be
            created with reference; if it is <strong>not fulfilled</strong>,
            the system does <strong>not</strong> allow it.
          </div>
          <div className="callout gold">
            📖 <strong>The standard copy requirement is
              <code>001</code>.</strong> Taking order-from-quotation as the
            example, it checks the following:
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>What 001 Checks</th>
                <th>If Violated</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Is the reference document <strong>fully referred</strong>? (a fully referenced quotation cannot be used for one more order)</td><td>Error</td></tr>
              <tr><td>2</td><td>Is the reference document <strong>complete</strong>? (status complete → no new order)</td><td>Error</td></tr>
              <tr><td>3</td><td><strong>Currency</strong> must be the same</td><td>Error</td></tr>
              <tr><td>4</td><td><strong>Validity period</strong> of the reference document</td><td><strong>Warning only</strong></td></tr>
              <tr><td>5</td><td><strong>Customer</strong> must be the same</td><td>Error</td></tr>
              <tr><td>6</td><td><strong>Sales area</strong> must be the same (sales organization, distribution channel, division)</td><td>Error</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Only the validity-period check gives a warning; if the validity
            period is exceeded the user can still continue. Every other check
            is an error.
          </p>
          <h3>Demonstration — Sales Area Check</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VOV8</span> → order type <code>POR</code> → remove the credit management (credit check) so the earlier overdue-open-items block does not interfere with the demo.</div>
            <div className="step"><span className="tcode">VA21</span> → quotation <code>PQT2</code> (sales area <code>P100</code>/<code>P1</code>/<code>P1</code>), valid-from and valid-to dates, material, quantity 100 → Save.</div>
            <div className="step"><span className="tcode">VA01</span> → order type <code>POR2</code> with a <strong>different division, <code>P2</code></strong> → Create with Reference → quotation number → Copy.</div>
            <div className="step">Result: error <em>"Divisions deviate from each other: P2 in the order and P1 in reference quotation."</em> — raised by the copy requirement, because the sales area must be the same.</div>
          </div>
        </div>

        {/* <!-- Section 2: Changing the customer --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Changing the Customer in the Target Document — Copy Requirement 002</h2>
          <div className="callout orange">
            💡 <strong>Business reason:</strong> a quotation may be given to
            one customer while the order comes from another customer in the
            same group (branches, group companies). The client then needs to
            <strong>change the customer in the target document</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Copy Requirement</th>
                <th>Behavior When the Target Customer Differs From the Source</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>001</code> (standard)</td>
                <td>The customer field is <strong>disabled</strong> when creating with reference. If the user first enters a different customer in the order and then uses Create with Reference, the system raises the <strong>error</strong> "The sold-to parties are different" (e.g. 100553 and 100646)</td>
              </tr>
              <tr>
                <td><code>002</code></td>
                <td>The same situation gives only the <strong>warning</strong> "The sold-to parties are different" — press Continue → Copy and the system <strong>allows</strong> it; the order is created with the different customer</td>
              </tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step"><span className="tcode">VA01</span> → first go inside the order and <strong>change the customer number</strong> (e.g. <code>100553</code>) → Sales Document menu → <strong>Create with Reference</strong> → quotation number.</div>
            <div className="step">With 001 → error; with <strong>002</strong> maintained → warning only → Continue → Copy → the order is created and the customer in the order is different from the quotation.</div>
          </div>
          <div className="callout red">
            ❓ <strong>Q: The client wants to change the customer in the target
              document — where is the control?</strong> A: Maintain copy
            requirement <strong><code>002</code></strong> (the standard is
            <code>001</code>).
          </div>
        </div>

        {/* <!-- Section 3: Data transfer routines --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Data Transfer Routines (Header Level)</h2>
          <div className="callout purple">
            💡 <strong>Data transfer routines</strong> help to <strong>copy
              the data from the source document to the target document</strong>.
          </div>
          <div className="callout blue">
            📖 <strong>Q (student): are the routine numbers standard, or do we
              change them?</strong> A: They are standard. Only if you create
            <strong>Z fields</strong> in, say, the quotation and sales order
            and want those Z fields copied from quotation to order, you
            develop <strong>new data transfer routines with the help of an
              ABAPer</strong>.
          </div>
        </div>

        {/* <!-- Section 4: Copy item number --> */}
        <div className="card green">
          <h2><span className="badge">4</span> Copy Item Number</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Setting</th>
                <th>Result in the Target Document</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Checked</td><td>The system copies the <strong>line item number as it is</strong> from the source document</td></tr>
              <tr><td>Unchecked</td><td>The system <strong>determines</strong> the line item number in the target document, using the <strong>item number increment</strong> of the target document type (Sales Document Type Controls)</td></tr>
            </tbody>
          </table>
          <div className="callout green">
            📊 <strong>Demonstration:</strong> <span className="tcode">VA22</span>
            → add a third line item to the quotation (items 10, 20, 30). Then
            <span className="tcode">VA01</span> → Create with Reference → quotation
            → <strong>Item Selection</strong> → select only the third line
            item → Copy.
            <br />• <strong>Copy item number checked</strong> → the item
            arrives in the order as item <code>30</code>.
            <br />• <strong>Unchecked</strong> → the item arrives as item
            <code>10</code>, because <code>POR2</code>'s item number
            increment is 10.
          </div>
        </div>

        {/* <!-- Section 5: Complete reference --> */}
        <div className="card pink">
          <h2><span className="badge">5</span> Complete Reference</h2>
          <div className="callout pink">
            💡 If <strong>Complete Reference</strong> is checked, the system
            <strong>does not allow you to select or deselect line items</strong>
            while creating the target document — and the quantities cannot be
            changed either.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Setting</th>
                <th>In Item Selection (Create with Reference)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Unchecked (generally used)</td><td>Line items can be selected or deselected, and quantities can be changed (e.g. reduce to 50 and copy)</td></tr>
              <tr><td>Checked</td><td>Cannot select or deselect items, cannot change the quantity — the whole reference document is copied as it is</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 6: Item level --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> Item-Level Controls — Double-Click Item</h2>
          <div className="callout indigo">
            💡 In the copy control entry, double-click <strong>Item</strong>,
            select the <strong>source item category</strong> (class example:
            the source item category of the quotation, <code>PGN2</code>) →
            <strong>Details</strong>. The item level has its own controls.
          </div>
          <h3>Item Copy Requirement</h3>
          <div className="callout gold">
            📖 The standard item copy requirement for <strong>sales document
              → sales document</strong> is <strong><code>301</code></strong>.
            It checks: <strong>do not copy completed or rejected
              items</strong> (open <code>301</code> → Details to see this text).
          </div>
          <div className="stepper">
            <div className="step">Quotation with three line items; the first item is already fully referred (status complete — 100 quantity referred). A new order copies <strong>only the second and third items</strong>, not the first.</div>
            <div className="step"><span className="tcode">VA22</span> → quotation → enter a <strong>reason for rejection</strong> on the first line item → Save.</div>
            <div className="step"><span className="tcode">VA01</span> → Create with Reference → quotation → <strong>Item Selection</strong>: the first item is <strong>disabled</strong>; Copy brings only two items. The reason is requirement <code>301</code>.</div>
          </div>
          <h3>Data Transfer Routines (Item Level)</h3>
          <p>
            Like the header-level routines, these <strong>copy the line item
              data from the source document to the target document</strong>.
          </p>
          <p className="note-text">
            📌 The remaining item-level controls and the rest of copy controls
            are completed next class.
          </p>
        </div>

        {/* <!-- Section 7: Practice troubleshooting --> */}
        <div className="card brown">
          <h2><span className="badge">🛠️</span> Practice-System Tip — "Document Does Not Exist in Database"</h2>
          <div className="callout brown">
            ❓ <strong>Issue raised by a student:</strong> after configuring
            output, the order → delivery flow worked (delivery number
            generated), but creating the invoice gave <em>"document does not
              exist in the database"</em>, even after waiting 10–20 minutes;
            the delivery did not open in <span className="tcode">VL02N</span>.
          </div>
          <div className="stepper">
            <div className="step">Suspect a <strong>number range problem</strong> — numbers overlapped/exhausted while the inventory accounting (material) document is generated.</div>
            <div className="step"><span className="tcode">FBN1</span> → company code → check the accounting document number ranges (48, 49): from-number, to-number and current NR status. Here 49 showed 1 to 9999 with status 44; 48 was not present.</div>
            <div className="step"><span className="tcode">OMBT</span> → Select Groups → <strong>Change Groups</strong> → heading <code>WA</code> (material documents for goods movements) → Maintain → check the 2026 interval and current number; the interval looked fine (current number ending 2999).</div>
            <div className="step"><strong>Practical fix given:</strong> number ranges were not the cause; the issue started after output was configured, so <strong>remove the output procedures (order, delivery, invoice) and redo the process</strong>.</div>
          </div>
          <p className="note-text">
            📌 The audio of this discussion was fragmentary (number values
            partly unclear); only the troubleshooting path and the final
            advice are recorded above.
          </p>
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
              <tr><td>What is a copy requirement?</td><td>A condition the system checks every time a document is created with reference to another; if fulfilled the system allows it, if not it does not</td></tr>
              <tr><td>What is the standard copy requirement and what does it check?</td><td>001 — whether the reference document is fully referred or complete, and that currency, customer and sales area (sales org, distribution channel, division) are the same, plus the validity period</td></tr>
              <tr><td>Which 001 check gives only a warning?</td><td>Validity period; all the others are errors</td></tr>
              <tr><td>What error appears if the division differs between order and quotation?</td><td>"Divisions deviate from each other: P2 in the order and P1 in reference quotation" — sales area must be the same</td></tr>
              <tr><td>The client wants to change the customer in the target document. Where is the control?</td><td>Maintain copy requirement 002 (standard is 001); the different sold-to party then gives only a warning</td></tr>
              <tr><td>What do data transfer routines do, and when would you create new ones?</td><td>They copy data from source to target document; new routines (with an ABAPer) are needed to copy Z fields</td></tr>
              <tr><td>What does Copy Item Number do?</td><td>Checked: the item number is copied as it is (item 30 stays 30). Unchecked: the system determines it from the document type's item number increment (item becomes 10)</td></tr>
              <tr><td>What does Complete Reference do?</td><td>If checked, items cannot be selected or deselected and quantities cannot be changed in the target document; generally unchecked</td></tr>
              <tr><td>What is the standard item copy requirement for sales document to sales document and what does it check?</td><td>301 — do not copy completed or rejected items</td></tr>
              <tr><td>Why is a line item disabled in item selection when creating the order from a quotation?</td><td>It was completed (fully referred) or rejected (reason for rejection entered) — requirement 301</td></tr>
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
              <tr><td><span className="tcode">VTAA</span></td><td>Copy control (sales document → sales document); open the POR2 / PQT2 combination → Details for the header controls, double-click Item for the item controls</td></tr>
              <tr><td><span className="tcode">VOV8</span></td><td>Document type controls — credit check removed for the demo; item number increment is also maintained here</td></tr>
              <tr><td><span className="tcode">VA21</span> / <span className="tcode">VA22</span></td><td>Create / change quotation (add line items, enter a reason for rejection)</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create order with reference to the quotation (item selection, customer change)</td></tr>
              <tr><td><span className="tcode">VL02N</span></td><td>Change delivery — used to check whether the delivery document exists</td></tr>
              <tr><td><span className="tcode">FBN1</span></td><td>FI document number ranges for a company code</td></tr>
              <tr><td><span className="tcode">OMBT</span></td><td>Material document number ranges (group WA — goods movements)</td></tr>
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
              <tr><td>Copy control entry used</td><td>Target <code>POR2</code> / source <code>PQT2</code>; item source category <code>PGN2</code></td></tr>
              <tr><td>Header copy requirement</td><td>001 standard (fully referred, complete, currency, customer, sales area; validity = warning); 002 allows a different customer (warning)</td></tr>
              <tr><td>Messages seen</td><td>"Divisions deviate from each other: P2 in the order and P1 in reference quotation" (001); "The sold-to parties are different" — error with 001, warning with 002</td></tr>
              <tr><td>Data transfer routines</td><td>Standard; new ones through an ABAPer for Z fields</td></tr>
              <tr><td>Copy item number</td><td>Checked → item 30 stays 30; unchecked → item 10 from item number increment 10</td></tr>
              <tr><td>Complete reference</td><td>Checked → no select/deselect, no quantity change; generally unchecked</td></tr>
              <tr><td>Item copy requirement</td><td>301 (sales document → sales document): do not copy completed or rejected items</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture worked through the controls inside a copy control
            entry (<span className="tcode">VTAA</span>, target <code>POR2</code> /
            source <code>PQT2</code>). The <strong>copy requirement</strong>
            is a condition checked every time a document is created with
            reference; the standard <code>001</code> verifies that the
            reference document is not fully referred or complete and that
            currency, customer and sales area match (validity period gives
            only a warning), shown by the "divisions deviate" error. When a
            client wants a different customer in the target document,
            requirement <code>002</code> turns the sold-to-party error into a
            warning. <strong>Data transfer routines</strong> copy the data
            (new ones via an ABAPer for Z fields). <strong>Copy item
              number</strong> keeps item 30 as 30 when checked, otherwise the
            item number increment (10) applies. <strong>Complete
              reference</strong> blocks item selection and quantity changes and
            is generally unchecked. At item level, the standard item copy
            requirement <code>301</code> refuses completed or rejected items,
            and item-level data transfer routines copy line item data. A
            practice-system issue (invoice "document does not exist") was
            checked through number ranges (<span className="tcode">FBN1</span>,
            <span className="tcode">OMBT</span>) and solved by removing output
            procedures. The remaining copy controls follow next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Copy requirement = the gatekeeper</strong> — it decides whether creating with reference is allowed at all</li>
            <li><strong>001 vs. 002</strong> — know that 002 is the answer when the customer must change in the target document</li>
            <li><strong>Only validity period is a warning</strong> in 001; everything else is an error</li>
            <li><strong>Copy item number</strong> checked keeps item numbers; unchecked uses the document type's item number increment</li>
            <li><strong>Complete reference is generally unchecked</strong> so users can pick items and quantities</li>
            <li><strong>Item copy requirement 301</strong> explains why completed or rejected items are greyed out in item selection</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the remaining copy control settings — copy controls are completed next class.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 111 Notes — Copy Controls, Part 2 🎓
      </p>
    </div>
  );
};

export default Freegoods111;
