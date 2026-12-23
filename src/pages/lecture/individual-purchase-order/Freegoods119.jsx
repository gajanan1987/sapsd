const Freegoods119 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-pink">
        <h1>
          🛠️ Lecture 119 — IPO Process in the System &amp; Make-to-Order Introduction
        </h1>
        <p>
          SAP SD | IPO configuration revisited through the system, the full IPO
          demonstration with every error and its fix (GL account incomplete,
          checking group P2 / rule BE, cost element and cost center, COIN number
          range), sales order stock after MIGO and PGI, the IPO questions, and
          the make-to-order process
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 118 explained the <strong>IPO process</strong> (when
            clients choose it, the eight steps) and its configuration. Today
            the configuration is re-checked in the system and the complete IPO
            process is run live — including the account determination, cost
            center and number range errors that appear along the way. The
            class closes with the <strong>make-to-order process</strong>
            (configuration next class).
          </div>
          <div className="callout gold">
            📖 <strong>When does a client go for IPO?</strong> When the client
            does not want to share the customer information with the vendor.
            The same material can serve both processes: dealers and
            distributors use the third party process (<code>BANS</code>), while
            distribution channel <code>P3</code> (institutions) uses IPO — so
            the item category group in the material master for that channel is
            changed to <code>BANC</code>.
          </div>
        </div>

        {/* <!-- Section 1: Configuration check --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> IPO Configuration — Checked in the System</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Where to check</th>
                <th>Value and main controls</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Item category determination</td>
                <td><span className="tcode">VOV4</span></td>
                <td>Order type <code>OR</code> + item category group <code>BANC</code> + no usage + no higher-level item category = <strong><code>TAB</code></strong></td>
              </tr>
              <tr>
                <td>Item category <code>TAB</code></td>
                <td><span className="tcode">VOV7</span></td>
                <td>Special stock <strong><code>E</code></strong> — when you do delivery in the IPO process, the system considers <strong>only sales order stock</strong></td>
              </tr>
              <tr>
                <td>Schedule line category <code>CB</code></td>
                <td><span className="tcode">VOV6</span></td>
                <td>Movement type (<code>601</code>), item relevant for delivery, order type <code>NB</code>, item category <code>0</code>, account assignment category <code>E</code>, purchase requisition delivery schedule (checked)</td>
              </tr>
              <tr>
                <td>Requirement type <code>KEB</code> / requirement class <code>KEB</code></td>
                <td>SPRO → Sales and Distribution → Basic Functions → Availability Check and Transfer of Requirements → Transfer of Requirements</td>
                <td>Item category <code>TAB</code> is assigned requirement type <code>KEB</code> (under determination of requirement type using transaction); the requirement class <code>KEB</code> has special stock <code>E</code> and account assignment category <code>E</code></td>
              </tr>
            </tbody>
          </table>
          <div className="callout purple">
            📖 <strong>Purpose of each control (revision):</strong>
            <br />• <strong>Order type <code>NB</code></strong> — generates the PR automatically in the background.
            <br />• <strong>Item category <code>0</code></strong> — MIGO in IPO is treated as an <strong>actual MIGO</strong>; stock is updated.
            <br />• <strong>Account assignment category <code>E</code> (in <code>CB</code>)</strong> — on delivery no inventory accounting document is generated, because the cost of goods is directly assigned to that particular sales order number.
            <br />• <strong>Purchase requisition delivery schedule</strong> — copies the schedule line data as it is from the order to the PR and from the PR to the PO.
            <br />• <strong>Special stock <code>E</code> (in <code>KEB</code>)</strong> — on MIGO the stock is reserved to that particular sales order number.
            <br />• <strong>Account assignment category <code>E</code> (in <code>KEB</code>)</strong> — on MIGO no inventory accounting document is generated; the cost of goods is directly assigned to the sales order.
          </div>
        </div>

        {/* <!-- Section 2: Demo --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> IPO Process — Live Demonstration</h2>
          <div className="callout orange">
            💡 <strong>Scenario:</strong> the order is created for
            <strong>institutions</strong> — distribution channel
            <code>P3</code>, customer <code>100642</code>, material
            <code>P3RD MAT</code> (the third party material extended with
            <code>BANC</code>), quantity 100.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">VA01</span> → order type <code>OR</code>, sales organization <code>P100</code>, distribution channel <code>P3</code>, customer <code>100642</code>, material <code>P3RD MAT</code> → Continue → Save. First attempt: <strong>incompletion message — "GL account incomplete"</strong> (Edit → Incompletion log shows the G/L account). Fix in section 3, then create the order again — this time there is no message.</div>
            <div className="step"><strong>PR generated automatically</strong> (order type <code>NB</code> in <code>CB</code>): open the order in change mode → Schedule Lines → the PR number is there. Item category <code>TAB</code>, schedule line category <code>CB</code> are visible.</div>
            <div className="step"><strong>PO:</strong> <span className="tcode">ME21N</span> → vendor <code>P3RD</code> → on the right side enter the PR (if it is not copied, use <strong>My Purchase Requisitions</strong> and drag-and-drop it into the PO) → Conditions: enter the price → Invoice tab: tax code → Save. PO number <code>4500022585</code> (referred to as <code>22585</code>).</div>
            <div className="step"><strong>MIGO:</strong> <span className="tcode">MIGO</span> → PO <code>22585</code> → Enter (if a plant is defaulted, <strong>remove it</strong> and press Enter again) → check <strong>Item OK</strong> → Check → Post. Error "enter storage location" → <strong>Where tab → storage location <code>P103</code></strong> → Check and Post.</div>
            <div className="step"><strong>Check the stock</strong> after MIGO (<span className="tcode">MMBE</span>): <strong>sales order stock of 100</strong> against sales order <code>20932</code>. Double-click to see the order number. This stock is reserved to <strong>only that particular order</strong> and cannot be used for other sales orders.</div>
            <div className="step"><strong>MIRO:</strong> <span className="tcode">MIRO</span> → this time select the transaction <strong>Invoice</strong> (in the third party return scenario we used Credit Memo) → invoice date → PO <code>22585</code> → Payment tab: baseline date → Tax: calculate tax → Basic Data amount <strong>70,800</strong> (100 × 600 + 18% tax) → Save.</div>
            <div className="step"><strong>Delivery:</strong> <span className="tcode">VL01N</span> → shipping point <code>P102</code> → storage location, pick quantity → <strong>Picking</strong> and <strong>PGI</strong> (errors in section 3).</div>
            <div className="step"><strong>Check stock again:</strong> after PGI the quantity is reduced from the <strong>sales order stock</strong>; in <span className="tcode">MMBE</span> the sales order stock is now blank.</div>
            <div className="step"><strong>Invoice:</strong> <span className="tcode">VF01</span> → Save. If no accounting document is generated, open <span className="tcode">VF02</span>, click the accounting flag and read the message (see error 5 in section 3). Once fixed, the invoice generates the accounting document <strong>and a controlling document</strong>.</div>
          </div>
          <div className="callout green">
            ✅ <strong>The IPO process is "with CO".</strong> Because the cost of
            goods is assigned directly to the sales order (account assignment
            category <code>E</code>), the accounting document has a
            <strong>controlling (CO) document</strong> as well. This is why cost
            centers and cost elements are needed in this demo.
          </div>
          <div className="callout red">
            ⚠️ <strong>Note:</strong> the MIGO-to-delivery stock rule is the
            core of IPO — MIGO puts the goods into <em>sales order stock</em>
            (special stock <code>E</code>), and the delivery can take only from
            that stock, never from unrestricted stock.
          </div>
        </div>

        {/* <!-- Section 3: Errors --> */}
        <div className="card red">
          <h2><span className="badge">3</span> Errors in the IPO Process and Their Fixes</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Where</th>
                <th>Error / message</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Saving the order (<span className="tcode">VA01</span>)</td><td>Incomplete — <strong>GL account incomplete</strong></td><td>Maintain the revenue account for condition type <code>POFK</code> ("with CO") in <span className="tcode">VKOA</span> — see 3A</td></tr>
              <tr><td>2</td><td>Delivery (<span className="tcode">VL01N</span>)</td><td>"No control data maintained for checking group <code>P2</code> and checking rule <code>BE</code>"</td><td><span className="tcode">OVZ9</span> → select the <code>02</code> + <code>BE</code> combination and copy it as <code>P2</code> + <code>BE</code> (our availability check is <code>P2</code>) → Save</td></tr>
              <tr><td>3</td><td>PGI</td><td>"Create account <code>894025</code> as a cost element in controlling area"</td><td>Create the cost center (<span className="tcode">KS01</span>) and edit the G/L as a cost element (<span className="tcode">FS00</span>) — see 3B</td></tr>
              <tr><td>4</td><td>PGI</td><td>"CO document number assignment not possible for business transaction <code>COIN</code>"</td><td><span className="tcode">KANK</span> → controlling area <code>P100</code> → Copy → From <code>1000</code> To <code>P100</code> → Continue</td></tr>
              <tr><td>5</td><td>Invoice (<span className="tcode">VF01</span> / <span className="tcode">VF02</span>)</td><td>No accounting document; flag shows "Create account <code>800000</code> (the revenue account) as a cost element in controlling area"</td><td>Same steps as error 3, with the revenue G/L number: <span className="tcode">KS01</span> + <span className="tcode">FS00</span> — then <span className="tcode">VF02</span> → click the flag again</td></tr>
            </tbody>
          </table>

          <h3>3A. GL Account Incomplete — Revenue Account Determination (VKOA)</h3>
          <div className="callout gold">
            📖 <strong>If you remember your table, go directly to
              <span className="tcode">VKOA</span>.</strong> In our setup the tables
            are the 550-series (550, 551, 554, 555). If you do not know them,
            follow the configuration path and check each link:
          </div>
          <div className="stepper">
            <div className="step">SPRO → Sales and Distribution → Basic Functions → Account Assignment / Costing → Revenue Account Determination → <strong>Define and Assign Account Determination Procedure → Assign Account Determination Procedure</strong>: for billing type <code>PPF2</code> the procedure is <code>POF500</code>. (If you did not configure your own and the entry shows <code>KOFI</code> for your billing type, you are using the standard — then the standard table <code>004</code> applies.)</div>
            <div className="step"><strong>Define Account Determination Procedure</strong> → <code>POF500</code> → Control: the condition types are <code>POFI</code> and <code>POFK</code>.</div>
            <div className="step"><strong>Access Sequence and Account Determination Types → Define Account Determination Types</strong> → <code>POFK</code> → its access sequence is <code>POFI</code> (both condition types use the access sequence <code>POFI</code>).</div>
            <div className="step">Open the access sequence <code>POFI</code> → Accesses: these are the tables. The sales-organization-based combination is table <code>555</code> (ours); the standard would be <code>004</code>.</div>
            <div className="step"><strong>Assign G/L Accounts</strong> (<span className="tcode">VKOA</span>) → table <code>555</code> → New Entries: application <code>V</code>, condition type <strong><code>POFK</code></strong> (normally <code>POFI</code>, but <strong>here with CO</strong>), chart of accounts <code>INT</code>, sales organization <code>P100</code>, G/L account <code>800000</code> → Enter → Save.</div>
          </div>

          <h3>3B. Cost Element and Cost Center for the G/L Accounts (KS01 + FS00)</h3>
          <div className="callout purple">
            💡 Because the IPO process is with CO, every G/L account posted
            from the delivery (cost of goods account <code>894025</code>) and
            from the invoice (revenue account <code>800000</code>) must be a
            <strong>cost element</strong> with a default cost center. Do the
            two steps below for <strong>each</strong> G/L number — first
            <code>894025</code> (PGI error), then <code>800000</code> (invoice
            error).
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">KS01</span> → controlling area <code>P100</code> → cost center = the same number as the G/L (<code>894025</code>) → valid from / valid to (any dates) → Enter → name and description (your user ID, e.g. <code>PROPEL</code>), <strong>person responsible</strong> (your user ID) → <strong>cost center category <code>M</code></strong> → <strong>hierarchy area</strong> (press F4 and select) → currency <code>INR</code> → Save. A profit center warning appears — it is only a warning; press Enter.</div>
            <div className="step"><span className="tcode">FS00</span> → G/L account (<code>894025</code>) → company code <code>P100</code> → click <strong>Edit Cost Element</strong> → Enter → valid-from date → <strong>cost element category <code>3</code></strong> → <strong>Default Account Assignment</strong> tab → enter the cost center created in the first step (<code>894025</code>) → Save.</div>
            <div className="step">Repeat both steps for G/L <code>800000</code> when the invoice error appears; then <span className="tcode">VF02</span> → click the accounting flag → the accounting document is generated, and in the accounting display you can also see the <strong>controlling document</strong>.</div>
          </div>
          <p className="note-text">
            📌 The audio says "8 lakhs" for the revenue G/L; this is read as
            <code>800000</code> (8,00,000) in the notes. The cost-of-goods G/L
            <code>894025</code> is stated in the audio. The cost center is
            given the same number as the G/L account only for convenience —
            confirm account numbers in your system.
          </p>
        </div>

        {/* <!-- Section 4: IPO questions --> */}
        <div className="card indigo">
          <h2><span className="badge">4</span> IPO Process — Interview Questions</h2>
          <div className="callout indigo">
            💡 Eight questions are expected on the IPO process; all answers come
            from sections 1 and 2 above.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Question</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Explain the IPO process.</td></tr>
              <tr><td>2</td><td>What is the configuration for the IPO process?</td></tr>
              <tr><td>3</td><td>What is the purpose of special stock <code>E</code> in item category <code>TAB</code>?</td></tr>
              <tr><td>4</td><td>What is the purpose of order type <code>NB</code> in schedule line category <code>CB</code>?</td></tr>
              <tr><td>5</td><td>What is the purpose of item category <code>0</code> in schedule line category <code>CB</code>?</td></tr>
              <tr><td>6</td><td>What is the purpose of account assignment category <code>E</code> in schedule line category <code>CB</code>?</td></tr>
              <tr><td>7</td><td>What is the purpose of special stock <code>E</code> in requirement class <code>KEB</code>?</td></tr>
              <tr><td>8</td><td>What is the purpose of account assignment category <code>E</code> in requirement class <code>KEB</code>?</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 5: MTO --> */}
        <div className="card purple">
          <h2><span className="badge">5</span> Make-to-Order Process — Introduction</h2>
          <div className="callout purple">
            💡 In make-to-order, the product is <strong>developed for the
              customer's own specifications</strong>. The customer sends the
            specifications or design along with the order.
          </div>
          <div className="flow">
            <div className="flow-step">Customer order + specifications / design</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">CAD / product development department</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">Product developed, BOM created</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">Sales department enters the BOM material in the sales order</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">Requirements transferred to MRP</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">MRP run checks raw material stock</div>
          </div>
          <div className="stepper">
            <div className="step">The customer places the order and, along with it, sends the <strong>specifications or design</strong> of the product.</div>
            <div className="step">This goes to the <strong>CAD department / product development department</strong>, who <strong>develop the product</strong> based on the specifications.</div>
            <div className="step">They <strong>develop the BOM</strong> and send the BOM material to the <strong>sales department</strong>.</div>
            <div className="step">The sales department <strong>enters the (BOM) material in the sales order</strong>.</div>
            <div className="step">The <strong>requirements are transferred to MRP</strong> and MRP is run; the system <strong>checks the stock of raw materials</strong>.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Case</th>
                <th>Continuation</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Raw material stock is available</strong></td><td>Start production → quality check → <strong>sales order stock</strong> (not unrestricted stock) → delivery → invoice</td></tr>
              <tr><td><strong>Raw material stock is not available</strong></td><td>System generates PR → PR converted to PO → PO sent to vendor → vendor supplies the raw materials → production → quality check → sales order stock → delivery → invoice</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The configuration of make-to-order is taught next class.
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
              <tr><td>Explain the IPO process.</td><td>Customer places the order → system generates PR → PR converted to PO → PO sent to vendor → vendor delivers goods to the company (MIGO; stock reserved to the sales order number) → vendor invoice (MIRO) → company delivers goods to the customer → company invoices the customer</td></tr>
              <tr><td>When do clients go for the IPO process?</td><td>When the client does not want to share the customer information with the vendor</td></tr>
              <tr><td>What is the configuration for the IPO process?</td><td>Item category group BANC; item category TAB (special stock E); schedule line category CB (movement type, order type NB, item category 0, account assignment category E, PR delivery schedule); requirement type KEB / requirement class KEB (special stock E, account assignment category E)</td></tr>
              <tr><td>How does the system determine the item category in IPO?</td><td>VOV4: order type OR + item category group BANC + no usage + no higher-level item category = TAB</td></tr>
              <tr><td>What is the purpose of special stock E in TAB?</td><td>When you do delivery in the IPO process, the system considers only sales order stock</td></tr>
              <tr><td>What is the purpose of order type NB in CB?</td><td>Generates the PR automatically in the background while creating the sales order</td></tr>
              <tr><td>What is the purpose of item category 0 in CB?</td><td>MIGO in IPO is considered an actual MIGO and the stock is updated</td></tr>
              <tr><td>What is the purpose of account assignment category E in CB?</td><td>On delivery the system does not generate an inventory accounting document, because the cost of goods is directly assigned to that particular sales order number</td></tr>
              <tr><td>What is the purpose of purchase requisition delivery schedule in CB?</td><td>Copies the schedule line data as it is from the order to the PR and from the PR to the PO</td></tr>
              <tr><td>What is the purpose of special stock E in the KEB requirement class?</td><td>When you do MIGO in the IPO process, the stock is reserved to that particular sales order number</td></tr>
              <tr><td>What is the purpose of account assignment category E in KEB?</td><td>When you do MIGO, the system does not generate an inventory accounting document, because the cost of goods is directly assigned to that particular sales order number</td></tr>
              <tr><td>Is the IPO process with or without CO?</td><td>With CO — the accounting document has a controlling document, so cost elements and cost centers are required</td></tr>
              <tr><td>What happens to the stock when you do MIGO in IPO, and can another order use it?</td><td>It becomes sales order stock reserved to that particular order (e.g. 100 against order 20932); it cannot be used for other sales orders</td></tr>
              <tr><td>Which message appears when you create an IPO sales order and how is it solved?</td><td>"GL account incomplete" — maintain the revenue account for POFK (with CO) in VKOA</td></tr>
              <tr><td>"No control data maintained for checking group P2 and checking rule BE" — fix?</td><td>OVZ9 — copy the 02 + BE combination to your checking group (P2) + BE</td></tr>
              <tr><td>"Create account … as a cost element in controlling area" — fix?</td><td>KS01 to create the cost center, then FS00 → Edit Cost Element (category 3, default account assignment = the cost center)</td></tr>
              <tr><td>"CO document number assignment not possible for business transaction COIN" — fix?</td><td>KANK → controlling area → Copy from 1000 to P100</td></tr>
              <tr><td>Explain the make-to-order process.</td><td>Customer sends the order with design/specifications → CAD / product development develops the product and BOM → sales department enters the BOM material in the order → requirements transferred to MRP → MRP checks raw material stock → if available: production, quality check, sales order stock, delivery, invoice; if not: PR, PO, vendor supplies raw material, then the same steps</td></tr>
              <tr><td>In make-to-order, which stock is delivered from?</td><td>Sales order stock, not unrestricted stock</td></tr>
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
              <tr><td><span className="tcode">VOV4</span></td><td>Item category determination — <code>OR</code> + <code>BANC</code> + no usage + no higher level = <code>TAB</code></td></tr>
              <tr><td><span className="tcode">VOV7</span></td><td>Item category <code>TAB</code> — special stock <code>E</code></td></tr>
              <tr><td><span className="tcode">VOV6</span></td><td>Schedule line category <code>CB</code> — movement type, order type <code>NB</code>, item category <code>0</code>, account assignment category <code>E</code>, PR delivery schedule</td></tr>
              <tr><td>SPRO → Sales and Distribution → Basic Functions → Availability Check and Transfer of Requirements → Transfer of Requirements</td><td>Check requirement type / class <code>KEB</code> (special stock <code>E</code>, account assignment category <code>E</code>) and the determination of the requirement type from item category <code>TAB</code></td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the IPO sales order for institutions (<code>P3</code>, customer <code>100642</code>)</td></tr>
              <tr><td><span className="tcode">VKOA</span></td><td>Assign revenue G/L accounts — condition type <code>POFK</code> (with CO) in table <code>555</code>; solves "GL account incomplete"</td></tr>
              <tr><td>SPRO → Sales and Distribution → Basic Functions → Account Assignment / Costing → Revenue Account Determination</td><td>Check the procedure (<code>POF500</code>), condition types (<code>POFI</code>, <code>POFK</code>), access sequence (<code>POFI</code>) and tables</td></tr>
              <tr><td><span className="tcode">ME21N</span></td><td>Create the PO from the PR (My Purchase Requisitions drag-and-drop)</td></tr>
              <tr><td><span className="tcode">MIGO</span></td><td>Goods receipt on PO — storage location <code>P103</code> on the Where tab; stock reserved to the sales order</td></tr>
              <tr><td><span className="tcode">MMBE</span></td><td>Stock overview — view sales order stock after MIGO (100) and after PGI (blank)</td></tr>
              <tr><td><span className="tcode">MIRO</span></td><td>Vendor invoice in the IPO process (70,800); credit memo was used in third party returns</td></tr>
              <tr><td><span className="tcode">VL01N</span></td><td>Create the outbound delivery (shipping point <code>P102</code>), picking and PGI</td></tr>
              <tr><td><span className="tcode">OVZ9</span></td><td>Checking group + checking rule control data — copy <code>02</code> + <code>BE</code> to <code>P2</code> + <code>BE</code></td></tr>
              <tr><td><span className="tcode">KS01</span></td><td>Create the cost center (controlling area <code>P100</code>, category <code>M</code>, currency <code>INR</code>)</td></tr>
              <tr><td><span className="tcode">FS00</span></td><td>Edit the G/L as a cost element (category <code>3</code>) with default account assignment = the cost center</td></tr>
              <tr><td><span className="tcode">KANK</span></td><td>CO document number range — copy from <code>1000</code> to <code>P100</code> (solves <code>COIN</code> error)</td></tr>
              <tr><td><span className="tcode">VF01</span> / <span className="tcode">VF02</span></td><td>Create the customer invoice / change mode and click the accounting flag to see errors</td></tr>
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
              <tr><td>IPO objects</td><td>Item category group <code>BANC</code>; item category <code>TAB</code>; schedule line category <code>CB</code>; requirement type / class <code>KEB</code></td></tr>
              <tr><td>Item category determination</td><td><code>OR</code> + <code>BANC</code> + no usage + no higher level = <code>TAB</code></td></tr>
              <tr><td><code>TAB</code> control</td><td>Special stock <code>E</code> — delivery uses only sales order stock</td></tr>
              <tr><td><code>CB</code> controls</td><td>Movement type; order type <code>NB</code>; item category <code>0</code>; account assignment category <code>E</code>; purchase requisition delivery schedule</td></tr>
              <tr><td><code>KEB</code> controls</td><td>Special stock <code>E</code>; account assignment category <code>E</code></td></tr>
              <tr><td>Revenue account determination</td><td>Billing type <code>PPF2</code>; procedure <code>POF500</code>; condition types <code>POFI</code>, <code>POFK</code>; access sequence <code>POFI</code>; table <code>555</code> (standard <code>004</code> / <code>KOFI</code>)</td></tr>
              <tr><td>VKOA entry for IPO</td><td>Application <code>V</code>, condition type <code>POFK</code> (with CO), chart of accounts <code>INT</code>, sales organization <code>P100</code>, G/L <code>800000</code></td></tr>
              <tr><td>Organizational values</td><td>Distribution channel <code>P3</code> (institutions), customer <code>100642</code>, shipping point <code>P102</code>, storage location <code>P103</code>, checking group <code>P2</code>, rule <code>BE</code></td></tr>
              <tr><td>Cost center set-up</td><td>Controlling area <code>P100</code>; cost center category <code>M</code>; currency <code>INR</code>; hierarchy area via F4; person responsible = user ID</td></tr>
              <tr><td>Cost element set-up</td><td>FS00 → Edit Cost Element, category <code>3</code>, default account assignment = cost center (for G/L <code>894025</code> and <code>800000</code>)</td></tr>
              <tr><td>CO number range</td><td>KANK — copy controlling area <code>1000</code> to <code>P100</code> for business transaction <code>COIN</code></td></tr>
              <tr><td>Demo numbers</td><td>PO <code>4500022585</code>; sales order <code>20932</code>; quantity 100; MIRO 70,800</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The class re-checked the IPO configuration in the system —
            <span className="tcode">VOV4</span> (<code>OR</code> + <code>BANC</code>
            = <code>TAB</code>), <span className="tcode">VOV7</span> (special stock
            <code>E</code>), <span className="tcode">VOV6</span> (<code>CB</code>:
            order type <code>NB</code>, item category <code>0</code>, account
            assignment category <code>E</code>, PR delivery schedule) and
            requirement type / class <code>KEB</code> — and then ran the
            complete <strong>IPO process</strong> for institutions
            (<code>P3</code>, customer <code>100642</code>). The first order
            raised <strong>"GL account incomplete"</strong>, solved by
            maintaining condition type <code>POFK</code> (with CO) in
            <span className="tcode">VKOA</span> table 555. The PR was generated
            automatically, the PO <code>22585</code> was created, and
            <span className="tcode">MIGO</span> (storage location <code>P103</code>)
            reserved 100 pieces as <strong>sales order stock</strong> for order
            <code>20932</code>, followed by <span className="tcode">MIRO</span>
            (invoice, 70,800). The delivery needed <span className="tcode">OVZ9</span>
            (checking group <code>P2</code> + rule <code>BE</code>); PGI then
            needed a cost center (<span className="tcode">KS01</span>) and cost
            element (<span className="tcode">FS00</span>, category 3) for G/L
            <code>894025</code> and the CO number range
            (<span className="tcode">KANK</span>, <code>COIN</code>); PGI reduced
            the sales order stock to zero. The invoice needed the same
            cost-center/cost-element setup for the revenue G/L and then
            generated an accounting document with a controlling document,
            because the <strong>IPO process is with CO</strong>. Eight IPO
            questions were listed, and the <strong>make-to-order process</strong>
            was introduced: customer design → CAD/product development → BOM →
            sales order → MRP → (PR/PO for raw material if stock is short) →
            production → quality check → sales order stock → delivery → invoice.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>IPO is with CO</strong> — expect cost element, cost center and CO number range errors in a fresh system</li>
            <li><strong>MIGO creates sales order stock; delivery reduces only sales order stock</strong> — it cannot serve other orders</li>
            <li><strong>Use POFK in VKOA</strong> for "GL account incomplete" in IPO</li>
            <li><strong>Same fix repeated per G/L:</strong> KS01 + FS00 for 894025 and again for 800000</li>
            <li><strong>OVZ9 and KANK</strong> clear the P2/BE checking rule and COIN number range errors</li>
            <li><strong>Make-to-order delivers from sales order stock</strong>, after BOM, MRP and production</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> make-to-order process configuration.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 119 Notes — IPO Process in the System &amp; Make-to-Order Introduction 🎓
      </p>
    </div>
  );
};

export default Freegoods119;
