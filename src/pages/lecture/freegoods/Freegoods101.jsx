const Freegoods101 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-cyan">
        <h1>
          🖨️ Lecture 101 — Backorder Processing, Rescheduling &amp; Output
          Determination Begins
        </h1>
        <p>
          SAP SD | Availability Check completed with Backorder Processing
          (V_RA / CO06) and Rescheduling (V_V2), then a new concept: Output
          Determination — building the order confirmation output PA00 with the
          condition technique
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 100 finished the configuration for backorder processing
            (checking rule <code>BO</code> at the plants and the
            <code>P2 / BO</code> Scope of Check entry). Today shows the
            <strong>process</strong> in the system — Backorder Processing and
            Rescheduling — which closes Availability Check, and then opens
            <strong>Output Determination</strong>.
          </div>
        </div>

        {/* <!-- Section 1: Backorder Processing concept --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Backorder Processing — Concept</h2>
          <div className="callout teal">
            💡 <strong>Backorder Processing:</strong> whenever a <strong>high
              delivery priority customer</strong> places an order and stock is
            not available, we go back to the open orders of <strong>low
              delivery priority customers</strong>, cancel their confirmations,
            and assign that stock to the high priority customer's order.
          </div>
          <div className="callout blue">
            🔗 <strong>Where is delivery priority maintained?</strong> In the
            <strong>Customer Master → Shipping tab</strong>
            (<code>01</code> = high priority, <code>03</code> = low priority).
            If it is blank, maintain it.
          </div>
          <h3>Worked Example — Material PAVL9, Stock 100</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Order (in sequence)</th>
                <th>Customer</th>
                <th>Delivery Priority</th>
                <th>Quantity</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><code>100553</code></td><td>03 (low)</td><td>60</td><td>Confirmed — available becomes 40</td></tr>
              <tr><td>2</td><td><code>100554</code></td><td>03 (low)</td><td>40</td><td>Confirmed — available becomes 0</td></tr>
              <tr><td>3</td><td><code>100640</code></td><td>01 (high)</td><td>40</td><td>Not confirmed now — confirmed on a future date by RLT</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ The problem: the high priority customer waits for a future date
            while low priority customers already hold the stock. Backorder
            processing fixes exactly this.
          </div>
        </div>

        {/* <!-- Section 2: Backorder system steps --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Backorder Processing — System Steps</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> / <span className="tcode">MB1C</span> / <span className="tcode">VK11</span> — create <code>PAVL9</code>, post stock <code>100</code>, maintain the price (PR00).</div>
            <div className="step">Customer Master → <strong>Shipping</strong> tab: customers <code>100553</code> and <code>100554</code> keep priority <code>03</code>; change <code>100640</code> to <code>01</code> (high) → Save.</div>
            <div className="step"><span className="tcode">VA01</span> — create the three orders: 60 (<code>100553</code>), 40 (<code>100554</code>), 40 (<code>100640</code>). Check Schedule Lines on the third: it is confirmed only on a future date.</div>
            <div className="step">
              <span className="tcode">V_RA</span> (or <span className="tcode">CO06</span>; path
              <code>SAP Easy Access → Logistics → Sales and Distribution → Sales → Backorders → Backorder Processing</code>)
              → material <code>PAVL9</code>, plant <code>P100</code> (sales area can be removed) → Execute. The three orders are listed.
            </div>
            <div className="step">Select the order(s) whose confirmation you want to cancel and the order you want to confirm → click <strong>Backorders</strong>. An order with two schedule lines appears twice; the unconfirmed order appears only once.</div>
            <div className="step">Double-click the <strong>low priority order</strong> (the line that has the confirmed quantity) → <strong>remove the committed quantity</strong> → click the <strong>Copy</strong> symbol.</div>
            <div className="step">Double-click the <strong>high priority order</strong> → enter the <strong>committed quantity 40</strong> → Enter → <strong>Copy</strong>.</div>
            <div className="step"><strong>Save.</strong></div>
            <div className="step">Verify in <span className="tcode">VA02</span>/<span className="tcode">VA03</span>: the high priority order, earlier confirmed on a future date, is now confirmed <strong>today</strong>; the low priority order's confirmed quantity is cancelled.</div>
          </div>
        </div>

        {/* <!-- Section 3: Rescheduling --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Rescheduling — Automatic Backorder Processing</h2>
          <div className="callout purple">
            💡 <strong>Rescheduling</strong> is the <strong>automatic process of
              doing backorders</strong> — the system itself decides which
            confirmations to take away and where to give them, based on
            delivery priority. T-code: <span className="tcode">V_V2</span>.
          </div>
          <div className="stepper">
            <div className="step">Repeat the same setup with a new material <code>PAVL10</code> (stock 100, price maintained): orders of 60 (<code>100553</code>) and 40 (<code>100554</code>) are confirmed; the order of 40 for high priority customer <code>100640</code> is confirmed only on a future date (the 28th).</div>
            <div className="step"><span className="tcode">V_V2</span> → material, plant → <strong>uncheck Simulation</strong> → Execute. Documents are processed in <strong>delivery priority sequence</strong> (highest priority first).</div>
            <div className="step">Warning message → Enter → <em>"All documents selected will be changed. Continue?"</em> → <strong>Yes</strong>.</div>
            <div className="step">The result list shows <strong>old date vs. new date</strong> per order: the high priority customer's order moves from the <strong>28th to the 14th</strong> (immediate); the low priority customer <code>100554</code>'s order moves from the <strong>14th to the 28th</strong>.</div>
            <div className="step">Verify in <span className="tcode">VA03</span> → Schedule Lines of both orders.</div>
          </div>
          <div className="callout gold">
            🔗 <strong>Class Q&amp;A — how is this done in real time?</strong>
            Rescheduling is normally run as a <strong>background (batch)
              job</strong>; users do not run it manually for each material.
          </div>
        </div>

        {/* <!-- Section 4: Comparison --> */}
        <div className="card brown">
          <h2><span className="badge">📌</span> Key Nuance — Backorder Processing vs. Rescheduling</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Aspect</th>
                <th>Backorder Processing</th>
                <th>Rescheduling</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>T-code</td><td>V_RA / CO06</td><td>V_V2</td></tr>
              <tr><td>Who decides which order gets stock?</td><td>The user — selects orders to cancel and to confirm</td><td>The system — by delivery priority</td></tr>
              <tr><td>Steps by the user</td><td>Select, remove committed quantity, enter committed quantity, copy, save</td><td>Material, plant, uncheck Simulation, execute</td></tr>
              <tr><td>Typical use</td><td>Manual intervention for specific orders</td><td>Automatic, often scheduled as a background job</td></tr>
              <tr><td>Blocked by Fixed Date and Quantity?</td><td>Yes — such orders are not available</td><td>Yes — such orders are not rescheduled</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 5: Output Determination concept --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Output Determination — Concept</h2>
          <div className="callout red">
            💡 <strong>Output Determination</strong> is the process of
            determining the <strong>output</strong> in the
            <strong>sales document, delivery and invoice</strong>.
          </div>
          <div className="callout blue">
            🔗 <strong>Output</strong> means the <strong>outcome of the
              document</strong> — a printout, e-mail, fax, etc. Like pricing, it
            is based on the <strong>condition technique</strong>.
          </div>
          <p className="note-text">
            📌 We start with <strong>output determination for the sales order
              confirmation</strong>; delivery output (delivery challan) and
            invoice output follow next class.
          </p>
          <div className="flow">
            <div className="flow-step">Condition Table</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-teal">Access Sequence</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">Output Type</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">Output Determination Procedure</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-gold">Assign to Order Type</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-teal">Condition Records (VV11)</div>
          </div>
        </div>

        {/* <!-- Section 6: Config steps --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> Output Determination for Order Confirmation — Configuration</h2>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Output Control</span><span className="sep">→</span>
            <span className="node">Output Determination</span><span className="sep">→</span>
            <span className="node">Output Determination Using the Condition Technique</span><span className="sep">→</span>
            <span className="node">Maintain Output Determination for Sales Documents</span>
          </div>
          <h3>Step 1 — Maintain Condition Table</h3>
          <div className="stepper">
            <div className="step">Maintain Condition Tables → <strong>Maintain Output Condition Table for Sales Documents</strong> → change mode → Condition → <strong>Create</strong>.</div>
            <div className="step">Combination: <strong>Sales Organization + Sales Document Type</strong> → Generate (Yes) → package → Save. The system generates a table number (<code>529</code> in class).</div>
          </div>
          <h3>Step 2 — Maintain Access Sequence</h3>
          <div className="stepper">
            <div className="step">Standard access sequences: <code>0001</code>, <code>0002</code>, <code>0003</code>, <code>0004</code>. Create our own: New Entries → <code>P001</code>, "Order Output".</div>
            <div className="step">Select it → <strong>Accesses</strong> → New Entries → sequence <code>10</code>, table <code>529</code>, check <strong>Exclusive</strong> → Enter. Select the access → <strong>Fields</strong> → Save.</div>
          </div>
          <h3>Step 3 — Maintain Output Types</h3>
          <div className="callout gold">
            📖 Standard output type for order confirmation: <code>BA00</code>. Ours: <code>PA00</code>.
          </div>
          <div className="stepper">
            <div className="step">Change mode → New Entries → <code>PA00</code>, "Order Confirmation" → access sequence <code>P001</code> → check <strong>Access to Conditions</strong> (explained next class).</div>
            <div className="step"><strong>Default Values:</strong> dispatch time <code>4</code> (send immediately), transmission medium <code>1</code> (Printout), partner function <code>SP</code> (Sold-to Party).</div>
            <div className="step"><strong>Processing Routines:</strong> New Entries → medium <code>1</code> (Printout), program <code>RVADOR01</code>, form routine <code>ENTRY</code>, form <code>RVORDER01</code>.</div>
            <div className="step"><strong>Partner Functions:</strong> New Entries → medium <code>1</code> (Printout), partner function <code>SP</code> → Save.</div>
          </div>
          <h3>Step 4 — Maintain Output Determination Procedure</h3>
          <div className="stepper">
            <div className="step">Standard procedure for order output: <code>V10000</code>. Ours: New Entries → <code>P10000</code>, "Order Output Procedure".</div>
            <div className="step">Select it → <strong>Control Data</strong> → New Entries → step <code>10</code>, condition type <code>PA00</code> → Save.</div>
          </div>
          <h3>Step 5 — Assign Output Determination Procedure</h3>
          <div className="stepper">
            <div className="step"><strong>Allocate Sales Document Header</strong> → your order type (<code>POR</code>) → output determination procedure <code>P10000</code>, output type <code>PA00</code> → Save.</div>
          </div>
          <h3>Step 6 — Maintain Output Condition Records</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VV11</span> → output type <code>PA00</code> → Enter → your Sales Organization and Sales Document Type → Enter → language <code>EN</code> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 7: Test and troubleshoot --> */}
        <div className="card green">
          <h2><span className="badge">6</span> Testing the Output &amp; Troubleshooting</h2>
          <div className="stepper">
            <div className="step">Create an order and click <strong>Print Preview</strong> → the system says <em>"No output has been selected."</em></div>
            <div className="step">Investigate: <strong>Extras → Output → Header → Edit</strong> shows the output is not determined. Use <strong>Determination Analysis</strong> for <code>PA00</code> to see why.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Cause:</strong> the output condition record was missing
            the <strong>language</strong> and the <strong>output device</strong>.
            Without an output device the system does not determine the output.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">VV12</span> (change mode) → record → language <code>EN</code> → select the record → <strong>Communication</strong> → output device <code>LP01</code> → Save.</div>
            <div className="step">Create the order again → <strong>Extras → Output → Header → Edit</strong> now shows output type <code>PA00</code>; the item/print preview shows a sample output.</div>
            <div className="step">If processing is slow, wait and check again: <strong>Sales Document → Issue Output To</strong> lists <code>PA00</code>, where you can print or see the print preview.</div>
          </div>
          <p className="note-text">
            📌 In Lecture 100 the output assignment was temporarily removed from
            the order type to speed up order saving in the practice system —
            this lecture configures it properly again.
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
              <tr><td>What is Backorder Processing?</td><td>When a high delivery priority customer orders and stock is not available, the system goes back to open orders of low priority customers, cancels their confirmations, and assigns the quantity to the high priority customer's order</td></tr>
              <tr><td>Where is delivery priority maintained?</td><td>Customer Master, Shipping tab — 01 is high, 03 is low</td></tr>
              <tr><td>What are the T-codes for Backorder Processing?</td><td>V_RA, or CO06 (SAP Easy Access → Logistics → Sales and Distribution → Sales → Backorders → Backorder Processing)</td></tr>
              <tr><td>What do you do inside V_RA to move stock to the high priority order?</td><td>Remove the committed quantity on the low priority order and copy; enter the committed quantity on the high priority order and copy; then save</td></tr>
              <tr><td>Why does an order appear twice in the backorder list?</td><td>It has two schedule lines (a confirmed one and a future-dated one); an unconfirmed order appears once</td></tr>
              <tr><td>What is Rescheduling and its T-code?</td><td>The automatic process of doing backorders; T-code V_V2 — enter material and plant, uncheck Simulation, execute</td></tr>
              <tr><td>How is Rescheduling run in real time?</td><td>As a background (batch) job</td></tr>
              <tr><td>What is output, and what is Output Determination?</td><td>Output is the outcome of a document (printout, e-mail, fax); Output Determination determines the output in the sales document, delivery and invoice, using the condition technique</td></tr>
              <tr><td>Which condition table combination is used for order confirmation?</td><td>Sales Organization + Sales Document Type</td></tr>
              <tr><td>What are the standard output type and procedure for order confirmation?</td><td>Output type BA00; output determination procedure V10000</td></tr>
              <tr><td>Which processing routine settings drive the order confirmation printout?</td><td>Medium 1 (Printout), program RVADOR01, form routine ENTRY, form RVORDER01</td></tr>
              <tr><td>Which T-code maintains output condition records for sales documents?</td><td>VV11 (create) and VV12 (change)</td></tr>
              <tr><td>Output is not determined even though configuration exists — what is a likely cause?</td><td>The condition record lacks language or the output device (Communication); add them in VV12, e.g. language EN and output device LP01</td></tr>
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
                <th>T-Code / Path</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">V_RA</span> / <span className="tcode">CO06</span></td><td>Backorder Processing</td></tr>
              <tr><td><span className="tcode">V_V2</span></td><td>Rescheduling (automatic backorders)</td></tr>
              <tr><td><span className="tcode">MB1C</span></td><td>Post the opening stock of the test materials</td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Maintain the price (PR00)</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the test orders</td></tr>
              <tr><td><span className="tcode">VA02</span> / <span className="tcode">VA03</span></td><td>Change / display orders to verify schedule lines after backorder processing</td></tr>
              <tr><td><span className="tcode">VV11</span> / <span className="tcode">VV12</span></td><td>Create / change output condition records for sales documents</td></tr>
              <tr><td>SPRO → Sales and Distribution → Basic Functions → Output Control → Output Determination</td><td>Condition table, access sequence, output type, procedure and assignment</td></tr>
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
              <tr><td>Delivery priority</td><td>Customer Master, Shipping tab: 01 high, 03 low</td></tr>
              <tr><td>Backorder example (PAVL9)</td><td>Stock 100; orders 60 and 40 (low priority) confirmed; 40 for high priority customer 100640 moved to the immediate date by V_RA</td></tr>
              <tr><td>Rescheduling example (PAVL10)</td><td>V_V2, Simulation unchecked; high priority order 28th → 14th, low priority order 14th → 28th</td></tr>
              <tr><td>Output condition table</td><td>Sales Organization + Sales Document Type (number generated by the system, 529 in class)</td></tr>
              <tr><td>Access sequence</td><td>Standard 0001–0004; ours P001 "Order Output", step 10, table 529, Exclusive checked</td></tr>
              <tr><td>Output type</td><td>Standard BA00; ours PA00 "Order Confirmation", access sequence P001, Access to Conditions checked</td></tr>
              <tr><td>Output type default values</td><td>Dispatch time 4, transmission medium 1 (Printout), partner function SP</td></tr>
              <tr><td>Processing routine</td><td>Medium 1, program RVADOR01, form routine ENTRY, form RVORDER01</td></tr>
              <tr><td>Output determination procedure</td><td>Standard V10000; ours P10000, control data step 10 with PA00</td></tr>
              <tr><td>Assignment</td><td>Allocate Sales Document Header: order type POR → procedure P10000, output type PA00</td></tr>
              <tr><td>Condition record (VV11)</td><td>Output type PA00, sales organization + sales document type, language EN, output device LP01 (Communication)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture closed Availability Check with two processes.
            <strong>Backorder Processing</strong> (V_RA or CO06) lets the user
            cancel the confirmation on low delivery priority orders and assign
            the stock to a high priority customer's order, shown with PAVL9
            (stock 100; orders 60, 40, and a high priority 40).
            <strong>Rescheduling</strong> (V_V2) does the same automatically by
            delivery priority — run with Simulation unchecked, usually as a
            background job. The lecture then started
            <strong>Output Determination</strong>: output is the outcome of a
            document (printout, e-mail, fax), determined with the condition
            technique in sales documents, deliveries and invoices. For the
            order confirmation, the class built a condition table (Sales
            Organization + Sales Document Type), access sequence P001, output
            type PA00 (dispatch time 4, medium Printout, partner function SP,
            program RVADOR01, form RVORDER01), procedure P10000, assigned it to
            order type POR, and created the condition record in VV11. The first
            test found no output because the record lacked the language and
            output device; adding EN and LP01 in VV12 fixed it. Delivery and
            invoice output come next, followed by the controls inside the
            output type.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Backorder = manual, Rescheduling = automatic</strong>; both depend on delivery priority from the Customer Master</li>
            <li><strong>Fixed Date and Quantity</strong> orders are excluded from both processes</li>
            <li><strong>Output follows the condition technique</strong>: table → access sequence → output type → procedure → assignment → condition record</li>
            <li><strong>An output device is mandatory</strong> in the condition record — without it, nothing is determined</li>
            <li>Use <strong>Extras → Output → Header → Edit</strong> and <strong>Determination Analysis</strong> to troubleshoot missing output</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> output in the delivery (delivery challan) and in the invoice, then the fields and controls of the output type.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 101 Notes — Backorder Processing, Rescheduling &amp; Output Determination Begins 🎓
      </p>
    </div>
  );
};

export default Freegoods101;
