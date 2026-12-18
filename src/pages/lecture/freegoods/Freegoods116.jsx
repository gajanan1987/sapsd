const Freegoods116 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-green">
        <h1>
          ⚙️ Lecture 116 — Third Party Process Configuration
        </h1>
        <p>
          SAP SD | The four configuration points of the third party process —
          item category group BANS, item category TAS (billing relevance F),
          schedule line category CS (order type NB, item category 5, account
          assignment category 1) and copy control VTFA (billing quantity F) —
          each demonstrated, with the interview questions that follow
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lectures 114–115 covered the third party <strong>process</strong>,
            practice, automatic PO and the important questions. Today explains
            the <strong>configuration</strong> behind it — the settings that
            make the process behave that way. Third party with shipping
            notification and third party returns follow next class.
          </div>
        </div>

        {/* <!-- Section 1: BANS --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Item Category Group <code>BANS</code></h2>
          <div className="callout teal">
            💡 If the material is a <strong>third party material</strong>,
            maintain its <strong>Item Category Group as <code>BANS</code></strong>
            (material master, Sales view). This is the first and most
            important configuration point.
          </div>
        </div>

        {/* <!-- Section 2: TAS --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Item Category <code>TAS</code> — Billing Relevance <code>F</code></h2>
          <div className="callout orange">
            💡 In the third party process the system determines item category
            <strong><code>TAS</code></strong>. Its main control is <strong>Billing
              Relevance <code>F</code></strong>: <strong>without MIRO, the
                system will not allow the invoice to the customer to be
                created.</strong> (Check in <span className="tcode">VOV7</span> → TAS →
            billing relevance <code>F</code>.)
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">VA01</span> → <code>P100</code>/<code>P1</code>/<code>P1</code>, customer <code>100640</code>, third party material, quantity 100 → Continue → Save. The PO is created <strong>automatically</strong> (PO <code>22581</code>) because Create PO Automatic was configured last class.</div>
            <div className="step"><span className="tcode">VF01</span> with the order number <strong>before MIRO</strong> → "Not processed"; Edit → Log: <em>"No open billing quantity has been determined."</em> The invoice cannot be created.</div>
            <div className="step"><span className="tcode">MIRO</span> → company code <code>P100</code>, invoice date, PO <code>22581</code> → Payment tab baseline date → Tax: calculate tax → Basic Data amount <strong>70,800</strong> (100 × 600 = 60,000 + 18% tax) → Save.</div>
            <div className="step"><span className="tcode">VF01</span> again → now the invoice is <strong>allowed</strong>.</div>
          </div>
          <h3>Create PO Automatic (Item Category)</h3>
          <div className="callout gold">
            📖 If <strong>Create PO Automatic</strong> is checked, the system
            <strong>automatically generates the PO while the sales order is
              created</strong> in the <strong>third party process and the IPO
                process</strong> (IPO is covered later).
          </div>
        </div>

        {/* <!-- Section 3: CS --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Schedule Line Category <code>CS</code></h2>
          <div className="callout purple">
            💡 In the third party process the system determines schedule line
            category <strong><code>CS</code></strong> (check in
            <span className="tcode">VOV6</span>). Its three main controls:
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Control</th>
                <th>Value</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Order Type</td><td><code>NB</code></td><td>Generates the <strong>PR automatically in the background</strong> while creating the sales order</td></tr>
              <tr><td>Item Category</td><td><code>5</code></td><td>In <strong>third party with shipping notification</strong>, a MIGO is treated as a <strong>dummy MIGO</strong> — stock is not updated</td></tr>
              <tr><td>Account Assignment Category</td><td><code>1</code></td><td>The <strong>main integration</strong> — passes customer, quantity and delivery date information from order to PR and PR to PO</td></tr>
            </tbody>
          </table>

          <h3>Item Category 5 — Third Party With Shipping Notification</h3>
          <div className="callout blue">
            📖 <strong>Normal process:</strong> vendor delivers and raises the
            invoice. <strong>With shipping notification:</strong> by agreement
            the vendor invoices only at <strong>month-end</strong>, so on
            delivery (e.g. mid-month) the vendor sends just a <strong>shipping
              notification (delivery challan)</strong>. On receiving it the
            company does <span className="tcode">MIGO</span>; this MIGO is a
            <strong>dummy MIGO</strong> — it only records how much the vendor
            delivered, <strong>stock is not updated</strong>. The customer
            invoice is then raised based on this MIGO. The full process is
            taught next class.
          </div>

          <h3>Account Assignment Category 1 — Two-Way Updates</h3>
          <div className="callout green">
            ✅ It passes <strong>customer information, quantity information and
              delivery date information</strong> from order → PR → PO, and the
            updates work <strong>both ways</strong>: a quantity or delivery
            date changed in the order updates the PO, and a quantity or
            delivery date changed in the PO updates the sales order.
          </div>
        </div>

        {/* <!-- Section 4: VTFA --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Copy Control <span className="tcode">VTFA</span> — Billing Quantity <code>F</code></h2>
          <div className="callout red">
            💡 In copy controls between <strong>sales document → invoice</strong>
            (<span className="tcode">VTFA</span>: billing type <code>PPF2</code> ←
            <code>POR</code> → item <code>TAS</code> → Details), the field
            <strong>Billing Quantity <code>F</code></strong> copies the
            <strong>quantity from MIRO to the invoice</strong> while creating
            the customer invoice in the third party process.
          </div>
          <div className="callout gold">
            📊 <strong>Example:</strong> order, PR and PO are for 100, but the
            vendor delivers only <strong>70</strong> and invoices 70. The
            customer invoice must copy <strong>70, not 100</strong> — that is
            Billing Quantity <code>F</code>.
          </div>
          <div className="stepper">
            <div className="step">Order for 100 (PO <code>22582</code> created automatically) → <span className="tcode">MIRO</span> → change the quantity to <strong>70</strong>.</div>
            <div className="step">Error: <em>"Maintain tolerance limits for tolerance key PP."</em> Fix: double-click the error → <strong>Define Tolerance Limits / Set Tolerance Limits</strong> → copy the standard company code <code>1000</code> + key <code>PP</code> combination to <code>P100</code> → Save → go back and MIRO again.</div>
            <div className="step">The value does not change automatically — enter <strong>42,000</strong> (600 × 70) → calculate tax → amount <strong>49,560</strong> → Save. <span className="tcode">VF01</span> now copies <strong>70</strong> to the invoice.</div>
            <div className="step">When the vendor delivers the remaining 30: second MIRO with reference to the same PO shows <strong>30</strong> → amount <strong>21,240</strong> → Save → <span className="tcode">VF01</span> creates one more invoice for the remaining 30.</div>
          </div>
          <p className="note-text">
            📌 The audio explains MIGO as "movement in/goods out" and the
            tolerance key as PP/VP before settling on <strong>PP</strong>; the
            notes use MIGO as the goods movement transaction and key
            <code>PP</code>.
          </p>
        </div>

        {/* <!-- Section 5: Interview questions --> */}
        <div className="card indigo">
          <h2><span className="badge">🎯</span> The Seven Expected Interview Questions</h2>
          <div className="callout indigo">
            💡 All answers draw on the same four points; there are two
            question styles — "what is the configuration" and "what is the
            purpose of …".
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>What is the configuration for the third party process?</td><td>Four points: <code>BANS</code>, <code>TAS</code>, <code>CS</code> and copy controls (<span className="tcode">VTFA</span>)</td></tr>
              <tr><td>2</td><td>What is the integration in the third party configuration?</td><td>Three: item category <code>TAS</code> (billing relevance F); schedule line category <code>CS</code> (order type NB, item category 5, account assignment category 1); copy controls (billing quantity F)</td></tr>
              <tr><td>3</td><td>What is the main integration in the third party process?</td><td>Account assignment category <code>1</code> in schedule line category <code>CS</code>; also, third party is an <strong>integration between the SD and MM modules</strong></td></tr>
              <tr><td>4</td><td>Purpose of order type <code>NB</code> in <code>CS</code>? (or: how does the system create the PR automatically in the background?)</td><td>Generates the PR automatically in the background while creating the sales order</td></tr>
              <tr><td>5</td><td>Purpose of item category <code>5</code> in <code>CS</code>?</td><td>Even if MIGO is done in third party with shipping notification, it is a dummy MIGO and stock is not updated</td></tr>
              <tr><td>6</td><td>Purpose of account assignment category <code>1</code> in <code>CS</code>?</td><td>Passes customer, quantity and delivery date information from order to PR and PR to PO</td></tr>
              <tr><td>7</td><td>Purpose of billing relevance <code>F</code> in <code>TAS</code>? (or: where is the control that no customer invoice is allowed without MIRO?)</td><td>Billing relevance F — without MIRO the system will not allow the customer invoice</td></tr>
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
              <tr><td>Which item category group and item category does a third party material get?</td><td>Item category group BANS; the system determines item category TAS</td></tr>
              <tr><td>What happens if you try VF01 before MIRO?</td><td>Not processed — "No open billing quantity has been determined"</td></tr>
              <tr><td>What does Create PO Automatic do, and for which processes?</td><td>Creates the PO automatically while creating the sales order — in the third party process and IPO process</td></tr>
              <tr><td>Which schedule line category does third party use, and what are its main controls?</td><td>CS — order type NB, item category 5, account assignment category 1</td></tr>
              <tr><td>What is third party with shipping notification (brief)?</td><td>The vendor sends only a shipping notification and invoices at month-end; the company does a dummy MIGO (no stock update) and invoices the customer based on it</td></tr>
              <tr><td>If the quantity is changed in the order or PO, or the delivery date, what happens?</td><td>It updates in the other document in both directions, through account assignment category 1</td></tr>
              <tr><td>What does billing quantity F do?</td><td>Copies the quantity from MIRO to the customer invoice — e.g. 70 delivered of 100 ordered gives an invoice for 70, then 30</td></tr>
              <tr><td>Which error appears when the MIRO quantity is changed, and how is it solved?</td><td>"Maintain tolerance limits for tolerance key PP" — define tolerance limits by copying 1000 + PP to the company code</td></tr>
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
              <tr><td><span className="tcode">VOV7</span></td><td>Item category <code>TAS</code> — billing relevance F, Create PO Automatic</td></tr>
              <tr><td><span className="tcode">VOV6</span></td><td>Schedule line category <code>CS</code> — order type NB, item category 5, account assignment category 1</td></tr>
              <tr><td><span className="tcode">VTFA</span></td><td>Copy control sales document → invoice — billing quantity F</td></tr>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VF01</span></td><td>Create third party order / customer invoice</td></tr>
              <tr><td><span className="tcode">MIRO</span></td><td>Enter vendor invoice (opens the way to the customer invoice)</td></tr>
              <tr><td><span className="tcode">MIGO</span></td><td>Goods movement — dummy MIGO for shipping notification</td></tr>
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
              <tr><td>Third party objects</td><td>Item category group <code>BANS</code>; item category <code>TAS</code>; schedule line category <code>CS</code></td></tr>
              <tr><td>TAS controls</td><td>Billing relevance <code>F</code>; Create PO Automatic</td></tr>
              <tr><td>CS controls</td><td>Order type <code>NB</code>; item category <code>5</code>; account assignment category <code>1</code></td></tr>
              <tr><td>Copy control</td><td><code>VTFA</code>: <code>PPF2</code> ← <code>POR</code>, item <code>TAS</code>, billing quantity <code>F</code></td></tr>
              <tr><td>Demo numbers</td><td>Orders for 100; POs 22581 / 22582; MIRO 70,800; partial MIRO 70 units → 49,560, then 30 units → 21,240; vendor price 600</td></tr>
              <tr><td>Tolerance fix</td><td>Copy 1000 + key PP to <code>P100</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The third party configuration comes down to four points. Material
            item category group <code>BANS</code> makes the system determine
            item category <code>TAS</code>, whose <strong>billing relevance
              F</strong> blocks the customer invoice until MIRO is done (shown
            live: "No open billing quantity has been determined" before MIRO,
            success after). <strong>Create PO Automatic</strong> in the item
            category creates the PO when the order is saved. The determined
            schedule line category <code>CS</code> carries <strong>order type
              NB</strong> (automatic PR), <strong>item category 5</strong>
            (dummy MIGO and no stock update in third party with shipping
            notification) and <strong>account assignment category 1</strong>
            (customer, quantity and delivery date passed from order to PR to
            PO, with updates working both ways). Finally, copy control
            <span className="tcode">VTFA</span> <strong>billing quantity F</strong>
            copies the MIRO quantity to the customer invoice, demonstrated
            with partial deliveries of 70 and then 30 out of 100, after fixing
            the PP tolerance key error. Seven standard interview questions
            summarize the topic.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Four configuration points</strong> — BANS, TAS, CS, VTFA</li>
            <li><strong>Billing relevance F = no invoice without MIRO</strong></li>
            <li><strong>NB, 5, 1 in CS</strong> — automatic PR, dummy MIGO, information integration</li>
            <li><strong>Billing quantity F invoices what the vendor delivered</strong>, not what was ordered</li>
            <li><strong>Third party integrates SD and MM</strong></li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> third party with shipping notification and the third party return process.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 116 Notes — Third Party Process Configuration 🎓
      </p>
    </div>
  );
};

export default Freegoods116;
