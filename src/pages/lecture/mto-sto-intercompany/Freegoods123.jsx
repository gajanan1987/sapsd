const Freegoods123 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-blue">
        <h1>
          🏢 Lecture 123 — Intercompany STO Configuration, Process &amp; Returns
        </h1>
        <p>
          SAP SD | The eight configuration steps of intercompany STO (customer in
          the supplying sales area, material in both structures, shipping data,
          delivery type, vendor, ICAA01 pricing, PI01 condition record), the
          complete process (PO, delivery, intercompany invoice IV, MIGO, MIRO),
          and the intercompany STO return process with its objects and
          configuration
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 122 introduced <strong>intercompany STO</strong> —
            stock transfer between plants of two different company codes
            (supplying plant <code>L100</code>, receiving plant <code>P100</code>).
            Today its <strong>configuration</strong> is done, the full process is
            run, and the <strong>intercompany STO return process</strong> is
            introduced. The return process in the system and intercompany
            billing (intercompany sales) follow next class.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object (intercompany STO)</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>PO type</td><td><code>NB</code></td></tr>
              <tr><td>Delivery type</td><td><code>NLCC</code></td></tr>
              <tr><td>Item category</td><td><code>NLC</code></td></tr>
              <tr><td>Schedule line category</td><td><code>NC</code></td></tr>
              <tr><td>Movement type — two-step / one-step</td><td><code>643</code> / <code>645</code></td></tr>
              <tr><td>Copy control (PO → delivery)</td><td><code>DL</code> to <code>NLCC</code></td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>Take care of the two sides.</strong> Normal STO uses the
            same configuration, but here the <strong>supplying</strong> org
            structure (<code>L100</code> / <code>L1</code> / <code>L1</code>) and
            the <strong>receiving</strong> org structure (<code>P100</code> /
            <code>P1</code> / <code>P1</code>) are different — most mistakes come
            from mixing them up.
          </div>
        </div>

        {/* <!-- Section 1: Configuration --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Configuration for Intercompany STO</h2>

          <h3>Step 1 — Create the Receiving Plant as a Customer in the Supplying Sales Area</h3>
          <div className="callout teal">
            💡 <strong>Why?</strong> We create the receiving plant as a customer
            <strong>to create the delivery</strong>. The address is the receiving
            plant's (<code>P100</code> plant address), but the customer is
            created in the <strong>supplying sales area</strong> (<code>L100</code>).
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">XD01</span> → account group <code>0001</code> (standard, internal number assignment) → company code <code>L100</code>, sales area <strong><code>L100</code> / <code>L1</code> / <code>L1</code></strong> (the supplying sales area) → name <code>P100 Plant</code>, address of plant <code>P100</code>, transportation zone.</div>
            <div className="step"><strong>Company code data:</strong> reconciliation account.</div>
            <div className="step"><strong>Sales area data → Shipping:</strong> shipping condition <code>01</code>, <strong>delivering plant <code>L100</code></strong>.</div>
            <div className="step"><strong>Billing:</strong> terms of payment, account assignment group (<code>L1</code>; normally <code>01</code>), tax classification <code>1</code> → Save. Customer number <code>100690</code>.</div>
          </div>
          <div className="callout purple">
            📖 <strong>Student question — is the account group tied to a sales
              area?</strong> No. Any sold-to-party account group can be used
            (<code>0001</code>, <code>L001</code>, <code>N001</code> …); account
            groups are <strong>not assigned to sales areas</strong>. If in
            doubt, use the standard <code>0001</code> with internal numbering.
          </div>

          <h3>Step 2 — Create the Material in Both Org Structures</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> → <code>PINTSTO</code> (intercompany STO material), <strong>copy from <code>PSTO</code></strong> → plant <code>P100</code>, storage location <code>P103</code>, sales organization <code>P100</code>, distribution channel <code>P1</code>.</div>
            <div className="step">Extend the same material to the supplying side: plant <code>L100</code>, storage location <code>L103</code>, sales organization <code>L100</code>, distribution channel <code>L1</code> (the audio gives the last value unclearly as "L3" — confirm in your system).</div>
          </div>

          <h3>Step 3 — Define Shipping Data for Plants</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Materials Management</span><span className="sep">→</span>
            <span className="node">Purchasing</span><span className="sep">→</span>
            <span className="node">Purchase Order</span><span className="sep">→</span>
            <span className="node">Set Up Stock Transport Order</span><span className="sep">→</span>
            <span className="node">Define Shipping Data for Plants</span>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Sub-step</th>
                <th>Action</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>3a</td><td>Go to the <strong>receiving plant <code>P100</code></strong> → customer number <code>100690</code> → Save</td><td>Determines the <strong>customer</strong> in the STO PO; from there it copies to the delivery</td></tr>
              <tr><td>3b</td><td>Go to the <strong>supplying plant <code>L100</code></strong> → mention the <strong>supplying sales area</strong> <code>L100</code> / <code>L1</code> / <code>L1</code> → Save</td><td>Determines the <strong>sales area</strong> in the STO PO; from there it copies to the delivery</td></tr>
            </tbody>
          </table>

          <h3>Step 4 — Assign Delivery Type and Checking Rule</h3>
          <div className="callout blue">
            📖 Same path (Set Up Stock Transport Order → Assign Delivery Type and
            Checking Rule). New Entries: PO type <code>NB</code>, supplying plant
            <code>L100</code>, delivery type <strong><code>NLCC</code></strong>,
            checking rule <code>B</code> → Save.
          </div>

          <h3>Step 5 — Assign Document Type, One-Step Procedure, Underdelivery Tolerance</h3>
          <div className="callout blue">
            📖 New Entries: supplying plant <code>L100</code>, receiving plant
            <code>P100</code>, PO type <code>NB</code>; <strong>one-step
              unchecked</strong> → Save. (This controls whether STO is allowed
            between these two plants.)
          </div>

          <h3>Step 6 — Create the Supplying Plant as a Vendor in the Receiving Company Code and Purchasing Organization</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">XK01</span> → vendor <code>L100</code> (name <code>L100 Plant</code>) created in the <strong>receiving</strong> company code <code>P100</code> and purchasing organization <code>P100</code> → <strong>account group <code>0007</code></strong>.</div>
            <div className="step">Company code data: <strong>reconciliation account <code>160000</code></strong>, <strong>cash management group <code>A1</code></strong>.</div>
            <div className="step">Purchasing data: <strong>order currency <code>INR</code></strong> → <strong>Extras → Additional Purchasing Data</strong> → mention the <strong>supplying plant <code>L100</code></strong> → Enter → Save.</div>
          </div>

          <h3>Step 7 — Assign the Intercompany Pricing Procedure (OVKK)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">OVKK</span> → New Entries → <strong>supplying sales area</strong> <code>L100</code> / <code>L1</code> / <code>L1</code>, <strong>document pricing procedure <code>N</code></strong>, <strong>customer pricing procedure <code>1</code></strong>, pricing procedure <strong><code>ICAA01</code></strong> (the standard intercompany pricing procedure), condition type <strong><code>IV01</code></strong> → Enter → Save.</div>
          </div>

          <h3>Step 8 — Maintain Condition Records for <code>PI01</code></h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VK11</span> → condition type <code>PI01</code> → sales organization <code>L100</code> (supplying), plant <code>L100</code>, material <code>PINTSTO</code> → price <strong>3000</strong> → Save.</div>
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
              <tr><td>1</td><td>Receiving plant as customer in the supplying sales area</td><td><span className="tcode">XD01</span></td><td>Sales area <code>L100</code>/<code>L1</code>/<code>L1</code>; customer <code>100690</code>; delivering plant <code>L100</code></td></tr>
              <tr><td>2</td><td>Material in both org structures</td><td><span className="tcode">MM01</span></td><td><code>PINTSTO</code> in <code>P100</code> and <code>L100</code></td></tr>
              <tr><td>3</td><td>Define shipping data for plants</td><td>SPRO → MM → Purchasing → Purchase Order → Set Up STO</td><td><code>P100</code> → customer <code>100690</code>; <code>L100</code> → sales area <code>L100</code>/<code>L1</code>/<code>L1</code></td></tr>
              <tr><td>4</td><td>Assign delivery type and checking rule</td><td>Same path</td><td><code>NB</code> + <code>L100</code> = <code>NLCC</code>, rule <code>B</code></td></tr>
              <tr><td>5</td><td>Assign document type, one-step procedure, underdelivery tolerance</td><td>Same path</td><td><code>L100</code> → <code>P100</code>, <code>NB</code>, one-step unchecked</td></tr>
              <tr><td>6</td><td>Supplying plant as vendor in the receiving company code / purchasing organization</td><td><span className="tcode">XK01</span></td><td>Vendor <code>L100</code> in <code>P100</code>; group <code>0007</code>; supplying plant <code>L100</code></td></tr>
              <tr><td>7</td><td>Assign intercompany pricing procedure</td><td><span className="tcode">OVKK</span></td><td>Sales area <code>L100</code>/<code>L1</code>/<code>L1</code>; document <code>N</code>; customer <code>1</code>; <code>ICAA01</code>; <code>IV01</code></td></tr>
              <tr><td>8</td><td>Condition records for <code>PI01</code></td><td><span className="tcode">VK11</span></td><td><code>L100</code>, plant <code>L100</code>, <code>PINTSTO</code>, 3000</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>What is different from normal STO:</strong> steps 3–5 are
            the same as normal STO but with <code>NB</code>/<code>NLCC</code> and
            the two org structures; the new items are the <strong>customer in the
              supplying sales area</strong>, the <strong>supplying plant as a
                vendor</strong> in the receiving company code, and the
            <strong>intercompany pricing</strong> (<code>ICAA01</code>,
            <code>PI01</code>).
          </div>
        </div>

        {/* <!-- Section 2: Process --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Intercompany STO — Live Demonstration</h2>
          <div className="flow">
            <div className="flow-step">1. PO — ME21N (receiving plant)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. Delivery — VL10B (supplying plant)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">3. Intercompany invoice IV — VF01</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">4. MIGO — receiving plant</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">5. MIRO — receiving plant</div>
          </div>
          <div className="stepper">
            <div className="step"><strong>Maintain stock in the supplying plant first:</strong> <span className="tcode">MB1C</span> → <code>561</code> → plant <code>L100</code>, storage location <code>L103</code>, material, quantity <strong>10,000</strong> → Save. If the system says posting is only possible in certain periods, open the periods with <span className="tcode">MMPV</span> (company code <code>L100</code>, period <code>07</code> / <code>2026</code> → Execute; then <code>08</code> / <code>2026</code> → Execute), then post the stock.</div>
            <div className="step"><strong>PO (receiving side):</strong> <span className="tcode">ME21N</span> → PO type <code>NB</code> → vendor <code>L100 Plant</code> → purchasing organization <code>P100</code>, purchasing group <code>001</code>, company code <code>P100</code> → material, quantity <strong>3,000</strong>, receiving plant <code>P100</code>, receiving storage location <code>P103</code> → Conditions: price <strong>3,000</strong> → Invoice tab: tax code <code>PT</code> (already created in third party) → Enter → Save. (PO number given as <code>22500</code> in the audio.)</div>
            <div className="step"><strong>Delivery with reference to the PO:</strong> <span className="tcode">VL10B</span> → supplying shipping point <code>L102</code> (check it in the PO Shipping tab if in doubt) → Execute → select the PO → <strong>Background</strong> → <strong>Log</strong> → select the line → <strong>Documents</strong> → select the delivery → <strong>Display Document</strong> → change mode → storage location, pick quantity → <strong>picking and PGI</strong>.</div>
            <div className="step"><strong>Intercompany invoice:</strong> <span className="tcode">VF01</span> → Enter. The billing type is <strong>intercompany billing <code>IV</code></strong>; its price condition is <code>IV01</code> → Save.</div>
            <div className="step"><strong>MIGO:</strong> when the goods physically reach the receiving plant → <span className="tcode">MIGO</span> → reference <strong>Outbound Delivery</strong> → delivery number → Enter → scroll down → check <strong>Item OK</strong> → Check → Post. Stock in transit becomes actual stock.</div>
            <div className="step"><strong>MIRO:</strong> the supplying plant raised the intercompany invoice, and the receiving plant receives it: <span className="tcode">MIRO</span> → invoice date → reference <strong>Outbound Delivery</strong> → delivery number → Enter → Payment tab: baseline date → Tax: calculate tax → Basic Data amount <strong>10,620,000</strong> (1 crore 6 lakh 20 thousand) → Save.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Check the amount:</strong> 3,000 quantity × 3,000 price =
            90,00,000, plus 18% tax (tax code <code>PT</code>) =
            <strong>1,06,20,000</strong>.
          </div>
          <div className="callout purple">
            📖 <strong>Why does <code>IV01</code> pick up the <code>PI01</code>
              price?</strong> Condition records were maintained for
            <code>PI01</code> only. In <span className="tcode">V/06</span> (condition
            type controls) the condition type <code>IV01</code> has
            <strong><code>PI01</code> as its reference condition type</strong>, so
            the records maintained for <code>PI01</code> apply to
            <code>IV01</code> as well.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>MB1C <code>561</code> in <code>L100</code>: posting only possible in certain periods</td><td><span className="tcode">MMPV</span> → company code <code>L100</code> → close the previous periods by running the periods <code>07</code> and <code>08</code> of <code>2026</code> one by one → post again</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The audio explains the period error and the MMPV months in a
            garbled way (it mentions 06 / September / two months). The notes
            record the periods that were actually executed — <code>07</code>
            and <code>08</code> of <code>2026</code> — confirm the periods
            against your own system's posting period. The T-code for the
            delivery here is spoken as <span className="tcode">VL10B</span>
            (earlier lectures used <span className="tcode">VL10D</span>); use
            whichever lists the STO POs in your system.
          </p>
        </div>

        {/* <!-- Section 3: Returns process --> */}
        <div className="card red">
          <h2><span className="badge">3</span> Intercompany STO Return Process</h2>
          <div className="callout red">
            💡 Starting stock: <strong>7,000</strong> in the supplying plant and
            <strong>3,000</strong> in the receiving plant. A return for
            <strong>500</strong> quantity follows this process:
          </div>
          <div className="flow">
            <div className="flow-step">1. Return PO (500)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. Return MIGO (with reference to PO)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">3. Return MIRO</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">4. Return delivery (500)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">5. Intercompany credit memo</div>
          </div>
          <h3>Technical Details</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Intercompany STO</th>
                <th>Intercompany STO return</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>PO type</td><td><code>NB</code></td><td><code>NB</code></td></tr>
              <tr><td>Delivery type</td><td><code>NLCC</code></td><td><code>NCR</code></td></tr>
              <tr><td>Item category</td><td><code>NLC</code></td><td><code>NCRN</code></td></tr>
              <tr><td>Schedule line category</td><td><code>NC</code></td><td><code>NS</code></td></tr>
              <tr><td>Movement type — two-step</td><td><code>643</code></td><td><code>673</code></td></tr>
              <tr><td>Movement type — one-step</td><td><code>645</code></td><td><code>675</code></td></tr>
              <tr><td>Copy control (PO → delivery)</td><td><code>DL</code> to <code>NLCC</code></td><td><code>DLR</code> to <code>NCR</code></td></tr>
            </tbody>
          </table>

          <h3>Configuration for the Intercompany STO Return Process (Two Entries)</h3>
          <div className="stepper">
            <div className="step">
              <strong>Returns to Vendor:</strong>
              <div className="path">
                <span className="node">SPRO</span><span className="sep">→</span>
                <span className="node">Materials Management</span><span className="sep">→</span>
                <span className="node">Purchasing</span><span className="sep">→</span>
                <span className="node">Purchase Order</span><span className="sep">→</span>
                <span className="node">Returns Order</span><span className="sep">→</span>
                <span className="node">Returns to Vendor</span>
              </div>
              Go to PO type <code>NB</code> and supplying plant <code>L100</code> → mention delivery type <strong><code>NCR</code></strong> → Save.
            </div>
            <div className="step">
              <strong>Store Return / Return Plant to Plant:</strong>
              <div className="path">
                <span className="node">SPRO</span><span className="sep">→</span>
                <span className="node">Materials Management</span><span className="sep">→</span>
                <span className="node">Purchasing</span><span className="sep">→</span>
                <span className="node">Purchase Order</span><span className="sep">→</span>
                <span className="node">Returns Order</span><span className="sep">→</span>
                <span className="node">Store Return / Return Plant to Plant</span>
              </div>
              Same entry again: PO type <code>NB</code>, supplying plant <code>L100</code>, delivery type <strong><code>NCR</code></strong> → Save.
            </div>
          </div>
          <p className="note-text">
            📌 The return process in the system and <strong>intercompany
              billing (intercompany sales)</strong> — the last business process —
            follow next class.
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
              <tr><td>What is the configuration for the intercompany STO process?</td><td>Create receiving plant as customer in the supplying sales area; create material in both org structures; define shipping data for plants; assign delivery type and checking rule (NB + supplying plant = NLCC, B); assign document type, one-step procedure, underdelivery tolerance; create supplying plant as vendor in the receiving company code and purchasing organization; assign intercompany pricing procedure (OVKK, ICAA01); maintain condition records for PI01</td></tr>
              <tr><td>Why do we create the receiving plant as a customer?</td><td>To create the delivery</td></tr>
              <tr><td>In which sales area is the receiving plant created as customer in intercompany STO?</td><td>The supplying sales area (L100 / L1 / L1)</td></tr>
              <tr><td>Is an account group assigned to a sales area?</td><td>No — any sold-to-party account group can be used</td></tr>
              <tr><td>Where do you create the supplying plant as a vendor?</td><td>XK01 in the receiving company code and purchasing organization (P100), account group 0007, with the supplying plant in Extras → Additional Purchasing Data</td></tr>
              <tr><td>How is the intercompany price determined?</td><td>OVKK: supplying sales area + document pricing procedure N + customer pricing procedure 1 = ICAA01; condition records for PI01 (VK11); IV01 takes the price through its reference condition type PI01 (V/06)</td></tr>
              <tr><td>Which billing type is used for the intercompany invoice?</td><td>IV (intercompany billing)</td></tr>
              <tr><td>Explain the intercompany STO process.</td><td>PO (receiving plant, type NB) → delivery with reference to the PO (supplying plant; stock in transit in the receiving plant) → intercompany invoice (supplying plant, IV) → MIGO against the outbound delivery (receiving plant) → MIRO against the outbound delivery (receiving plant)</td></tr>
              <tr><td>Intercompany STO: PO type, delivery type, item category, schedule line category, movement types?</td><td>NB, NLCC, NLC, NC; 643 (two-step), 645 (one-step); copy control DL to NLCC</td></tr>
              <tr><td>Explain the intercompany STO return process.</td><td>Return PO → return MIGO with reference to the PO → return MIRO → return delivery → intercompany credit memo</td></tr>
              <tr><td>Intercompany STO return: delivery type, item category, schedule line category, movement types, copy control?</td><td>NCR, NCRN, NS; 673 (two-step), 675 (one-step); DLR to NCR</td></tr>
              <tr><td>What is the configuration for the intercompany STO return process?</td><td>Assign delivery type NCR to PO type NB + supplying plant (L100) in two places: Returns Order → Returns to Vendor and Returns Order → Store Return / Return Plant to Plant</td></tr>
              <tr><td>The MB1C 561 posting in the supplying plant gives a period error — what do you do?</td><td>Open the posting periods with MMPV for the company code (L100) and post again</td></tr>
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
              <tr><td><span className="tcode">XD01</span></td><td>Create the receiving plant as a customer in the supplying sales area (customer <code>100690</code>)</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>Create <code>PINTSTO</code> (copy from <code>PSTO</code>) in both org structures</td></tr>
              <tr><td>SPRO → Materials Management → Purchasing → Purchase Order → Set Up Stock Transport Order</td><td>Define Shipping Data for Plants; Assign Delivery Type and Checking Rule; Assign Document Type, One-Step Procedure, Underdelivery Tolerance</td></tr>
              <tr><td><span className="tcode">XK01</span></td><td>Create the supplying plant as a vendor in the receiving company code / purchasing organization (account group <code>0007</code>)</td></tr>
              <tr><td><span className="tcode">OVKK</span></td><td>Assign the intercompany pricing procedure <code>ICAA01</code> to the supplying sales area</td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Condition records for <code>PI01</code> (3000)</td></tr>
              <tr><td><span className="tcode">V/06</span></td><td>Condition type controls — <code>IV01</code> with reference condition type <code>PI01</code></td></tr>
              <tr><td><span className="tcode">MMPV</span></td><td>Open / close posting periods (company code <code>L100</code>, periods 07 and 08 of 2026)</td></tr>
              <tr><td><span className="tcode">MB1C</span></td><td>Post stock in the supplying plant (<code>561</code>, <code>L100</code>, <code>L103</code>, 10,000)</td></tr>
              <tr><td><span className="tcode">ME21N</span></td><td>Create the intercompany STO PO (type <code>NB</code>, vendor <code>L100 Plant</code>)</td></tr>
              <tr><td><span className="tcode">VL10B</span></td><td>Create the delivery with reference to the PO (supplying shipping point <code>L102</code>)</td></tr>
              <tr><td><span className="tcode">VF01</span></td><td>Intercompany invoice (billing type <code>IV</code>)</td></tr>
              <tr><td><span className="tcode">MIGO</span></td><td>Goods receipt against the outbound delivery in the receiving plant</td></tr>
              <tr><td><span className="tcode">MIRO</span></td><td>Receive the intercompany invoice in the receiving plant — reference outbound delivery (10,620,000)</td></tr>
              <tr><td>SPRO → Materials Management → Purchasing → Purchase Order → Returns Order → Returns to Vendor / Store Return / Return Plant to Plant</td><td>Assign delivery type <code>NCR</code> to <code>NB</code> + supplying plant <code>L100</code> (two places)</td></tr>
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
              <tr><td>Org structures</td><td>Supplying: plant/company code/sales org <code>L100</code>, channel <code>L1</code>, division <code>L1</code>, shipping point <code>L102</code>, storage location <code>L103</code>; receiving: <code>P100</code>, <code>P1</code>, <code>P1</code>, storage location <code>P103</code></td></tr>
              <tr><td>Receiving plant as customer</td><td>Customer <code>100690</code>; account group <code>0001</code> (any); sales area <code>L100</code>/<code>L1</code>/<code>L1</code>; shipping condition <code>01</code>; delivering plant <code>L100</code>; account assignment group <code>L1</code> (normally <code>01</code>); tax classification <code>1</code></td></tr>
              <tr><td>Supplying plant as vendor</td><td><code>L100 Plant</code> in company code / purchasing organization <code>P100</code>; account group <code>0007</code>; reconciliation account <code>160000</code>; cash management group <code>A1</code>; order currency <code>INR</code>; supplying plant <code>L100</code></td></tr>
              <tr><td>Shipping data for plants</td><td><code>P100</code> → customer <code>100690</code>; <code>L100</code> → sales area <code>L100</code>/<code>L1</code>/<code>L1</code></td></tr>
              <tr><td>Delivery type assignment</td><td><code>NB</code> + <code>L100</code> = <code>NLCC</code>, checking rule <code>B</code></td></tr>
              <tr><td>Document type / one-step</td><td><code>L100</code> → <code>P100</code>, <code>NB</code>; one-step unchecked</td></tr>
              <tr><td>Intercompany pricing</td><td><span className="tcode">OVKK</span>: <code>L100</code>/<code>L1</code>/<code>L1</code>, document pricing procedure <code>N</code>, customer pricing procedure <code>1</code>, <code>ICAA01</code>, condition type <code>IV01</code>; <code>PI01</code> records (3000); <code>IV01</code> reference condition type <code>PI01</code>; billing type <code>IV</code></td></tr>
              <tr><td>Demo numbers</td><td>Stock 10,000 → PO 3,000 → supplying 7,000, in transit 3,000; price 3,000; tax code <code>PT</code>; MIRO 10,620,000 (90,00,000 + 18%); PO given as <code>22500</code></td></tr>
              <tr><td>Intercompany return objects</td><td>PO type <code>NB</code>; delivery type <code>NCR</code>; item category <code>NCRN</code>; schedule line category <code>NS</code>; movement types <code>673</code> / <code>675</code>; copy control <code>DLR</code> to <code>NCR</code></td></tr>
              <tr><td>Intercompany return configuration</td><td><code>NB</code> + <code>L100</code> = <code>NCR</code> in Returns to Vendor and in Store Return / Return Plant to Plant</td></tr>
              <tr><td>Return demo values</td><td>Stock 7,000 (supplying) / 3,000 (receiving); return quantity 500</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The class configured <strong>intercompany STO</strong> in eight
            steps: the receiving plant <code>P100</code> created as customer
            <code>100690</code> in the <em>supplying</em> sales area
            (<code>L100</code> / <code>L1</code> / <code>L1</code>) so the
            delivery can be created; the material <code>PINTSTO</code> created in
            both org structures; shipping data for plants (receiving plant →
            customer, supplying plant → sales area); delivery type
            <code>NLCC</code> with checking rule <code>B</code> for
            <code>NB</code> + <code>L100</code>; the document type / one-step
            assignment (one-step unchecked); the supplying plant created as
            vendor <code>L100</code> in the receiving company code and
            purchasing organization (account group <code>0007</code>, supplying
            plant in the additional purchasing data); the intercompany pricing
            procedure <code>ICAA01</code> assigned in <span className="tcode">OVKK</span>;
            and <code>PI01</code> condition records (3000). The process was then
            run: stock of 10,000 posted in <code>L100</code> (after opening the
            posting periods in <span className="tcode">MMPV</span>), a PO of 3,000
            for the vendor <code>L100 Plant</code>, delivery with PGI (stock in
            transit), the intercompany invoice with billing type
            <code>IV</code> (price through <code>IV01</code>'s reference
            condition type <code>PI01</code>), MIGO against the outbound
            delivery, and MIRO against the outbound delivery for 10,620,000.
            The <strong>intercompany STO return process</strong> — return PO,
            return MIGO, return MIRO, return delivery, intercompany credit memo
            — uses delivery type <code>NCR</code>, item category
            <code>NCRN</code>, schedule line category <code>NS</code> and
            movement types <code>673</code> / <code>675</code>, configured by
            assigning <code>NCR</code> to <code>NB</code> + <code>L100</code> in
            two Returns Order nodes. The return process in the system and
            intercompany billing follow next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Two org structures, one mistake to avoid:</strong> the customer goes in the <em>supplying</em> sales area; the vendor goes in the <em>receiving</em> company code and purchasing organization</li>
            <li><strong>Normal STO steps 3–5 repeat</strong> — with NB, NLCC, L100 and P100</li>
            <li><strong>Price = ICAA01 + PI01 records</strong>; IV01 uses PI01 through the reference condition type</li>
            <li><strong>MIGO and MIRO both refer to the outbound delivery</strong> in the receiving plant</li>
            <li><strong>Intercompany returns end with an intercompany credit memo</strong>; objects NCR / NCRN / NS / 673 / 675</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> intercompany STO return process in the system, then intercompany billing (intercompany sales) — the last business process.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 123 Notes — Intercompany STO Configuration, Process &amp; Returns 🎓
      </p>
    </div>
  );
};

export default Freegoods123;
