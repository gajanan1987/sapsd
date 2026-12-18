const Freegoods124 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-gold">
        <h1>
          🔁 Lecture 124 — Intercompany STO Returns &amp; Intercompany Sales (Billing)
        </h1>
        <p>
          SAP SD | The intercompany STO return process run in the system
          (return PO, return MIGO, return MIRO, return delivery, intercompany
          credit memo IG), then the last business process — intercompany sales
          / intercompany billing: concept, nine configuration steps, and the
          full process with the intercompany invoice (IV / IV01)
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 123 configured intercompany STO and introduced its
            return process (objects <code>NCR</code> / <code>NCRN</code> /
            <code>NS</code> / <code>673</code> / <code>675</code>). Today the
            <strong>return process is run in the system</strong>, and the
            <strong>last business process</strong> —
            <strong>intercompany sales (intercompany billing)</strong> — is
            explained, configured and executed. It applies when the client has
            <strong>multiple company codes</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Org structure</th>
                <th>Company code</th>
                <th>Sales organization</th>
                <th>Distribution channel</th>
                <th>Division</th>
                <th>Plant</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Ordering (receiving) side</td><td><code>P100</code></td><td><code>P100</code></td><td><code>P1</code></td><td><code>P1</code></td><td><code>P100</code></td></tr>
              <tr><td>Delivering (supplying) side</td><td><code>L100</code></td><td><code>L100</code></td><td><code>L1</code></td><td><code>L1</code></td><td><code>L100</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 1: Return process --> */}
        <div className="card red">
          <h2><span className="badge">1</span> Intercompany STO Return Process — Live Demonstration</h2>
          <div className="flow">
            <div className="flow-step">1. Return PO — ME21N</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. Return MIGO</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">3. Return MIRO (credit memo)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">4. Return delivery — VL10D</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">5. Intercompany credit memo — VF01</div>
          </div>
          <div className="stepper">
            <div className="step"><strong>Return PO (500 quantity):</strong> <span className="tcode">ME21N</span> → PO type <code>NB</code> → vendor (the supplying plant as vendor), purchasing organization <code>P100</code>, purchasing group, company code <code>P100</code> → material, quantity <strong>500</strong>, receiving plant, receiving storage location → Enter → Conditions: some price → Invoice tab: tax code → <strong>check the Returns checkbox</strong> → Save. PO number <code>22591</code>.</div>
            <div className="step"><strong>Return MIGO:</strong> <span className="tcode">MIGO</span> → reference <strong>Purchase Order</strong> <code>22591</code> → Enter → check <strong>Item OK</strong> → Check → Post. Stock is reduced in the receiving plant.</div>
            <div className="step"><strong>Return MIRO:</strong> <span className="tcode">MIRO</span> → transaction <strong>Credit Memo</strong> → invoice date → reference purchase order <code>22591</code> → Payment tab: baseline date → Tax: calculate tax → Basic Data: amount → Save.</div>
            <div className="step"><strong>Return delivery with reference to the PO:</strong> <span className="tcode">VL10D</span> → supplying shipping point <code>L102</code> → Execute → select the PO → <strong>Background</strong> → message <em>"See log for information about creating deliveries"</em> → click <strong>Log</strong> → select the line → <strong>Documents</strong> → select the delivery → <strong>Display Document</strong> → change mode → picking and <strong>PGI</strong> (stock is added back to the supplying plant).</div>
            <div className="step"><strong>Intercompany credit memo:</strong> <span className="tcode">VF01</span> → Enter → Save. Open the document in change mode: the billing type is <strong><code>IG</code></strong> — the <strong>intercompany credit memo</strong>.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> the return mirrors the original intercompany STO — the receiving company gets a vendor credit memo (MIRO), the supplying company issues an intercompany credit memo (<code>IG</code>) against the same transfer.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Document</th>
                <th>T-Code</th>
                <th>Side</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Return PO (type <code>NB</code>, Returns checked)</td><td><span className="tcode">ME21N</span></td><td>Receiving company</td></tr>
              <tr><td>2</td><td>Return MIGO (reference PO)</td><td><span className="tcode">MIGO</span></td><td>Receiving company</td></tr>
              <tr><td>3</td><td>Return MIRO (credit memo)</td><td><span className="tcode">MIRO</span></td><td>Receiving company</td></tr>
              <tr><td>4</td><td>Return delivery with reference to PO</td><td><span className="tcode">VL10D</span></td><td>Supplying company</td></tr>
              <tr><td>5</td><td>Intercompany credit memo (<code>IG</code>)</td><td><span className="tcode">VF01</span></td><td>Supplying company</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The audio says "PGR" for the return delivery's final step and
            corrects itself to <strong>PGI</strong>; the notes use PGI. The
            vendor-side order of steps (MIGO before MIRO before the delivery)
            is as taught in this lecture.
          </p>
        </div>

        {/* <!-- Section 2: Intercompany sales concept --> */}
        <div className="card teal">
          <h2><span className="badge">2</span> Intercompany Sales (Intercompany Billing) — Concept</h2>
          <div className="callout teal">
            💡 <strong>Applicable only if the client has multiple company
              codes</strong> (like intercompany STO). The customer orders from
            one company, but another company's plant ships the goods and
            invoices the ordering company.
          </div>
          <div className="stepper">
            <div className="step"><strong>Customer places the order</strong> with the <strong>ordering company</strong> (here <code>P100</code>).</div>
            <div className="step"><strong>Change the plant in the order:</strong> stock is not available in the ordering company, but another company has it — so the plant is changed to the other company's plant (<code>L100</code>). <strong>Requirements are transferred</strong> to that delivering company / plant.</div>
            <div className="step"><strong>Delivery:</strong> the delivering plant (<code>L100</code>) delivers the goods <strong>directly to the customer</strong>.</div>
            <div className="step"><strong>Invoice to the customer:</strong> raised by the <strong>ordering company</strong>.</div>
            <div className="step"><strong>Intercompany invoice:</strong> raised by the <strong>delivering company</strong> to the <strong>ordering company</strong>.</div>
          </div>
          <div className="flow">
            <div className="flow-step">1. Order — P100 (ordering)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. Change plant to L100</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">3. Delivery — L100</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">4. Invoice to customer — P100</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">5. Intercompany invoice — L100 to P100</div>
          </div>
          <div className="callout gold">
            📖 <strong>Difference from intercompany STO:</strong> in STO the
            receiving plant buys stock for itself (PO-based, MIGO / MIRO). In
            intercompany sales a <strong>customer sales order</strong> drives
            the process and the goods go straight from the other company's
            plant to the customer; the two companies settle between themselves
            with the intercompany invoice.
          </div>
        </div>

        {/* <!-- Section 3: Configuration --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> Configuration for Intercompany Sales / Billing</h2>

          <h3>Step 1 — Assign Sales Organization, Distribution Channel, Plant</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Enterprise Structure</span><span className="sep">→</span>
            <span className="node">Assignment</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Assign Sales Organization, Distribution Channel, Plant</span>
          </div>
          <div className="callout blue">
            📖 New Entries: <strong>ordering</strong> sales organization
            <code>P100</code>, distribution channel <code>P1</code>,
            <strong>delivering</strong> plant <code>L100</code> → Save.
            <strong>Without this step the system will not allow you to change
              the order's plant to another company's plant.</strong>
          </div>

          <h3>Step 2 — Create the Ordering Company as a Customer in the Delivering Sales Area</h3>
          <div className="callout teal">
            💡 <strong>Why?</strong> To be able to create the
            <strong>intercompany invoice</strong> — the delivering company
            invoices the ordering company, so the ordering company must exist
            as a customer in the delivering sales area.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">XD01</span> → delivering sales area <code>L100</code> / <code>L1</code> / <code>L1</code> (company code <code>L100</code>) → customer name <strong><code>P100</code></strong> (the <em>ordering</em> company's name, even though it is created in the delivering sales area).</div>
            <div className="step">Company code data: <strong>reconciliation account</strong>.</div>
            <div className="step">Sales area data → Shipping: shipping condition <code>01</code>, <strong>delivering plant <code>L100</code></strong>.</div>
            <div className="step">Billing: <strong>Incoterms <code>CIF</code></strong> → Save. Customer number <code>100693</code>.</div>
          </div>
          <p className="note-text">
            📌 The instructor first typed the name "L100 company" and then
            changed it to <code>P100</code> — the customer represents the
            ordering company.
          </p>

          <h3>Step 3 — Create the Material in Both Plants</h3>
          <div className="callout blue">
            📖 Already done — the same material <code>PINTSTO</code> (created
            for intercompany STO in both org structures) is reused.
          </div>

          <h3>Step 4 — Define Order Types for Intercompany Billing</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Billing</span><span className="sep">→</span>
            <span className="node">Intercompany Billing</span><span className="sep">→</span>
            <span className="node">Define Order Types for Intercompany Billing</span>
          </div>
          <div className="callout blue">
            📖 Go to your order type (<code>OR</code>) and mention the
            <strong>intercompany billing type <code>IV</code></strong> → Save.
          </div>

          <h3>Step 5 — Assign Organizational Units by Plants</h3>
          <div className="callout blue">
            📖 Same path (Intercompany Billing → Assign Organizational Units
            by Plants). Go to the <strong>delivering plant <code>L100</code></strong>
            and mention the <strong>delivering sales area <code>L100</code> /
              <code>L1</code> / <code>L1</code></strong> → Save. If you practiced
            intercompany STO this entry already exists (it is the same as the
            "supplying plant → sales area" assignment made in Define Shipping
            Data for Plants); if not, maintain it here.
          </div>

          <h3>Step 6 — Define Internal Customer Number by Sales Organization</h3>
          <div className="callout blue">
            📖 Same path. Go to the <strong>ordering sales organization
              <code>P100</code></strong> and mention the customer number
            <strong><code>100693</code></strong> (the ordering company created
            as customer in Step 2) → Save.
          </div>

          <h3>Step 7 — Add Condition Type PI01 to the Ordering Pricing Procedure</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">V/08</span> → the ordering pricing procedure <code>PVAA01</code> → double-click <strong>Control</strong> → go to the last step (<code>300</code> here) → New Entries.</div>
            <div className="step">Step <code>300</code> (or <code>400</code>), condition type <strong><code>PI01</code></strong>, check <strong>Statistics</strong>, subtotal <code>B</code>, <strong>requirement <code>22</code></strong> (the intercompany requirement) → Save.</div>
          </div>

          <h3>Step 8 — Assign the Intercompany Pricing Procedure</h3>
          <div className="callout blue">
            📖 Already assigned in intercompany STO (<span className="tcode">OVKK</span>):
            delivering sales area <code>L100</code> / <code>L1</code> /
            <code>L1</code>, document pricing procedure <code>N</code>,
            customer pricing procedure <code>1</code>, pricing procedure
            <code>ICAA01</code>.
          </div>

          <h3>Step 9 — Condition Record for PI01 (VK11)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VK11</span> → <code>PI01</code> → Enter → <strong>ordering</strong> sales organization <code>P100</code>, <strong>delivering plant</strong> <code>L100</code>, material <code>PINTSTO</code> → intercompany price <strong>600</strong> → Save.</div>
          </div>

          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Step</th>
                <th>T-Code / Path</th>
                <th>Key values</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Assign sales org, distribution channel, plant</td><td>SPRO → Enterprise Structure → Assignment → Sales and Distribution</td><td><code>P100</code> / <code>P1</code> → plant <code>L100</code></td></tr>
              <tr><td>2</td><td>Ordering company as customer in delivering sales area</td><td><span className="tcode">XD01</span></td><td><code>L100</code>/<code>L1</code>/<code>L1</code>; name <code>P100</code>; customer <code>100693</code>; CIF</td></tr>
              <tr><td>3</td><td>Material in both plants</td><td><span className="tcode">MM01</span></td><td><code>PINTSTO</code> (already created)</td></tr>
              <tr><td>4</td><td>Define order types for intercompany billing</td><td>SPRO → SD → Billing → Intercompany Billing</td><td><code>OR</code> → <code>IV</code></td></tr>
              <tr><td>5</td><td>Assign organizational units by plants</td><td>Same path</td><td><code>L100</code> → <code>L100</code>/<code>L1</code>/<code>L1</code></td></tr>
              <tr><td>6</td><td>Define internal customer number by sales organization</td><td>Same path</td><td><code>P100</code> → <code>100693</code></td></tr>
              <tr><td>7</td><td>PI01 in the ordering pricing procedure</td><td><span className="tcode">V/08</span></td><td><code>PVAA01</code>, step <code>300</code>, <code>PI01</code>, statistics, subtotal <code>B</code>, requirement <code>22</code></td></tr>
              <tr><td>8</td><td>Assign intercompany pricing procedure</td><td><span className="tcode">OVKK</span></td><td><code>L100</code>/<code>L1</code>/<code>L1</code>, <code>N</code>, <code>1</code>, <code>ICAA01</code></td></tr>
              <tr><td>9</td><td>Condition record <code>PI01</code></td><td><span className="tcode">VK11</span></td><td><code>P100</code>, plant <code>L100</code>, <code>PINTSTO</code>, 600</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Corrections / flags:</strong> the audio says the
            intercompany pricing procedure is "NV — sorry, ICAA01"; the notes
            use <code>ICAA01</code> (as in Lecture 123). The ordering pricing
            procedure is spoken as <code>PVAA01</code>, the course's own copy
            of the standard procedure — use the name of your own ordering
            procedure.
          </p>
        </div>

        {/* <!-- Section 4: Process --> */}
        <div className="card purple">
          <h2><span className="badge">4</span> Intercompany Sales — Live Demonstration</h2>
          <div className="flow">
            <div className="flow-step">1. Order — VA01 (P100)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. Change plant to L100</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">3. Delivery — VL10C (L100)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">4. Customer invoice — VF01</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">5. Intercompany invoice — VF04</div>
          </div>
          <div className="stepper">
            <div className="step"><strong>Create the order in the ordering company:</strong> <span className="tcode">VA01</span> → sales area <code>P100</code> / <code>P1</code> / <code>P1</code> → your normal customer → material <code>PINTSTO</code>, quantity <strong>100</strong>. Double-click the item → Conditions: only <code>VPRS</code> (cost) is found at this stage.</div>
            <div className="step"><strong>Change the plant (important):</strong> Shipping tab → change the plant to <strong><code>L100</code></strong>. After the plant change, the Conditions tab now also shows condition type <strong><code>PI01</code> = 600</strong> → Save.</div>
            <div className="step"><strong>Create the delivery:</strong> <span className="tcode">VL10C</span> → Enter → supplying shipping point <code>L102</code> → Execute → select the order → <strong>Background</strong> → Log → select the line → Documents → select the delivery → Display Document → change mode → picking → <strong>PGI</strong> (enter the pick quantity). The person creating the delivery belongs to the other company and simply picks up the order raised by the ordering company.</div>
            <div className="step"><strong>Invoice to the customer:</strong> <span className="tcode">VF01</span> → billing date → sales organization <code>P100</code> → Execute → select the delivery → <strong>Collective Billing Document Online</strong> → this is the normal customer invoice (spoken as <code>PF2</code>) → Save.</div>
            <div className="step"><strong>Intercompany invoice (last step):</strong> <span className="tcode">VF04</span> → billing date → sales organization <code>L100</code> (the delivering side) → select <strong>Intercompany Billing</strong> → Execute → select the delivery → Collective Billing Document Online. The billing type is <strong><code>IV</code></strong>; double-click the line item → Conditions: <strong><code>IV01</code></strong> → Save.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> the ordering company <code>P100</code>
            invoices the customer (normal invoice); the delivering company
            <code>L100</code> invoices the ordering company at the intercompany
            price (<code>IV</code> / <code>IV01</code>, picking up the
            <code>PI01</code> record of 600 through its reference condition
            type, as seen in Lecture 123).
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Check</th>
                <th>Fix / Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Cannot change the plant in the sales order to the other company's plant</td><td>Step 1 is missing — assign sales organization <code>P100</code> / distribution channel <code>P1</code> to plant <code>L100</code></td></tr>
              <tr><td><code>PI01</code> not appearing in the order</td><td>Appears only <strong>after</strong> the plant is changed to <code>L100</code>; also check Steps 7 and 9 (pricing procedure entry with requirement <code>22</code>, condition record)</td></tr>
              <tr><td>Intercompany invoice not found in VF04</td><td>Use the delivering sales organization (<code>L100</code>) and select <strong>Intercompany Billing</strong> in the selection</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The delivery T-code is spoken as <span className="tcode">VL10C</span>
            here (it was <span className="tcode">VL10D</span> for the STO return in
            this same lecture and <span className="tcode">VL10B</span> in
            Lecture 123). Sales-order deliveries are normally listed by
            <span className="tcode">VL10C</span>, PO-based (STO) deliveries by
            <span className="tcode">VL10B</span> / <span className="tcode">VL10D</span>
            — use whichever lists your document.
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
              <tr><td>Explain the intercompany STO return process.</td><td>Return PO (type NB, Returns checked) → return MIGO with reference to the PO → return MIRO (credit memo) → return delivery with reference to the PO (VL10D, supplying shipping point, picking and PGI) → intercompany credit memo (VF01)</td></tr>
              <tr><td>Which billing type is the intercompany credit memo?</td><td>IG</td></tr>
              <tr><td>Which billing type is the intercompany invoice?</td><td>IV (condition type IV01)</td></tr>
              <tr><td>What is intercompany sales (intercompany billing)?</td><td>The customer orders from one company code (ordering company); because stock is unavailable there, the plant is changed to another company's plant, which delivers directly to the customer; the ordering company invoices the customer and the delivering company raises an intercompany invoice to the ordering company</td></tr>
              <tr><td>When is intercompany sales applicable?</td><td>Only when the client has multiple company codes</td></tr>
              <tr><td>Explain the intercompany sales process in steps.</td><td>Order (ordering company) → change plant to the other company's plant → delivery (delivering plant) → invoice to customer (ordering company) → intercompany invoice (delivering company to ordering company)</td></tr>
              <tr><td>What is the configuration for intercompany sales?</td><td>Assign sales org / distribution channel / plant; create ordering company as customer in the delivering sales area; material in both plants; define order types for intercompany billing (OR → IV); assign organizational units by plants; define internal customer number by sales organization; PI01 in the ordering pricing procedure; assign intercompany pricing procedure (ICAA01); PI01 condition record</td></tr>
              <tr><td>Why is the "Assign Sales Organization, Distribution Channel, Plant" step needed?</td><td>Without it the system will not allow you to change the sales order's plant to another company's plant</td></tr>
              <tr><td>Why do we create the ordering company as a customer in the delivering sales area?</td><td>To create the intercompany invoice — the delivering company invoices the ordering company</td></tr>
              <tr><td>Where is the internal customer number defined?</td><td>Define Internal Customer Number by Sales Organization (Intercompany Billing): ordering sales organization P100 → customer 100693</td></tr>
              <tr><td>How is PI01 set up in the ordering pricing procedure?</td><td>V/08 → ordering procedure (PVAA01) → step 300, PI01, statistics checked, subtotal B, requirement 22</td></tr>
              <tr><td>When does PI01 appear in the sales order?</td><td>Only after the plant is changed to the delivering company's plant (L100); before that only VPRS is found</td></tr>
              <tr><td>Which T-code creates the intercompany invoice?</td><td>VF04 (delivering sales organization, Intercompany Billing selection, billing type IV)</td></tr>
              <tr><td>What is the difference between intercompany STO and intercompany sales?</td><td>STO is PO-based between plants (MIGO / MIRO in the receiving company); intercompany sales is a customer sales order where the other company's plant delivers straight to the customer and invoices the ordering company</td></tr>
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
              <tr><td><span className="tcode">ME21N</span></td><td>Create the intercompany STO return PO (type <code>NB</code>, Returns checked; PO <code>22591</code>)</td></tr>
              <tr><td><span className="tcode">MIGO</span></td><td>Return MIGO with reference to the purchase order</td></tr>
              <tr><td><span className="tcode">MIRO</span></td><td>Return MIRO — credit memo with reference to the PO</td></tr>
              <tr><td><span className="tcode">VL10D</span></td><td>Return delivery with reference to the PO (supplying shipping point <code>L102</code>)</td></tr>
              <tr><td><span className="tcode">VF01</span></td><td>Intercompany credit memo (<code>IG</code>) in the STO return; invoice to the customer in intercompany sales</td></tr>
              <tr><td>SPRO → Enterprise Structure → Assignment → Sales and Distribution</td><td>Assign Sales Organization, Distribution Channel, Plant (<code>P100</code> / <code>P1</code> → <code>L100</code>)</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>Create the ordering company as customer in the delivering sales area (customer <code>100693</code>)</td></tr>
              <tr><td>SPRO → Sales and Distribution → Billing → Intercompany Billing</td><td>Define Order Types for Intercompany Billing; Assign Organizational Units by Plants; Define Internal Customer Number by Sales Organization</td></tr>
              <tr><td><span className="tcode">V/08</span></td><td>Add <code>PI01</code> to the ordering pricing procedure (<code>PVAA01</code>)</td></tr>
              <tr><td><span className="tcode">OVKK</span></td><td>Assignment of <code>ICAA01</code> to the delivering sales area (done in intercompany STO)</td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Condition record for <code>PI01</code> (600)</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the sales order in the ordering company and change the plant to <code>L100</code></td></tr>
              <tr><td><span className="tcode">VL10C</span></td><td>Create the delivery from the sales order (shipping point <code>L102</code>)</td></tr>
              <tr><td><span className="tcode">VF04</span></td><td>Intercompany invoice (billing type <code>IV</code>) from the delivering company</td></tr>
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
              <tr><td>Intercompany STO return process</td><td>Return PO (<code>NB</code>, Returns checked) → return MIGO → return MIRO (credit memo) → return delivery → intercompany credit memo; demo quantity 500; PO <code>22591</code>; credit memo billing type <code>IG</code></td></tr>
              <tr><td>Ordering org structure</td><td>Company code / sales org / plant <code>P100</code>; channel <code>P1</code>; division <code>P1</code></td></tr>
              <tr><td>Delivering org structure</td><td>Company code / sales org / plant <code>L100</code>; channel <code>L1</code>; division <code>L1</code>; shipping point <code>L102</code></td></tr>
              <tr><td>Assignment (enterprise structure)</td><td><code>P100</code> + <code>P1</code> → delivering plant <code>L100</code> (needed to change the plant in the order)</td></tr>
              <tr><td>Ordering company as customer</td><td>Customer <code>100693</code>; name <code>P100</code>; sales area <code>L100</code>/<code>L1</code>/<code>L1</code>; shipping condition <code>01</code>; delivering plant <code>L100</code>; Incoterms <code>CIF</code></td></tr>
              <tr><td>Intercompany billing settings</td><td>Order type <code>OR</code> → billing type <code>IV</code>; plant <code>L100</code> → sales area <code>L100</code>/<code>L1</code>/<code>L1</code>; sales organization <code>P100</code> → internal customer <code>100693</code></td></tr>
              <tr><td>Ordering pricing procedure</td><td><code>PVAA01</code>: step <code>300</code>, <code>PI01</code>, statistics, subtotal <code>B</code>, requirement <code>22</code></td></tr>
              <tr><td>Intercompany pricing</td><td><code>ICAA01</code> assigned in <span className="tcode">OVKK</span> to <code>L100</code>/<code>L1</code>/<code>L1</code> + <code>N</code> + <code>1</code>; <code>PI01</code> record: <code>P100</code>, plant <code>L100</code>, <code>PINTSTO</code>, 600; invoice condition <code>IV01</code></td></tr>
              <tr><td>Demo numbers</td><td>Order quantity 100; <code>PI01</code> = 600 appears after the plant is changed to <code>L100</code>; customer invoice (spoken <code>PF2</code>); intercompany invoice billing type <code>IV</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The class ran the <strong>intercompany STO return process</strong>
            in the system: a return PO of 500 (type <code>NB</code>, Returns
            checked, PO <code>22591</code>), a return MIGO and a return MIRO
            (credit memo) against that PO in the receiving company, a return
            delivery in <span className="tcode">VL10D</span> with picking and PGI
            from the supplying shipping point <code>L102</code>, and the
            intercompany credit memo in <span className="tcode">VF01</span>
            (billing type <code>IG</code>). It then explained the last business
            process, <strong>intercompany sales (intercompany billing)</strong>,
            which applies only when the client has multiple company codes: the
            customer orders from the ordering company <code>P100</code>, the
            plant is changed to the other company's plant <code>L100</code>,
            requirements transfer there, <code>L100</code> delivers directly to
            the customer, <code>P100</code> invoices the customer, and
            <code>L100</code> raises an intercompany invoice to
            <code>P100</code>. The configuration has nine steps: assigning
            sales organization / channel / plant (so the plant can be changed),
            creating the ordering company as customer <code>100693</code> in
            the delivering sales area, the material in both plants, order type
            <code>OR</code> → billing type <code>IV</code>, organizational
            units by plant, the internal customer number for sales organization
            <code>P100</code>, <code>PI01</code> in the ordering pricing
            procedure (step 300, statistics, subtotal B, requirement 22), the
            <code>ICAA01</code> assignment, and the <code>PI01</code> record of
            600. In the demo, the order for 100 pieces shows <code>PI01</code>
            only after the plant change; the delivery is created in
            <span className="tcode">VL10C</span>, the customer invoice in
            <span className="tcode">VF01</span>, and the intercompany invoice
            (<code>IV</code>, <code>IV01</code>) in
            <span className="tcode">VF04</span>. This closes the business
            processes; consignment is revised next for interviews, followed by
            ALE IDocs, ASAP methodology, and the implementation and support
            processes.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>The STO return is the original process in reverse:</strong> return PO (Returns checked) → MIGO → MIRO credit memo → return delivery → intercompany credit memo <code>IG</code></li>
            <li><strong>Intercompany sales needs multiple company codes</strong> — the order sits in the ordering company, the delivery comes from the other company's plant</li>
            <li><strong>The plant-change assignment is the gatekeeper:</strong> without <code>P100</code> / <code>P1</code> → <code>L100</code> the order's plant cannot be changed</li>
            <li><strong>The ordering company is a customer of the delivering company</strong> (<code>100693</code> in <code>L100</code>/<code>L1</code>/<code>L1</code>) — that is what allows the intercompany invoice</li>
            <li><strong>PI01 shows up only after the plant change</strong>; the intercompany invoice is created in <code>VF04</code> from the delivering side with billing type <code>IV</code></li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> consignment process revision (for
            interviews), then ALE IDocs and ASAP methodology — implementation
            process and support process (the last topics). Issues were already
            covered during pricing; revise them for interviews.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 124 Notes — Intercompany STO Returns &amp; Intercompany Sales (Billing) 🎓
      </p>
    </div>
  );
};

export default Freegoods124;
