const Freegoods108 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-cyan">
        <h1>
          ⏳ Lecture 108 — Credit Management Controls, Part 2
        </h1>
        <p>
          SAP SD | Dynamic check demonstrated in the system, changing the
          horizon period (OMO1 / S066) and the update programs RVKRED77 and
          RVKRED09, then Document Value, Critical Fields, Next Review Date,
          Oldest Open Item and Highest Dunning Level in OVA8
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 107 explained the controls of automatic credit control
            (<span className="tcode">OVA8</span>) up to <strong>Dynamic</strong>,
            whose example was only worked on paper. Today shows that example
            in the system, answers how the horizon period is changed, and
            continues with the remaining controls — open items are finished
            next class.
          </div>
          <div className="callout gold">
            🔗 <strong>Recap of Dynamic:</strong> the system updates all open
            order, open delivery, open invoice and open item values into
            credit management, but any <strong>open order whose delivery
              creation date exceeds the horizon date is not updated</strong>.
            Either Static or Dynamic can be checked, never both.
          </div>
        </div>

        {/* <!-- Section 1: Paper example --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Dynamic Check — The Paper Example (Recap)</h2>
          <div className="callout teal">
            📊 Today <code>2/11</code>, horizon period <strong>10 days</strong>
            → horizon date <code>12/11</code>. Customer requested delivery
            date <code>20/11</code>: 20 − 2 days (loading) = 18; 18 − 3 days
            (pick/pack) = <code>15/11</code> = delivery creation date, which
            exceeds the horizon date, so the order is not updated.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Today</th>
                <th>Horizon Date</th>
                <th>Delivery Creation Date</th>
                <th>Updated Into Credit Management?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>2 Nov</td><td>12 Nov</td><td>15 Nov</td><td>No — exceeding</td></tr>
              <tr><td>3 Nov</td><td>13 Nov</td><td>15 Nov</td><td>No — exceeding</td></tr>
              <tr><td>4 Nov</td><td>14 Nov</td><td>15 Nov</td><td>No — exceeding</td></tr>
              <tr><td>5 Nov</td><td>15 Nov</td><td>15 Nov</td><td><strong>Yes</strong> — same day, no longer exceeding</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 2: Live example --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Dynamic Check — Live in the System</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">OVA8</span> → combination <code>P001</code> (high risk) → Details → <strong>Dynamic</strong> checked (not Static), horizon period 10 days.</div>
            <div className="step"><span className="tcode">FD32</span> → customer <code>617602</code> (risk category <code>P01</code>) → credit limit changed manually to <strong>10 lakhs</strong>. Credit exposure is blank (no sales value, no receivables).</div>
            <div className="step"><strong>Define shipping point</strong> (SPRO → Define, Copy, Delete, Check Shipping Point) → shipping point <code>P102</code> → <strong>Determine Loading Time = <code>C</code></strong>, <strong>2 days</strong>; <strong>Determine Pick/Pack Time = <code>C</code></strong>, <strong>3 days</strong> → Save. (Without these, delivery creation date equals the other dates.)</div>
            <div className="step"><span className="tcode">VA01</span> → customer <code>617602</code>, material <code>PCREDIT</code>, 100 units (₹1,00,000), enter the customer requested delivery date → double-click the item → <strong>Schedule Lines</strong> → Shipping tab to read the delivery creation date.</div>
          </div>
          <div className="callout orange">
            💡 <strong>Delivery creation date</strong> = the material
            availability date or the transportation planning date,
            <strong>whichever is earlier</strong>. FD32 shows the
            <strong>horizon date</strong> (here <code>12/11</code>) because
            the horizon period of 10 days is maintained.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Requested Delivery Date</th>
                <th>Delivery Creation Date</th>
                <th>Horizon Date</th>
                <th>₹1,00,000 Updated in FD32?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>20/11</code></td><td>15/11</td><td>12/11</td><td>No — exceeding</td></tr>
              <tr><td><code>19/11</code></td><td>14/11</td><td>12/11</td><td>No — exceeding</td></tr>
              <tr><td><code>18/11</code></td><td>13/11</td><td>12/11</td><td>No — exceeding</td></tr>
              <tr><td><code>17/11</code></td><td>12/11</td><td>12/11</td><td><strong>Yes</strong> — not exceeding</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 3: Changing horizon --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> How to Change the Horizon Period (Months ↔ Days)</h2>
          <div className="callout purple">
            ❓ <strong>Q: How do you change the horizon period from months to
              days, or days to months?</strong> A: In
            <strong>infostructure <code>S066</code></strong>, opened with
            T-code <span className="tcode">OMO1</span> — double-click
            <code>S066</code> and set the period unit (day, week or month);
            the data is updated according to it.
          </div>
          <div className="callout red">
            ⚠️ <strong>Do not change it in the middle of a project.</strong>
            Changing the unit makes the existing credit data
            <strong>disappear from FD32</strong> (the 1 lakh just updated
            vanished), and the update programs must be run again to rebuild
            it — a real risk in a live system. The client decides at the
            start whether the horizon is in months or days; in real projects
            it is generally <strong>months, with a horizon period of 2
              months</strong>. In OVA8, pressing Enter turns the unit into
            <code>M</code>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Program (<span className="tcode">SE38</span>)</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>RVKRED77</code></td>
                <td><strong>Updates credit data</strong> — enter the credit control area (<code>P001</code>) and execute; after changing the unit back, FD32 again showed the full total (9 lakh 1 thousand across the earlier orders). Also used after a customer's risk category changes (e.g. medium to high risk due to bad payment history) so the credit data is refreshed</td>
              </tr>
              <tr>
                <td><code>RVKRED09</code></td>
                <td><strong>Rechecks blocked SD documents</strong> — e.g. a customer moved from high risk to low risk: orders already blocked are rechecked and released by the system</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 4: Document value --> */}
        <div className="card red">
          <h2><span className="badge">8</span> Document Value</h2>
          <div className="callout red">
            💡 If <strong>Document Value</strong> is checked and a
            <strong>maximum document value</strong> is maintained, then while
            creating a sales order, if the order value exceeds that maximum,
            the system <strong>blocks the order for credit</strong> — even if
            the customer still has credit limit left.
          </div>
          <div className="callout blue">
            📊 <strong>Worked example:</strong> maximum document value
            <strong>5 lakhs</strong>; customer credit limit raised to
            <strong>20 lakhs</strong> with 9 lakhs used (about 10.99 lakhs
            still free). An order for 500 units (₹5,00,000) is accepted; 501
            units is blocked with the message
            <em>"Credit check: maximum document value exceeded."</em> — a
            different message from the usual credit-limit-exceeded one.
          </div>
        </div>

        {/* <!-- Section 5: Critical fields --> */}
        <div className="card gold">
          <h2><span className="badge">9</span> Critical Fields</h2>
          <div className="callout gold">
            💡 If <strong>Critical Fields</strong> is checked (with Reaction
            and Status Block maintained, e.g. <code>C</code>), then while
            creating <strong>or changing</strong> a sales order, if the user
            changes any of the critical fields, the system
            <strong>blocks the order for credit</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Critical Field (Credit Management)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Payment terms</td></tr>
              <tr><td>2</td><td>Additional value days</td></tr>
              <tr><td>3</td><td>Fixed value date</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Location: sales document → <strong>item data → Billing
              tab</strong>.
          </p>
          <div className="callout blue">
            📊 <strong>Worked example:</strong> create an order for 1 lakh →
            double-click the item → Billing tab → change the payment terms
            (e.g. to <code>0001</code>) → message
            <em>"Critical credit data changed."</em>; on save the status shows
            <strong>credit check not OK</strong>. Changing additional value
            days or fixed value date gives the same message and block. It also
            works in <strong>change mode</strong>: an order saved untouched
            shows status OK, but changing additional value days to 10 days
            afterwards raises the message and, on save, blocks the order.
          </div>
        </div>

        {/* <!-- Section 6: Next review date --> */}
        <div className="card indigo">
          <h2><span className="badge">10</span> Next Review Date</h2>
          <div className="callout indigo">
            💡 If checked (Reaction <code>C</code>, Status Block checked) and
            a <strong>next review date</strong> is maintained in
            <span className="tcode">FD32</span>, then while creating a sales
            order, if the <strong>order date exceeds the next review
              date</strong>, the system blocks the order for credit.
          </div>
          <div className="callout blue">
            📊 <strong>Worked example:</strong> in FD32 the last review date
            is 31 Oct 2025 and the next review date 31 Oct 2026 — already
            passed (today 2 Nov). An order for 1 lakh gives
            <em>"Credit check: next customer check date has been
              passed."</em>
          </div>
          <div className="callout gold">
            📖 <strong>Number of days = grace days.</strong> With
            <code>5</code> days maintained, the system waits another 5 days
            after the review date: with review date 31st and today 2nd, a new
            order gives no message.
          </div>
        </div>

        {/* <!-- Section 7: Oldest open item --> */}
        <div className="card brown">
          <h2><span className="badge">11</span> Oldest Open Item</h2>
          <div className="callout brown">
            💡 If checked (Reaction <code>C</code>, Status Block checked),
            then while creating a sales order, <strong>even if one invoice is
              overdue</strong> for that customer, the system blocks the order.
            The message is <em>"Oldest of open items overdue."</em> The
            <strong>days field is grace days</strong>.
          </div>
          <h3>Making an Invoice Overdue for Practice</h3>
          <div className="stepper">
            <div className="step">Create an order for 1 lakh → delivery → <span className="tcode">MMPV</span> (open the posting period for company code <code>P100</code> by entering the date) → PGI → invoice (<span className="tcode">VF01</span>); accounting is not generated automatically, so use the flag in change mode to post it.</div>
            <div className="step">In accounting, double-click the customer line → change mode → the credit period is <strong>30 days</strong>; set the <strong>baseline date to 1 October</strong>. Due date = 30 October; today is 2 November with no payment → <strong>overdue</strong>.</div>
            <div className="step"><span className="tcode">FBL5N</span> → customer number, company code, date → Execute → <strong>Select Layout</strong> (middle icon) → scroll down → double-click <strong>Terms of Payment</strong> to show the status symbol column.</div>
            <div className="step">Create one more order for the customer → message <em>"Oldest of open items overdue"</em>; on save it blocks.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>FBL5N Symbol</th>
                <th>Meaning</th>
                <th>Baseline Date Used in the Demo</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Overdue symbol</td><td>Payment date passed, no payment received</td><td>1 October (due 30 Oct)</td></tr>
              <tr><td>Bell symbol</td><td><strong>Due</strong> — today is exactly the due date</td><td>3 October</td></tr>
              <tr><td>Not-due symbol</td><td>Not due today; due tomorrow or later</td><td>4 October</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>Grace days example:</strong> with <code>5</code> days
            maintained, due date 30 October is extended by 5 days (31st, 1st,
            2nd, 3rd, 4th) — orders are not blocked until after the 4th, so
            the same new order gives no message.
          </div>
        </div>

        {/* <!-- Section 8: Highest dunning level --> */}
        <div className="card pink">
          <h2><span className="badge">12</span> Highest Dunning Level</h2>
          <div className="callout pink">
            💡 <strong>Dunning</strong> means <strong>sending reminders to
              customers for making payment</strong> — one before the due date,
            one on the due date, and another if the due date is crossed
            without payment. The dunning process itself is
            <strong>FI configuration</strong>, not SD.
          </div>
          <div className="callout purple">
            📖 If <strong>Highest Dunning Level</strong> is checked and a
            dunning level number is maintained, then when the customer
            reaches that dunning level, the system <strong>blocks the next
              order</strong>. Example: maintain <code>2</code> — two reminders
            are tolerated, but after the second reminder new orders are
            blocked for credit.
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
              <tr><td>When is an open order not updated into credit management under Dynamic?</td><td>When its delivery creation date exceeds the horizon date</td></tr>
              <tr><td>What is the delivery creation date?</td><td>The material availability date or the transportation planning date, whichever is earlier — it depends on the pick/pack and loading times of the shipping point</td></tr>
              <tr><td>How do you change the horizon period from months to days or days to months?</td><td>In infostructure S066 via T-code OMO1 (set day, week or month). It should not be changed mid-project because FD32 data disappears</td></tr>
              <tr><td>Which program updates credit data, and which rechecks blocked documents?</td><td>RVKRED77 updates the credit data (per credit control area); RVKRED09 rechecks blocked SD documents</td></tr>
              <tr><td>What is the usual horizon period in real projects?</td><td>2 months (unit M); the client decides months or days at the start</td></tr>
              <tr><td>What does Document Value do?</td><td>Blocks an order whose value exceeds the maximum document value maintained, with the message "maximum document value exceeded"</td></tr>
              <tr><td>What are the critical fields in credit management and where are they?</td><td>Payment terms, additional value days, fixed value date — item data, Billing tab</td></tr>
              <tr><td>What happens when a critical field is changed?</td><td>Message "Critical credit data changed" and the order is blocked for credit — in both create and change mode</td></tr>
              <tr><td>What does Next Review Date do, and what are its days?</td><td>Blocks the order if the order date is past the next review date maintained in FD32; the number of days are grace days</td></tr>
              <tr><td>What does Oldest Open Item do?</td><td>Blocks the next order if even one invoice of the customer is overdue ("Oldest of open items overdue"); its days are grace days</td></tr>
              <tr><td>How do you check overdue items?</td><td>FBL5N with Select Layout → Terms of Payment symbols (overdue, due, not due)</td></tr>
              <tr><td>What is dunning, and who configures it?</td><td>Sending payment reminders to customers; configured by FI</td></tr>
              <tr><td>What does Highest Dunning Level do?</td><td>Blocks the next order once the customer reaches the maintained dunning level (e.g. 2)</td></tr>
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
                <th>T-Code / Program</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">OVA8</span></td><td>Automatic credit control and its controls</td></tr>
              <tr><td><span className="tcode">OMO1</span></td><td>View/change infostructure S066 — horizon period unit (day, week, month)</td></tr>
              <tr><td><span className="tcode">SE38</span> — <code>RVKRED77</code> / <code>RVKRED09</code></td><td>Update credit data / recheck blocked SD documents</td></tr>
              <tr><td><span className="tcode">FD32</span></td><td>Credit limit, horizon date, last and next review date</td></tr>
              <tr><td><span className="tcode">FBL5N</span></td><td>Customer line items — overdue / due / not-due symbols</td></tr>
              <tr><td><span className="tcode">MMPV</span></td><td>Open the posting period (company code P100) before PGI and invoicing</td></tr>
              <tr><td>SPRO → Define, Copy, Delete, Check Shipping Point</td><td>Loading time and pick/pack time (C, 2 and 3 days) for shipping point P102</td></tr>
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
              <tr><td>Dynamic example</td><td>Horizon 10 days from 2/11 = 12/11; delivery creation dates 15/11, 14/11, 13/11 not updated; 12/11 updated</td></tr>
              <tr><td>Shipping point P102</td><td>Loading time C = 2 days; pick/pack time C = 3 days</td></tr>
              <tr><td>Customer 617602</td><td>Risk category P01; credit limit 10 lakhs (later 20 lakhs for the document value demo)</td></tr>
              <tr><td>Horizon infostructure</td><td>S066 via OMO1; real projects usually 2 months (M)</td></tr>
              <tr><td>Update programs</td><td>RVKRED77 (update credit data, credit control area P001); RVKRED09 (recheck blocked SD documents)</td></tr>
              <tr><td>Document value</td><td>Maximum 5 lakhs; 500 units allowed, 501 blocked</td></tr>
              <tr><td>Critical fields</td><td>Payment terms, additional value days, fixed value date; message "Critical credit data changed"</td></tr>
              <tr><td>Next review date</td><td>FD32 last review 31 Oct 2025, next 31 Oct 2026; days = grace days (5 days example)</td></tr>
              <tr><td>Oldest open item</td><td>Credit period 30 days, baseline 1 Oct = overdue; grace days 5 delays the block until after 4 Nov</td></tr>
              <tr><td>Highest dunning level</td><td>Level 2 example — block after the second reminder</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture demonstrated the <strong>dynamic credit check</strong>
            in the system: with a 10-day horizon (horizon date 12/11) and
            loading and pick/pack times of 2 and 3 days on shipping point
            <code>P102</code>, orders for customer 617602 were updated into
            FD32 only when their delivery creation date no longer exceeded the
            horizon date (17/11 requested → 12/11). The horizon unit is
            changed in infostructure S066 via OMO1, but doing so mid-project
            makes FD32 data disappear, so the client fixes it at the start
            (usually 2 months); RVKRED77 rebuilds the credit data and
            RVKRED09 rechecks blocked documents after risk changes. The
            remaining OVA8 controls followed: <strong>Document
              Value</strong> (maximum order value, 5 lakhs example),
            <strong>Critical Fields</strong> (payment terms, additional value
            days, fixed value date — changes block the order, even in change
            mode), <strong>Next Review Date</strong> (block when the order
            date passes the FD32 review date; days are grace days),
            <strong>Oldest Open Item</strong> (block when any invoice is
            overdue, shown with FBL5N symbols; days are grace days) and
            <strong>Highest Dunning Level</strong> (block when the customer
            reaches the maintained dunning level; dunning is FI
            configuration). Open items are completed next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Delivery creation date vs. horizon date decides everything in Dynamic</strong> — shipping point pick/pack and loading times move it</li>
            <li><strong>Never change the horizon unit mid-project</strong> — decide months or days at the start (normally 2 months)</li>
            <li><strong>RVKRED77 refreshes, RVKRED09 rechecks</strong> — know which program does which</li>
            <li><strong>Several controls block the order for different reasons</strong> — document value, critical fields, review date, overdue item, dunning level — each with its own message</li>
            <li><strong>Days on review date and oldest open item are grace days</strong></li>
            <li><strong>Reaction and Status Block must be maintained</strong> for these controls to act</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the remaining open item controls, completing credit management controls.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 108 Notes — Credit Management Controls, Part 2 🎓
      </p>
    </div>
  );
};

export default Freegoods108;
