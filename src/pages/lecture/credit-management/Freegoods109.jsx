const Freegoods109 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-brown">
        <h1>
          🏁 Lecture 109 — Credit Management Controls Concluded
        </h1>
        <p>
          SAP SD | The last OVA8 controls — User 1/2/3 (user exits), Open
          Items with the maximum open item percentage, and Payer — including
          how to group several payers under one credit account in FD32
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 108 covered the <span className="tcode">OVA8</span>
            controls up to <strong>Oldest Open Item</strong> and
            <strong>Highest Dunning Level</strong>. Today finishes the
            remaining controls — User 1/2/3, Open Items and Payer — which
            completes the credit management controls. Copy controls start
            next class.
          </div>
        </div>

        {/* <!-- Section 1: User exits --> */}
        <div className="card teal">
          <h2><span className="badge">13</span> User 1, User 2, User 3</h2>
          <div className="callout teal">
            💡 If a client's credit management requirement is
            <strong>not fulfilled by the standard configuration</strong>, the
            solution is a <strong>user exit</strong>. SAP provides
            <strong>three user exits</strong> for credit management; the
            matching checkbox (User 1, 2 or 3) is checked, with Reaction and
            Status Block maintained.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>User Exit</th>
                <th>Check Box in OVA8</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>USER_CREDIT_CHECK1</code></td><td>User 1</td></tr>
              <tr><td><code>USER_CREDIT_CHECK2</code></td><td>User 2</td></tr>
              <tr><td><code>USER_CREDIT_CHECK3</code></td><td>User 3</td></tr>
            </tbody>
          </table>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">System Modifications</span><span className="sep">→</span>
            <span className="node">User Exits</span><span className="sep">→</span>
            <span className="node">User Exits for Credit Checks and Risk Management</span>
          </div>
          <p className="note-text">
            📌 Click the <strong>documentation</strong> icon on that node to
            see the three exits listed. The exit logic itself is written by
            the ABAPer; the functional consultant only checks the matching
            box.
          </p>
        </div>

        {/* <!-- Section 2: Open items - concept --> */}
        <div className="card orange">
          <h2><span className="badge">14</span> Open Items</h2>
          <div className="callout orange">
            💡 Check <strong>Open Items</strong>, set Reaction (<code>C</code>),
            Status Block, and a <strong>Maximum Open Item Percentage</strong>
            (example: <code>30%</code>). Each time an order is created, the
            system works in the background in three steps:
          </div>
          <div className="stepper">
            <div className="step">Cumulates <strong>all open item values</strong> of the customer.</div>
            <div className="step">Cumulates <strong>all overdue item values</strong> and calculates the <strong>overdue item percentage</strong> = overdue ÷ total open × 100.</div>
            <div className="step">If this percentage <strong>exceeds the maximum open item percentage</strong>, the system <strong>blocks the next order</strong>.</div>
          </div>
          <div className="callout gold">
            📖 This check runs <strong>every time an order is created</strong>
            — it is a continuous process, not tied only to an overdue order.
          </div>
        </div>

        {/* <!-- Section 3: Open items example --> */}
        <div className="card red">
          <h2><span className="badge">14a</span> Open Items — Worked Example (Credit Limit 20 Lakhs, Credit Period 30 Days)</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Value</th>
                <th>Invoice Date</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>2,00,000</td><td>1 Oct</td><td>30 Oct</td><td><strong>Overdue</strong></td></tr>
              <tr><td>2</td><td>1,00,000</td><td>2 Oct</td><td>31 Oct (as dictated)</td><td><strong>Overdue</strong></td></tr>
              <tr><td>3</td><td>3,00,000</td><td>15 Oct</td><td>14 Nov</td><td>Not due</td></tr>
              <tr><td>4</td><td>3,00,000</td><td>1 Nov</td><td>30 Nov</td><td>Not due</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Calculation:</strong> total open items = 2 + 1 + 3 + 3
            = <strong>9 lakhs</strong>; overdue = 2 + 1 = <strong>3
              lakhs</strong>; overdue percentage = 3 × 100 ÷ 9 =
            <strong>33.33%</strong>, which is above the maximum
            <strong>30%</strong> → the next order is blocked with
            <em>"Credit check: maximum percentage for open items
              exceeded."</em>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Maximum Open Item Percentage</th>
                <th>Overdue 33.33%</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>30</code></td><td>Exceeds</td><td>Order blocked</td></tr>
              <tr><td><code>33</code></td><td>Exceeds (33.33 &gt; 33)</td><td>Order blocked</td></tr>
              <tr><td><code>34</code></td><td>Does not exceed</td><td>No block, no message</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 4: Open items in system --> */}
        <div className="card gold">
          <h2><span className="badge">14b</span> Open Items — Demonstrated in the System</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">XD01</span> → account group <code>P001</code>, sales area <code>P100</code> / <code>P1</code> / <code>P1</code>, terms of payment <code>P030</code> (30 days), account assignment group <code>P1</code>, tax classification <code>0</code> → customer <code>617607</code>.</div>
            <div className="step"><span className="tcode">FD32</span> → customer + credit control area <code>P001</code> → Status view → credit limit <strong>20 lakhs</strong>, risk category <code>P01</code> → Save.</div>
            <div className="step">Create four orders for material <code>PCREDIT</code> (200, 100, 300 and 300 units = 2, 1, 3 and 3 lakhs), each with delivery, picking, PGI and invoice; in change mode use the flag to post the accounting document.</div>
            <div className="step"><span className="tcode">FBL5N</span> → customer, date → Execute (all four items, total 9 lakhs). Double-click invoice 1 → change mode → baseline date <strong>1 October</strong>; invoice 2 → <strong>2 October</strong> → Save.</div>
            <div className="step">Execute again → <strong>Select Layout</strong> → scroll down → double-click <strong>Terms of Payment</strong> → the first two invoices show overdue, the other two not due.</div>
            <div className="step">Create one more order for 1 lakh → blocked with the message above (at maximum percentage 30 or 33); with 34 there is no message.</div>
          </div>
        </div>

        {/* <!-- Section 5: Payer - concept --> */}
        <div className="card indigo">
          <h2><span className="badge">15</span> Payer</h2>
          <div className="callout indigo">
            💡 The <strong>Payer</strong> scenario is used when a customer has
            <strong>multiple payers</strong>. The payer check works
            <strong>only for Open Items and Oldest Open Item</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Payer Setting</th>
                <th>Invoices Considered in the Open Item / Oldest Open Item Check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Checked</td>
                <td>Only the invoices of <strong>that particular payer</strong> — the order is blocked only if that payer's invoice is overdue</td>
              </tr>
              <tr>
                <td>Unchecked</td>
                <td>The invoices of <strong>all the payers in the group</strong> — if any one payer's invoice is overdue, orders for every payer in the group are blocked</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 6: Grouping payers --> */}
        <div className="card brown">
          <h2><span className="badge">15a</span> Grouping Multiple Payers Into a Single Credit Limit</h2>
          <div className="callout brown">
            ❓ <strong>Q: How do you group multiple payers into one credit
              limit?</strong> A: First maintain the credit limit for
            <strong>one payer</strong>, then assign that payer as the
            <strong>credit account</strong> of the other payers.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">XD01</span> → sold-to party <code>617608</code> (its partner functions <code>SP</code>, <code>BP</code>, <code>PY</code>, <code>SH</code> — the sold-to party is also a payer). Create two extra payers with account group <code>P003</code> (<strong>Payer 2</strong> and <strong>Payer 3</strong>): company code data (reconciliation account) → sales area data → billing → partner function <code>PY</code> → <code>617801</code> and <code>617802</code>.</div>
            <div className="step"><span className="tcode">XD02</span> → sold-to party <code>617608</code> → partner functions → add payers <code>617801</code> and <code>617802</code> → Save.</div>
            <div className="step"><span className="tcode">FD32</span> → payer <code>617608</code> → Status view → credit limit <strong>20 lakhs</strong> → Save.</div>
            <div className="step"><span className="tcode">FD32</span> → payer <code>617801</code> → Status view → <strong>Edit → Change Credit Account</strong> → enter <code>617608</code> → Enter → Save. Repeat for payer <code>617802</code>.</div>
          </div>
          <p className="note-text">
            📌 The transcript mentions numbers 617800/617801/617802 loosely
            while talking; the payers actually created and used are
            <code>617608</code>, <code>617801</code> and <code>617802</code>.
          </p>
        </div>

        {/* <!-- Section 7: Payer test --> */}
        <div className="card cyan">
          <h2><span className="badge">15b</span> Payer — Demonstrated in the System</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">VA01</span> → sold-to party <code>617608</code> → press Enter → a payer popup appears. Order 1: payer <code>617608</code> (2 lakhs). Order 2: payer <code>617801</code> (1 lakh). Order 3: payer <code>617802</code> (3 lakhs). Check <strong>Header → Partners</strong> to confirm the payer; create delivery, PGI, invoice and post accounting for each.</div>
            <div className="step"><span className="tcode">FBL5N</span> (customer = payer) → the 2-lakh invoice of <code>617608</code> → baseline date <strong>1 October</strong> → overdue. The other two payers' invoices are not overdue.</div>
            <div className="step">With Oldest Open Item checked, create one more order for 1 lakh with each payer and observe the result.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Payer Selected on New Order</th>
                <th>Payer Checked</th>
                <th>Payer Unchecked</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>617608</code> (invoice overdue)</td><td>Blocked — "Oldest of open items overdue"</td><td>Blocked</td></tr>
              <tr><td><code>617801</code> (not due)</td><td>No message, no block</td><td><strong>Blocked</strong> — "Oldest of open items overdue"</td></tr>
              <tr><td><code>617802</code> (not due)</td><td>No message, no block</td><td><strong>Blocked</strong> — "Oldest of open items overdue"</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 8: Summary of all OVA8 controls --> */}
        <div className="card green">
          <h2><span className="badge">📋</span> Quick Reference — All OVA8 Controls (Lectures 107–109)</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Control</th>
                <th>One-Line Effect</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Item Check</td><td>Credit check per line item (checked) or only on save (unchecked)</td></tr>
              <tr><td>Deviation in Percentage / Number of Days</td><td>Re-block released orders after a value increase beyond the percentage, or if not delivered within the days</td></tr>
              <tr><td>Seasonal Factor</td><td>Temporary percentage increase or decrease of all credit limits</td></tr>
              <tr><td>Static / Dynamic</td><td>Update all open values / exclude orders whose delivery creation date exceeds the horizon date (never both)</td></tr>
              <tr><td>Reaction / Status Block</td><td>Message type (blank, A–D) / whether the order is actually blocked</td></tr>
              <tr><td>Document Value</td><td>Block orders above a maximum document value</td></tr>
              <tr><td>Critical Fields</td><td>Block when payment terms, additional value days or fixed value date change</td></tr>
              <tr><td>Next Review Date</td><td>Block when the order date passes the review date (days = grace days)</td></tr>
              <tr><td>Oldest Open Item</td><td>Block when any invoice is overdue (days = grace days)</td></tr>
              <tr><td>Highest Dunning Level</td><td>Block once the maintained dunning level is reached</td></tr>
              <tr><td>User 1 / 2 / 3</td><td>Custom logic through USER_CREDIT_CHECK1 / 2 / 3</td></tr>
              <tr><td>Open Items</td><td>Block when overdue percentage exceeds the maximum open item percentage</td></tr>
              <tr><td>Payer</td><td>Restrict open item checks to the selected payer (checked) or the whole group (unchecked)</td></tr>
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
              <tr><td>What do you do if the client's credit management requirement is not met by standard configuration?</td><td>Use one of the three user exits and check User 1, 2 or 3 (with reaction and status block)</td></tr>
              <tr><td>Name the three user exits for credit management and where to find them.</td><td>USER_CREDIT_CHECK1, USER_CREDIT_CHECK2, USER_CREDIT_CHECK3 — SPRO → Sales and Distribution → System Modifications → User Exits → User Exits for Credit Checks and Risk Management (documentation)</td></tr>
              <tr><td>How does the Open Items check work?</td><td>The system cumulates all open item values and all overdue item values, calculates the overdue percentage, and blocks the next order if it exceeds the maximum open item percentage</td></tr>
              <tr><td>Open items 9 lakhs, overdue 3 lakhs, maximum 30% — blocked or not?</td><td>Blocked — 3 × 100 ÷ 9 = 33.33%, above 30%</td></tr>
              <tr><td>Is the open item check only for the overdue order?</td><td>No — it runs in the background whenever any order is created</td></tr>
              <tr><td>When is the Payer scenario used?</td><td>When a customer has multiple payers</td></tr>
              <tr><td>Which checks does the payer setting affect?</td><td>Only Open Items and Oldest Open Item</td></tr>
              <tr><td>What happens if Payer is checked vs. unchecked?</td><td>Checked: only the selected payer's invoices are considered. Unchecked: the invoices of all payers in the group are considered, so one overdue payer blocks all</td></tr>
              <tr><td>How do you group multiple payers into one credit limit?</td><td>Maintain the credit limit for one payer in FD32, then in the other payers' status view use Edit → Change Credit Account and enter that payer's number</td></tr>
              <tr><td>Which message appears for an overdue invoice block?</td><td>"Oldest of open items overdue"</td></tr>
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
              <tr><td><span className="tcode">OVA8</span></td><td>Automatic credit control — User 1/2/3, Open Items and Payer controls</td></tr>
              <tr><td><span className="tcode">FD32</span></td><td>Credit limit; Edit → Change Credit Account to group payers</td></tr>
              <tr><td><span className="tcode">FBL5N</span></td><td>Customer line items; change the baseline date and see overdue / not-due symbols</td></tr>
              <tr><td><span className="tcode">XD01</span> / <span className="tcode">XD02</span></td><td>Create customers and payers; add payers to the sold-to party's partner functions</td></tr>
              <tr><td>SPRO → Sales and Distribution → System Modifications → User Exits</td><td>User Exits for Credit Checks and Risk Management</td></tr>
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
              <tr><td>User exits</td><td>USER_CREDIT_CHECK1 / 2 / 3 ↔ User 1 / 2 / 3</td></tr>
              <tr><td>Open items example</td><td>Open 9 lakhs, overdue 3 lakhs = 33.33%; maximum 30 or 33 blocks, 34 does not; reaction C, status block checked</td></tr>
              <tr><td>Open items message</td><td>"Credit check: maximum percentage for open items exceeded."</td></tr>
              <tr><td>Test customer</td><td>617607: credit limit 20 lakhs, risk category P01, terms of payment P030, tax classification 0</td></tr>
              <tr><td>Payer group</td><td>Sold-to/payer 617608 (credit limit 20 lakhs); payers 617801, 617802 (account group P003) with credit account 617608</td></tr>
              <tr><td>Payer test orders</td><td>2 lakhs (payer 617608, overdue), 1 lakh (617801), 3 lakhs (617802)</td></tr>
              <tr><td>Payer check</td><td>Checked: only that payer's invoices; unchecked: all payers in the group</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture finished the controls of <span className="tcode">OVA8</span>.
            <strong>User 1, 2 and 3</strong> link to the three credit
            management user exits (USER_CREDIT_CHECK1/2/3), found under SPRO →
            Sales and Distribution → System Modifications → User Exits, for
            requirements the standard configuration cannot meet.
            <strong>Open Items</strong> cumulates all open item values and all
            overdue item values on every order creation and blocks the next
            order when the overdue percentage exceeds the maximum open item
            percentage; with a 20-lakh customer (617607) and four invoices of
            2, 1, 3 and 3 lakhs, the two oldest being overdue, the overdue
            share was 33.33% — blocked at 30% and 33%, not at 34%. The
            <strong>Payer</strong> control applies only to the open item and
            oldest open item checks: checked, only the selected payer's
            invoices count; unchecked, the invoices of every payer in the
            group count. Payers are grouped by maintaining the credit limit on
            one payer (617608) and entering it as the credit account of the
            others (617801, 617802) via FD32 → Edit → Change Credit Account.
            The demonstration with one overdue payer showed that only that
            payer was blocked when the check was on, and all three when it was
            off. Next class starts copy controls, followed by the third-party,
            IPO, STO and intercompany processes.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>User exits are the fallback</strong> — only when standard controls cannot meet the requirement</li>
            <li><strong>Open Items is percentage-based</strong> — compare overdue ÷ total open with the maximum; 33.33% beats 33 but not 34</li>
            <li><strong>The open item check runs on every order</strong>, not just the overdue one</li>
            <li><strong>Payer only matters for open items and oldest open item</strong></li>
            <li><strong>Unchecked payer means one overdue payer blocks the whole group</strong></li>
            <li><strong>Group payers through a credit account</strong> — one limit, set once in FD32</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> copy controls — a new concept — followed by the third-party process, IPO, STO and intercompany processes.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 109 Notes — Credit Management Controls Concluded 🎓
      </p>
    </div>
  );
};

export default Freegoods109;
