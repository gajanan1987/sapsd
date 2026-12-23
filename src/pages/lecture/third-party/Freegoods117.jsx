const Freegoods117 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-red">
        <h1>
          📨 Lecture 117 — Third Party With Shipping Notification &amp; Returns
        </h1>
        <p>
          SAP SD | Common MIRO and invoice errors (OBA4 and others), the
          third party with shipping notification process and its two
          configuration changes, a live MIGO demo, and the third party returns
          process with its four configuration steps
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap + errors --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off — Practice Errors</h2>
          <div className="callout blue">
            💡 Lecture 116 completed the standard third party configuration.
            The class opened by clearing practice errors; the third party and
            pricing question sets (about <strong>25 questions</strong>) are
            the most important for interviews.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Error</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>"Maintain tolerance limits for tolerance key PP" (MIRO quantity change)</td>
                <td>As in Lecture 116: define tolerance limits, copying 1000 + key <code>PP</code> to your company code</td>
              </tr>
              <tr>
                <td>"<strong>No amount authorization</strong> for customers or vendors in company code"</td>
                <td><span className="tcode">OBA4</span> → copy company code <code>1000</code> to <code>P100</code> → Enter → Save. <strong>Leave the tolerance group blank</strong>; <span className="tcode">OB57</span> assignment is <em>not required</em>. Do not create a tolerance group — it causes problems later</td>
              </tr>
              <tr>
                <td>"Error in account determination" after creating the customer invoice</td>
                <td>Not related to third party — some G/L accounts are missing. <span className="tcode">VF02</span> → <strong>Revenue Account Analysis</strong> shows the problem</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 1: Shipping notification process --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Third Party With Shipping Notification — Process</h2>
          <div className="callout teal">
            💡 <strong>When is it used?</strong> If the company has an
            <strong>agreement with the vendor to raise the invoice only at
              month-end</strong>. When the vendor delivers goods to the customer
            mid-month, the vendor cannot invoice yet and sends only a
            <strong>shipping notification (delivery challan)</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Customer places the order</td></tr>
              <tr><td>2</td><td>System generates the PR; PR converted to PO</td></tr>
              <tr><td>3</td><td>PO sent to the vendor; the vendor delivers directly to the customer</td></tr>
              <tr><td>4</td><td>Vendor sends the <strong>shipping notification / delivery challan</strong> (no invoice yet)</td></tr>
              <tr><td>5</td><td>On receiving it, the company does <span className="tcode">MIGO</span> (a dummy MIGO that records the delivered quantity) and <strong>invoices the customer immediately</strong></td></tr>
              <tr><td>6</td><td><strong>Month-end:</strong> the vendor sends the invoice and the company does <span className="tcode">MIRO</span> (last step)</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>Key difference:</strong> in the normal third party
            process the customer invoice needs MIRO first; here the customer
            invoice is based on <strong>MIGO</strong> and MIRO comes later.
            MIGO also tells the company how much quantity the vendor actually
            delivered.
          </div>
        </div>

        {/* <!-- Section 2: Configuration changes --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Configuration Changes for Shipping Notification</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Where</th>
                <th>Change</th>
                <th>Effect</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td><span className="tcode">VOV7</span> → item category <code>TAS</code></td>
                <td>Billing relevance <strong><code>G</code></strong> (normal is <code>F</code>)</td>
                <td><strong>Without MIGO</strong>, the system will not allow the customer invoice</td>
              </tr>
              <tr>
                <td>2</td>
                <td><span className="tcode">VTFA</span> → billing type F2 (<code>PPF2</code>) ← order (<code>POR</code>) → item <code>TAS</code> → Details</td>
                <td>Billing quantity <strong><code>E</code></strong> (normal is <code>F</code>)</td>
                <td>Copies the quantity <strong>from MIGO to the invoice</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 3: Demo --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Live Demonstration</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">VA01</span> → order, customer <code>100640</code>, third party material → Save. The PO is created automatically (PO <code>22583</code>).</div>
            <div className="step"><strong>Check Goods Receipt on the PO:</strong> open the PO (from Document Flow) → change mode → <strong>Delivery tab → check Goods Receipt</strong> → Save. This must be done for a manual PO too, otherwise MIGO is not possible.</div>
            <div className="step"><span className="tcode">MIGO</span> → enter the PO number → Enter. If a plant is defaulted, <strong>remove it</strong> and press Enter again (otherwise an error). Scroll down → check <strong>Item OK</strong> → Check → Post.</div>
            <div className="step">Error <em>"Interval 50 does not exist for object RF_BELEG"</em> → <span className="tcode">FBN1</span> → company code <code>P100</code> → Change Intervals → interval <code>50</code>, year 2026, from <code>400000</code> to <code>499999</code> → Save → repeat Check and Post.</div>
            <div className="step"><span className="tcode">VF01</span> → the invoice is now allowed <strong>without MIRO</strong>.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>If no accounting document is generated:</strong>
            <span className="tcode">VF02</span> → click the accounting flag first
            (it shows the error); if no error, open <strong>Revenue Account
              Determination</strong> analysis. Check the customer's account
            assignment group (<code>P1</code>), the material's account
            assignment group (<code>P1</code>, trading goods) and the account
            key; if the standard 01/03 groups show, enter your groups manually
            in the invoice header/item before posting, but <strong>fix them
              later in the customer and material masters</strong> so you do not
            have to change every invoice.
          </div>
        </div>

        {/* <!-- Section 4: Returns --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Third Party Returns</h2>
          <div className="callout red">
            💡 When the customer finds damaged or defective goods, the customer
            informs the company, and the <strong>third party returns
              process</strong> runs:
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Company creates the <strong>return order</strong></td></tr>
              <tr><td>2</td><td>System generates the PR; PR converted to a <strong>return PO</strong></td></tr>
              <tr><td>3</td><td>Return PO sent to the vendor</td></tr>
              <tr><td>4</td><td>The company's employee returns the goods from the customer's place to the vendor (<strong>return delivery</strong>)</td></tr>
              <tr><td>5</td><td>On receiving the goods, the vendor sends a <strong>credit memo</strong> to the company</td></tr>
              <tr><td>6</td><td>On receiving the credit memo, the company does <span className="tcode">MIRO</span></td></tr>
              <tr><td>7</td><td>Company creates the <strong>return invoice</strong> to the customer</td></tr>
            </tbody>
          </table>
          <h3>Configuration for Third Party Returns (4 Steps)</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>T-Code</th>
                <th>Setting</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><span className="tcode">VOV7</span></td><td>Item category <strong><code>TASG</code></strong> (returns): <strong>billing relevance <code>F</code></strong> and <strong>Returns checked</strong> — cross-check both</td></tr>
              <tr><td>2</td><td><span className="tcode">VOV4</span></td><td>Item category determination: <code>RE</code> + <code>BANS</code> + no usage + no higher level = <code>TASG</code> (system standard shows <code>REN</code> — change it to <code>TASG</code>)</td></tr>
              <tr><td>3</td><td><span className="tcode">VOV5</span></td><td>Schedule line category determination: <code>TASG</code> + MRP type blank = <code>CS</code> (change if different)</td></tr>
              <tr><td>4</td><td><span className="tcode">VTFA</span></td><td>Copy control <code>RE</code> → <code>RE</code> → item <code>TASG</code> (if missing, copy <code>REN</code> and change the item category to <code>TASG</code>): <strong>copy requirement <code>028</code></strong>, <strong>billing quantity <code>F</code></strong> → Enter → Save</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The item category appears in the audio as "TSG/TASG"; it is
            written <code>TASG</code>, consistent with Lecture 53. The live
            returns demo and the IPO process follow next class.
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
              <tr><td>Explain the third party with shipping notification process.</td><td>Order → PR → PO → vendor delivers and sends only a shipping notification (delivery challan) → MIGO → customer invoice; at month-end the vendor invoices and the company does MIRO</td></tr>
              <tr><td>In what scenario do clients go for it?</td><td>When the company has an agreement with the vendor to invoice only at month-end</td></tr>
              <tr><td>What are the configuration changes?</td><td>Item category TAS billing relevance G (normal F); copy control VTFA billing quantity E</td></tr>
              <tr><td>What does billing relevance G do?</td><td>Without MIGO the system will not allow the customer invoice</td></tr>
              <tr><td>What does billing quantity E do?</td><td>Copies the quantity from MIGO to the invoice</td></tr>
              <tr><td>What must be checked on the PO to do MIGO?</td><td>Goods Receipt on the PO Delivery tab (also for automatic POs)</td></tr>
              <tr><td>Which error means no amount authorization for customers/vendors and its fix?</td><td>"No amount authorization for customers or vendors in company code" — OBA4, copy 1000 to your company code, tolerance group blank</td></tr>
              <tr><td>Explain the third party returns process.</td><td>Return order → PR → return PO → vendor; company returns goods to vendor (return delivery) → vendor credit memo → MIRO → return invoice to customer</td></tr>
              <tr><td>What is the configuration for third party returns?</td><td>TASG (billing relevance F, returns checked); VOV4 RE + BANS = TASG; VOV5 TASG = CS; VTFA RE→RE with TASG, copy requirement 028, billing quantity F</td></tr>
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
              <tr><td><span className="tcode">OBA4</span></td><td>Amount authorization (tolerance group blank) for customers/vendors</td></tr>
              <tr><td><span className="tcode">VOV7</span></td><td>Item category TAS (billing relevance G) and TASG (billing relevance F, returns)</td></tr>
              <tr><td><span className="tcode">VTFA</span></td><td>Billing quantity E (shipping notification); RE → RE with TASG (copy requirement 028, billing quantity F)</td></tr>
              <tr><td><span className="tcode">MIGO</span></td><td>Goods receipt against the PO on the shipping notification</td></tr>
              <tr><td><span className="tcode">FBN1</span></td><td>Number range interval 50 (RF_BELEG) for 2026</td></tr>
              <tr><td><span className="tcode">VF01</span> / <span className="tcode">VF02</span></td><td>Create invoice; analyze revenue account determination</td></tr>
              <tr><td><span className="tcode">VOV4</span> / <span className="tcode">VOV5</span></td><td>Item category determination (RE + BANS → TASG); schedule line category determination (TASG → CS)</td></tr>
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
              <tr><td>Normal vs. shipping notification</td><td>TAS billing relevance F / billing quantity F (needs MIRO) vs. G / E (needs MIGO)</td></tr>
              <tr><td>Goods receipt prerequisite</td><td>Goods Receipt indicator on the PO Delivery tab</td></tr>
              <tr><td>Number range fix</td><td>RF_BELEG interval 50, 2026, 400000–499999 in <code>P100</code></td></tr>
              <tr><td>Amount authorization</td><td>OBA4, company code 1000 copied to P100, tolerance group blank, no OB57</td></tr>
              <tr><td>Third party returns</td><td>TASG; RE + BANS → TASG; TASG → CS; VTFA copy requirement 028, billing quantity F</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The class cleared common practice errors (<span className="tcode">OBA4</span>
            for amount authorization with a blank tolerance group, the PP
            tolerance key, revenue account analysis for account determination)
            and then taught <strong>third party with shipping
              notification</strong>, used when the vendor invoices only at
            month-end: the vendor sends a shipping notification, the company
            does <span className="tcode">MIGO</span> and invoices the customer, and
            MIRO follows at month-end. It needs two changes — <strong>billing
              relevance G</strong> in item category <code>TAS</code> and
            <strong>billing quantity E</strong> in <span className="tcode">VTFA</span>
            — and the Goods Receipt flag on the PO. The demo fixed the
            RF_BELEG interval 50 error and showed how to resolve missing
            accounting through revenue account determination. Finally, the
            <strong>third party returns</strong> process (return order, PR,
            return PO, return delivery to the vendor, credit memo, MIRO,
            return invoice) was introduced with its four configuration steps:
            <code>TASG</code> (billing relevance F, returns), VOV4
            (<code>RE</code> + <code>BANS</code> → <code>TASG</code>), VOV5
            (<code>TASG</code> → <code>CS</code>) and VTFA (requirement
            <code>028</code>, billing quantity <code>F</code>).
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>F/F vs. G/E</strong> — MIRO-based vs. MIGO-based invoicing</li>
            <li><strong>Check Goods Receipt on the PO</strong> before MIGO</li>
            <li><strong>OBA4 with a blank tolerance group</strong> solves "no amount authorization"</li>
            <li><strong>Returns configuration is four steps</strong> — TASG, VOV4, VOV5, VTFA</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> live demonstration of the third party returns process, then the IPO process.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 117 Notes — Third Party With Shipping Notification &amp; Returns 🎓
      </p>
    </div>
  );
};

export default Freegoods117;
