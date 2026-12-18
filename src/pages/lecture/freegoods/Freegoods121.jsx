const Freegoods121 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-brown">
        <h1>
          🚚 Lecture 121 — STO Process in the System &amp; Price Copy to Proforma Invoice
        </h1>
        <p>
          SAP SD | Copy control VTLA and the effect of movement types 641 / 647,
          the full intra-company STO run (PO type UB, delivery in VL10D, proforma
          invoice F8, MIGO against the outbound delivery), stock in transit in
          MD04, accounting at PGI, and the seven-step configuration that copies
          the PO price into the proforma invoice
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 120 taught the STO configuration (five steps) and the key
            objects. Today the <strong>STO process is run in the system</strong>
            and a further configuration is added so that the <strong>price
              entered in the PO is copied into the proforma invoice</strong>. The
            <strong>STO one-step process</strong> and <strong>STO return
              process</strong> follow next class.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>PO type for STO?</td><td><code>UB</code></td></tr>
              <tr><td>Delivery type?</td><td><code>NL</code></td></tr>
              <tr><td>Item category?</td><td><code>NLN</code></td></tr>
              <tr><td>Schedule line category?</td><td><code>NN</code></td></tr>
              <tr><td>Movement type two-step / one-step?</td><td><code>641</code> / <code>647</code></td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>Copy control between <code>DL</code> and <code>NL</code>
              — <span className="tcode">VTLA</span> (sales document to delivery).</strong>
            Go to delivery type <code>NL</code>, document type <code>DL</code>:
            this copy control <strong>copies the data from the PO to the
              delivery</strong> in the STO process. Double-click <strong>Item</strong>
            → item category <code>NLN</code> (our STO item category — an item
            <strong>without a sales order</strong>) and, in it, movement type
            <code>641</code> (two-step).
          </div>
          <div className="callout purple">
            📖 <strong>Effect of the movement types:</strong>
            <br />• <strong><code>641</code> (two-step):</strong> (1) stock is
            reduced from the supplying plant and displayed as <strong>stock in
              transit</strong> in the receiving plant; (2) an inventory accounting
            document is generated — <strong>receiving plant debit, supplying
              plant credit</strong>.
            <br />• <strong><code>647</code> (one-step):</strong> (1) stock is
            reduced from the supplying plant and <strong>added to the receiving
              plant</strong>; (2) an inventory accounting document is generated —
            <strong>receiving plant debit, supplying plant credit</strong>.
          </div>
        </div>

        {/* <!-- Section 1: why configuration --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Why the STO Configuration Is Needed (Overview)</h2>
          <div className="callout teal">
            💡 With a <strong>sales order</strong>, a delivery can be created
            directly: the customer number is entered in the order, the shipping
            point is determined in the order, the sales area is entered, and the
            delivery type copies from the order type. In STO the delivery is
            created <strong>with reference to a PO</strong>, and a PO has <strong>no
              customer number and no order type</strong>. Without this information
            a delivery cannot be created — so shipping point, customer, sales
            area and delivery type must be <strong>determined in the PO and
              copied</strong> to the delivery.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Configuration step</th>
                <th>What it determines in the STO PO (and copies to the delivery)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Define shipping data for plants — <strong>receiving plant</strong> → customer number</td><td>The <strong>customer number</strong></td></tr>
              <tr><td>Define shipping data for plants — <strong>supplying plant</strong> → sales area</td><td>The <strong>sales area</strong></td></tr>
              <tr><td>Assign delivery type and checking rule — delivery type <code>NL</code> + checking rule <code>B</code> to PO type <code>UB</code> + supplying plant</td><td>The <strong>delivery type</strong></td></tr>
              <tr><td>Assign document type, one-step procedure, underdelivery tolerance</td><td>Controls <strong>whether STO is allowed</strong> between this supplying plant and receiving plant</td></tr>
              <tr><td>Shipping point — normal determination, <span className="tcode">OVL2</span></td><td>The <strong>shipping point</strong> (no separate STO configuration is done for it)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 2: Process steps --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> STO Process Steps and T-Codes</h2>
          <div className="flow">
            <div className="flow-step">1. PO — ME21N (receiving plant P200)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. Delivery — VL10D (shipping point P102)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">3. Proforma invoice — VF01 (supplying plant P100)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">4. MIGO (receiving plant P200)</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Document</th>
                <th>T-Code</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Purchase order</td><td><span className="tcode">ME21N</span></td><td>PO type <code>UB</code>; plant = <strong>receiving plant</strong> (<code>P200</code>)</td></tr>
              <tr><td>2</td><td>Delivery with reference to the PO</td><td><span className="tcode">VL10D</span></td><td>Enter the <strong>supplying shipping point</strong> — supplying plant is <code>P100</code>, so the supplying shipping point is <code>P102</code></td></tr>
              <tr><td>3</td><td>Proforma invoice</td><td><span className="tcode">VF01</span></td><td>Supplying plant (<code>P100</code>); billing type <code>F8</code></td></tr>
              <tr><td>4</td><td>Goods receipt</td><td><span className="tcode">MIGO</span></td><td>Receiving plant (<code>P200</code>)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 3: Demo --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> STO Process — Live Demonstration</h2>

          <h3>Step 1 — Purchase Order (ME21N)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">ME21N</span> → PO type <code>UB</code>. <em>Tip:</em> if you do not see the codes, go to <strong>Customize Local Layout → Options → Visualization 1 → Show Keys</strong> and <strong>Sort by Keys</strong> → Apply → OK.</div>
            <div className="step">Mention the <strong>supplying plant</strong> <code>P100</code>, purchasing organization <code>P100</code>, purchasing group <code>001</code>, company code <code>P100</code>.</div>
            <div className="step">Material <code>PSTO</code> (check in <span className="tcode">MMBE</span> that the stock maintained earlier is there — it is), quantity <strong>3000</strong> → Enter.</div>
            <div className="step">Mention the <strong>receiving plant</strong> <code>P200</code> and the <strong>receiving storage location</strong> <code>P203</code>.</div>
            <div className="step">Conditions: mention the <strong>price</strong> → Save. PO number <code>4500022586</code>.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>The Shipping tab is the main thing.</strong> As per the
            configuration, it determines the <strong>delivery type, shipping
              point, customer number and sales area</strong> (the shipping point
            is by the normal <span className="tcode">OVL2</span> — no separate
            shipping point configuration for STO). <strong>If the Shipping tab
              is not determined in the PO, you cannot create the delivery.</strong>
            Reasons it may be missing:
            <br />1. The STO configuration is not in place (mainly the 3rd, 4th
            and 5th steps).
            <br />2. Shipping point determination (<span className="tcode">OVL2</span>)
            is not in place.
          </div>
          <p className="note-text">
            📌 For comparison: a delivery created <strong>without order
              reference</strong> (not STO) needs the shipping point, delivery
            type <code>LO</code>, sales area and customer entered manually.
          </p>

          <h3>Step 2 — Delivery with Reference to the PO (VL10D)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VL10D</span> → supplying shipping point <code>P102</code> → Execute → the PO <code>4500022586</code> is listed.</div>
            <div className="step">Select the PO → click <strong>Background</strong> → message <em>"See log for information about creating deliveries."</em> → click the <strong>Log</strong> symbol → select the line → <strong>Documents</strong> → select the delivery number → <strong>Display Document</strong>.</div>
            <div className="step">Go to <strong>change mode</strong> → <strong>picking</strong> (3000) → <strong>PGI</strong>.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Check the stock after PGI</strong> (<span className="tcode">MMBE</span>,
            material <code>PSTO</code>): supplying plant <code>P100</code> —
            stock reduces to <strong>7000</strong>; receiving plant
            <code>P200</code> — shown as <strong>on-order stock</strong> (really
            stock in transit). To see the exact figure, use
            <span className="tcode">MD04</span> for receiving plant
            <code>P200</code>: <strong>actual stock is zero and stock in transit
              is 3000</strong>.
          </div>

          <h3>Step 3 — Proforma Invoice (VF01)</h3>
          <div className="stepper">
            <div className="step">Copy the delivery number → <span className="tcode">VF01</span> → enter the delivery number → select the billing type <strong><code>F8</code></strong> manually → Enter → Save.</div>
          </div>

          <h3>Step 4 — MIGO (Receiving Plant)</h3>
          <div className="stepper">
            <div className="step">When the goods physically reach the receiving plant: <span className="tcode">MIGO</span> → <strong>Goods Receipt</strong>, reference <strong>Outbound Delivery</strong> → enter the delivery number → Enter → check <strong>Item OK</strong> → Check → Post (document <code>500001453</code>). Stock in transit becomes actual stock.</div>
          </div>
          <div className="callout gold">
            📖 <strong>Accounting document in a normal (two-step) STO:</strong>
            <strong>no accounting document is generated at MIGO</strong> — it is
            generated at the time of the <strong>delivery (PGI)</strong>. To see
            it: delivery → Document Flow → <strong>Stock in Transit</strong> →
            Display Document → Accounting Documents: <strong>posting key
              <code>89</code> (debit) — receiving plant</strong> and <strong>posting
                key <code>99</code> (credit) — supplying plant</strong>.
          </div>
          <p className="note-text">
            📌 In Lecture 120 the instructor said MIGO also generates an
            inventory document; Lecture 121 clarifies that the <em>accounting
              document</em> is posted at PGI and not again at MIGO. The notes
            follow Lecture 121 for the accounting entry.
          </p>
        </div>

        {/* <!-- Section 4: Price copy --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Copy the Price from PO to Proforma Invoice in STO</h2>
          <div className="callout red">
            💡 <strong>Whatever price is entered in the PO is copied into the
              proforma invoice.</strong> This needs seven configuration steps
            (SD pricing built around the MM condition type <code>PBXX</code>).
          </div>

          <h3>Step 1 — Schema Determination for STO</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Materials Management</span><span className="sep">→</span>
            <span className="node">Purchasing</span><span className="sep">→</span>
            <span className="node">Conditions</span><span className="sep">→</span>
            <span className="node">Define Price Determination Process</span><span className="sep">→</span>
            <span className="node">Define Schema Determination</span>
          </div>
          <div className="stepper">
            <div className="step">Double-click <strong>Determine Schema for Stock Transport Orders</strong> → New Entries → PO type <code>UB</code>, supplying plant <code>P100</code>, schema <code>RM0000</code> → Save.</div>
          </div>

          <h3>Step 2 — Check Condition Type <code>PBXX</code> (MM Side)</h3>
          <div className="stepper">
            <div className="step">Go back to <strong>Define Condition Types</strong> (above it) → double-click <strong>Define Condition Type</strong> → select <code>PBXX</code> → Details. Note the controls: <strong>no access sequence</strong>, condition class <strong><code>B</code></strong>, calculation type <strong><code>C</code></strong>, condition category <strong><code>H</code></strong> (base price — take the <em>capital</em> H, not small h), and <strong>Item Condition</strong> checked.</div>
          </div>

          <h3>Step 3 — Create the Same Condition Type in SD (<span className="tcode">V/06</span>)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">V/06</span> → check whether <code>PBXX</code> already exists (someone may have created it in the online system); if not, New Entries.</div>
            <div className="step"><code>PBXX</code>, description <em>MM condition type</em>, access sequence <code>0</code>, condition class <code>B</code>, calculation type <code>C</code>, condition category <code>H</code> (capital), <strong>Item Condition</strong> checked → Enter → Save.</div>
          </div>

          <h3>Step 4 — STO Pricing Procedure (<span className="tcode">V/08</span>)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">V/08</span> → New Entries → create <code>PSTO01</code> (STO pricing procedure).</div>
            <div className="step">Select it → double-click <strong>Control</strong> → New Entries: step <code>10</code>, condition type <code>PBXX</code>, check <strong>Manual</strong> and <strong>Statistics</strong> → Save.</div>
          </div>

          <h3>Step 5 — Assign the Pricing Procedure (<span className="tcode">OVKK</span>)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">OVKK</span> → New Entries → sales area <code>P100</code> / <code>P1</code> / <code>P1</code>, document pricing procedure <code>A</code>, <strong>customer pricing procedure <code>3</code></strong> (<code>1</code> is the standard, so choose a different one such as <code>2</code> or <code>3</code>), pricing procedure <code>PSTO01</code> → Save.</div>
          </div>

          <h3>Step 6 — Customer Master Update</h3>
          <div className="stepper">
            <div className="step">Open the STO customer master (<code>617609</code> — the receiving plant as a customer) → maintain the <strong>customer pricing procedure <code>3</code></strong> → Save.</div>
          </div>

          <h3>Step 7 — Copy Control Delivery → Invoice (<span className="tcode">VTFL</span>)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VTFL</span> → change mode → select the <strong><code>F8</code> and <code>NL</code></strong> combination → double-click <strong>Item</strong> → select item category <code>NLN</code> → Details → maintain <strong>pricing source <code>A</code></strong> → Save.</div>
          </div>

          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>T-Code / Path</th>
                <th>Setting</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>SPRO → MM → Purchasing → Conditions → Define Price Determination Process → Define Schema Determination</td><td>UB + P100 → schema <code>RM0000</code></td></tr>
              <tr><td>2</td><td>Define Condition Types (MM)</td><td><code>PBXX</code>: no access sequence, class <code>B</code>, calculation type <code>C</code>, category <code>H</code>, item condition</td></tr>
              <tr><td>3</td><td><span className="tcode">V/06</span></td><td><code>PBXX</code> created in SD with the same controls ("MM condition type")</td></tr>
              <tr><td>4</td><td><span className="tcode">V/08</span></td><td>Procedure <code>PSTO01</code> — step 10, <code>PBXX</code>, manual, statistics</td></tr>
              <tr><td>5</td><td><span className="tcode">OVKK</span></td><td>P100/P1/P1 + document pricing procedure <code>A</code> + customer pricing procedure <code>3</code> = <code>PSTO01</code></td></tr>
              <tr><td>6</td><td>Customer master <code>617609</code></td><td>Customer pricing procedure <code>3</code></td></tr>
              <tr><td>7</td><td><span className="tcode">VTFL</span></td><td><code>F8</code> ← <code>NL</code>, item <code>NLN</code>: pricing source <code>A</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 5: Test --> */}
        <div className="card green">
          <h2><span className="badge">5</span> Testing the Full Process — Price and Tolerance Limits</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">ME21N</span> → PO type <code>UB</code>, supplying plant, purchasing organization, purchasing group, company code, material, quantity <strong>100</strong>, receiving plant, receiving storage location → Conditions: price <strong>555</strong>.</div>
            <div className="step">Error: <em>"Maintain tolerance limits for tolerance key PE."</em> → double-click the error → <strong>Set Tolerance Limits</strong> → copy the <code>1000</code> + <code>PE</code> combination → mention company code <code>P100</code> → Enter → Save.</div>
            <div className="step">Create the PO again → enter the price → Save.</div>
            <div className="step"><span className="tcode">VL10D</span> → Background → Log → Documents → Display Document → change mode → picking and PGI.</div>
            <div className="step"><span className="tcode">VF01</span> → billing type <code>F8</code> → double-click the line → <strong>Conditions</strong>: <code>PBXX</code> now shows <strong>555 × 100 = 55,500</strong> (copied from the PO) → Save.</div>
            <div className="step"><span className="tcode">MIGO</span> → Goods Receipt, Outbound Delivery → delivery number → Item OK → Check → Post.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> the proforma invoice carries the same price
            as the PO — the seven-step configuration works.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Error</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>"Maintain tolerance limits for tolerance key <code>PE</code>" (PO with a price entered)</td><td>Double-click the error → Set Tolerance Limits → copy <code>1000</code> + <code>PE</code> to company code <code>P100</code> → Save (compare key <code>PP</code> in third party MIRO)</td></tr>
              <tr><td>Delivery cannot be created — no Shipping tab in the PO</td><td>Check STO configuration steps 3, 4 and 5 and shipping point determination (<span className="tcode">OVL2</span>)</td></tr>
            </tbody>
          </table>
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
              <tr><td>Explain the STO process (with T-codes).</td><td>PO (ME21N, type UB, receiving plant) → delivery with reference to the PO (VL10D, supplying shipping point) → proforma invoice (VF01, billing type F8, supplying plant) → MIGO (receiving plant, against the outbound delivery)</td></tr>
              <tr><td>Which copy control copies the PO data to the delivery?</td><td>VTLA — delivery type NL, document type DL (item category NLN, movement type 641)</td></tr>
              <tr><td>Why is STO configuration needed?</td><td>A delivery needs shipping point, customer, sales area and delivery type, but a PO has no customer number or order type — so they are determined in the PO and copied to the delivery</td></tr>
              <tr><td>Why might the Shipping tab not be determined in the STO PO?</td><td>STO configuration (steps 3, 4, 5) or shipping point determination (OVL2) is not in place</td></tr>
              <tr><td>How do you create the delivery in STO?</td><td>VL10D with the supplying shipping point → select the PO → Background → Log → Documents → Display Document → picking and PGI</td></tr>
              <tr><td>What happens to the stock on PGI in STO?</td><td>Supplying plant stock is reduced (10,000 → 7,000 in the demo) and stock in transit is created in the receiving plant (visible in MD04); an accounting document is posted: receiving plant debit (89), supplying plant credit (99)</td></tr>
              <tr><td>When is the accounting document generated in a two-step STO?</td><td>At the delivery (PGI) — not at MIGO</td></tr>
              <tr><td>Which billing type is the STO proforma invoice?</td><td>F8</td></tr>
              <tr><td>With reference to which document is MIGO done in STO?</td><td>The outbound delivery (Goods Receipt → Outbound Delivery)</td></tr>
              <tr><td>How do we copy the price from the PO to the proforma invoice in STO?</td><td>Seven steps: schema determination (UB + supplying plant = RM0000); check PBXX; create PBXX in SD (V/06); STO pricing procedure PSTO01 (V/08); assign in OVKK (customer pricing procedure); customer pricing procedure in the customer master; VTLA/VTFL pricing source A for F8 ← NL, item NLN</td></tr>
              <tr><td>What are the controls of condition type PBXX?</td><td>No access sequence, condition class B, calculation type C, condition category H (capital H), item condition checked</td></tr>
              <tr><td>How is PBXX set up in the STO pricing procedure?</td><td>PSTO01, step 10, condition type PBXX, Manual and Statistics checked</td></tr>
              <tr><td>Which error appears when a price is entered in the STO PO, and how is it solved?</td><td>"Maintain tolerance limits for tolerance key PE" — set tolerance limits by copying 1000 + PE to the company code</td></tr>
              <tr><td>How is a delivery without order reference (non-STO) created?</td><td>Shipping point, delivery type LO, sales area and customer entered manually</td></tr>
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
              <tr><td><span className="tcode">VTLA</span></td><td>Copy control sales document / PO to delivery — <code>NL</code> ← <code>DL</code>, item <code>NLN</code></td></tr>
              <tr><td><span className="tcode">ME21N</span></td><td>Create the STO purchase order (type <code>UB</code>; supplying plant, receiving plant, receiving storage location, price)</td></tr>
              <tr><td><span className="tcode">OVL2</span></td><td>Shipping point determination (no separate STO configuration)</td></tr>
              <tr><td><span className="tcode">MMBE</span></td><td>Stock overview — supplying plant stock and on-order stock in the receiving plant</td></tr>
              <tr><td><span className="tcode">MD04</span></td><td>Stock/requirements list — actual stock and stock in transit of the receiving plant</td></tr>
              <tr><td><span className="tcode">VL10D</span></td><td>Create deliveries for STO POs (supplying shipping point <code>P102</code>; Background → Log → Documents)</td></tr>
              <tr><td><span className="tcode">VF01</span></td><td>Proforma invoice (billing type <code>F8</code>) from the delivery</td></tr>
              <tr><td><span className="tcode">MIGO</span></td><td>Goods receipt against the outbound delivery in the receiving plant</td></tr>
              <tr><td>SPRO → Materials Management → Purchasing → Conditions → Define Price Determination Process</td><td>Define Schema Determination (<code>UB</code> + <code>P100</code> = <code>RM0000</code>); Define Condition Types (check <code>PBXX</code>)</td></tr>
              <tr><td><span className="tcode">V/06</span></td><td>Create condition type <code>PBXX</code> in SD</td></tr>
              <tr><td><span className="tcode">V/08</span></td><td>Create the STO pricing procedure <code>PSTO01</code></td></tr>
              <tr><td><span className="tcode">OVKK</span></td><td>Assign the pricing procedure to sales area + document / customer pricing procedure</td></tr>
              <tr><td><span className="tcode">VTFL</span></td><td>Copy control delivery → invoice: <code>F8</code> ← <code>NL</code>, item <code>NLN</code>, pricing source <code>A</code></td></tr>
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
              <tr><td>STO objects (recap)</td><td>PO type <code>UB</code>; delivery type <code>NL</code>; item category <code>NLN</code>; schedule line category <code>NN</code>; movement types <code>641</code> / <code>647</code>; copy control <code>NL</code> ← <code>DL</code></td></tr>
              <tr><td>Plants and shipping point</td><td>Supplying plant <code>P100</code>, supplying shipping point <code>P102</code>; receiving plant <code>P200</code>, receiving storage location <code>P203</code></td></tr>
              <tr><td>Demo numbers</td><td>PO <code>4500022586</code>; quantity 3000; stock 10,000 → 7,000 after PGI; stock in transit 3000; MIGO document <code>500001453</code>; second test: quantity 100, price 555, <code>PBXX</code> value 55,500</td></tr>
              <tr><td>Accounting entry</td><td>At PGI only: posting key <code>89</code> debit receiving plant; <code>99</code> credit supplying plant</td></tr>
              <tr><td>Proforma invoice</td><td>Billing type <code>F8</code>; created with VF01 from the delivery</td></tr>
              <tr><td>Schema determination for STO</td><td>PO type <code>UB</code> + supplying plant <code>P100</code> = schema <code>RM0000</code></td></tr>
              <tr><td>Condition type <code>PBXX</code></td><td>No access sequence; class <code>B</code>; calculation type <code>C</code>; category <code>H</code>; item condition; in SD: description "MM condition type", access sequence <code>0</code></td></tr>
              <tr><td>STO pricing procedure</td><td><code>PSTO01</code> — step <code>10</code>, <code>PBXX</code>, manual, statistics</td></tr>
              <tr><td><span className="tcode">OVKK</span> assignment</td><td>Sales area <code>P100</code>/<code>P1</code>/<code>P1</code> + document pricing procedure <code>A</code> + customer pricing procedure <code>3</code> = <code>PSTO01</code>; same customer pricing procedure <code>3</code> in customer <code>617609</code></td></tr>
              <tr><td><span className="tcode">VTFL</span></td><td><code>F8</code> ← <code>NL</code>, item <code>NLN</code>: pricing source <code>A</code></td></tr>
              <tr><td>Tolerance key</td><td><code>PE</code> — copy <code>1000</code> + <code>PE</code> to company code <code>P100</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The class revised the STO objects and the copy control
            <span className="tcode">VTLA</span> (<code>NL</code> ← <code>DL</code>,
            item <code>NLN</code>, movement type <code>641</code>), explained
            why the STO configuration exists — a PO has no customer or order
            type, so the delivery's shipping point, customer, sales area and
            delivery type must be determined in the PO — and ran the
            <strong>STO process</strong>: the PO in <span className="tcode">ME21N</span>
            (type <code>UB</code>, receiving plant <code>P200</code>, quantity
            3000, PO <code>4500022586</code>) with its Shipping tab; the delivery
            in <span className="tcode">VL10D</span> through Background → Log →
            Documents, followed by picking and PGI (supplying stock 10,000 →
            7,000; stock in transit 3000 visible in <span className="tcode">MD04</span>);
            the proforma invoice with billing type <code>F8</code> in
            <span className="tcode">VF01</span>; and <span className="tcode">MIGO</span>
            against the outbound delivery. The accounting document (receiving
            plant debit <code>89</code>, supplying plant credit <code>99</code>)
            is generated at PGI, not at MIGO. Finally, the <strong>price copy
              from the PO to the proforma invoice</strong> was configured in seven
            steps — schema <code>RM0000</code> for <code>UB</code> + supplying
            plant, condition type <code>PBXX</code> checked in MM and created in
            SD (<span className="tcode">V/06</span>), pricing procedure
            <code>PSTO01</code> (<span className="tcode">V/08</span>), assignment in
            <span className="tcode">OVKK</span> with customer pricing procedure
            <code>3</code>, the same value in the customer master, and pricing
            source <code>A</code> in <span className="tcode">VTFL</span> — and
            tested (price 555 × 100 = 55,500) after clearing the tolerance key
            <code>PE</code> error. The STO one-step and STO return processes
            follow next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>The PO's Shipping tab decides everything</strong> — no Shipping tab, no delivery; check STO steps 3–5 and OVL2</li>
            <li><strong>VL10D creates the STO delivery:</strong> supplying shipping point → select PO → Background → Log → Documents</li>
            <li><strong>Stock in transit shows in MD04</strong>; MMBE shows it as on-order stock in the receiving plant</li>
            <li><strong>Accounting is posted at PGI</strong> (89 debit receiving plant, 99 credit supplying plant), not at MIGO</li>
            <li><strong>Proforma invoice = billing type F8</strong>; to carry the PO price, set up PBXX, PSTO01, OVKK, customer pricing procedure 3 and VTFL pricing source A</li>
            <li><strong>Tolerance key PE</strong> appears when a price is entered in the PO — copy 1000 + PE to your company code</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> STO one-step process and STO return process.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 121 Notes — STO Process in the System &amp; Price Copy to Proforma Invoice 🎓
      </p>
    </div>
  );
};

export default Freegoods121;
