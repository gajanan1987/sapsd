const Freegoods106 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-red">
        <h1>
          🚦 Lecture 106 — Configuration of Automatic Credit Check
        </h1>
        <p>
          SAP SD | Risk categories P01/P02/P03, credit groups P1/P2/P3,
          assigning them to order and delivery types, the automatic credit
          control combination — then testing a high, a medium and a low risk
          customer and releasing blocks with VKM1
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 105 configured the <strong>simple credit check</strong>
            (credit control area <code>P001</code>, company code
            <code>P100</code>, Subtotal A, Credit Active). Today configures the
            <strong>automatic credit check</strong>, which reuses the first two
            steps and adds risk categories and credit groups.
          </div>
          <div className="callout gold">
            🔗 <strong>Recap of the difference:</strong> in automatic credit
            check the system considers <strong>all open order, open delivery,
              open invoice and open item values</strong>, and blocks at a level
            that depends on the customer's risk category — high risk at
            <strong>order</strong>, medium risk at <strong>delivery</strong>,
            low risk at <strong>PGI</strong>.
          </div>
          <div className="flow">
            <div className="flow-step">1 Credit Control Area</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-teal">2 Assign Company Code</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">3 Risk Categories</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">4 Risk Category for New Customers</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-gold">5 Credit Groups</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-teal">6 Assign Sales &amp; Delivery Documents</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">7 Automatic Credit Control</div>
          </div>
        </div>

        {/* <!-- Section 1: Steps 1-2 --> */}
        <div className="card teal">
          <h2><span className="badge">1–2</span> Steps 1 &amp; 2 — Credit Control Area and Company Code Assignment (FI)</h2>
          <div className="callout teal">
            💡 Both are the <strong>FI consultant's</strong> responsibility and
            were already done last class — the same credit control area
            <code>P001</code> and the assignment of company code
            <code>P100</code> to it are simply reused.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Enterprise Structure</span><span className="sep">→</span>
            <span className="node">Definition</span><span className="sep">→</span>
            <span className="node">Financial Accounting</span><span className="sep">→</span>
            <span className="node">Define Credit Control Area</span>
          </div>
          <p className="note-text">
            📌 Assignment: Enterprise Structure → Assignment → Financial
            Accounting → Assign Company Code to Credit Control Area
            (<code>P100</code> → <code>P001</code>).
          </p>
        </div>

        {/* <!-- Section 2: Risk categories --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> Step 3 — Define Risk Categories (FI)</h2>
          <div className="callout orange">
            💡 Three risk categories are defined; the codes are free to choose.
            The <strong>FI consultant</strong> is responsible.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Financial Accounting (New)</span><span className="sep">→</span>
            <span className="node">Accounts Receivable and Accounts Payable</span><span className="sep">→</span>
            <span className="node">Credit Management</span><span className="sep">→</span>
            <span className="node">Credit Control Account</span><span className="sep">→</span>
            <span className="node">Define Risk Categories</span>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Risk Category</th>
                <th>Credit Control Area</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>P01</code></td><td><code>P001</code></td><td>High risk</td></tr>
              <tr><td><code>P02</code></td><td><code>P001</code></td><td>Medium risk</td></tr>
              <tr><td><code>P03</code></td><td><code>P001</code></td><td>Low risk</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 3: Risk category for new customers --> */}
        <div className="card purple">
          <h2><span className="badge">4</span> Step 4 — Risk Category for New Customers in the Credit Control Area (FI)</h2>
          <div className="stepper">
            <div className="step">Go back to <strong>Define Credit Control Area</strong> → select <code>P001</code> → Details.</div>
            <div className="step">Maintain risk category <code>P01</code> and Save.</div>
          </div>
          <div className="callout purple">
            💡 <strong>New customers always belong to the high-risk
              category</strong> — so every newly created customer picks up
            <code>P01</code> automatically in its credit master. A customer
            that should be medium or low risk is changed manually in
            <span className="tcode">FD32</span>.
          </div>
        </div>

        {/* <!-- Section 4: Credit groups --> */}
        <div className="card red">
          <h2><span className="badge">5</span> Step 5 — Define Credit Groups (SD)</h2>
          <div className="callout red">
            💡 A <strong>credit group controls which transaction should be
              blocked</strong> when the customer's credit limit is exceeded —
            order, delivery or PGI. Generally three credit groups are defined,
            one for each. The <strong>SD consultant</strong> is responsible.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Credit Management / Risk Management</span><span className="sep">→</span>
            <span className="node">Define Credit Groups</span>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Credit Group</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>P1</code></td><td>Block at order</td></tr>
              <tr><td><code>P2</code></td><td>Block at delivery</td></tr>
              <tr><td><code>P3</code></td><td>Block at PGI</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 5: Assign sales and delivery docs --> */}
        <div className="card gold">
          <h2><span className="badge">6</span> Step 6 — Assign Sales Documents and Delivery Documents (SD)</h2>
          <div className="callout gold">
            💡 Same SPRO area (Credit Management / Risk Management) — two
            sub-nodes under <strong>Assign Sales Documents and Delivery
              Documents</strong>.
          </div>
          <div className="stepper">
            <div className="step"><strong>Credit Limit Check for Order Types</strong> → order type (<code>PPOR</code>) → <strong>Check Credit = <code>D</code></strong> (automatic) and <strong>Credit Group = <code>P1</code></strong> → Save.</div>
            <div className="step"><strong>Credit Limit Check for Delivery Types</strong> → delivery type <code>PPLF</code> → <strong>Delivery Credit Group = <code>P2</code></strong> and <strong>PGI Credit Group = <code>P3</code></strong> → Save.</div>
          </div>
          <p className="note-text">
            📌 In Lecture 105 the credit group was removed for simple credit
            check; here it is mandatory because it is exactly what drives the
            automatic check.
          </p>
        </div>

        {/* <!-- Section 6: Automatic credit control --> */}
        <div className="card indigo">
          <h2><span className="badge">7</span> Step 7 — Define Automatic Credit Control</h2>
          <div className="callout indigo">
            💡 Automatic credit control is configured with a
            <strong>combination of credit control area + risk category +
              credit group</strong>. The correct combination must be maintained
            — it is what decides where the block lands.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Credit Control Area</th>
                <th>Risk Category</th>
                <th>Credit Group</th>
                <th>Description</th>
                <th>Blocks At</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>P001</code></td><td><code>P01</code> (high)</td><td><code>P1</code></td><td>High risk — block at order</td><td>Order</td></tr>
              <tr><td><code>P001</code></td><td><code>P02</code> (medium)</td><td><code>P2</code></td><td>Medium risk — block at delivery</td><td>Delivery</td></tr>
              <tr><td><code>P001</code></td><td><code>P03</code> (low)</td><td><code>P3</code></td><td>Low risk — block at PGI</td><td>PGI</td></tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step">New Entries → enter the combination and a description for each of the three rows above.</div>
            <div className="step">For every row, set: <strong>Item Check</strong> checked, <strong>Static Check</strong> checked, <strong>Reaction = <code>C</code></strong>, <strong>Check Status Block</strong> checked, <strong>Check Open Orders</strong> and <strong>Check Open Deliveries</strong> checked → Save.</div>
          </div>
          <p className="note-text">
            📌 The individual fields of this screen (Static Check, Reaction,
            and so on) are explained in the next class; today they are set
            identically on all three rows.
          </p>
        </div>

        {/* <!-- Section 7: Test customers --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> Creating the Three Test Customers</h2>
          <div className="callout cyan">
            💡 Three customers are created — one for each risk category — with
            identical clean data so only the risk category differs.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">XD01</span> → account group <code>P001</code>, sales area <code>P100</code> / <code>P1</code> / <code>P1</code> → company code data (reconciliation account) → sales area data: shipping condition <code>01</code>, delivering plant <code>P100</code> → billing: Incoterms <code>FOB</code>, terms of payment <code>P030</code>, account assignment group <code>P1</code>, tax classification <code>0</code> → Save.</div>
            <div className="step">Open <span className="tcode">FD32</span> for each customer with credit control area <code>P001</code> → Status view → maintain the risk category.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Risk Category in FD32</th>
                <th>How It Was Set</th>
                <th>Credit Limit</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>617602</code> — High risk</td><td><code>P01</code></td><td>Picked up automatically from the credit control area</td><td>5,00,000</td></tr>
              <tr><td><code>617603</code> — Medium risk</td><td><code>P02</code></td><td>Changed manually in FD32</td><td>5,00,000</td></tr>
              <tr><td><code>617604</code> — Low risk</td><td><code>P03</code></td><td>Changed manually in FD32</td><td>5,00,000</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 All three get the 5-lakh limit by default because it was
            maintained in the credit control area (Lecture 105).
          </p>
        </div>

        {/* <!-- Section 8: Tests --> */}
        <div className="card green">
          <h2><span className="badge">9</span> Testing — Where Each Risk Category Blocks</h2>
          <div className="callout green">
            📊 Each test order is for <strong>501 units × ₹1,000 =
              ₹5,01,000</strong> of material <code>PCREDIT</code> — just
            ₹1,000 over the 5,00,000 limit.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Order Save</th>
                <th>Delivery Creation</th>
                <th>Picking</th>
                <th>PGI</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>617602</code> High risk</td><td><strong>Blocked</strong> — "static credit check, credit limit exceeded"; order status: credit check not OK</td><td>Not allowed — "order blocked for delivery as a result of credit check"</td><td>—</td><td>—</td></tr>
              <tr><td><code>617603</code> Medium risk</td><td>No block</td><td><strong>Blocked</strong> — "static credit check, credit limit exceeded" by ₹1,000; delivery saves with a block</td><td>Not allowed until the block is released</td><td>After release, allowed</td></tr>
              <tr><td><code>617604</code> Low risk</td><td>No block</td><td>Allowed</td><td>Allowed</td><td><strong>Blocked</strong></td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔗 <strong>Why the order is checked only for the high-risk
              customer:</strong> the order type carries credit group
            <code>P1</code>, and the combination credit control area + risk
            category + <code>P1</code> exists only for the high-risk category
            (<code>P01</code>). Delivery type <code>PPLF</code> carries
            <code>P2</code> and <code>P3</code>, which match the medium
            (<code>P02</code>) and low (<code>P03</code>) rows at delivery and
            PGI.
          </div>
        </div>

        {/* <!-- Section 9: Releasing blocks --> */}
        <div className="card brown">
          <h2><span className="badge">10</span> Releasing Credit Blocks — VKM1</h2>
          <div className="callout brown">
            💡 Blocked documents are released from the credit department's
            T-codes: <span className="tcode">VKM1</span> (blocked SD documents),
            <span className="tcode">VKM3</span> and <span className="tcode">VKM4</span>
            — the family used to release credit-blocked orders and deliveries.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">VKM1</span> → enter the <strong>credit control area</strong> and the <strong>credit account</strong> (the customer number) → Execute.</div>
            <div className="step">Select the blocked order (or delivery) → click <strong>Release</strong> → Save.</div>
            <div className="step"><span className="tcode">VA02</span> → status now shows <strong>Credit released</strong>; <span className="tcode">VL01N</span> now creates the delivery. For the medium-risk delivery (e.g. <code>80018884</code>), release the delivery block the same way, then picking and PGI are allowed.</div>
          </div>
        </div>

        {/* <!-- Section 10: Troubleshooting --> */}
        <div className="card pink">
          <h2><span className="badge">❓</span> Class Troubleshooting — Unexpected Excess Value</h2>
          <div className="callout pink">
            🔗 <strong>Symptom:</strong> the first medium-risk delivery showed
            the limit exceeded by ₹16,000 instead of the expected ₹1,000.
          </div>
          <div className="stepper">
            <div className="step">Checked the order value: it was <strong>₹5,16,000</strong>, not ₹5,01,000 — an extra pricing condition (insurance) was being picked up.</div>
            <div className="step">Corrected the customer data (Incoterms FOB, tax classification 0, sales area data on <code>P100</code>), deleted the order and recreated it for customer <code>617603</code> — the order value became ₹5,01,000 and the delivery block showed an excess of exactly ₹1,000.</div>
          </div>
          <p className="note-text">
            📌 Lesson: when the excess amount differs from what you expect, check
            the order's pricing conditions and the customer master first.
            A company code mismatch on a customer (e.g. a different company
            code than <code>P100</code>) was also checked during this
            troubleshooting.
          </p>
        </div>

        {/* <!-- Section 11: Practice tip --> */}
        <div className="card slate">
          <h2><span className="badge">💡</span> Practice-System Tip</h2>
          <div className="callout slate">
            ⏱️ After the output configuration of earlier lectures, every save
            in the practice system takes a long time. Once you have practised
            output, <strong>remove the output procedure assignment</strong>
            from your order type, delivery type and billing type — saving then
            becomes normal speed again.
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
              <tr><td>Where does automatic credit check block, by risk category?</td><td>High risk at order level, medium risk at delivery level, low risk at PGI level</td></tr>
              <tr><td>What does automatic credit check consider?</td><td>All open order, open delivery, open invoice and open item values (credit exposure)</td></tr>
              <tr><td>Who is responsible for which steps?</td><td>FI consultant: credit control area, company code assignment, risk categories, risk category for new customers. SD consultant: credit groups and their assignment to order and delivery types</td></tr>
              <tr><td>What is a credit group?</td><td>It controls which transaction — order, delivery or PGI — is blocked if the customer's credit limit exceeds</td></tr>
              <tr><td>Which risk category do new customers get?</td><td>The one maintained in the credit control area — high risk (P01); change it manually in FD32 for other customers</td></tr>
              <tr><td>Which value goes in Check Credit for automatic credit check?</td><td>D, together with a credit group on the order type</td></tr>
              <tr><td>Where are the delivery credit group and PGI credit group maintained?</td><td>Assign Sales Documents and Delivery Documents → Credit Limit Check for Delivery Types (P2 and P3 for PPLF)</td></tr>
              <tr><td>How is automatic credit control configured?</td><td>With a combination of credit control area, risk category and credit group (P001 + P01 + P1 order; P001 + P02 + P2 delivery; P001 + P03 + P3 PGI)</td></tr>
              <tr><td>Where do you set a customer's risk category?</td><td>FD32 → Status view → risk category</td></tr>
              <tr><td>Which T-code releases credit-blocked orders and deliveries?</td><td>VKM1 (also VKM3 and VKM4) with credit control area and customer number</td></tr>
              <tr><td>What difference between simple credit check C and automatic credit check on blocks?</td><td>Simple credit check with C assigns a delivery block for all customers; automatic credit check blocks at order, delivery or PGI depending on the customer's risk category</td></tr>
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
              <tr><td><span className="tcode">FD32</span></td><td>Credit master — maintain credit limit and risk category (Status view)</td></tr>
              <tr><td><span className="tcode">VKM1</span> / <span className="tcode">VKM3</span> / <span className="tcode">VKM4</span></td><td>Release credit-blocked sales documents and deliveries</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>Create the test customers</td></tr>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VA02</span></td><td>Create order; check status (credit released)</td></tr>
              <tr><td><span className="tcode">VL01N</span> / <span className="tcode">VL02N</span></td><td>Create delivery; picking and PGI</td></tr>
              <tr><td>SPRO → Financial Accounting (New) → AR/AP → Credit Management → Credit Control Account</td><td>Define risk categories; automatic credit control</td></tr>
              <tr><td>SPRO → Sales and Distribution → Basic Functions → Credit Management / Risk Management</td><td>Define credit groups; assign sales and delivery documents</td></tr>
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
              <tr><td>Credit control area / company code</td><td>P001 (reused); P100 assigned to P001</td></tr>
              <tr><td>Risk categories</td><td>P01 high, P02 medium, P03 low (all in P001); P01 maintained in the credit control area for new customers</td></tr>
              <tr><td>Credit groups</td><td>P1 block at order, P2 block at delivery, P3 block at PGI</td></tr>
              <tr><td>Order type</td><td>PPOR: Check Credit D, credit group P1</td></tr>
              <tr><td>Delivery type</td><td>PPLF: delivery credit group P2, PGI credit group P3</td></tr>
              <tr><td>Automatic credit control rows</td><td>P001/P01/P1, P001/P02/P2, P001/P03/P3 — item check, static check, reaction C, check status block, check open orders, check open deliveries</td></tr>
              <tr><td>Test customers</td><td>617602 high (P01), 617603 medium (P02), 617604 low (P03); limit 5,00,000 each</td></tr>
              <tr><td>Test order</td><td>501 units × ₹1,000 = ₹5,01,000, exceeding the limit by ₹1,000</td></tr>
              <tr><td>Release T-codes</td><td>VKM1 (and VKM3, VKM4) — credit control area + customer</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture configured the <strong>automatic credit check</strong>
            in seven steps. The FI consultant reuses credit control area
            <code>P001</code> and the assignment of company code
            <code>P100</code>, defines risk categories <code>P01</code> (high),
            <code>P02</code> (medium) and <code>P03</code> (low), and sets
            <code>P01</code> in the credit control area so every new customer
            starts as high risk. The SD consultant defines credit groups
            <code>P1</code> (block at order), <code>P2</code> (block at
            delivery) and <code>P3</code> (block at PGI), assigns Check Credit
            <code>D</code> with <code>P1</code> to order type
            <code>PPOR</code> and delivery credit group <code>P2</code> / PGI
            credit group <code>P3</code> to delivery type <code>PPLF</code>.
            Automatic credit control is then defined as the combination of
            credit control area, risk category and credit group, with the same
            checks set on all three rows. Three customers (617602 high,
            617603 medium, 617604 low, each with a 5-lakh limit) were tested
            with a ₹5,01,000 order: the high-risk customer was blocked at
            order, the medium-risk customer at delivery and the low-risk
            customer at PGI. Blocks are released through VKM1 (and VKM3/VKM4)
            using the credit control area and customer number, after which the
            next step is allowed. A troubleshooting episode showed that an
            unexpected excess amount came from an extra pricing condition, and
            the controls inside automatic credit control are covered next
            class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>The block level comes from the combination</strong> — credit control area + risk category + credit group; get it wrong and the block lands in the wrong place</li>
            <li><strong>New customers are high risk by default</strong> — change the risk category in FD32 for everyone else</li>
            <li><strong>Credit group is needed here, and removed for simple credit check</strong></li>
            <li><strong>FI and SD split the work</strong> — FI owns the organizational and risk setup, SD owns credit groups and their assignment</li>
            <li><strong>Use clean test data</strong> — unexpected excess values usually come from extra pricing conditions</li>
            <li><strong>VKM1 releases blocks</strong> — the next step is allowed only after the release</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the controls inside automatic credit control (static check, reaction, status block, item check and the others set today).
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 106 Notes — Configuration of Automatic Credit Check 🎓
      </p>
    </div>
  );
};

export default Freegoods106;
