const Freegoods118 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-gold">
        <h1>
          🔁 Lecture 118 — Third Party Returns Demo &amp; IPO Process
        </h1>
        <p>
          SAP SD | Live third party returns process (return order, return PO,
          credit memo MIRO, return invoice and the billing block), then the
          IPO (Individual Purchase Order) process — when clients choose it, the
          eight-step flow, and its configuration: item category group
          BANC, item category TAB, schedule line category CB and requirement
          type / class KEB
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 117 explained the <strong>third party returns
              process</strong> and its four configuration steps (<code>TASG</code>,
            <span className="tcode">VOV4</span>, <span className="tcode">VOV5</span>,
            <span className="tcode">VTFA</span>). Today the returns process is run
            live in the system, and then the <strong>IPO process</strong> is
            introduced with its process steps and configuration. The live IPO
            demonstration follows next class.
          </div>
        </div>

        {/* <!-- Section 1: Returns demo --> */}
        <div className="card red">
          <h2><span className="badge">1</span> Third Party Returns — Live Demonstration</h2>
          <div className="callout red">
            💡 <strong>Flow to remember:</strong> return order → PR → return PO
            → goods go back from the customer's place to the vendor → vendor
            credit memo → <span className="tcode">MIRO</span> (credit memo) →
            return invoice to the customer.
          </div>
          <div className="stepper">
            <div className="step"><strong>Return order:</strong> <span className="tcode">VA01</span> → order type <code>RE</code>, <code>P100</code>/<code>P1</code>/<code>P1</code> → enter the <strong>customer</strong>, the <strong>third party material</strong> (<code>P third</code>), the <strong>quantity</strong> and a <strong>reason</strong> for the return → Continue → Save.</div>
            <div className="step"><strong>Take the PR:</strong> open the return order in change mode → double-click the item → <strong>Schedule Lines</strong> tab → the PR number is available there (generated automatically).</div>
            <div className="step"><strong>Create the return PO:</strong> <span className="tcode">ME21N</span> → enter the <strong>vendor</strong>, <strong>purchasing organization</strong>, <strong>purchasing group</strong> and <strong>company code</strong>. If the vendor shown is not the one you expect, check the vendor in <span className="tcode">XK02</span> — in class the vendor was confirmed as <code>P third</code>.</div>
            <div className="step">On the right-hand selector enter the <strong>purchase requisition</strong> number. <strong>Check the Returns indicator</strong> on the PO item (highlight it) → Enter → check <strong>Conditions</strong> (price is there) and the <strong>Invoice</strong> tab (tax code is there) → Save.</div>
            <div className="step"><strong>Credit memo MIRO:</strong> <span className="tcode">MIRO</span> → company code <code>P100</code> → select <strong>Credit Memo</strong> as the transaction → invoice date, <strong>PO number</strong> (<code>22584</code> in the demo) → Payment tab: baseline date → Tax tab: calculate tax → Basic Data: amount <strong>70,800</strong> → Save.</div>
            <div className="step"><strong>Return invoice:</strong> <span className="tcode">VF01</span> → Enter. The system shows the document as <strong>not processed</strong>; Edit → Log: <em>"the document is blocked for billing."</em></div>
            <div className="step"><strong>Remove the billing block:</strong> open the return order in change mode (<span className="tcode">VA02</span>) → remove the <strong>billing block</strong> → Save → <span className="tcode">VF01</span> again → Save. This creates the <strong>return invoice</strong>.</div>
          </div>
          <div className="callout gold">
            📖 <strong>Why the Returns indicator matters:</strong> if
            <strong>Returns is not checked</strong> on the PO, the document
            becomes a <strong>normal PO</strong> instead of a return PO. Always
            highlight and check it before saving.
          </div>
          <div className="callout teal">
            📖 <strong>After the return PO is saved:</strong> the return PO is
            sent to the vendor and the company's person returns the goods from
            the customer's place to the vendor. When the vendor receives the
            goods, the vendor raises a <strong>credit memo</strong> to the
            company. <strong>When we receive the credit memo from the vendor,
              we do MIRO.</strong> (Make a note.)
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Problem in the demo</th>
                <th>Reason / Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Return invoice (<span className="tcode">VF01</span>) not processed — "blocked for billing"</td><td>A billing block is set on the return order (the order reason / block default). Go to the return order in change mode, <strong>remove the billing block</strong>, save, and create the return invoice again</td></tr>
              <tr><td>Student: "this is not our vendor"</td><td>Check the vendor in <span className="tcode">XK02</span> — the third party vendor <code>P third</code> must be used in the return PO</td></tr>
              <tr><td>Return PO behaves like a normal PO</td><td>The <strong>Returns</strong> indicator was not checked on the PO item</td></tr>
            </tbody>
          </table>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Explain the third party return process.</td><td>Return order → system generates PR → PR converted to return PO (Returns checked) → return PO sent to the vendor → company returns the goods from the customer to the vendor → vendor raises credit memo → company does MIRO (credit memo) → company creates the return invoice to the customer</td></tr>
              <tr><td>What is the item category for third party returns?</td><td><code>TASG</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 2: IPO Process --> */}
        <div className="card teal">
          <h2><span className="badge">2</span> IPO Process — Individual Purchase Order</h2>
          <div className="callout teal">
            💡 <strong>IPO = Individual Purchase Order process.</strong> Write
            it as: IPO process (Individual Purchase Order process).
          </div>
          <div className="callout purple">
            📖 <strong>When do clients go for IPO?</strong> Some clients do
            <strong>not want to share their customer information with the
              vendor</strong>. In that case the client goes for the IPO process.
            (In third party the customer details travel from order to PR to PO
            and reach the vendor, because the vendor delivers directly to the
            customer; in IPO the vendor delivers to the <strong>company</strong>,
            so the customer's details are not needed by the vendor.)
          </div>
          <h3>IPO Process Flow</h3>
          <div className="flow">
            <div className="flow-step">1. Customer places order</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. System generates PR</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">3. PR converted to PO</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">4. PO sent to vendor</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">5. Vendor delivers goods to company — MIGO</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">6. Vendor invoice — MIRO</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">7. Company delivers goods to customer</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">8. Company invoices customer</div>
          </div>
          <div className="stepper">
            <div className="step">The <strong>customer places the order</strong> with the company.</div>
            <div className="step">The <strong>system generates the PR</strong> automatically.</div>
            <div className="step">The PR is <strong>converted to a PO</strong>.</div>
            <div className="step">The <strong>PO is sent to the vendor</strong>.</div>
            <div className="step">The <strong>vendor delivers the goods to the company</strong> (not to the customer). When we physically receive the goods from the vendor, we do <span className="tcode">MIGO</span>. <strong>On MIGO in the IPO process, the stock is reserved to that particular sales order number.</strong></div>
            <div className="step">The <strong>vendor raises the invoice to the company</strong>. When we receive the vendor invoice, we do <span className="tcode">MIRO</span>.</div>
            <div className="step">The <strong>company delivers the goods to the customer</strong> (outbound delivery — the company does the delivery).</div>
            <div className="step">The <strong>company raises the invoice to the customer</strong>.</div>
          </div>
          <div className="callout gold">
            📖 <strong>Same material, two processes.</strong> One material can
            be used for both third party and IPO, by maintaining a different
            item category group per distribution channel (see the configuration
            below): <strong>dealers and distributors → third party</strong>;
            <strong>institutions and direct customers → IPO</strong>, because
            the company will not share the institution customer's information
            with the vendor — there is some risk involved (the customer could
            contact the vendor directly).
          </div>
          <h3>Third Party vs. IPO — Quick Comparison</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Point</th>
                <th>Third Party</th>
                <th>IPO</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Customer information shared with vendor</td><td>Yes (order → PR → PO → vendor)</td><td>No</td></tr>
              <tr><td>Vendor delivers to</td><td>Customer directly</td><td>Company</td></tr>
              <tr><td>Delivery by company</td><td>No delivery</td><td>Yes — company delivers to the customer</td></tr>
              <tr><td>MIGO</td><td>Not done (only in shipping-notification variant, as a dummy MIGO)</td><td>Done — actual MIGO, stock updated and reserved to the sales order</td></tr>
              <tr><td>Used for</td><td>Dealers and distributors</td><td>Institutions and direct customers</td></tr>
              <tr><td>Item category group</td><td><code>BANS</code></td><td><code>BANC</code></td></tr>
              <tr><td>Item category</td><td><code>TAS</code></td><td><code>TAB</code></td></tr>
              <tr><td>Schedule line category</td><td><code>CS</code></td><td><code>CB</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 3: IPO configuration --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> Configuration for the IPO Process</h2>
          <div className="callout orange">
            💡 The IPO configuration has <strong>four points</strong>: item
            category group <code>BANC</code>, item category <code>TAB</code>,
            schedule line category <code>CB</code> and requirement type /
            class <code>KEB</code>. The requirement type and class were
            discussed earlier under transfer of requirements and availability
            check.
          </div>

          <h3>1. Item Category Group <code>BANC</code> (Material Master)</h3>
          <div className="callout teal">
            📖 If the material is an <strong>IPO material</strong>, maintain
            the <strong>Item Category Group as <code>BANC</code></strong>.
          </div>
          <div className="stepper">
            <div className="step">The same material created earlier (<code>P third mat</code>) already has <code>BANS</code> for <strong>dealers (<code>P1</code>)</strong> — it can be used for the third party process.</div>
            <div className="step"><span className="tcode">MM01</span> → the same material → extend to sales organization <code>P100</code> and distribution channel <code>P2</code> (<strong>distributors</strong>) → keep item category group <code>BANS</code>.</div>
            <div className="step">Extend again to distribution channel <code>P3</code> (<strong>institutions</strong>) → maintain item category group <strong><code>BANC</code></strong> → Save.</div>
            <div className="step">Do the same for <strong>direct customers</strong> (the next distribution channel) → <code>BANC</code>.</div>
          </div>
          <p className="note-text">
            📌 The audio says "distribution channel P3, P4" for institutions
            and direct customers; the direct-customer channel code is not
            stated clearly — confirm it in your system.
          </p>

          <h3>2. Item Category <code>TAB</code> — Special Stock Indicator <code>E</code></h3>
          <div className="callout purple">
            💡 In the IPO process the system determines item category
            <strong><code>TAB</code></strong>. Its main control is
            <strong>Special Stock indicator <code>E</code></strong>: when you
            do delivery in the IPO process, the system will consider
            <strong>only sales order stock</strong>. (Check in
            <span className="tcode">VOV7</span> → <code>TAB</code>.)
          </div>

          <h3>3. Schedule Line Category <code>CB</code></h3>
          <div className="callout blue">
            💡 In the IPO process the system determines schedule line category
            <strong><code>CB</code></strong> (check in <span className="tcode">VOV6</span>).
            Because the company does a delivery here, <code>CB</code> also has
            a <strong>movement type</strong> (unlike <code>CS</code> in third
            party).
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
              <tr><td>Movement Type</td><td><code>601</code></td><td>Goods issue movement type for the delivery to the customer</td></tr>
              <tr><td>Order Type</td><td><code>NB</code></td><td>Generates the <strong>PR automatically in the background</strong> while creating the sales order in the IPO process</td></tr>
              <tr><td>Item Category</td><td><code>0</code></td><td>When you do MIGO in the IPO process, the system considers it an <strong>actual MIGO</strong> and <strong>stock is updated</strong> (compare item category <code>5</code> in <code>CS</code> — dummy MIGO, no stock update)</td></tr>
              <tr><td>Account Assignment Category</td><td><code>E</code></td><td>When you do delivery in the IPO process, the system <strong>will not generate an inventory accounting document</strong>, because the cost of goods is directly assigned to that particular sales order number</td></tr>
              <tr><td>Purchase Requisition Delivery Schedule</td><td>Checked (<code>X</code>)</td><td>The system <strong>copies the schedule line data as it is from the order to the PR, and from the PR to the PO</strong></td></tr>
            </tbody>
          </table>

          <h3>4. Requirement Type / Requirement Class <code>KEB</code></h3>
          <div className="callout gold">
            💡 In the IPO process the system determines requirement type
            <strong><code>KEB</code></strong> and requirement class
            <strong><code>KEB</code></strong>. In the requirement class the
            main controls are:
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
              <tr><td>Special Stock</td><td><code>E</code></td><td>When you do MIGO in the IPO process, the <strong>stock is reserved to that particular sales order number</strong></td></tr>
              <tr><td>Account Assignment Category</td><td><code>E</code></td><td>When you do MIGO in the IPO process, the system <strong>will not generate an inventory accounting document</strong>, because the cost of goods is directly assigned to that particular sales order number</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The audio names both the requirement type and the requirement
            class as <code>KEB</code>; the notes keep it that way. In the
            system the requirement type is maintained in
            <span className="tcode">OVZH</span> and the requirement class in
            <span className="tcode">OVZG</span> — verify the class value there.
            These two T-codes were not named in the audio.
          </p>
          <div className="callout red">
            ⚠️ <strong>Do not mix up the two <code>E</code> values per
              document:</strong> <code>TAB</code> (item category) — special stock
            <code>E</code> controls <em>delivery</em> using only sales order
            stock; <code>KEB</code> (requirement class) — special stock
            <code>E</code> controls <em>MIGO</em> reserving stock to the sales
            order. Account assignment category <code>E</code> appears in both
            <code>CB</code> and <code>KEB</code>.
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
              <tr><td>Explain the third party return process.</td><td>Return order → PR → return PO (Returns checked) → vendor; company returns the goods from the customer to the vendor → vendor credit memo → MIRO (credit memo) → return invoice to the customer</td></tr>
              <tr><td>What is the item category for third party returns?</td><td><code>TASG</code></td></tr>
              <tr><td>What happens if Returns is not checked on the return PO?</td><td>It becomes a normal PO</td></tr>
              <tr><td>When do we do MIRO in the third party returns process?</td><td>When we receive the credit memo from the vendor</td></tr>
              <tr><td>Return invoice shows "blocked for billing" — what to do?</td><td>Open the return order in change mode, remove the billing block, save, and create the return invoice again</td></tr>
              <tr><td>What does IPO stand for?</td><td>Individual Purchase Order process</td></tr>
              <tr><td>When do clients go for the IPO process?</td><td>When the client does not want to share the customer information with the vendor</td></tr>
              <tr><td>Explain the IPO process.</td><td>Customer order → PR → PO → vendor delivers goods to the company (MIGO; stock reserved to the sales order) → vendor invoice (MIRO) → company delivers to the customer → company invoices the customer</td></tr>
              <tr><td>Whom do we use third party for, and whom IPO?</td><td>Third party for dealers and distributors; IPO for institutions and direct customers (same material, different item category group per distribution channel)</td></tr>
              <tr><td>What is the configuration for the IPO process?</td><td>Item category group BANC; item category TAB (special stock E); schedule line category CB (movement type 601, order type NB, item category 0, account assignment category E, PR delivery schedule checked); requirement type/class KEB (special stock E, account assignment category E)</td></tr>
              <tr><td>Which item category group and item category does IPO use?</td><td>BANC and TAB</td></tr>
              <tr><td>Purpose of special stock E in TAB?</td><td>When you do delivery in the IPO process, the system considers only sales order stock</td></tr>
              <tr><td>Purpose of order type NB in CB?</td><td>Generates the PR automatically in the background while creating the sales order</td></tr>
              <tr><td>Purpose of item category 0 in CB?</td><td>MIGO in IPO is an actual MIGO and stock is updated (unlike the dummy MIGO of third party with shipping notification)</td></tr>
              <tr><td>Purpose of account assignment category E in CB?</td><td>On delivery no inventory accounting document is generated, because the cost of goods is assigned directly to the sales order</td></tr>
              <tr><td>Purpose of Purchase Requisition Delivery Schedule in CB?</td><td>Copies the schedule line data as it is from the order to the PR and from the PR to the PO</td></tr>
              <tr><td>Purpose of special stock E in the KEB requirement class?</td><td>On MIGO the stock is reserved to that particular sales order number</td></tr>
              <tr><td>Purpose of account assignment category E in KEB?</td><td>On MIGO no inventory accounting document is generated, because the cost of goods is assigned directly to the sales order</td></tr>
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
              <tr><td><span className="tcode">VA01</span></td><td>Create the return order (order type <code>RE</code>, with a reason); also creates the IPO sales order later</td></tr>
              <tr><td><span className="tcode">VA02</span></td><td>Change the return order — view the PR on the Schedule Lines tab and remove the billing block</td></tr>
              <tr><td><span className="tcode">ME21N</span></td><td>Create the return PO from the PR (Returns indicator checked)</td></tr>
              <tr><td><span className="tcode">XK02</span></td><td>Check / change the vendor master (vendor <code>P third</code>)</td></tr>
              <tr><td><span className="tcode">MIRO</span></td><td>Enter the vendor <strong>credit memo</strong> (third party returns, 70,800 in the demo) and the vendor invoice in the IPO process</td></tr>
              <tr><td><span className="tcode">VF01</span></td><td>Create the return invoice / customer invoice</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>Extend the material to distribution channels <code>P2</code>, <code>P3</code> and direct, maintaining <code>BANS</code> / <code>BANC</code></td></tr>
              <tr><td><span className="tcode">MIGO</span></td><td>Goods receipt when the vendor delivers to the company in the IPO process (actual MIGO, stock reserved to the sales order)</td></tr>
              <tr><td><span className="tcode">VOV7</span></td><td>Item category <code>TAB</code> — special stock indicator <code>E</code></td></tr>
              <tr><td><span className="tcode">VOV6</span></td><td>Schedule line category <code>CB</code> — movement type, order type, item category, account assignment category, PR delivery schedule</td></tr>
              <tr><td><span className="tcode">OVZH</span> / <span className="tcode">OVZG</span></td><td>Requirement type / requirement class <code>KEB</code> (T-codes not named in the audio; standard paths)</td></tr>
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
              <tr><td>Third party returns</td><td>Order type <code>RE</code>; item category <code>TASG</code>; return PO with Returns checked; MIRO as credit memo; billing block must be removed before the return invoice</td></tr>
              <tr><td>Demo numbers</td><td>Return PO <code>22584</code>; credit memo MIRO amount 70,800</td></tr>
              <tr><td>IPO objects</td><td>Item category group <code>BANC</code>; item category <code>TAB</code>; schedule line category <code>CB</code>; requirement type / class <code>KEB</code></td></tr>
              <tr><td>Item category group by channel</td><td>Dealers (<code>P1</code>) and distributors (<code>P2</code>): <code>BANS</code>; institutions (<code>P3</code>) and direct: <code>BANC</code></td></tr>
              <tr><td><code>TAB</code> control</td><td>Special stock <code>E</code> — delivery considers only sales order stock</td></tr>
              <tr><td><code>CB</code> controls</td><td>Movement type <code>601</code>; order type <code>NB</code>; item category <code>0</code>; account assignment category <code>E</code>; purchase requisition delivery schedule checked</td></tr>
              <tr><td><code>KEB</code> controls</td><td>Special stock <code>E</code>; account assignment category <code>E</code></td></tr>
              <tr><td><code>CS</code> (third party) vs. <code>CB</code> (IPO)</td><td>Item category 5 (dummy MIGO) vs. 0 (actual MIGO); account assignment category 1 (information passing) vs. E (cost to sales order); no movement type vs. 601</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The class first ran the <strong>third party returns process</strong>
            live: return order (<code>RE</code>), PR from the Schedule Lines
            tab, return PO in <span className="tcode">ME21N</span> with the
            <strong>Returns</strong> indicator checked (otherwise it becomes a
            normal PO), vendor credit memo entered through
            <span className="tcode">MIRO</span> (70,800 for PO 22584), and the
            return invoice in <span className="tcode">VF01</span> after removing
            the billing block from the return order. The <strong>IPO
              (Individual Purchase Order) process</strong> was then introduced
            for clients who do not want to share customer information with the
            vendor: order → PR → PO → vendor delivers to the company (MIGO,
            stock reserved to the sales order) → vendor invoice (MIRO) →
            company delivers to the customer → company invoices the customer.
            Its configuration has four points: material item category group
            <code>BANC</code> (same material uses <code>BANS</code> for
            dealers and distributors, <code>BANC</code> for institutions and
            direct customers), item category <code>TAB</code> with special
            stock <code>E</code>, schedule line category <code>CB</code>
            (movement type 601, order type NB, item category 0, account
            assignment category E, purchase requisition delivery schedule),
            and requirement type / class <code>KEB</code> (special stock E and
            account assignment category E). The live IPO demonstration follows
            next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Check Returns on the return PO</strong> — otherwise it is a normal PO</li>
            <li><strong>Credit memo from the vendor → MIRO</strong> — then the return invoice to the customer; remove any billing block first</li>
            <li><strong>IPO = Individual Purchase Order</strong> — used when customer information must not reach the vendor</li>
            <li><strong>Third party → dealers and distributors (BANS); IPO → institutions and direct customers (BANC)</strong></li>
            <li><strong>IPO configuration = BANC, TAB, CB, KEB</strong> — memorize the values of each</li>
            <li><strong>IPO MIGO is an actual MIGO</strong> — stock is updated and reserved to the sales order, with no inventory accounting document</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> live demonstration of the IPO process in the system.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 118 Notes — Third Party Returns Demo &amp; IPO Process 🎓
      </p>
    </div>
  );
};

export default Freegoods118;
