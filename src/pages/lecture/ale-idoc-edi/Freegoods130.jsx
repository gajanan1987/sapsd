const Freegoods130 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-blue">
        <h1>🔁 Lecture 130 — ALE IDocs for PO to SO (ORDERS) End-to-End</h1>
        <p>
          SAP SD | Fixing the customer-master status 51 (OY01), then ALE
          configuration for PO to SO: distribution model (BD64), partner
          profiles (WE20, process code ORDE), Apollo / Alkem master data,
          output types (NACE, MN04, VV11), CMIR (VD51), partner conversion
          (VOE2, VOE4), pricing procedure (V/08), vendor link (XK02) — and
          the live PO (ME21N) turning into a sales order
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 129 completed ALE IDocs for the <strong>customer master</strong>
            (<code>DEBMAS</code>) and <strong>material master</strong>
            (<code>MATMAS</code>). Today the last scenario of the ALE series is
            configured: <strong>PO to SO</strong> (message type
            <code>ORDERS</code>). The <strong>logical systems, client
              assignment, RFC connections and ports are reused</strong>; only the
            distribution model, partner profiles and the business-side
            settings are new. <strong>Order confirmation to PO
              (<code>ORDRSP</code>)</strong> is left for the next class.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Client 800 (acts as <strong>Apollo</strong> — buyer)</td><td>Logical system <code>PSD800</code>; company code / purchase org / sales org <code>P100</code>, distribution channel <code>P1</code>, division <code>P1</code></td></tr>
              <tr><td>Client 810 (acts as <strong>Alkem</strong> — seller)</td><td>Logical system <code>PSD810</code>; company code / sales org <code>P900</code>, distribution channel <code>P9</code>, division <code>P9</code></td></tr>
              <tr><td>Message type / basic type</td><td><code>ORDERS</code> / <code>ORDERS05</code></td></tr>
              <tr><td>Direction of the document</td><td>Apollo's <strong>PO</strong> (800) → Alkem's <strong>sales order</strong> (810)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 1: Status 51 customer master --> */}
        <div className="card red">
          <h2><span className="badge">🛠️</span> Student Query — Customer Master Inbound Error 51 (Direction 2, Client 810)</h2>
          <div className="callout red">
            💡 A student got <strong>status 51</strong> in <span className="tcode">WE02</span>
            (direction 2, client 810) for the customer master, with the status
            records showing <strong>51 after 53</strong>. The instructor's rule:
            <strong>read the message in the status record</strong> — the system
            always shows the reason; the error can differ from student to student.
          </div>
          <div className="stepper">
            <div className="step"><strong>Read the message:</strong> <span className="tcode">WE02</span>, direction <code>2</code> → double-click the status <code>51</code> line and read the error.</div>
            <div className="step"><strong>Check the global company code settings:</strong> in <span className="tcode">OY01</span> confirm that the <strong>country</strong> and the <strong>global company code are created and assigned</strong> (unit of measure was mentioned alongside — check that the master data values exist in 810 too).</div>
            <div className="step"><strong>Create the customer again</strong> in 800 (<span className="tcode">XD01</span>), transfer it again with <span className="tcode">BD12</span> (output type <code>DEBMAS</code>) and check <span className="tcode">WE02</span> once more.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says this error can appear
            "even if you did not get error" in the first run, and that this was
            discussed in an earlier class; the exact application-log message of
            the student is not read out. The OY01 line was spoken as
            "OY01, unit of measure… country and global company code" — the
            notes record the action the instructor gave: check country and
            global company code, then recreate the customer and resend.
          </p>
        </div>

        {/* <!-- Section 2: Flow overview --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> PO to SO — How the Scenario Works</h2>
          <div className="callout teal">
            💡 <strong>Apollo is the customer and uses SAP (client 800); Alkem
              is the vendor and uses SAP (client 810).</strong> When Apollo creates
            a <strong>PO to Alkem</strong> in 800 and saves it, the output type
            <code>NEU</code> triggers an outbound IDoc <code>ORDERS</code>; in
            810 the inbound IDoc is converted <strong>automatically into a
              sales order (SO)</strong> for Alkem — customer Apollo.
          </div>
          <div className="flow">
            <div className="flow-step">800: Create PO (ME21N)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">Output NEU, medium A (ALE)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">IDoc ORDERS (WE02 dir. 1)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">810: Inbound (WE02 dir. 2), process code ORDE</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">Sales order created (VA02 / VA03)</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>800 side (Apollo — buyer)</th>
                <th>810 side (Alkem — seller)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Business role</td><td>Apollo system — creates the PO</td><td>Alkem system — receives it as a sales order</td></tr>
              <tr><td>Org structure</td><td>Company code <code>P100</code>, purchase org <code>P100</code>, sales org <code>P100</code>, channel <code>P1</code>, division <code>P1</code></td><td>Company code <code>P900</code>, sales org <code>P900</code>, channel <code>P9</code>, division <code>P9</code> (created recently for ALE IDocs)</td></tr>
              <tr><td>Partner master</td><td>Alkem created as <strong>vendor</strong></td><td>Apollo created as <strong>customer</strong></td></tr>
              <tr><td>Output</td><td>PO output type <code>NEU</code>, medium <code>A</code></td><td>Sales output type <code>BA00</code>, medium <code>A</code></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 In the audio the instructor says "assume that this is Apollo
            system" for 800 and "Alkem system" for 810 — this practice uses the
            same example companies as the ASAP lecture (Alkem Laboratories).
          </p>
        </div>

        {/* <!-- Section 3: Step 5 BD64 --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> Step 5 — Maintain Distribution Model (BD64) for ORDERS</h2>
          <div className="callout indigo">
            💡 Done by the <strong>functional consultant</strong>. Same procedure
            as customer and material, with the new message type
            <strong><code>ORDERS</code></strong>.
          </div>
          <h3>Client 800 — Create and Distribute</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">BD64</span> → <strong>change mode</strong> → select <strong>Model Views</strong> → <strong>Create Model View</strong>.</div>
            <div className="step">Short text <strong>"PROPEL PO SO"</strong> (the instructor's own model already existed); give a <strong>unique technical name</strong> (shared server — base it on your own ID, e.g. "PROPEL PPO…") → Continue → Save.</div>
            <div className="step">Select the distribution model → <strong>Add Message Type</strong> → sender <code>PSD800</code>, receiver <code>PSD810</code>, message type <code>ORDERS</code> → Continue → Save. (The instructor re-checked in <span className="tcode">SALE</span> that the logical system is still <code>PSD800</code>.)</div>
            <div className="step">Select the distribution model → <strong>Environment → Generate Partner Profile</strong> → Execute → go back.</div>
            <div className="step">Select the distribution model → <strong>Edit → Model View → Distribute</strong> → Continue → go back → Save.</div>
          </div>
          <h3>Client 810 — Check</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">BD64</span> in client 810 → just <strong>check that the "PROPEL PPO…" model view appears</strong> (it arrives because it was distributed from 800). Nothing to create.</div>
          </div>
        </div>

        {/* <!-- Section 4: Step 6 WE20 --> */}
        <div className="card orange">
          <h2><span className="badge">6</span> Step 6 — Change / Define Partner Profile (WE20)</h2>
          <div className="callout orange">
            💡 Responsible: <strong>functional consultant</strong>. The 800 side
            needs a <strong>change</strong> to the basic type; the 810 side needs
            the <strong>inbound parameter with process code <code>ORDE</code></strong>.
          </div>
          <h3>Client 800 — Change (Outbound)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">WE20</span> → expand <strong>Partner Type <code>LS</code></strong> → select <code>PSD810</code> → on the right side double-click the outbound entry <code>ORDERS</code>.</div>
            <div className="step">The generated <strong>basic type</strong> contains <code>/NFM/</code> — <strong>remove <code>/NFM/</code></strong> and make it only <strong><code>ORDERS05</code></strong> → Save.</div>
          </div>
          <h3>Client 810 — Define (Inbound)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">WE20</span> → Partner Type <code>LS</code> → click <code>PSD800</code> (the partner profile already exists from the customer step).</div>
            <div className="step">Scroll down to <strong>Inbound Parameters</strong> → click the <strong>plus</strong> symbol (create inbound parameter) → message type <code>ORDERS</code> → <strong>process code <code>ORDE</code></strong> → Save.</div>
          </div>
          <div className="callout gold">
            📖 <strong>Process codes so far:</strong> <code>DEBM</code> = customer
            master, <code>MATM</code> = material master, <code>ORDE</code> = PO to
            SO. A wrong process code is what caused the status 51 in
            Lecture 129 — in Lecture 129 the instructor mis-said <code>ORD</code>
            for the customer; <code>ORDE</code> is the one that belongs to ORDERS.
          </div>
        </div>

        {/* <!-- Section 5: Practice masters 800 --> */}
        <div className="card purple">
          <h2><span className="badge">🧪</span> Practice — Client 800 (Apollo) Settings</h2>
          <h3>Step 1 — Create Alkem as Vendor (XK01)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">XK01</span> → vendor <strong>P ALKEM</strong>, company code <code>P100</code>, purchase organization <code>P100</code>, account group <code>0001</code> → Enter.</div>
            <div className="step">Name <strong>Alkem Laboratories Limited</strong>; reconciliation account <code>160000</code>; cash management group <code>A1</code>; order currency <code>INR</code> → Save.</div>
          </div>
          <h3>Step 2 — PO Output Type NEU (NACE)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">NACE</span> (800 only) → select application <strong>EF — Purchase Order</strong> → <strong>Output Types</strong> → change mode.</div>
            <div className="step">Select output type <code>NEU</code> (the <strong>standard PO output type</strong>) → <strong>Details</strong> → <strong>Default Values</strong>: dispatch time <code>4</code>, transmission medium <code>A</code> → Save.</div>
          </div>
          <h3>Step 3 — Output Condition Record for PO (MN04)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">MN04</span> → output type <code>NEU</code> → Enter → select the <strong>second combination: document type / purchasing organization / vendor</strong>.</div>
            <div className="step">Purchase document type <code>NB</code>, purchasing organization <code>P100</code>, vendor <code>P ALKEM</code> → Enter.</div>
            <div className="step">Medium <code>A</code> = <strong>ALE IDocs</strong>; dispatch time <code>4</code> = <strong>immediate</strong>; language <code>EN</code> → Save.</div>
          </div>
          <h3>Step 4 — Create the Material (MM01)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> → material <strong>P ALE MATERIAL</strong> — use <strong>carton (<code>CAR</code>) as base unit</strong> because <code>BT</code> does not exist in 810.</div>
            <div className="step">Material group <code>001</code>, division <code>P1</code>, gross weight, net weight → Enter.</div>
            <div className="step">Plant <code>P100</code>, tax classification <code>1</code>, account assignment group, availability check <code>02</code>, transportation group, loading group.</div>
            <div className="step">Purchasing: <strong>purchasing group <code>001</code></strong> (the material is really trading goods here, "but no issue"). MRP type <code>PD</code>.</div>
            <div className="step">Accounting 1: <strong>valuation class <code>7920</code></strong>, standard price → Enter → Save.</div>
          </div>
          <h3>Step 5 — Purchase Info Record (ME11)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">ME11</span> → vendor <code>P ALKEM</code>, material <code>P ALE MATERIAL</code>, purchasing organization <code>P100</code>, plant <code>P100</code> → Enter.</div>
            <div className="step">Planned delivery time <code>1</code> day; standard quantity <code>100</code>; net price → Enter → Save. (The material must be created <strong>before</strong> the info record.)</div>
          </div>
        </div>

        {/* <!-- Section 6: Practice masters 810 --> */}
        <div className="card gold">
          <h2><span className="badge">🧪</span> Practice — Client 810 (Alkem) Settings</h2>
          <h3>Step 6 — Create Apollo as Customer (XD01)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">XD01</span> → account group <code>0001</code> → org structure <code>P900</code> / <code>P900</code> / <code>P9</code> / <code>P9</code> → customer number <strong><code>10</code></strong> (as spoken).</div>
            <div className="step">Company code data: <strong>reconciliation account</strong>.</div>
            <div className="step">Sales area data → <strong>Shipping</strong>: shipping condition <code>01</code>, plant <code>P900</code>. <strong>Billing</strong>: incoterms, terms of payment, account assignment group <code>01</code>, tax classification <code>1</code>.</div>
            <div className="step"><strong>Important:</strong> sales area data → <strong>Sales</strong> tab → field <strong>"Account at customer"</strong> = the vendor created in 800 → <code>P ALKEM</code> → Save. This is done <strong>while creating the customer itself</strong>.</div>
          </div>
          <h3>Step 7 — Create the Same Material in 810 (MM01)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> → <strong>P ALE MATERIAL</strong> (same name as in 800), org structure <code>P900</code>; base unit <code>CAR</code>, material group <code>001</code>, division <code>P9</code>, gross weight, net weight.</div>
            <div className="step">Plant <code>P900</code>, tax classification <code>1</code>, transportation group, loading group, <strong>account assignment group <code>03</code></strong>.</div>
            <div className="step">Purchasing group <code>001</code>; MRP: MRP type <code>PD</code>, lot size <code>EX</code>, schedule margin key; Accounting 1: valuation class <code>7920</code>, price <code>1000</code> rupees → Save.</div>
          </div>
          <h3>Step 8 — Sales Output Type BA00 (NACE)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">NACE</span> (810 only) → application <strong><code>V1</code> — Sales</strong> → Output Types → change mode → select the standard output type <code>BA00</code> → Details → <strong>Default Values</strong>: dispatch time <code>4</code>, transmission medium <code>A</code> → Save.</div>
          </div>
          <h3>Step 9 — Output Condition Record (VV11)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VV11</span> → output type <code>BA00</code> → sales organization and customer <code>10</code> → Enter → language <code>EN</code> → Save.</div>
          </div>
          <h3>Step 10 — Customer-Material Info Record (VD51, CMIR)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VD51</span> (810 only) → customer <code>10</code>, sales organization, distribution channel → material <code>P ALE MATERIAL</code> → enter the same customer material → Save.</div>
          </div>
          <div className="callout blue">
            📖 <strong>Why CMIR?</strong> If the customer's code and the
            material code are <strong>the same on both sides</strong>, CMIR is
            not strictly required — but it is maintained for practice, because
            when <strong>the customer code, company code or material code
              differs</strong> between the two systems, the CMIR is what lets
            810 recognise the material in the incoming PO.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "sales organization P100,
            customer 10" for VV11; the 810 sales organization is
            <code>P900</code> in this practice and <code>P100</code> is the 800
            side. Use the sales organization that the order will actually be
            created in (810 org structure). Customer number "10" is as spoken
            (possibly a longer customer number cut off in the recording).
          </p>
        </div>

        {/* <!-- Section 7: VOE2 / VOE4 --> */}
        <div className="card pink">
          <h2><span className="badge">11</span> Steps 11–12 — Partner Conversion (VOE2 / VOE4) — 810 Side Only</h2>
          <div className="callout pink">
            💡 The incoming IDoc carries <strong>Apollo's partner numbers from
              800</strong> (vendor / plant). <span className="tcode">VOE2</span> and
            <span className="tcode">VOE4</span> convert them into the <strong>customer
              and partner-function numbers in 810</strong> so that the sales order
            is created for the correct customer.
          </div>
          <h3>Step 11 — VOE2: Customer ↔ Vendor</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VOE2</span> → New Entries → customer <code>10</code>, vendor <code>P ALKEM</code>.</div>
            <div className="step">Sales organization <code>P900</code>, distribution channel <code>P9</code>, division <code>P9</code>; sales document type <code>OR</code> → Save.</div>
          </div>
          <h3>Step 12 — VOE4: Partner Functions</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VOE4</span> → New Entries → customer number <code>10</code>, <strong>external partner function</strong> <code>SP</code> (as spoken), external partner = the <strong>plant code of the 800 system, <code>P100</code></strong> (the customer's plant), internal number again <code>10</code>.</div>
            <div className="step">Maintain the same pattern for the other partner functions: <code>10</code> – <code>SH</code> – <code>P100</code> – <code>10</code>; <code>10</code> – <code>PY</code> – <code>P100</code> – <code>10</code>; <code>10</code> – <code>BP</code> – <code>P100</code> – <code>10</code> → Save.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Entry</th>
                <th>Internal customer</th>
                <th>Partner function</th>
                <th>External partner (800 plant)</th>
                <th>Internal number</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><code>10</code></td><td><code>SP</code> (as spoken)</td><td><code>P100</code></td><td><code>10</code></td></tr>
              <tr><td>2</td><td><code>10</code></td><td><code>SH</code> — ship-to</td><td><code>P100</code></td><td><code>10</code></td></tr>
              <tr><td>3</td><td><code>10</code></td><td><code>PY</code> — payer</td><td><code>P100</code></td><td><code>10</code></td></tr>
              <tr><td>4</td><td><code>10</code></td><td><code>BP</code> — bill-to party</td><td><code>P100</code></td><td><code>10</code></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> "external function SP" was spoken once,
            then SH, PY, BP were dictated. In standard SAP the sold-to function
            is <code>SP</code>, ship-to <code>SH</code>, payer <code>PY</code>
            and bill-to <code>BP</code>; the notes keep the four entries the
            instructor listed.
          </p>
        </div>

        {/* <!-- Section 8: V/08 and XK02 --> */}
        <div className="card brown">
          <h2><span className="badge">13</span> Steps 13–14 — Pricing Procedure (V/08) and Vendor Link (XK02)</h2>
          <h3>Step 13 — Place EDI1 and EDI2 in the Pricing Procedure (810, V/08)</h3>
          <div className="callout brown">
            💡 The inbound PO price must come into the sales order. The
            <strong>condition types <code>EDI1</code> and <code>EDI2</code></strong>
            carry the price and value from the IDoc, so they must be in the
            pricing procedure used by the order.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">V/08</span> → select your pricing procedure (<strong>P ALL 9s</strong> as spoken) → double-click <strong>Control</strong>. In the class these were <strong>already placed</strong> earlier.</div>
            <div className="step">If missing: step <code>20</code> condition type <code>EDI1</code>, <strong>manual</strong> checked, calculation type <code>9</code>.</div>
            <div className="step">Step <code>30</code> condition type <code>EDI2</code>, <strong>manual</strong> checked, calculation type <code>8</code> → Save.</div>
          </div>
          <h3>Step 14 — Link the Customer in the Vendor Master (800, XK02)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">XK02</span> in <strong>800</strong> → vendor <code>P ALKEM</code> → change mode → select <strong>Purchasing Data</strong> → Enter.</div>
            <div className="step">Field <strong>"Account with vendor"</strong> → enter the <strong>customer number</strong> (Apollo's number in 810, <code>10</code>) → Save.</div>
          </div>
          <div className="callout gold">
            📖 <strong>Two-way link:</strong> in 810 the customer master holds
            <strong>"Account at customer" = vendor number</strong> (<code>P ALKEM</code>);
            in 800 the vendor master holds <strong>"Account with vendor" =
              customer number</strong>. Both sides know each other's number.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the instructor numbered the steps loosely
            ("13th point… I'll take this as the 14th"); step numbering here
            follows his order. The pricing procedure name is spoken as
            "P ALL 9s" and the calculation types 9 and 8 are recorded exactly as
            heard.
          </p>
        </div>

        {/* <!-- Section 9: Live PO --> */}
        <div className="card green">
          <h2><span className="badge">🧪</span> Run the Scenario — Create PO in 800 and Check the SO in 810</h2>
          <div className="stepper">
            <div className="step"><strong>Create the PO (800):</strong> <span className="tcode">ME21N</span> → vendor <code>P ALKEM</code>, purchasing organization <code>P100</code>, purchasing group <code>001</code>, company code <code>P100</code> → material <code>P ALE MATERIAL</code>, quantity <code>100</code>, plant <code>P100</code>, storage location <code>P103</code>.</div>
            <div className="step"><strong>Material Data tab:</strong> mention the <strong>vendor material number</strong>.</div>
            <div className="step"><strong>Confirmations tab:</strong> confirmation control <code>0001</code> → check <strong>Acknowledgement Required</strong> (used next class for order confirmation) → Save. PO number in the demo: <strong><code>4500022592</code></strong>.</div>
            <div className="step"><strong>Outbound check (800):</strong> <span className="tcode">WE02</span> → direction <code>1</code> → Execute → <strong>success</strong>.</div>
            <div className="step"><strong>Inbound check (810):</strong> <span className="tcode">WE02</span> → direction <code>2</code> → Execute → <strong>success</strong>. Expand the IDoc to see the <strong>sales order number</strong> created (<code>96…</code> as spoken).</div>
            <div className="step"><strong>Verify the SO:</strong> <span className="tcode">VA02</span> or <span className="tcode">VA03</span> in 810 → open the order → the <strong>PO number from 800 (<code>4500022592</code>) appears as the customer reference</strong>.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> the PO created in 800 (Apollo) has been
            converted automatically into a sales order in 810 (Alkem) — the PO
            to SO ALE scenario is complete.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "order 96" — the full sales
            order number is cut off in the recording; open the number shown in
            the expanded IDoc in your own practice.
          </p>
        </div>

        {/* <!-- Section 10: Next class --> */}
        <div className="card cyan">
          <h2><span className="badge">📅</span> Coming Next — Order Confirmation to PO (ORDRSP)</h2>
          <div className="callout cyan">
            💡 The sales order in 810 will be sent back as an <strong>order
              confirmation (<code>ORDRSP</code>)</strong> to the PO in 800. It will
            <strong>update the sales order number in the purchase order</strong>
            and <strong>update the confirmed delivery date</strong> (today's
            date, "7/12", in the demo). The PO confirmation settings (control
            <code>0001</code>, acknowledgement required) were already set today
            for this.
          </div>
          <p className="note-text">
            📌 The instructor also said the <strong>ASAP methodology and the
              support scenario</strong> would be completed the next day.
          </p>
        </div>

        {/* <!-- Checklist --> */}
        <div className="card slate">
          <h2><span className="badge">📋</span> PO to SO — Full Configuration Checklist</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Activity</th>
                <th>T-Code</th>
                <th>Client</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>5</td><td>Distribution model — add <code>ORDERS</code>, generate partner profile, distribute</td><td><span className="tcode">BD64</span></td><td>800 (create); 810 (check)</td></tr>
              <tr><td>6</td><td>Partner profile — 800: fix basic type <code>ORDERS05</code>; 810: inbound <code>ORDERS</code> with process code <code>ORDE</code></td><td><span className="tcode">WE20</span></td><td>800 and 810</td></tr>
              <tr><td>1</td><td>Create Alkem as vendor</td><td><span className="tcode">XK01</span></td><td>800</td></tr>
              <tr><td>2</td><td>PO output type <code>NEU</code> — dispatch time 4, medium A</td><td><span className="tcode">NACE</span> (EF)</td><td>800</td></tr>
              <tr><td>3</td><td>PO output condition record (<code>NB</code>, <code>P100</code>, <code>P ALKEM</code>)</td><td><span className="tcode">MN04</span></td><td>800</td></tr>
              <tr><td>4</td><td>Create material; then purchase info record</td><td><span className="tcode">MM01</span>, <span className="tcode">ME11</span></td><td>800</td></tr>
              <tr><td>6</td><td>Create Apollo as customer ("Account at customer" = vendor)</td><td><span className="tcode">XD01</span></td><td>810</td></tr>
              <tr><td>7</td><td>Create the same material</td><td><span className="tcode">MM01</span></td><td>810</td></tr>
              <tr><td>8</td><td>Sales output type <code>BA00</code> — dispatch time 4, medium A</td><td><span className="tcode">NACE</span> (V1)</td><td>810</td></tr>
              <tr><td>9</td><td>Output condition record for <code>BA00</code></td><td><span className="tcode">VV11</span></td><td>810</td></tr>
              <tr><td>10</td><td>Customer-material info record (CMIR)</td><td><span className="tcode">VD51</span></td><td>810</td></tr>
              <tr><td>11</td><td>Customer ↔ vendor conversion (document type <code>OR</code>)</td><td><span className="tcode">VOE2</span></td><td>810</td></tr>
              <tr><td>12</td><td>Partner function conversion (SP, SH, PY, BP with plant <code>P100</code>)</td><td><span className="tcode">VOE4</span></td><td>810</td></tr>
              <tr><td>13</td><td>Pricing procedure — <code>EDI1</code> (step 20), <code>EDI2</code> (step 30)</td><td><span className="tcode">V/08</span></td><td>810</td></tr>
              <tr><td>14</td><td>"Account with vendor" = customer number</td><td><span className="tcode">XK02</span></td><td>800</td></tr>
              <tr><td>Run</td><td>Create PO; check outbound (dir. 1) and inbound (dir. 2); check SO</td><td><span className="tcode">ME21N</span>, <span className="tcode">WE02</span>, <span className="tcode">VA03</span></td><td>800, 810</td></tr>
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
              <tr><td>What is the PO to SO scenario in ALE?</td><td>The customer's PO, created in the customer's SAP system, is converted automatically into a sales order in the vendor's SAP system through an ORDERS IDoc</td></tr>
              <tr><td>Message type, basic type and inbound process code for PO to SO?</td><td>ORDERS, ORDERS05, process code ORDE</td></tr>
              <tr><td>Message type and process code for customer, material and PO to SO?</td><td>DEBMAS / DEBM, MATMAS / MATM, ORDERS / ORDE</td></tr>
              <tr><td>What do you change in the 800 partner profile for ORDERS?</td><td>Remove /NFM/ from the generated basic type and keep only ORDERS05</td></tr>
              <tr><td>Which output type sends the PO, and what are its default values?</td><td>NEU in application EF (NACE); dispatch time 4 (immediate), transmission medium A (ALE)</td></tr>
              <tr><td>What does transmission medium A and dispatch time 4 mean?</td><td>A = ALE IDocs; 4 = send immediately</td></tr>
              <tr><td>How do you maintain the PO output condition record?</td><td>MN04 → output type NEU → combination document type / purchasing organization / vendor (NB, P100, P ALKEM) → medium A, dispatch time 4, language EN</td></tr>
              <tr><td>Which output type is used on the sales side (810) and where is it maintained?</td><td>BA00 in application V1 via NACE (dispatch time 4, medium A); condition record via VV11</td></tr>
              <tr><td>What is CMIR and when is it required?</td><td>Customer-material info record (VD51); required when the customer's material or company codes differ from ours, otherwise optional</td></tr>
              <tr><td>What do VOE2 and VOE4 do?</td><td>They convert the sender's (800) vendor and partner-function numbers to the receiver's (810) customer and partner numbers so the SO is created for the right customer</td></tr>
              <tr><td>Which condition types must be in the 810 pricing procedure?</td><td>EDI1 (step 20, manual, calculation type 9) and EDI2 (step 30, manual, calculation type 8) in V/08</td></tr>
              <tr><td>Which fields link the customer in 810 and the vendor in 800?</td><td>"Account at customer" (vendor number) in the 810 customer master, sales tab; "Account with vendor" (customer number) in the 800 vendor master, purchasing data</td></tr>
              <tr><td>Which confirmation settings are needed on the PO for order confirmation?</td><td>Confirmation control 0001 and the Acknowledgement Required check on the PO's Confirmations tab</td></tr>
              <tr><td>How do you verify that the PO became an SO?</td><td>WE02 direction 1 in 800 (success), WE02 direction 2 in 810 (success), expand to get the SO number, then VA02 / VA03 — the PO number appears in the order</td></tr>
              <tr><td>A customer IDoc fails inbound with 51 — what to check?</td><td>The status record message; process code in WE20; global company code and country in OY01; then recreate the customer and resend with BD12 (or reprocess with BD87)</td></tr>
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
              <tr><td><span className="tcode">BD64</span></td><td>Distribution model — model view "PROPEL PO SO", add message type <code>ORDERS</code> (<code>PSD800</code> → <code>PSD810</code>), generate partner profile, distribute</td></tr>
              <tr><td><span className="tcode">WE20</span></td><td>Partner profile — 800: basic type <code>ORDERS05</code>; 810: inbound <code>ORDERS</code> with process code <code>ORDE</code></td></tr>
              <tr><td><span className="tcode">XK01</span> / <span className="tcode">XK02</span></td><td>Create Alkem vendor in 800 / maintain "Account with vendor" in purchasing data</td></tr>
              <tr><td><span className="tcode">NACE</span></td><td>Output types — <code>NEU</code> (application EF, 800) and <code>BA00</code> (application V1, 810) with dispatch time 4, medium A</td></tr>
              <tr><td><span className="tcode">MN04</span></td><td>PO output condition record (<code>NEU</code>; <code>NB</code> / <code>P100</code> / <code>P ALKEM</code>)</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>Create <code>P ALE MATERIAL</code> in 800 (plant <code>P100</code>) and 810 (plant <code>P900</code>)</td></tr>
              <tr><td><span className="tcode">ME11</span></td><td>Purchase info record — vendor, material, purchasing org, plant; delivery time 1 day, standard quantity 100</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>Create Apollo as customer in 810 with "Account at customer" = <code>P ALKEM</code></td></tr>
              <tr><td><span className="tcode">VV11</span></td><td>Sales output condition record for <code>BA00</code> (customer <code>10</code>, language <code>EN</code>)</td></tr>
              <tr><td><span className="tcode">VD51</span></td><td>Customer-material info record (CMIR)</td></tr>
              <tr><td><span className="tcode">VOE2</span></td><td>Customer ↔ vendor conversion; sales document type <code>OR</code></td></tr>
              <tr><td><span className="tcode">VOE4</span></td><td>Partner function conversion (SP, SH, PY, BP with external plant <code>P100</code>)</td></tr>
              <tr><td><span className="tcode">V/08</span></td><td>Pricing procedure — <code>EDI1</code> and <code>EDI2</code> condition types</td></tr>
              <tr><td><span className="tcode">ME21N</span></td><td>Create the PO in 800 (quantity 100, plant <code>P100</code>, storage location <code>P103</code>, confirmation control <code>0001</code>)</td></tr>
              <tr><td><span className="tcode">WE02</span></td><td>Display IDocs — direction 1 outbound (800), direction 2 inbound (810)</td></tr>
              <tr><td><span className="tcode">VA02</span> / <span className="tcode">VA03</span></td><td>Change / display the sales order created from the PO in 810</td></tr>
              <tr><td><span className="tcode">OY01</span></td><td>Country / global company code check for the customer-master status 51</td></tr>
              <tr><td><span className="tcode">BD12</span></td><td>Resend the customer (<code>DEBMAS</code>) after the fix</td></tr>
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
              <tr><td>Systems</td><td>800 = Apollo (buyer), logical system <code>PSD800</code>; 810 = Alkem (seller), logical system <code>PSD810</code></td></tr>
              <tr><td>Org structure</td><td>800: company code / purchasing org / sales org <code>P100</code>, channel <code>P1</code>, division <code>P1</code>; 810: <code>P900</code>, <code>P9</code>, <code>P9</code></td></tr>
              <tr><td>Distribution model</td><td>"PROPEL PO SO" (unique technical name); sender <code>PSD800</code>, receiver <code>PSD810</code>, message type <code>ORDERS</code>; generate partner profile; distribute</td></tr>
              <tr><td>Partner profile</td><td>800: <code>LS</code> → <code>PSD810</code> → outbound <code>ORDERS</code>, basic type <code>ORDERS05</code> (remove /NFM/); 810: <code>LS</code> → <code>PSD800</code> → inbound <code>ORDERS</code>, process code <code>ORDE</code></td></tr>
              <tr><td>Vendor (800)</td><td><code>P ALKEM</code> — Alkem Laboratories Limited; company code / purchasing org <code>P100</code>; account group <code>0001</code>; reconciliation account <code>160000</code>; cash management group <code>A1</code>; currency <code>INR</code></td></tr>
              <tr><td>PO output</td><td>NACE EF → <code>NEU</code>: dispatch time <code>4</code>, medium <code>A</code>; MN04: <code>NB</code> / <code>P100</code> / <code>P ALKEM</code>, language <code>EN</code></td></tr>
              <tr><td>Material 800</td><td><code>P ALE MATERIAL</code>; base unit <code>CAR</code>; group <code>001</code>; division <code>P1</code>; plant <code>P100</code>; tax <code>1</code>; availability check <code>02</code>; purchasing group <code>001</code>; MRP <code>PD</code>; valuation class <code>7920</code></td></tr>
              <tr><td>Info record</td><td>ME11: planned delivery time 1 day, standard quantity <code>100</code>, net price</td></tr>
              <tr><td>Customer 810</td><td>Apollo, number <code>10</code> (as spoken); account group <code>0001</code>; shipping condition <code>01</code>, plant <code>P900</code>; account assignment group <code>01</code>; tax <code>1</code>; "Account at customer" = <code>P ALKEM</code></td></tr>
              <tr><td>Material 810</td><td>Same name; base unit <code>CAR</code>; group <code>001</code>; division <code>P9</code>; plant <code>P900</code>; account assignment group <code>03</code>; MRP <code>PD</code>, lot size <code>EX</code>; valuation class <code>7920</code>, price <code>1000</code></td></tr>
              <tr><td>Sales output</td><td>NACE V1 → <code>BA00</code>: dispatch time <code>4</code>, medium <code>A</code>; VV11 for customer <code>10</code>, language <code>EN</code></td></tr>
              <tr><td>VOE2 / VOE4</td><td>VOE2: customer <code>10</code> ↔ vendor <code>P ALKEM</code>, <code>P900</code>/<code>P9</code>/<code>P9</code>, document type <code>OR</code>; VOE4: partner functions SP, SH, PY, BP with external partner <code>P100</code>, internal <code>10</code></td></tr>
              <tr><td>Pricing procedure</td><td>V/08 control: step <code>20</code> <code>EDI1</code> (manual, calculation type <code>9</code>); step <code>30</code> <code>EDI2</code> (manual, calculation type <code>8</code>)</td></tr>
              <tr><td>Vendor link (800)</td><td>XK02 → purchasing data → "Account with vendor" = customer number</td></tr>
              <tr><td>PO demo</td><td>ME21N: quantity <code>100</code>, plant <code>P100</code>, storage location <code>P103</code>, confirmation control <code>0001</code>, acknowledgement required; PO <code>4500022592</code>; IDoc success in both directions; SO created in 810</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The class began with a student's customer-master IDoc error
            (status 51 after 53 in direction 2); the instructor's guidance was
            to read the status message, verify the country and global company
            code in <span className="tcode">OY01</span>, recreate the customer and
            resend with <span className="tcode">BD12</span>. The main topic was the
            <strong>ALE configuration for PO to SO (<code>ORDERS</code>)</strong>,
            with client 800 acting as Apollo (buyer, org <code>P100</code>) and
            client 810 as Alkem (seller, org <code>P900</code>). The logical
            systems, RFC and ports were reused; the functional consultant
            created the distribution model in <span className="tcode">BD64</span>
            (<code>PSD800</code> → <code>PSD810</code>, <code>ORDERS</code>,
            generate partner profile, distribute) and set the partner profiles
            in <span className="tcode">WE20</span> — basic type corrected to
            <code>ORDERS05</code> in 800 and inbound process code
            <code>ORDE</code> in 810. The business-side setup in 800 covered
            the vendor <code>P ALKEM</code> (<span className="tcode">XK01</span>),
            the PO output type <code>NEU</code> with medium A and dispatch time
            4 (<span className="tcode">NACE</span>, <span className="tcode">MN04</span>),
            the material and the purchase info record
            (<span className="tcode">MM01</span>, <span className="tcode">ME11</span>),
            and the vendor's "Account with vendor" field
            (<span className="tcode">XK02</span>). In 810 it covered the customer
            Apollo with "Account at customer", the same material, output type
            <code>BA00</code> (<span className="tcode">NACE</span>,
            <span className="tcode">VV11</span>), the CMIR
            (<span className="tcode">VD51</span>), the partner conversions
            (<span className="tcode">VOE2</span>, <span className="tcode">VOE4</span>)
            and the <code>EDI1</code> / <code>EDI2</code> condition types in the
            pricing procedure (<span className="tcode">V/08</span>). A PO for 100
            units was created in 800 with <span className="tcode">ME21N</span>
            (confirmation control <code>0001</code>, acknowledgement required);
            <span className="tcode">WE02</span> showed success in direction 1 (800)
            and direction 2 (810), and the sales order created in 810 carried
            the 800 PO number <code>4500022592</code>. Order confirmation to PO
            (<code>ORDRSP</code>) follows next class, along with the ASAP
            methodology and the support scenario.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>PO to SO reuses logical systems, RFC and ports</strong> — only the distribution model, partner profiles and master / output settings are new</li>
            <li><strong>Process code decides posting:</strong> <code>DEBM</code> customer, <code>MATM</code> material, <code>ORDE</code> PO to SO; remove <code>/NFM/</code> to keep basic type <code>ORDERS05</code></li>
            <li><strong>Both partners must know each other:</strong> "Account at customer" in 810, "Account with vendor" in 800</li>
            <li><strong>Output must be medium A, dispatch time 4</strong> in both NACE (<code>NEU</code> and <code>BA00</code>) and in the condition records</li>
            <li><strong>VOE2 / VOE4 and EDI1 / EDI2</strong> are what make the incoming PO land on the right customer with the right price</li>
            <li><strong>Always verify direction 1 in the sender and direction 2 in the receiver</strong>, then open the order with VA03</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> order confirmation to PO
            (<code>ORDRSP</code>), then the ASAP methodology continues with the
            support scenario.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 130 Notes — ALE IDocs for PO to SO (ORDERS) End-to-End 🎓
      </p>
    </div>
  );
};

export default Freegoods130;
