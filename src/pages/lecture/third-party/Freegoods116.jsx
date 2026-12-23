const Freegoods116 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-green">
        <h1>⚙️ Lecture 116 — Third Party Process: Configuration &amp; Q&amp;A</h1>
        <p>SAP SD | Item category group BANS, item category TAS, schedule line category CS, copy control VTFA, partial vendor delivery and interview questions</p>
      </div>
      <div className="container">

        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">💡 The last class covered the <strong>third party process</strong> and its important questions. This class covers its <strong>configuration</strong>, proves each control in the system and repeats the questions interviewers ask.</div>
          <div className="flow">
            <div className="flow-step">Sales order</div><span className="arrow">→</span>
            <div className="flow-step">PR</div><span className="arrow">→</span>
            <div className="flow-step">PO</div><span className="arrow">→</span>
            <div className="flow-step">Vendor delivers to customer</div><span className="arrow">→</span>
            <div className="flow-step">MIRO</div><span className="arrow">→</span>
            <div className="flow-step">Customer invoice</div>
          </div>
        </div>

        <div className="card teal">
          <h2><span className="badge">1</span> Configuration at a Glance</h2>
          <table className="table-reponsive">
            <thead><tr><th>#</th><th>Object</th><th>Value</th><th>Main Control</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>Item category group (material master)</td><td><code>BANS</code></td><td>Identifies a third party material</td></tr>
              <tr><td>2</td><td>Item category</td><td><code>TAS</code></td><td>Billing relevance <code>F</code>; Create PO Automatic</td></tr>
              <tr><td>3</td><td>Schedule line category</td><td><code>CS</code></td><td>Order type <code>NB</code>, item category <code>5</code>, account assignment category <code>1</code></td></tr>
              <tr><td>4</td><td>Copy control sales document → invoice (<span className="tcode">VTFA</span>)</td><td>Item <code>TAS</code></td><td>Billing quantity <code>F</code></td></tr>
            </tbody>
          </table>
          <div className="callout gold">📖 <strong>Point 1:</strong> if the material is a third party material, maintain item category group <code>BANS</code>. <strong>Point 2:</strong> in the third party process the system then determines item category <code>TAS</code>.</div>
        </div>

        <div className="card orange">
          <h2><span className="badge">2</span> Item Category TAS — Billing Relevance F</h2>
          <p>Check in <span className="tcode">VOV7</span> → <code>TAS</code> → Details. Billing relevance must be <code>F</code>. It controls that <strong>without MIRO, the system will not allow you to create the invoice to the customer</strong>. The company bills the customer only after the vendor has billed the company.</p>
          <h3>System Proof</h3>
          <div className="stepper">
            <div className="step step-orange">Create a third party order: order type <code>POR</code>, sales area <code>P100</code>/<code>P1</code>/<code>P1</code>, customer <code>100641</code>, material <code>P3rd1</code> (third party), quantity <strong>100</strong> → <strong>Continue</strong> on the pop-up → Save (order <code>20919</code>).</div>
            <div className="step step-orange">Because Create PO Automatic was configured in the last class, the <strong>PO is generated automatically</strong>. Open the order in change mode to see the number (<code>22581</code>).</div>
            <div className="step step-orange">Try <span className="tcode">VF01</span> for order <code>20919</code> <strong>before MIRO</strong> → document is <em>not processed</em>. Edit → Log shows that <strong>no open billing quantity</strong> has been determined.</div>
            <div className="step step-orange"><span className="tcode">MIRO</span>: company code <code>P100</code>, invoice date, PO <code>22581</code> → Payment tab: baseline date → Tax tab: calculate tax → Basic Data: amount <strong>70,800</strong> → Save.</div>
            <div className="step step-orange">Run <span className="tcode">VF01</span> again → the system now <strong>allows the customer invoice</strong>.</div>
          </div>
        </div>

        <div className="card purple">
          <h2><span className="badge">3</span> Item Category TAS — Create PO Automatic</h2>
          <p>This is the second control on the item category. If it is checked, then while creating the sales order in the <strong>third party process</strong> and the <strong>IPO (individual purchase order) process</strong>, the system <strong>automatically generates the PO</strong>. IPO is discussed later.</p>
          <div className="callout purple">🔗 Lecture 115 covered the full automatic PO setup: PO data in the sales organization, plus the material master, vendor master, info record and source list.</div>
        </div>

        <div className="card green">
          <h2><span className="badge">4</span> Schedule Line Category CS</h2>
          <p>In the third party process the system determines schedule line category <code>CS</code>. Check it in <span className="tcode">VOV6</span> → <code>CS</code>. It has three main controls.</p>
          <table className="table-reponsive">
            <thead><tr><th>Control</th><th>What It Does</th></tr></thead>
            <tbody>
              <tr><td>Order type <code>NB</code></td><td>Generates the <strong>PR automatically in the background</strong> while the third party sales order is created (NB is the purchase requisition document type)</td></tr>
              <tr><td>Item category <code>5</code></td><td>When MIGO is done in third party (with shipping notification), the system treats it as a <strong>dummy MIGO</strong> and <strong>stock is not updated</strong></td></tr>
              <tr><td>Account assignment category <code>1</code></td><td>Passes <strong>customer information, quantity and delivery date</strong> from order → PR and PR → PO</td></tr>
            </tbody>
          </table>
          <div className="callout green">⭐ <strong>Main integration:</strong> account assignment category <code>1</code> in schedule line category <code>CS</code>. Third party is an integration between the <strong>SD and MM</strong> modules.</div>
        </div>

        <div className="card indigo">
          <h2><span className="badge">5</span> Third Party with Shipping Notification (Introduction)</h2>
          <p>This variant explains why item category <code>5</code> matters. The full process is covered next class.</p>
          <div className="compare-grid">
            <div className="compare-col cc-calc">
              <h4>Normal third party</h4>
              <ul><li>Vendor delivers to the customer</li><li>Vendor raises the invoice to the company</li><li>Company does MIRO, then bills the customer</li></ul>
            </div>
            <div className="compare-col cc-base">
              <h4>With shipping notification</h4>
              <ul><li>Agreement: vendor invoices <strong>only at month end</strong></li><li>On delivery, vendor sends a shipping notification (delivery challan)</li><li>Company does <strong>MIGO</strong> and bills the customer on that basis</li><li>MIRO is done when the month-end invoice arrives</li></ul>
            </div>
          </div>
          <div className="callout indigo">📖 <strong>Why a dummy MIGO?</strong> A normal MIGO (goods movement) updates stock. Here the goods never reach the company, so MIGO only records <strong>how much the vendor delivered</strong>. Example: on 13 November the vendor cannot raise the invoice yet, but the company can record the delivery.</div>
          <p className="note-text">📌 <strong>To confirm next class:</strong> billing before MIRO does not fit billing quantity F (invoice receipt quantity). In standard SAP, billing on the goods receipt quantity uses billing quantity <code>E</code>, so this variant normally needs its own settings.</p>
        </div>

        <div className="card red">
          <h2><span className="badge">6</span> Copy Control VTFA — Billing Quantity F</h2>
          <div className="path"><span className="node">VTFA</span><span className="sep">→</span><span className="node">Change mode</span><span className="sep">→</span><span className="node">PPF2 ← POR</span><span className="sep">→</span><span className="node">Item TAS</span><span className="sep">→</span><span className="node">Details</span></div>
          <p>Billing quantity <code>F</code> <strong>copies the quantity from MIRO to the customer invoice</strong> in the third party process.</p>
          <div className="callout gold">📊 <strong>Example:</strong> order, PR and PO are all for <strong>100</strong>, but the vendor has and delivers only <strong>70</strong> and invoices 70. The customer invoice copies <strong>70, not 100</strong>.</div>
        </div>

        <div className="card cyan">
          <h2><span className="badge">7</span> Live Practice — Partial Delivery (70 + 30)</h2>
          <div className="stepper">
            <div className="step step-teal">Create an order for <strong>100</strong> and save. The automatic PO is <code>22582</code>.</div>
            <div className="step step-teal"><span className="tcode">MIRO</span> for PO <code>22582</code> → change quantity to <strong>70</strong> → error: <em>maintain tolerance limits for tolerance key PP</em>.</div>
            <div className="step step-teal">Fix: double-click the error → Define Tolerance Limits → copy the standard entry <strong>1000 + PP</strong> to <strong>P100 + PP</strong> → Enter → Save. Go back to MIRO; the quantity is now accepted.</div>
            <div className="step step-teal">The amount did not adjust with the quantity, so it was entered manually: 600 × 70 = <strong>42,000</strong>. Calculate tax → Basic Data amount <strong>49,560</strong> → Save. In real projects the value should adjust automatically.</div>
            <div className="step step-teal">Create the customer invoice → it copies <strong>70</strong>.</div>
            <div className="step step-teal">Later the vendor delivers the other 30 → second <span className="tcode">MIRO</span> against the same PO (shows 30) → baseline date → calculate tax → amount <strong>21,240</strong> → Save.</div>
            <div className="step step-teal">Create a second customer invoice → it copies <strong>30</strong>.</div>
          </div>
          <table className="table-reponsive">
            <thead><tr><th>MIRO</th><th>Qty</th><th>Value @ 600</th><th>Tax 18%</th><th>Total</th><th>Customer Invoice Qty</th></tr></thead>
            <tbody>
              <tr><td>Full delivery (PO 22581)</td><td>100</td><td>60,000</td><td>10,800</td><td><span className="price-final">70,800</span></td><td>100</td></tr>
              <tr><td>Partial 1 (PO 22582)</td><td>70</td><td>42,000</td><td>7,560</td><td><span className="price-final">49,560</span></td><td>70</td></tr>
              <tr><td>Partial 2 (PO 22582)</td><td>30</td><td>18,000</td><td>3,240</td><td><span className="price-final">21,240</span></td><td>30</td></tr>
            </tbody>
          </table>
          <p className="note-text">📌 <strong>Added for reference (not said in class):</strong> PP is the price variance tolerance key. The same setting is reached with <span className="tcode">OMR6</span>.</p>
        </div>

        <div className="card purple">
          <h2><span className="badge">❓</span> Important Interview Questions &amp; Answers</h2>
          <p className="note-text">The same point is often asked two ways: “What is the purpose of this control?” or “Where is the control for this behaviour?”</p>
          <table className="table-reponsive">
            <thead><tr><th>Question</th><th>Answer</th></tr></thead>
            <tbody>
              <tr><td>What is the configuration for the third party process?</td><td>Explain four points: item category group BANS; item category TAS (billing relevance F, Create PO Automatic); schedule line category CS (NB, 5, 1); VTFA billing quantity F</td></tr>
              <tr><td>What is the integration in third party configuration?</td><td>Billing relevance F in TAS; NB, 5 and 1 in CS; billing quantity F in VTFA</td></tr>
              <tr><td>What is the <em>main</em> integration?</td><td>Account assignment category 1 in schedule line category CS</td></tr>
              <tr><td>Third party integrates which modules?</td><td>SD and MM</td></tr>
              <tr><td>What is the purpose of order type NB in CS? / How is the PR created automatically?</td><td>Order type NB generates the PR in the background while the sales order is created</td></tr>
              <tr><td>What is the purpose of item category 5 in CS?</td><td>MIGO is treated as a dummy MIGO and stock is not updated</td></tr>
              <tr><td>What is the purpose of account assignment category 1 in CS?</td><td>Passes customer, quantity and delivery date information from order to PR to PO</td></tr>
              <tr><td>What is the purpose of billing relevance F in TAS? / Where is the control that blocks invoicing without MIRO?</td><td>Billing relevance F: no customer invoice without MIRO</td></tr>
              <tr><td>What does Create PO Automatic do?</td><td>Generates the PO automatically when the order is created (third party and IPO)</td></tr>
              <tr><td>Ordered 100, vendor invoiced 70. What does the customer invoice show, and why?</td><td>70, copied from MIRO because of billing quantity F in VTFA</td></tr>
              <tr><td>Can the remaining 30 be billed later?</td><td>Yes, after a second MIRO against the same PO</td></tr>
              <tr><td>MIRO gives a tolerance key PP error. What do you do?</td><td>Maintain tolerance limits for PP for the company code (copy from 1000)</td></tr>
            </tbody>
          </table>
        </div>

        <div className="card teal">
          <h2><span className="badge">🔢</span> Important Transaction Codes &amp; Purpose</h2>
          <table className="table-reponsive">
            <thead><tr><th>T-Code</th><th>Purpose</th></tr></thead>
            <tbody>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VA02</span></td><td>Create the order / view the PR and PO</td></tr>
              <tr><td><span className="tcode">VOV7</span></td><td>Item category TAS: billing relevance, Create PO Automatic</td></tr>
              <tr><td><span className="tcode">VOV6</span></td><td>Schedule line category CS: order type, item category, account assignment category</td></tr>
              <tr><td><span className="tcode">VTFA</span></td><td>Copy control sales document → invoice: billing quantity</td></tr>
              <tr><td><span className="tcode">MIRO</span></td><td>Enter the vendor’s invoice</td></tr>
              <tr><td><span className="tcode">MIGO</span></td><td>Record the vendor’s shipping notification (dummy goods receipt)</td></tr>
              <tr><td><span className="tcode">VF01</span></td><td>Create the customer invoice</td></tr>
              <tr><td><span className="tcode">OMR6</span></td><td>Invoice verification tolerance limits (reference addition)</td></tr>
            </tbody>
          </table>
        </div>

        <div className="card gold">
          <h2><span className="badge">⚙️</span> Important Configuration Topics &amp; Values</h2>
          <table className="table-reponsive">
            <thead><tr><th>Topic</th><th>Value / Detail</th></tr></thead>
            <tbody>
              <tr><td>Item category group</td><td>BANS</td></tr>
              <tr><td>Item category</td><td>TAS: billing relevance F, Create PO Automatic checked</td></tr>
              <tr><td>Schedule line category</td><td>CS: order type NB, item category 5, account assignment category 1</td></tr>
              <tr><td>Copy control</td><td>VTFA: PPF2 ← POR, item TAS, billing quantity F</td></tr>
              <tr><td>Tolerance limits</td><td>Key PP: copy 1000 to company code P100</td></tr>
              <tr><td>Practice data</td><td>Customer 100641; material P3rd1; order 20919; POs 22581 and 22582; vendor price 600; tax 18%</td></tr>
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>A third party material carries item category group <code>BANS</code>, which leads to item category <code>TAS</code> and schedule line category <code>CS</code>. In TAS, billing relevance <code>F</code> blocks the customer invoice until MIRO is done, and Create PO Automatic generates the PO with the order. In CS, order type <code>NB</code> creates the PR, item category <code>5</code> makes MIGO a dummy with no stock update, and account assignment category <code>1</code> carries customer, quantity and date information to purchasing, which is the main SD–MM integration. In VTFA, billing quantity <code>F</code> bills the customer for the quantity in MIRO, so a 70 + 30 delivery produces two invoices.</p>
          <div className="callout green">📅 <strong>Next class:</strong> third party with shipping notification and the third party returns process.</div>
        </div>

      </div>
      <p className="footer-note">Lecture 116 Notes — Third Party Process: Configuration &amp; Q&amp;A 🎓</p>
    </div>
  );
};

export default Freegoods116;
