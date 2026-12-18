const Freegoods105 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-purple">
        <h1>
          🛡️ Lecture 105 — Configuration of Simple Credit Check
        </h1>
        <p>
          SAP SD | Credit control area and update group (FI), assigning the
          company code, Check Credit A/B/C on the order type, Subtotal A in
          pricing, Credit Active on the item category — then a live
          end-to-end example in FD32 with a ₹5,00,000 limit
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 104 explained credit management, credit exposure and the
            theory of simple vs. automatic credit check, with worked examples.
            Today configures the <strong>simple credit check</strong> in the
            system; automatic credit check configuration starts next class.
          </div>
          <div className="flow">
            <div className="flow-step">Define Credit Control Area (FI)</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-teal">Assign Company Code (FI)</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">Simple Credit Limit Check (SD)</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">Subtotal A in Pricing</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-gold">Credit Active on Item Category</div>
          </div>
        </div>

        {/* <!-- Section 1: Credit control area --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Step 1 — Define Credit Control Area</h2>
          <div className="callout teal">
            💡 A <strong>credit control area</strong> is an
            <strong>organizational unit that specifies a group of people
              responsible for credit activities</strong> — in other words, the
            <strong>credit department</strong>. The
            <strong>FI consultant</strong> is responsible for defining it.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Enterprise Structure</span><span className="sep">→</span>
            <span className="node">Definition</span><span className="sep">→</span>
            <span className="node">Financial Accounting</span><span className="sep">→</span>
            <span className="node">Define Credit Control Area</span>
          </div>
          <div className="stepper">
            <div className="step">New Entries → credit control area <code>P001</code> (name entered after defining — e.g. "Alchem credit control area"), currency <code>INR</code>, update group <code>000012</code>, fiscal year variant <code>V3</code>, credit limit <strong>5 lakhs</strong> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 2: Update group --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Update Group</h2>
          <div className="callout orange">
            💡 <strong>Update Group</strong> controls <strong>which documents
              are updated into credit management</strong>. There are three
            standard update groups.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Update Group</th>
                <th>Updates Into Credit Management</th>
                <th>When the System Uses It</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>000012</code></td>
                <td>Open order values, open delivery values, open invoice values, open item values</td>
                <td>The standard — maintained in the credit control area</td>
              </tr>
              <tr>
                <td><code>000015</code></td>
                <td>Open delivery values, open invoice values, open item values (<strong>no open order</strong>)</td>
                <td>When a <strong>delivery without order reference</strong> is created</td>
              </tr>
              <tr>
                <td><code>000018</code></td>
                <td>Open order values, open invoice values, open item values (<strong>no open delivery</strong>)</td>
                <td><strong>Third-party</strong> and <strong>service</strong> processes</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 You maintain <code>000012</code> in the credit control area; the
            system switches to <code>000015</code> or <code>000018</code> by
            itself in those special processes.
          </p>
        </div>

        {/* <!-- Section 3: Default data for new customers --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Default Data for Automatically Creating New Customers</h2>
          <div className="callout purple">
            💡 Here you maintain the <strong>credit limit for new
              customers</strong>. If a credit limit is maintained in the credit
            control area (here, 5 lakhs), then whenever a new customer is
            created, the system <strong>automatically creates the credit master
              (<span className="tcode">FD32</span>)</strong> for that customer and
            takes the credit limit <strong>from the credit control area</strong>.
          </div>
        </div>

        {/* <!-- Section 4: Assign company code --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Step 2 — Assign Company Code to Credit Control Area</h2>
          <div className="callout red">
            💡 This step is also the <strong>FI consultant's</strong>
            responsibility.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Enterprise Structure</span><span className="sep">→</span>
            <span className="node">Assignment</span><span className="sep">→</span>
            <span className="node">Financial Accounting</span><span className="sep">→</span>
            <span className="node">Assign Company Code to Credit Control Area</span>
          </div>
          <div className="stepper">
            <div className="step">Go to company code <code>P100</code> → enter credit control area <code>P001</code> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 5: Simple credit limit check --> */}
        <div className="card gold">
          <h2><span className="badge">5</span> Step 3 — Simple Credit Limit Check (SD)</h2>
          <div className="callout gold">
            💡 The <strong>SD consultant</strong> is responsible for this step.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Credit Management / Risk Management</span><span className="sep">→</span>
            <span className="node">Simple Credit Limit Check</span>
          </div>
          <div className="stepper">
            <div className="step">Go to your order type (<code>PPOR</code>) → in <strong>Check Credit</strong> enter <code>A</code>, <code>B</code> or <code>C</code> (D means automatic).</div>
            <div className="step"><strong>Remove the Credit Group</strong> — credit group is applicable only for automatic credit check → Save.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Check Credit</th>
                <th>Behaviour When Limit Is Exceeded</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>A</code></td><td>Run simple credit check and give a <strong>warning message</strong> (used in class)</td></tr>
              <tr><td><code>B</code></td><td>Run simple credit check and give an <strong>error message</strong></td></tr>
              <tr><td><code>C</code></td><td>Run simple credit check and <strong>assign a delivery block</strong> automatically on save</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 6: Subtotal A --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> Step 4 — Subtotal A in the Pricing Procedure</h2>
          <div className="stepper">
            <div className="step">Open your pricing procedure → select it → <strong>Control</strong> → go to the <strong>Net Value</strong> step → maintain <strong>Subtotal = <code>A</code></strong>.</div>
          </div>
          <div className="callout indigo">
            🔗 <strong>Subtotal A updates the sales document values into credit
              management</strong> — it is the <strong>link between pricing and
                credit management</strong>. Without it, the order value never
            reaches the credit check.
          </div>
        </div>

        {/* <!-- Section 7: Credit active --> */}
        <div className="card brown">
          <h2><span className="badge">7</span> Step 5 — Credit Active on the Item Category</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">VOV4</span> to confirm which item category is assigned (<code>PPOR</code> + <code>NORM</code> → <code>PTAN</code>).</div>
            <div className="step"><span className="tcode">VOV7</span> → item category <code>PTAN</code> → Details → cross-check that <strong>Credit Active</strong> is <strong>checked</strong> (covered in Lecture 53).</div>
          </div>
        </div>

        {/* <!-- Section 8: Test data --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> Preparing Clean Test Data</h2>
          <div className="callout cyan">
            💡 To verify <strong>exact</strong> values, the test must have no
            discounts, taxes, freight or surcharges — so every setting below
            is deliberately minimal.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>Setting</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>New customer (<span className="tcode">XD01</span>)</td><td>Account group <code>P001</code>; sales area <code>P100</code> / <code>P1</code> / <code>P1</code>; account assignment group <code>P1</code>; tax classification <code>0</code>; Incoterms <code>FOB</code> (no freight); payment terms maintained. Customer number <code>617601</code></td></tr>
              <tr><td>Material (<span className="tcode">MM01</span>)</td><td><code>PCREDIT</code></td></tr>
              <tr><td>Price (<span className="tcode">VK11</span>)</td><td>Condition <code>PPR0</code> (as dictated), sales org <code>P100</code>, material <code>PCREDIT</code>, ₹1,000 — base price only, no price list / price group</td></tr>
              <tr><td>Stock (<span className="tcode">MB1C</span>)</td><td>Movement type <code>561</code>, plant/storage location <code>P100</code> / <code>P103</code> (as dictated), material <code>PCREDIT</code></td></tr>
              <tr><td>Credit master (<span className="tcode">FD32</span>)</td><td>Created automatically with <strong>5 lakhs</strong> from the credit control area; open with customer + credit control area, select all views, go to the <strong>Status view</strong> (main view)</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 In the Status view you see credit limit, receivables, present
            sales value and credit exposure. For the split of sales value:
            <strong>Extras → Sales Value</strong> shows how much is open order,
            open delivery and open invoice.
          </p>
        </div>

        {/* <!-- Section 9: Live example --> */}
        <div className="card green">
          <h2><span className="badge">9</span> Live Worked Example — ₹5,00,000 Limit, ₹1,000 per Item</h2>
          <div className="callout green">
            📊 FD32 does not update instantly — after each step wait a short
            while (the update follows after output processing) and refresh.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Sales Value</th>
                <th>Receivables</th>
                <th>Credit Exposure</th>
                <th>Extras → Sales Value / Result</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Start (FD32 Status view)</td><td>0</td><td>0</td><td>0</td><td>Limit 5,00,000</td></tr>
              <tr><td>Order 1: 400 units (<span className="tcode">VA01</span>, net value 4,00,000)</td><td>4,00,000</td><td>0</td><td>4,00,000</td><td>Open order 4,00,000; saved without message</td></tr>
              <tr><td>Order 2: 300 units (3,00,000), <strong>not saved</strong></td><td>—</td><td>—</td><td>—</td><td><strong>No block, no message</strong>: 3,00,000 + receivables 0 ≤ 5,00,000</td></tr>
              <tr><td>Delivery for 250 units + PGI</td><td>4,00,000</td><td>0</td><td>4,00,000</td><td>Open order 1,50,000; open delivery 2,50,000</td></tr>
              <tr><td>Invoice (<span className="tcode">VF01</span>) — posting block on <code>PPF2</code> in <span className="tcode">VOFA</span>, no accounting yet</td><td>4,00,000</td><td>0</td><td>4,00,000</td><td>Open order 1,50,000; open invoice 2,50,000</td></tr>
              <tr><td>Accounting document generated (flag in VF02)</td><td>1,50,000</td><td>2,50,000</td><td>4,00,000</td><td>Open order 1,50,000; receivables 2,50,000</td></tr>
              <tr><td>New order: 300 units (3,00,000)</td><td colspan="3">3,00,000 + 2,50,000 receivables = 5,50,000 &gt; 5,00,000</td><td><strong>Blocked</strong>: "credit limit has been exceeded by 50 thousand"</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Key learning:</strong> simple credit check looks only at
            the <strong>present order value + receivables</strong>. The open
            order of 4,00,000 was ignored, which is why the second 3,00,000
            order was not blocked early; the block came only once
            receivables reached 2,50,000.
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
              <tr><td>What is a credit control area?</td><td>An organizational unit that specifies a group of people responsible for credit activities — the credit department. Defined by the FI consultant</td></tr>
              <tr><td>Which steps of simple credit check configuration belong to FI and which to SD?</td><td>FI: define credit control area and assign company code. SD: simple credit limit check on the document type, Subtotal A, credit active on the item category</td></tr>
              <tr><td>What does update group control, and what are the three values?</td><td>Which documents are updated into credit management: 000012 (open order, delivery, invoice, open item — standard), 000015 (no open order; delivery without order reference), 000018 (no open delivery; third-party and service)</td></tr>
              <tr><td>What happens if a credit limit is maintained in the credit control area?</td><td>For every new customer the system automatically creates the credit master (FD32) and takes the credit limit from the credit control area</td></tr>
              <tr><td>What do Check Credit values A, B, C and D mean?</td><td>A: simple check with warning; B: simple check with error; C: simple check with delivery block; D: automatic credit check</td></tr>
              <tr><td>Why must the credit group be removed for simple credit check?</td><td>Credit group is applicable only for automatic credit check</td></tr>
              <tr><td>What is Subtotal A in the pricing procedure?</td><td>The link between pricing and credit management — it updates the sales document value into credit management; maintained on the net value step</td></tr>
              <tr><td>Which item category control must be checked for the item to count in credit management?</td><td>Credit Active</td></tr>
              <tr><td>At which point does the value move from sales value to receivables?</td><td>Only after the invoice is created and the accounting document is generated</td></tr>
              <tr><td>In the example, why was the second 3-lakh order not blocked but the later one was?</td><td>Simple credit check considers present order + receivables only: 3,00,000 + 0 passes; after receivables of 2,50,000 the total 5,50,000 exceeds the 5,00,000 limit</td></tr>
              <tr><td>How do you see the split of sales value into open order, delivery and invoice?</td><td>FD32 → Status view → Extras → Sales Value</td></tr>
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
              <tr><td><span className="tcode">FD32</span></td><td>Credit master — credit limit, receivables, sales value, credit exposure (Status view; Extras → Sales Value)</td></tr>
              <tr><td><span className="tcode">VOV8</span> / SPRO simple credit limit check</td><td>Check Credit A/B/C on the order type</td></tr>
              <tr><td><span className="tcode">VOV4</span> / <span className="tcode">VOV7</span></td><td>Find the assigned item category and check Credit Active</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>Create the test customer</td></tr>
              <tr><td><span className="tcode">MM01</span> / <span className="tcode">VK11</span> / <span className="tcode">MB1C</span></td><td>Create material, maintain price, post stock (movement type 561)</td></tr>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VF01</span> / <span className="tcode">VF02</span></td><td>Create order, create invoice, post the invoice to accounting</td></tr>
              <tr><td><span className="tcode">VOFA</span></td><td>Billing type <code>PPF2</code> — posting block so accounting is not generated automatically</td></tr>
              <tr><td>SPRO → Enterprise Structure → Definition / Assignment → Financial Accounting</td><td>Define credit control area; assign company code to credit control area</td></tr>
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
              <tr><td>Credit control area</td><td>P001, currency INR, update group 000012, fiscal year variant V3, credit limit 5 lakhs</td></tr>
              <tr><td>Company code assignment</td><td>P100 → credit control area P001</td></tr>
              <tr><td>Update groups</td><td>000012 standard; 000015 delivery without order reference; 000018 third-party and service</td></tr>
              <tr><td>Order type setting</td><td>PPOR, Check Credit A (warning); credit group removed</td></tr>
              <tr><td>Pricing procedure</td><td>Net value step, Subtotal A</td></tr>
              <tr><td>Item category</td><td>PPOR + NORM → PTAN; Credit Active checked</td></tr>
              <tr><td>Test customer / material</td><td>Customer 617601 (tax class 0, FOB); material PCREDIT at ₹1,000, price condition PPR0</td></tr>
              <tr><td>Billing type</td><td>PPF2 with posting block checked</td></tr>
              <tr><td>Block message</td><td>"Credit limit has been exceeded by 50 thousand" for a 3,00,000 order with 2,50,000 receivables</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture configured the <strong>simple credit check</strong>.
            The FI consultant defines credit control area <code>P001</code>
            (INR, update group <code>000012</code>, fiscal year variant
            <code>V3</code>, 5-lakh credit limit that also seeds the credit
            master of every new customer) and assigns company code
            <code>P100</code> to it. The SD consultant then sets Check Credit
            <code>A</code> (warning; <code>B</code> error, <code>C</code>
            delivery block) on order type <code>PPOR</code> and removes the
            credit group, maintains <strong>Subtotal A</strong> on the net
            value step of the pricing procedure, and confirms
            <strong>Credit Active</strong> on item category <code>PTAN</code>.
            The three update groups (000012, 000015, 000018) decide which
            documents are updated. A live example with customer 617601 and
            material PCREDIT at ₹1,000 and a ₹5,00,000 limit showed the value
            moving from open order to open delivery to open invoice to
            receivables in FD32, and demonstrated that simple credit check
            blocks only when present order value plus receivables exceeds the
            limit — a 3-lakh order passed with a 4-lakh open order but was
            blocked (exceeded by 50 thousand) once receivables reached
            2,50,000. Automatic credit check configuration follows next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Two consultants, five steps</strong> — FI defines and assigns the credit control area; SD does the check, subtotal and item category</li>
            <li><strong>Subtotal A is the pricing–credit link</strong> — forgetting it means nothing updates</li>
            <li><strong>Credit group must be blank</strong> for simple credit check</li>
            <li><strong>Check Credit A / B / C</strong> = warning / error / delivery block</li>
            <li><strong>Receivables update only after the accounting document</strong>; until then the value sits in sales value</li>
            <li><strong>Use clean data</strong> (no tax, freight, discounts) when testing credit values</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> configuration of the automatic credit check.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 105 Notes — Configuration of Simple Credit Check 🎓
      </p>
    </div>
  );
};

export default Freegoods105;
