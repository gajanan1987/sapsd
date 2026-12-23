const Freegoods107 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-green">
        <h1>
          🎛️ Lecture 107 — Controls in Automatic Credit Control (OVA8)
        </h1>
        <p>
          SAP SD | T-code OVA8 and its controls — Item Check, Released
          Documents (Deviation in Percentage, Number of Days), Credit Limit
          Seasonal Factor, Static Check, Reaction A–D, Status Block, and the
          Dynamic Check with horizon period — each demonstrated with
          worked values
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 106 configured the automatic credit check and defined
            automatic credit control as a combination of credit control area,
            risk category and credit group — <code>P001</code> /
            <code>P01</code> / <code>P1</code> (high risk, block at order),
            <code>P001</code> / <code>P02</code> / <code>P2</code> (medium risk,
            block at delivery) and <code>P001</code> / <code>P03</code> /
            <code>P3</code> (low risk, block at PGI). Today explains the
            <strong>controls inside each combination</strong>.
          </div>
          <div className="callout gold">
            🔗 The direct T-code for automatic credit control is
            <span className="tcode">OVA8</span>. Open it, select a combination
            (e.g. the high-risk one) and go to <strong>Details</strong> to see
            the controls.
          </div>
        </div>

        {/* <!-- Section 1: Item Check --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Item Check</h2>
          <div className="callout teal">
            💡 <strong>Checked:</strong> the system performs the credit check
            for <strong>each and every line item</strong> as it is entered.
            <strong>Unchecked:</strong> the credit check is performed only
            <strong>while saving the sales document</strong>.
          </div>
          <div className="callout blue">
            📊 <strong>Worked example:</strong> high-risk customer
            <code>617602</code> already exceeds the 5,00,000 limit
            (₹5,01,000 used). With Item Check checked, creating an order
            (<span className="tcode">VA01</span>) and pressing Enter after the
            first line item already gives the credit message — even for a
            small quantity. With Item Check unchecked, entering a 10-quantity
            line item gives no message; the "static credit check, credit
            limit exceeded" message appears only on <strong>Save</strong>.
          </div>
          <p className="note-text">
            📌 Normally this is kept checked, so the user is informed as soon
            as each line item is entered.
          </p>
        </div>

        {/* <!-- Section 2: Released documents - intro --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Released Documents Are Still Unchecked</h2>
          <div className="callout orange">
            💡 This heading groups two fields that apply to an order that was
            <strong>blocked for credit and then released by the credit
              department, but is not yet delivered</strong>: <strong>Deviation
                in Percentage</strong> and <strong>Number of Days</strong>.
          </div>
        </div>

        {/* <!-- Section 3: Deviation in percentage --> */}
        <div className="card purple">
          <h2><span className="badge">2a</span> Deviation in Percentage</h2>
          <div className="callout purple">
            💡 After a credit-blocked order has been released, if the user
            <strong>increases the value</strong> of that order, the system
            <strong>blocks it for credit again</strong> — unless a percentage
            is maintained here. With a percentage, the system allows the
            value to increase <strong>up to that percentage</strong>; beyond
            it, the order is blocked again. <strong>Blank</strong> means even
            a one-rupee increase blocks the order again.
          </div>
          <div className="callout blue">
            📊 <strong>Worked example — setup:</strong> customer
            <code>617605</code> (<span className="tcode">XD01</span>: account group
            <code>P001</code>, <code>P100</code>, shipping condition
            <code>01</code>, delivering plant <code>P100</code>, terms of
            payment <code>P030</code>), credit limit 5,00,000 and risk
            category <code>P01</code> in <span className="tcode">FD32</span>. An
            order for 410 units (₹4,10,000) is within the limit and updates
            FD32.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Deviation in Percentage</th>
                <th>Scenario</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Blank</td>
                <td>New order for 1,00,000 exceeds the limit → blocked → released via <span className="tcode">VKM1</span> (status: <em>Credit released</em>) → quantity increased to 101</td>
                <td>Message again on increase; on save the order is <strong>blocked again</strong> (status: credit check not OK)</td>
              </tr>
              <tr>
                <td><code>10%</code></td>
                <td>Another 1,00,000 order blocked → released → value increased to 1,10,000</td>
                <td>1,10,000 is <strong>allowed</strong> without message; 1,11,000 gives a message and the order is <strong>blocked again</strong> on save</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 4: Number of days --> */}
        <div className="card red">
          <h2><span className="badge">2b</span> Number of Days</h2>
          <div className="callout red">
            💡 If a number of days is maintained, then for an order that was
            blocked for credit and released: <strong>if no delivery is created
              within that number of days</strong>, the system
            <strong>blocks the order for credit again</strong>
            automatically.
          </div>
          <p className="note-text">
            📌 Example: with <code>2</code> days maintained, a released order
            that still has no delivery after two days is blocked again.
          </p>
        </div>

        {/* <!-- Section 5: Seasonal factor --> */}
        <div className="card gold">
          <h2><span className="badge">3</span> Credit Limit Seasonal Factor</h2>
          <div className="callout gold">
            💡 The <strong>seasonal factor</strong> temporarily
            <strong>increases or decreases the credit limit of all customers
              during a particular period</strong> — e.g. festival seasons
            (Dasara, Diwali) when a business wants to extend extra credit. It
            is maintained as a percentage with a validity period (and a plus
            or minus sign).
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Case</th>
                <th>Setting</th>
                <th>Limit Considered</th>
                <th>Test Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Increase</td>
                <td>+50% from 15 October to 15 November; customer limit 5,00,000, already used 4,10,000</td>
                <td>5,00,000 + 50% of <strong>5,00,000</strong> = <strong>7,50,000</strong> (the percentage is applied on the original limit, not on the 90,000 balance)</td>
                <td>Balance 3,40,000: order of 340 units (₹3,40,000) gives no message; 341 units gives "static credit check, credit limit exceeded" by ₹1,000</td>
              </tr>
              <tr>
                <td>Decrease</td>
                <td>Minus sign, 50%; new customer <code>617606</code> (copy of 617605), FD32 limit 5,00,000, risk category <code>P01</code></td>
                <td>5,00,000 − 50% = <strong>2,50,000</strong></td>
                <td>Order of 251 units (₹2,51,000) is blocked; status: credit check not OK</td>
              </tr>
            </tbody>
          </table>
          <div className="callout cyan">
            📖 <strong>Why clean test data matters:</strong> material at
            ₹1,000, Incoterms FOB (no freight/insurance) and tax classification
            <code>0</code> are used so every value can be checked exactly —
            that is how the ₹1,000 excess is visible in the messages.
          </div>
        </div>

        {/* <!-- Section 6: Static check --> */}
        <div className="card indigo">
          <h2><span className="badge">4</span> Static Check</h2>
          <div className="callout indigo">
            💡 If <strong>Static Check</strong> is checked, the system updates
            <strong>all open order values, open delivery values, open invoice
              values and open item values</strong> into credit management.
          </div>
        </div>

        {/* <!-- Section 7: Reaction --> */}
        <div className="card brown">
          <h2><span className="badge">5</span> Reaction</h2>
          <div className="callout brown">
            💡 <strong>Reaction</strong> controls <strong>how the system
              responds if the customer's credit limit is exceeded</strong> —
            warning, error or no message, with or without the amount
            exceeded.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Reaction</th>
                <th>System Response</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Blank</td><td>No message</td></tr>
              <tr><td><code>A</code></td><td>Warning message</td></tr>
              <tr><td><code>B</code></td><td>Error message</td></tr>
              <tr><td><code>C</code></td><td>Warning message, also showing the <strong>value by which the limit is exceeded</strong></td></tr>
              <tr><td><code>D</code></td><td>Error message, also showing the <strong>value by which the limit is exceeded</strong></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 To stop a user from saving an order that would be blocked for
            credit, maintain <code>D</code>. All three combinations were set
            to <code>C</code> in Lecture 106, which is why the messages in the
            tests showed the exceeded amount (e.g. ₹1,000).
          </p>
        </div>

        {/* <!-- Section 8: Status block --> */}
        <div className="card cyan">
          <h2><span className="badge">6</span> Status Block</h2>
          <div className="callout cyan">
            💡 <strong>Checked:</strong> whenever the customer's credit limit
            is exceeded, the system <strong>blocks the order for credit</strong>
            — the overall status shows <em>credit check not OK</em> and a
            delivery cannot be created. <strong>Unchecked:</strong> even if
            the credit limit is exceeded, the system <strong>does not block
              the order</strong>.
          </div>
        </div>

        {/* <!-- Section 9: Dynamic --> */}
        <div className="card pink">
          <h2><span className="badge">7</span> Dynamic Check (Horizon Period)</h2>
          <div className="callout pink">
            💡 <strong>Static and Dynamic are alternatives — you can check
              either one, never both.</strong> The dynamic option has a
            <strong>horizon period</strong> (generally <strong>two
              months</strong>, unit <code>M</code>).
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Aspect</th>
                <th>Static Check</th>
                <th>Dynamic Check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Updates into credit management</td>
                <td>All open order, open delivery, open invoice and open item values</td>
                <td>The same values — <strong>except</strong> any open order whose <strong>delivery creation date exceeds the horizon date</strong>, which is <strong>not</strong> updated</td>
              </tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>Horizon unit:</strong> the horizon period can be
            changed from months to days (T = day) — the horizon unit is
            disabled in OVA8 itself and is changed in
            <span className="tcode">OMO1</span> (the credit management
            information structure, <code>S066</code>, as dictated). The
            instructor will give the notes next class.
          </div>
          <h3>Worked Example (Explained on Paper — Live Demo Next Class)</h3>
          <div className="callout blue">
            📊 Customer <code>617606</code>, credit limit 10 lakhs, horizon
            period <strong>10 days</strong>. Today is <code>30 Oct</code>;
            order of 200 units (₹2,00,000) with customer requested delivery
            date <code>18 Nov</code>. Delivery scheduling is
            <strong>backward</strong> from that date: loading time 2 days →
            <code>16 Nov</code>; pick/pack time 3 days → <code>13 Nov</code> =
            the <strong>delivery creation date</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Today</th>
                <th>Horizon Date (Today + 10 days)</th>
                <th>Delivery Creation Date</th>
                <th>Order's ₹2,00,000 in Credit Management?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>30 Oct</td><td>9 Nov</td><td>13 Nov</td><td>No — exceeds horizon date</td></tr>
              <tr><td>31 Oct</td><td>10 Nov</td><td>13 Nov</td><td>No</td></tr>
              <tr><td>1 Nov</td><td>11 Nov</td><td>13 Nov</td><td>No</td></tr>
              <tr><td>2 Nov</td><td>12 Nov</td><td>13 Nov</td><td>No</td></tr>
              <tr><td>3 Nov</td><td>13 Nov</td><td>13 Nov</td><td><strong>Yes</strong> — no longer exceeds the horizon date, so it updates into FD32</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 10: Practice tip --> */}
        <div className="card slate">
          <h2><span className="badge">💡</span> Practice-System Tip</h2>
          <div className="callout slate">
            ⏱️ To speed up saving while practising, the output determination
            procedure assignments were removed again: for the order type
            (Allocate Sales Document Header — <code>PPOR</code>) and, under
            Logistics Execution → Shipping → Basic Shipping Functions →
            Output Control → Output Determination → Maintain Output
            Determination for Outbound Deliveries → Assign Output
            Determination Procedure → Assign Deliveries, for the delivery
            type — and for billing.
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
              <tr><td>What is the T-code for automatic credit control?</td><td>OVA8</td></tr>
              <tr><td>What does Item Check do when checked and unchecked?</td><td>Checked: credit check for every line item as it is entered. Unchecked: credit check only while saving the sales document</td></tr>
              <tr><td>What do the "released documents" fields apply to?</td><td>Orders that were blocked for credit and released by the credit department but are not yet delivered</td></tr>
              <tr><td>What does Deviation in Percentage do?</td><td>After release, the system allows the order value to increase up to that percentage; beyond it, the order is blocked again. Blank means even a one-rupee increase blocks it again</td></tr>
              <tr><td>What does Number of Days do?</td><td>If a released order has no delivery within that number of days, the system blocks it for credit again</td></tr>
              <tr><td>What is the credit limit seasonal factor?</td><td>A temporary percentage increase or decrease of all customers' credit limits for a period, e.g. festival season; the percentage is applied on the original credit limit</td></tr>
              <tr><td>A customer has a 5,00,000 limit and a +50% seasonal factor — what limit applies?</td><td>7,50,000 (50% of the original limit, not of the remaining balance)</td></tr>
              <tr><td>What does Static Check do?</td><td>Updates all open order, open delivery, open invoice and open item values into credit management</td></tr>
              <tr><td>What are the Reaction values?</td><td>Blank no message; A warning; B error; C warning with exceeded value; D error with exceeded value</td></tr>
              <tr><td>Which Reaction stops the user from saving a credit-blocked order?</td><td>D (error message with value)</td></tr>
              <tr><td>What does Status Block do?</td><td>Checked: the order is blocked for credit whenever the limit is exceeded (status credit check not OK, no delivery possible). Unchecked: no block even if the limit is exceeded</td></tr>
              <tr><td>Can Static and Dynamic both be checked?</td><td>No — either one or the other</td></tr>
              <tr><td>What is the difference between Static and Dynamic?</td><td>Dynamic updates the same values but excludes open orders whose delivery creation date exceeds the horizon date</td></tr>
              <tr><td>What is the usual horizon period?</td><td>Two months (unit M)</td></tr>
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
              <tr><td><span className="tcode">OVA8</span></td><td>Automatic credit control — controls for each credit control area / risk category / credit group combination</td></tr>
              <tr><td><span className="tcode">FD32</span></td><td>Credit master — credit limit and risk category</td></tr>
              <tr><td><span className="tcode">VKM1</span></td><td>Release credit-blocked orders (credit control area + customer → select → release flag → Save)</td></tr>
              <tr><td><span className="tcode">OMO1</span></td><td>Change the credit management horizon unit from months to days (as dictated; notes to follow)</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>Create test customers (617605, 617606)</td></tr>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VA02</span></td><td>Create order; check status (credit check not OK / credit released)</td></tr>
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
              <tr><td>Combinations in OVA8</td><td>P001/P01/P1 high risk (order), P001/P02/P2 medium risk (delivery), P001/P03/P3 low risk (PGI)</td></tr>
              <tr><td>Item Check</td><td>Checked: per line item; unchecked: at save</td></tr>
              <tr><td>Deviation in Percentage example</td><td>10%: 1,00,000 order released, up to 1,10,000 allowed, 1,11,000 blocks again; blank: any increase blocks</td></tr>
              <tr><td>Number of Days</td><td>No delivery within the days after release → blocked again</td></tr>
              <tr><td>Seasonal factor examples</td><td>+50% (15 Oct–15 Nov): 5,00,000 → 7,50,000; −50%: 5,00,000 → 2,50,000</td></tr>
              <tr><td>Static / Dynamic</td><td>Mutually exclusive; dynamic uses a horizon period (usually 2 months, M)</td></tr>
              <tr><td>Reaction values</td><td>Blank none; A warning; B error; C warning + value; D error + value</td></tr>
              <tr><td>Status Block</td><td>Checked blocks the order for credit; unchecked does not</td></tr>
              <tr><td>Test customers</td><td>617602 high risk (already over limit); 617605 (limit 5,00,000, P01); 617606 (copy of 617605; 10 lakhs limit used for the horizon example)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture explained the controls inside <strong>automatic
              credit control</strong> (<span className="tcode">OVA8</span>).
            <strong>Item Check</strong> decides whether the credit check runs
            per line item or only on save. For orders that were blocked and
            released but not yet delivered, <strong>Deviation in
              Percentage</strong> allows the order value to grow up to a set
            percentage before it is blocked again (blank blocks any increase;
            10% allowed 1,10,000 on a 1,00,000 order but blocked 1,11,000),
            and <strong>Number of Days</strong> re-blocks a released order
            that is not delivered in time. The <strong>Credit Limit Seasonal
              Factor</strong> raises or lowers every customer's limit for a
            period, applied on the original limit (+50% gave 7,50,000, −50%
            gave 2,50,000). <strong>Static Check</strong> updates all open
            order, delivery, invoice and item values into credit management;
            <strong>Reaction</strong> (blank, A, B, C, D) sets the message
            type and whether the exceeded amount is shown;
            <strong>Status Block</strong> decides whether an exceeded order is
            actually blocked. <strong>Dynamic Check</strong> is the
            alternative to static (never both), using a horizon period so that
            open orders whose delivery creation date lies beyond the horizon
            date are left out of credit management; this was explained with a
            10-day horizon example and will be shown in the system next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>OVA8 is the one place for credit control behaviour</strong> — each risk category row has its own controls</li>
            <li><strong>Keep Item Check on</strong> so users see the problem as they enter items</li>
            <li><strong>Seasonal factor applies to the original limit</strong> — not to the remaining balance</li>
            <li><strong>Reaction D</strong> is the strictest — an error with the exceeded value</li>
            <li><strong>Status Block drives the actual block</strong> — without it the user only gets a message</li>
            <li><strong>Static or dynamic, never both</strong> — dynamic ignores far-future open orders via the horizon date</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the dynamic credit check example in the system (including how to change the horizon period from months to days) and the remaining controls.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 107 Notes — Controls in Automatic Credit Control (OVA8) 🎓
      </p>
    </div>
  );
};

export default Freegoods107;
