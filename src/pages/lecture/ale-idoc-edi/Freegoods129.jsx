const Freegoods129 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-green">
        <h1>
          ✅ Lecture 129 — ALE IDocs: Customer Master &amp; Material Master End-to-End
        </h1>
        <p>
          SAP SD | Finishing the ALE configuration with partner profiles
          (WE20), then sending a customer (BD12 / DEBMAS) and a material
          (BD10 / MATMAS) from client 800 to client 810, tracking the IDocs in
          WE02, fixing the inbound status 51 errors and reprocessing with BD87
          until status 53
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 127 completed ALE steps 1–5 for the customer master
            (logical system, client assignment, RFC, port, distribution model
            <code>DEBMAS</code>). Today the remaining steps — <strong>check /
              define the partner profile</strong> — are done, the <strong>customer
                is actually transferred</strong>, and then the whole procedure is
            repeated for the <strong>material master</strong>. <strong>PO to
              SO</strong> (<code>ORDERS</code>) is left for the next class because
            it takes more time.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Sender (outbound) system</td><td>Client <code>800</code>, logical system <code>PSD800</code></td></tr>
              <tr><td>Receiver (inbound) system</td><td>Client <code>810</code>, logical system <code>PSD810</code></td></tr>
              <tr><td>Org structure</td><td><code>P900</code> / <code>P9</code> / <code>P9</code></td></tr>
              <tr><td>Message types</td><td><code>DEBMAS</code> (customer), <code>MATMAS</code> (material)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 1: Partner profiles (customer) --> */}
        <div className="card teal">
          <h2><span className="badge">6</span> Step 6 — Check / Define Partner Profile (WE20) for the Customer Master</h2>
          <div className="callout teal">
            💡 Both steps are done by the <strong>functional consultant</strong>
            with <span className="tcode">WE20</span>. The <strong>800 side only
              needs to be checked</strong> (the profile was created when
            <em>Generate Partner Profile</em> was run in BD64); the
            <strong>810 side must be created</strong>.
          </div>
          <h3>Client 800 — Check (Outbound)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">WE20</span> → expand <strong>Partner Type <code>LS</code></strong> → click <code>PSD810</code> (we are in 800, so the partner is the receiver).</div>
            <div className="step">On the right side the <strong>outbound</strong> entry <code>DEBMAS</code> is listed → double-click it: message type <code>DEBMAS</code>, basic type <code>DEBMAS07</code>. <strong>Nothing needs to be changed — just cross-check.</strong></div>
          </div>
          <h3>Client 810 — Define (Inbound)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">WE20</span> → Partner Type <code>LS</code> → <strong>Create</strong> → partner number <code>PSD800</code> (we are in 810, so the partner is the sender), partner type <code>LS</code> → Save.</div>
            <div className="step">Scroll down to <strong>Inbound Parameters</strong> → click the <strong>plus</strong> (create inbound parameters) → message type <code>DEBMAS</code> → <strong>process code <code>DEBM</code></strong> → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Correction:</strong> the instructor first says the
            process code is "<code>ORD</code>", which later causes an inbound
            error (status 51). The correct process code for the customer
            master is <strong><code>DEBM</code></strong> ("I said ORD, sorry —
            DEBM"). <code>ORD</code> belongs to the PO-to-SO scenario that comes
            next class.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the instructor mentions that for the
            morning batch he changed the logical system back, because keeping
            the custom logical system gives an <strong>ABAP dump during
              PGI</strong>; "ours is <code>PSD800</code>". This matches the
            earlier reminder to <strong>reset the client's logical system to
              <code>T90CLNT090</code> after practicing ALE</strong> — otherwise
            other processes (like PGI) can short-dump.
          </p>
        </div>

        {/* <!-- Section 2: Customer practice --> */}
        <div className="card orange">
          <h2><span className="badge">🧪</span> Practice — Transfer a Customer from 800 to 810</h2>
          <div className="stepper">
            <div className="step"><strong>Create the customer in 800:</strong> <span className="tcode">XD01</span> → account group <code>0001</code> → sales area <code>P900</code> / <code>P9</code> / <code>P9</code> → fill the <strong>transportation zone that exists in 810</strong> (the same zone created in 810 earlier) → company code data: reconciliation account → sales area data → Shipping: shipping condition <code>01</code>, plant <code>P900</code> → Billing: terms of payment, tax classification → Save. Customer number <strong><code>100695</code></strong>.</div>
            <div className="step"><strong>Tax fix (OVK1):</strong> the tax classification had to be aligned with 810, where only <strong>sequence 1, <code>MWST</code></strong> exists — in <span className="tcode">OVK1</span> maintain country <code>IN</code>, sequence <code>1</code>, <code>MWST</code> in 800, then create the customer again.</div>
            <div className="step"><strong>Send the customer (800):</strong> <span className="tcode">BD12</span> → customer <code>100695</code> → <strong>output type <code>DEBMAS</code></strong> → Execute → Continue.</div>
            <div className="step"><strong>Check the outbound IDoc (800):</strong> <span className="tcode">WE02</span> → <strong>direction <code>1</code> (outbound — 800 is the sender system)</strong> → Execute → the IDoc is a <strong>success</strong>.</div>
            <div className="step"><strong>Check the inbound IDoc (810):</strong> <span className="tcode">WE02</span> → <strong>direction <code>2</code> (inbound)</strong> → Execute → in the first run there is an <strong>error (status 51)</strong>.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio gives "Select 0001. Mention US…"
            for the XD01 header; the notes record the clear values (account
            group <code>0001</code>, sales area <code>P900</code>/<code>P9</code>/<code>P9</code>).
            The last success message is also spoken as "company code
            <code>P100</code>", whereas this practice uses <code>P900</code>.
          </p>
        </div>

        {/* <!-- Section 3: Error 51 and BD87 --> */}
        <div className="card red">
          <h2><span className="badge">🛠️</span> Fixing Inbound Status 51 and Reprocessing (BD87)</h2>
          <div className="callout red">
            💡 <strong>Status 51</strong> = inbound failure (application
            document not posted). To see why: double-click the <code>51</code>
            status line in <span className="tcode">WE02</span> and read the error —
            here it points to the <strong>inbound partner profile / process
              code</strong>.
          </div>
          <div className="stepper">
            <div className="step"><strong>Fix:</strong> in 810, <span className="tcode">WE20</span> → partner type <code>LS</code> → <code>PSD800</code> → Inbound Parameters → double-click <code>DEBMAS</code> → change the process code to <strong><code>DEBM</code></strong> → Save. This is the last step of the customer configuration.</div>
            <div className="step"><strong>Find the IDoc number:</strong> <span className="tcode">WE02</span>, direction <code>2</code>, Execute → IDoc <strong><code>215001</code></strong>.</div>
            <div className="step"><strong>Reprocess:</strong> <span className="tcode">BD87</span> → IDoc number <code>215001</code> → Execute → expand the tree → select the <strong>last line</strong> → click <strong>Process</strong>.</div>
            <div className="step"><strong>Verify:</strong> <span className="tcode">WE02</span> → direction <code>2</code> → Execute: the IDoc now shows <strong>status 53 — success</strong> with the message that customer <code>100695</code> has been created.</div>
            <div className="step"><strong>Check the customer in 810:</strong> <span className="tcode">XD02</span> → <code>100695</code> → company code data and sales area data are present.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Practice rule:</strong> if there is any error, <strong>solve
              the error first, then reprocess the same IDoc with
              <span className="tcode">BD87</span></strong> — you do not have to send
            the customer again.
          </div>
        </div>

        {/* <!-- Section 4: Material master config --> */}
        <div className="card purple">
          <h2><span className="badge">7</span> ALE Configuration for the Material Master (MATMAS)</h2>
          <div className="callout purple">
            💡 The logical systems, client assignment, RFC connections and
            ports from Lecture 127 are <strong>reused</strong>. Only the
            <strong>distribution model</strong> and the <strong>partner
              profiles</strong> are needed for the new message type
            <code>MATMAS</code>.
          </div>
          <h3>Step 5 — Maintain Distribution Model (BD64, Functional)</h3>
          <div className="stepper">
            <div className="step"><strong>Client 800:</strong> <span className="tcode">BD64</span> → change mode → select <strong>Model Views</strong> → <strong>Create Model View</strong> → short text for the material model; <strong>technical name must be unique</strong> (your user ID plus <code>MA</code>, e.g. "P mat") → Continue → Save.</div>
            <div className="step">Select the model → <strong>Add Message Type</strong> → sender <code>PSD800</code>, receiver <code>PSD810</code>, message type <strong><code>MATMAS</code></strong> → Continue → Save.</div>
            <div className="step">Select the model → <strong>Environment → Generate Partner Profile</strong> → Execute (no error) → go back twice.</div>
            <div className="step">Select the model → <strong>Edit → Model View → Distribute</strong> → Continue — "model view has been created", no error.</div>
            <div className="step"><strong>Client 810:</strong> nothing to do — <span className="tcode">BD64</span> → just check that the model (<code>P mat</code>) appears here.</div>
          </div>
          <h3>Step 6 — Check / Define Partner Profile (WE20, Functional)</h3>
          <div className="stepper">
            <div className="step"><strong>Client 800 (check):</strong> <span className="tcode">WE20</span> → partner type <code>LS</code> → <code>PSD810</code> → outbound entry <code>MATMAS</code> is there (basic type <code>MATMAS05</code>) → no change needed.</div>
            <div className="step"><strong>Client 810 (maintain):</strong> <span className="tcode">WE20</span> → partner type <code>LS</code> → <code>PSD800</code> (already exists from the customer step) → scroll down → <strong>Insert</strong> an inbound parameter → message type <strong><code>MATMAS</code></strong>, <strong>process code <code>MATM</code></strong> → Enter → Save.</div>
          </div>
        </div>

        {/* <!-- Section 5: Material practice --> */}
        <div className="card gold">
          <h2><span className="badge">🧪</span> Practice — Transfer a Material from 800 to 810</h2>
          <div className="stepper">
            <div className="step"><strong>Create the material in 800:</strong> <span className="tcode">MM01</span> → "P ALE IDoc mat" on plant / sales org <code>P900</code>, division <code>P9</code> → <strong>base unit <code>CAR</code></strong> (<code>BT</code> does not exist in 810) → <strong>material group <code>001</code></strong> (exists in 810) → Sales org 1: <code>P900</code>, tax classification <code>1</code> → Sales org 2: account assignment group <code>03</code> → availability check <code>02</code> → transportation group and loading group <code>0001</code> → MRP 1: MRP type <code>PD</code> → Accounting 1: valuation class <code>7920</code>, price <code>1000</code> → Save.</div>
            <div className="step"><strong>Send the material (800):</strong> <span className="tcode">BD10</span> → the material → message type <strong><code>MATMAS</code></strong> → Execute → Continue.</div>
            <div className="step"><strong>Outbound check (800):</strong> <span className="tcode">WE02</span> → direction <code>1</code> → Execute → <strong>success</strong>.</div>
            <div className="step"><strong>Inbound check (810):</strong> <span className="tcode">WE02</span> → direction <code>2</code> → Execute → <strong>failed (status 51)</strong>.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "remember <code>CR</code>"
            for the unit; the unit used in this practice (and in Lecture 126)
            is <code>CAR</code>.
          </p>
        </div>

        {/* <!-- Section 6: Material error --> */}
        <div className="card indigo">
          <h2><span className="badge">🛠️</span> Fixing the Material IDoc Error (OMS2) and Reprocessing</h2>
          <div className="stepper">
            <div className="step"><strong>Find the cause:</strong> in <span className="tcode">WE02</span> (810) double-click status <code>51</code> → click <strong>Application Log</strong> → scroll down to read the error.</div>
            <div className="step"><strong>Fix in 810:</strong> <span className="tcode">OMS2</span> → open the <strong>quantity / value updating</strong> node → select the plant <code>P900</code> with the material's material type → check <strong>Quantity updating</strong> and <strong>Value updating</strong> → Save (the same fix taught in Lecture 122 for "material not subject to inventory management").</div>
            <div className="step"><strong>Reprocess:</strong> <span className="tcode">WE02</span>, direction <code>2</code> → IDoc <strong><code>215002</code></strong> → <span className="tcode">BD87</span> → <code>215002</code> → Execute → scroll down → select the line → <strong>Process</strong> → success.</div>
            <div className="step"><strong>Verify:</strong> <span className="tcode">WE02</span>, direction <code>2</code> → success; double-click → <strong>Status Records</strong> → success (<code>53</code>). Then <span className="tcode">MM02</span> in 810: the material is there.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the exact application-log message is not
            read out in the audio, and the OMS2 line is spoken as "US P900";
            the fix is recorded as plant <code>P900</code> with the material's
            material type — matching the Lecture 122 OMS2 solution.
          </p>
        </div>

        {/* <!-- Section 7: Overall flow --> */}
        <div className="card cyan">
          <h2><span className="badge">📋</span> ALE Run Checklist (Customer or Material)</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Step</th>
                <th>T-Code</th>
                <th>Side</th>
                <th>Who</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Define logical system</td><td><span className="tcode">SALE</span></td><td>800 and 810</td><td>Basis</td></tr>
              <tr><td>2</td><td>Assign logical system to client</td><td><span className="tcode">SALE</span></td><td>800 and 810</td><td>Basis</td></tr>
              <tr><td>3</td><td>Maintain RFC connection</td><td><span className="tcode">SM59</span></td><td>800 and 810</td><td>Basis</td></tr>
              <tr><td>4</td><td>Define port</td><td><span className="tcode">WE21</span></td><td>800 and 810</td><td>Basis</td></tr>
              <tr><td>5</td><td>Maintain distribution model (message type)</td><td><span className="tcode">BD64</span></td><td>800 (create, partner profile, distribute); 810 (check)</td><td>Functional</td></tr>
              <tr><td>6</td><td>Check / define partner profile (inbound process code)</td><td><span className="tcode">WE20</span></td><td>800 (check); 810 (maintain)</td><td>Functional</td></tr>
              <tr><td>Practice 1</td><td>Create the master data</td><td><span className="tcode">XD01</span> / <span className="tcode">MM01</span></td><td>800</td><td>—</td></tr>
              <tr><td>Practice 2</td><td>Send it</td><td><span className="tcode">BD12</span> / <span className="tcode">BD10</span></td><td>800</td><td>—</td></tr>
              <tr><td>Practice 3</td><td>Outbound IDoc (direction 1)</td><td><span className="tcode">WE02</span></td><td>800</td><td>—</td></tr>
              <tr><td>Practice 4</td><td>Inbound IDoc (direction 2); on error fix and reprocess</td><td><span className="tcode">WE02</span> / <span className="tcode">BD87</span></td><td>810</td><td>—</td></tr>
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
              <tr><td>Which T-code is used to check or define the partner profile, and who is responsible?</td><td>WE20; the functional consultant</td></tr>
              <tr><td>What do you do in WE20 on the sender (800) side and on the receiver (810) side?</td><td>Sender: just check the outbound entry under partner type LS → receiver logical system (generated by BD64); receiver: create partner type LS for the sender logical system and add the inbound parameter with message type and process code</td></tr>
              <tr><td>Message type, basic type and inbound process code for the customer master?</td><td>DEBMAS, DEBMAS07, process code DEBM</td></tr>
              <tr><td>Message type, basic type and inbound process code for the material master?</td><td>MATMAS, MATMAS05, process code MATM</td></tr>
              <tr><td>How do you send a customer / a material from the sender system?</td><td>BD12 (customer, output type DEBMAS) / BD10 (material, message type MATMAS)</td></tr>
              <tr><td>What does direction 1 and direction 2 mean in WE02?</td><td>1 = outbound (sender system); 2 = inbound (receiver system)</td></tr>
              <tr><td>The IDoc is successful in 800 but fails in 810 with status 51 — what do you do?</td><td>Open the status 51 line (and the application log), find the cause (for example a wrong inbound process code or OMS2 quantity / value updating), correct it, then reprocess the same IDoc with BD87</td></tr>
              <tr><td>Which status shows the inbound IDoc succeeded?</td><td>53</td></tr>
              <tr><td>How do you reprocess an IDoc?</td><td>BD87 → IDoc number → Execute → expand → select the last line → Process</td></tr>
              <tr><td>What was the cause of the customer IDoc error in the demo?</td><td>The wrong inbound process code (ORD) in the 810 partner profile — corrected to DEBM</td></tr>
              <tr><td>What was the cause of the material IDoc error in the demo?</td><td>Quantity / value updating not active in 810 for the plant and material type — set in OMS2, then BD87</td></tr>
              <tr><td>Why must the master data fields exist in the receiving client?</td><td>The values sent (transportation zone, tax determination MWST, unit CAR, material group 001) must exist in 810 or the inbound posting fails</td></tr>
              <tr><td>Which ALE scenarios are still to come?</td><td>PO to SO (ORDERS) — next class</td></tr>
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
              <tr><td><span className="tcode">WE20</span></td><td>Partner profiles — check outbound (800) and define inbound parameters with process code (810)</td></tr>
              <tr><td><span className="tcode">BD64</span></td><td>Distribution model — model view, add message type <code>MATMAS</code>, generate partner profile, distribute</td></tr>
              <tr><td><span className="tcode">XD01</span> / <span className="tcode">XD02</span></td><td>Create the customer in 800 / check the transferred customer in 810</td></tr>
              <tr><td><span className="tcode">OVK1</span></td><td>Tax determination — country <code>IN</code>, sequence <code>1</code>, <code>MWST</code> so the customer's tax data matches 810</td></tr>
              <tr><td><span className="tcode">BD12</span></td><td>Send customers (output type <code>DEBMAS</code>)</td></tr>
              <tr><td><span className="tcode">MM01</span> / <span className="tcode">MM02</span></td><td>Create the material in 800 / check the transferred material in 810</td></tr>
              <tr><td><span className="tcode">BD10</span></td><td>Send materials (message type <code>MATMAS</code>)</td></tr>
              <tr><td><span className="tcode">WE02</span></td><td>Display IDocs — direction 1 outbound, direction 2 inbound; status records and application log</td></tr>
              <tr><td><span className="tcode">BD87</span></td><td>Reprocess an IDoc (e.g. <code>215001</code>, <code>215002</code>) after correcting the error</td></tr>
              <tr><td><span className="tcode">OMS2</span></td><td>Material type quantity / value updating for plant <code>P900</code> in 810</td></tr>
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
              <tr><td>Partner profile — customer</td><td>800: LS → <code>PSD810</code> → outbound <code>DEBMAS</code> (<code>DEBMAS07</code>); 810: LS → <code>PSD800</code> → inbound <code>DEBMAS</code>, process code <code>DEBM</code></td></tr>
              <tr><td>Partner profile — material</td><td>800: LS → <code>PSD810</code> → outbound <code>MATMAS</code> (<code>MATMAS05</code>); 810: LS → <code>PSD800</code> → inbound <code>MATMAS</code>, process code <code>MATM</code></td></tr>
              <tr><td>Distribution model — material</td><td>Unique technical name (user ID + <code>MA</code>); sender <code>PSD800</code>, receiver <code>PSD810</code>, message type <code>MATMAS</code>; generate partner profile; distribute</td></tr>
              <tr><td>Customer demo</td><td>Customer <code>100695</code>; <code>BD12</code> with <code>DEBMAS</code>; first inbound run status 51 (wrong process code); IDoc <code>215001</code>; reprocessed to status 53</td></tr>
              <tr><td>Customer prerequisites</td><td>Transportation zone existing in 810; <code>OVK1</code> country <code>IN</code>, sequence <code>1</code>, <code>MWST</code>; shipping condition <code>01</code>, plant <code>P900</code></td></tr>
              <tr><td>Material demo</td><td>Base unit <code>CAR</code>; material group <code>001</code>; division <code>P9</code>; account assignment group <code>03</code>; availability check <code>02</code>; loading / transportation group <code>0001</code>; MRP type <code>PD</code>; valuation class <code>7920</code>; price 1000; <code>BD10</code> with <code>MATMAS</code></td></tr>
              <tr><td>Material error and fix</td><td>Inbound status 51 → OMS2 quantity / value updating in 810 for plant <code>P900</code>; IDoc <code>215002</code> reprocessed with BD87 to success</td></tr>
              <tr><td>WE02 direction</td><td><code>1</code> outbound (sender); <code>2</code> inbound (receiver)</td></tr>
              <tr><td>Status numbers</td><td>Outbound success <code>03</code>; inbound failure <code>51</code>, success <code>53</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The lecture completed the ALE configuration and ran it end to end.
            For the <strong>customer master</strong>, the partner profile
            (<span className="tcode">WE20</span>) was checked in client 800
            (outbound <code>DEBMAS</code>, basic type <code>DEBMAS07</code>)
            and defined in client 810 (partner type LS <code>PSD800</code>,
            inbound <code>DEBMAS</code>). A customer <code>100695</code> was
            created in 800 (with the transportation zone and tax settings
            aligned to 810) and sent with <span className="tcode">BD12</span>; the
            outbound IDoc was successful (<span className="tcode">WE02</span>,
            direction 1), but the inbound IDoc in 810 failed with status 51
            because the process code had been entered as <code>ORD</code>
            instead of <code>DEBM</code>; after correcting it, IDoc
            <code>215001</code> was reprocessed in <span className="tcode">BD87</span>
            and reached status 53, and the customer appeared in 810. For the
            <strong>material master</strong>, only a new distribution model
            (<span className="tcode">BD64</span>, message type <code>MATMAS</code>)
            and the partner profiles (outbound <code>MATMAS05</code> in 800,
            inbound process code <code>MATM</code> in 810) were needed; a
            material created in 800 (base unit <code>CAR</code>, material
            group <code>001</code>) was sent with <span className="tcode">BD10</span>,
            failed inbound with status 51 until quantity and value updating
            was activated in <span className="tcode">OMS2</span> for the plant in
            810, and IDoc <code>215002</code> was then reprocessed to success.
            The rule for every ALE run: fix the error, then reprocess the same
            IDoc with <span className="tcode">BD87</span>. The PO-to-SO (<code>ORDERS</code>)
            configuration continues next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Outbound is checked in the sender, inbound in the receiver</strong> — WE02 direction 1 in 800, direction 2 in 810</li>
            <li><strong>The inbound process code decides how the IDoc is posted</strong> — <code>DEBM</code> for customers, <code>MATM</code> for materials; a wrong one gives status 51</li>
            <li><strong>Status 51 → find cause → fix → BD87</strong> — no need to resend the master data</li>
            <li><strong>The receiving client must already have the referenced values</strong> — transportation zone, tax determination, unit of measure, material group, and OMS2 updating</li>
            <li><strong>A second message type only needs a new distribution model and partner profile</strong> — logical systems, RFC and ports are reused</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> ALE configuration for PO to SO
            (<code>ORDERS</code>).
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 129 Notes — ALE IDocs: Customer Master &amp; Material Master End-to-End 🎓
      </p>
    </div>
  );
};

export default Freegoods129;
