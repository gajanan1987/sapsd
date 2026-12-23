const Freegoods120 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-indigo">
        <h1>
          🏭 Lecture 120 — Make-to-Order Process &amp; Stock Transport Order (STO)
        </h1>
        <p>
          SAP SD | Make-to-order configuration (item category group 0001,
          strategy group 20, TAK, requirement type KE / class 040) and its live
          process with the sales order stock shortcut (MB1C), then the intra-company
          Stock Transport Order — process, the four things the PO must
          determine, five configuration steps, and the key objects (UB, NL, NLN,
          NN, 641, 647)
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 119 introduced the <strong>make-to-order (MTO)
              process</strong>: customer order with design → CAD / product
            development → BOM → sales order → MRP → production → quality check
            → <strong>sales order stock</strong> → delivery → invoice. Today the
            MTO <strong>configuration</strong> is taught and the process is run
            in the system, and then the <strong>STO (Stock Transport Order)
              process</strong> and its configuration are introduced. The STO live
            process follows next class.
          </div>
        </div>

        {/* <!-- Section 1: MTO Configuration --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Make-to-Order — Configuration</h2>
          <div className="callout teal">
            💡 <strong>Material master (two settings):</strong> if the material
            is a make-to-order material, maintain <strong>item category group
              <code>0001</code></strong> in the <strong>Sales: sales org. 2</strong>
            view and <strong>strategy group <code>20</code></strong> in the
            <strong>MRP 3</strong> view.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Where</th>
                <th>Value and what it controls</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Item category group</td>
                <td>Material master — Sales: sales org. 2 view</td>
                <td><code>0001</code></td>
              </tr>
              <tr>
                <td>Strategy group</td>
                <td>Material master — MRP 3 view</td>
                <td><code>20</code> — based on it the system determines requirement type <code>KE</code></td>
              </tr>
              <tr>
                <td>Item category</td>
                <td><span className="tcode">VOV4</span> (<code>OR</code> + <code>0001</code>) → <span className="tcode">VOV7</span></td>
                <td><strong><code>TAK</code></strong> — special stock <strong><code>E</code></strong>: when you do delivery in the make-to-order process, the system considers <strong>only sales order stock</strong></td>
              </tr>
              <tr>
                <td>Schedule line category</td>
                <td>Standard</td>
                <td><code>CP</code> (normal / standard)</td>
              </tr>
              <tr>
                <td>Requirement type</td>
                <td>SPRO → Sales and Distribution → Basic Functions → Availability Check and Transfer of Requirements → Transfer of Requirements → Define Requirement Types</td>
                <td><code>KE</code> — determined <strong>based on strategy group <code>20</code></strong></td>
              </tr>
              <tr>
                <td>Requirement class</td>
                <td>Same path → Define Requirement Classes → <code>040</code> → Details</td>
                <td><code>040</code> — special stock <code>E</code> and account assignment category <code>E</code></td>
              </tr>
            </tbody>
          </table>
          <div className="callout purple">
            📖 <strong>Purpose of the controls in requirement class
              <code>040</code>:</strong>
            <br />• <strong>Special stock <code>E</code></strong> — when you
            <strong>manufacture the goods</strong> in the make-to-order process,
            the stock will be <strong>reserved to that particular sales order
              number</strong>.
            <br />• <strong>Account assignment category <code>E</code></strong>
            — when you manufacture the goods (and when you do the delivery) in
            the make-to-order process, the system will <strong>not generate an
              inventory accounting document</strong>, because the <strong>cost of
                goods will be directly assigned to that particular sales order
                number</strong>.
          </div>
          <div className="callout gold">
            📖 <strong>Same pattern as IPO:</strong> in IPO the stock is
            reserved on <em>MIGO</em> (requirement class <code>KEB</code>); in
            make-to-order it is reserved when you <em>manufacture</em> the goods
            (requirement class <code>040</code>). Both use special stock
            <code>E</code> and account assignment category <code>E</code>, and
            both deliver only from sales order stock.
          </div>
        </div>

        {/* <!-- Section 2: MTO demo --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Make-to-Order — Live Demonstration</h2>
          <div className="stepper">
            <div className="step"><strong>Create the MTO material</strong> (finished product): <span className="tcode">MM01</span> → <code>P MTO</code> → plant <code>P100</code>, storage location <code>P103</code>, sales organization <code>P100</code>, distribution channel <code>P1</code> → <strong>Sales: sales org. 2</strong> view: item category group <code>0001</code> → <strong>MRP 3</strong> view: strategy group <code>20</code> → Save.</div>
            <div className="step"><strong>Check what the system determines:</strong> <span className="tcode">VOV4</span> → <code>OR</code> + <code>0001</code> = <code>TAK</code>; <span className="tcode">VOV7</span> → <code>TAK</code> → special stock <code>E</code>; schedule line category <code>CP</code>; Transfer of Requirements → Define Requirement Types → <code>KE</code> → requirement class <code>040</code> → Details → special stock <code>E</code>, account assignment category <code>E</code>.</div>
            <div className="step"><strong>Maintain the price</strong> for the new material: <span className="tcode">VK11</span> → condition type <code>PR00</code> → Save.</div>
            <div className="step"><strong>Create the order:</strong> <span className="tcode">VA01</span> → material <code>P MTO</code>, quantity <strong>100</strong>. A message appears: <em>"No control data maintained for checking group P2 and checking rule AE."</em> Fix it with <span className="tcode">OVZ9</span> (below), then create the order again → Continue → Save. (Sales order <code>20933</code>.)</div>
            <div className="step"><strong>Stock shortcut for practice:</strong> a production order cannot be created in this practice system, so the <strong>sales order stock is posted directly</strong>: <span className="tcode">MB1C</span> → movement type <code>561</code>, <strong>special stock <code>E</code></strong>, plant <code>P100</code>, storage location <code>P103</code> → Enter → sales order <code>20933</code>, item <code>10</code>, material <code>P MTO</code>, quantity <code>100</code> → Save.</div>
            <div className="step"><strong>Check the stock:</strong> <span className="tcode">MMBE</span> → Execute → shown as <strong>sales order stock</strong>; double-click to see order number <code>20933</code>.</div>
            <div className="step"><strong>Availability check in the order:</strong> <span className="tcode">VA02</span> → change mode → item → Schedule Lines → check availability → the quantity is <strong>confirmed</strong> (for the 24th in the demo — a later date than the order date because the shipping point's pick/pack time and loading time were maintained) → Save.</div>
            <div className="step"><strong>Delivery and invoice:</strong> <span className="tcode">VL01N</span> → shipping point <code>P102</code> → picking and <strong>PGI</strong> → <span className="tcode">VF01</span> → Save. This completes the make-to-order process.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Error</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>On creating the order: "No control data maintained for checking group <code>P2</code> and checking rule <code>AE</code>"</td><td><span className="tcode">OVZ9</span> → select the <code>02</code> + <code>AE</code> combination → copy it → mention ours: <code>P2</code> + <code>AE</code> (our availability check is <code>P2</code>) → Save → create the order again. (In IPO, at delivery, the same fix was done for rule <code>BE</code>.)</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Why MB1C 561?</strong> In a real project the sales order
            stock comes from <strong>production</strong> (production order
            confirmation, then quality check). MB1C with movement type
            <code>561</code> and special stock <code>E</code> is only a
            <strong>practice shortcut</strong> that posts the stock directly
            against the sales order and item.
          </div>
        </div>

        {/* <!-- Section 3: STO process --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> STO — Stock Transport Order Process</h2>
          <div className="callout purple">
            💡 <strong>STO = Stock Transport Order</strong> — transferring the
            stock <strong>between two plants</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Type of stock transfer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Manufacturing plant → manufacturing plant</td></tr>
              <tr><td>2</td><td>Manufacturing plant → depot</td></tr>
              <tr><td>3</td><td>Depot → depot</td></tr>
            </tbody>
          </table>
          <div className="callout teal">
            📖 <strong>Intra-company (normal) STO:</strong> both plants must
            belong to the <strong>same company code</strong>. If the company
            codes are different, this process cannot be used — that is the
            <strong>inter-company STO</strong>, a different process discussed
            after STO. "Intra" means within the same company; intra-company STO
            and normal STO are the same.
          </div>
          <h3>The Example</h3>
          <p>
            Supplying plant <code>P100</code> (Mumbai) has <strong>10,000</strong>
            of material <code>PSTO</code>; receiving plant <code>P200</code>
            (Vapi) has no stock.
          </p>
          <div className="flow">
            <div className="flow-step">1. Purchase order — receiving plant (4,000)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. Delivery with reference to PO — supplying plant</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">3. Proforma invoice — supplying plant</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">4. MIGO — receiving plant</div>
          </div>
          <div className="stepper">
            <div className="step"><strong>Receiving plant raises the purchase order</strong> (to the supplying plant) for <strong>4,000</strong>.</div>
            <div className="step"><strong>Supplying plant does the delivery with reference to the PO.</strong> On delivery: (1) <strong>stock is reduced from the supplying plant</strong> (10,000 → <strong>6,000</strong>) and displayed as <strong>stock in transit</strong> in the receiving plant (<strong>4,000</strong>); (2) an <strong>inventory accounting document</strong> is generated — <strong>receiving plant debit, supplying plant credit</strong>.</div>
            <div className="step"><strong>Supplying plant creates the proforma invoice</strong> (with reference to the delivery).</div>
            <div className="step">When the goods physically reach the receiving plant, the receiving plant does <span className="tcode">MIGO</span> (with reference to the delivery). <strong>Stock in transit becomes actual stock</strong>. MIGO also generates an inventory document.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Document</th>
                <th>Done by</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Purchase order</td><td><strong>Receiving plant</strong></td></tr>
              <tr><td>2</td><td>Delivery with reference to the PO</td><td><strong>Supplying plant</strong></td></tr>
              <tr><td>3</td><td>Proforma invoice (with reference to the delivery)</td><td><strong>Supplying plant</strong></td></tr>
              <tr><td>4</td><td>MIGO (with reference to the delivery)</td><td><strong>Receiving plant</strong></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 4: STO requirements & configuration --> */}
        <div className="card red">
          <h2><span className="badge">4</span> STO — What the PO Must Determine, and the Configuration</h2>
          <div className="callout red">
            💡 <strong>The main point of STO configuration.</strong> When you
            create the delivery with reference to the PO, the delivery needs
            four items — and in the STO process they are all
            <strong>determined in the purchase order</strong> and
            <strong>copied from the PO into the delivery</strong>:
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Required in the delivery</th>
                <th>How it gets into the STO PO</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Shipping point</td><td>In a normal delivery you enter it; here it is determined for the PO and copied to the delivery (the shipping condition and delivering plant of the receiving-plant customer are maintained in step 1 below)</td></tr>
              <tr><td>2</td><td>Customer</td><td>Configuration steps 1 and 3a (receiving plant as customer)</td></tr>
              <tr><td>3</td><td>Sales area</td><td>Configuration step 3b (supplying plant sales area)</td></tr>
              <tr><td>4</td><td>Delivery type</td><td>Configuration step 4 (assign delivery type and checking rule)</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 In the STO process the configuration is all about three
            questions: <strong>how to determine the customer in the PO, how to
              determine the sales area in the PO, how to determine the delivery
              type in the PO</strong>. Once determined in the PO, they copy to the
            delivery.
          </div>

          <h3>Step 1 — Create the Receiving Plant as a Customer</h3>
          <div className="callout teal">
            💡 <strong>Why?</strong> To create the delivery we need a
            <strong>delivery address</strong>; the address is taken from this
            customer. In our example, <code>P200</code> (the Vapi plant) is
            created as a customer with the Vapi plant's address.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">XD01</span> → company code <code>P100</code> → name the customer for plant <code>P200</code> (Vapi plant) → maintain the <strong>address</strong>. Customer number: <code>617609</code>.</div>
            <div className="step"><strong>Company code data</strong> → fill the required fields.</div>
            <div className="step"><strong>Sales area data</strong> → Shipping tab: <strong>shipping condition <code>01</code></strong> and <strong>delivering plant</strong> (the supplying plant).</div>
            <div className="step"><strong>Billing tab:</strong> Incoterms, <strong>terms of payment</strong>, <strong>account assignment group</strong> and <strong>tax classification</strong> → Save.</div>
          </div>

          <h3>Step 2 — Create the Material in Both Plants, Price and Stock</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> → STO material <code>PSTO</code> → plant <code>P100</code> → maintain the <strong>account assignment group <code>P3</code></strong>, <strong>transportation group</strong>, <strong>purchasing group</strong>, <strong>MRP 1</strong> view (MRP type <code>PD</code>) and <strong>Accounting 1</strong> view → Save.</div>
            <div className="step"><strong>Extend the same material to the other plant:</strong> plant <code>P200</code>, storage location <code>P203</code> → remaining views as normal.</div>
            <div className="step"><strong>Maintain the price:</strong> <span className="tcode">VK11</span> → <code>PR00</code> for <code>PSTO</code>.</div>
            <div className="step"><strong>Maintain stock in the supplying plant:</strong> <span className="tcode">MB1C</span> → <code>561</code> → plant <code>P100</code>, storage location <code>P103</code>, material <code>PSTO</code>, quantity <strong>10,000</strong> → Save.</div>
          </div>

          <h3>Step 3 — Define Shipping Data for Plants (Two Sub-Steps)</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Materials Management</span><span className="sep">→</span>
            <span className="node">Purchasing</span><span className="sep">→</span>
            <span className="node">Purchase Order</span><span className="sep">→</span>
            <span className="node">Set Up Stock Transport Order</span><span className="sep">→</span>
            <span className="node">Define Shipping Data for Plants</span>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Sub-step</th>
                <th>Action</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>3a</td><td>Go to the <strong>receiving plant</strong> (<code>P200</code>) → mention the <strong>customer number</strong> (<code>617609</code>) → Save</td><td>Helps determine the <strong>customer</strong> in the STO purchase order; from there it copies to the delivery</td></tr>
              <tr><td>3b</td><td>Go to the <strong>supplying plant</strong> (<code>P100</code>) → select it → Details → mention the <strong>sales area</strong>: sales organization <code>P100</code>, distribution channel <code>P1</code>, division <code>P1</code> → Save</td><td>Helps determine the <strong>sales area</strong> in the STO purchase order; from there it copies to the delivery</td></tr>
            </tbody>
          </table>

          <h3>Step 4 — Assign Delivery Type and Checking Rule</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Materials Management</span><span className="sep">→</span>
            <span className="node">Purchasing</span><span className="sep">→</span>
            <span className="node">Purchase Order</span><span className="sep">→</span>
            <span className="node">Set Up Stock Transport Order</span><span className="sep">→</span>
            <span className="node">Assign Delivery Type and Checking Rule</span>
          </div>
          <div className="callout blue">
            📖 In this step we <strong>assign delivery type <code>NL</code> and
              checking rule <code>B</code> to the combination of purchase order
              type <code>UB</code> and supplying plant</strong>. It helps to
            determine the <strong>delivery type</strong> in the STO purchase
            order, from where it copies to the delivery. New Entries: purchase
            order type <code>UB</code> (for STO), supplying plant
            <code>P100</code>, delivery type <code>NL</code>, checking rule
            <code>B</code> → Save.
          </div>

          <h3>Step 5 — Assign Document Type, One-Step Procedure, Underdelivery Tolerance</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Materials Management</span><span className="sep">→</span>
            <span className="node">Purchasing</span><span className="sep">→</span>
            <span className="node">Purchase Order</span><span className="sep">→</span>
            <span className="node">Set Up Stock Transport Order</span><span className="sep">→</span>
            <span className="node">Assign Document Type, One-Step Procedure, Underdelivery Tolerance</span>
          </div>
          <div className="stepper">
            <div className="step">New Entries: <strong>supplying plant <code>P100</code></strong>, <strong>receiving plant <code>P200</code></strong>, <strong>purchase order type <code>UB</code></strong>.</div>
            <div className="step"><strong>One-step procedure:</strong> <strong>do not check it</strong> (normally unchecked). If checked, the STO becomes a one-step process — discussed later. → Save.</div>
          </div>
          <div className="callout gold">
            📖 <strong>This step controls whether STO is allowed between these
              two plants.</strong> It is maintained for <strong>one direction only</strong>
            (<code>P100</code> → <code>P200</code>). For STO from
            <code>P200</code> to <code>P100</code>, the whole configuration must
            be done the other way round: <code>P100</code> as a customer for the
            receiving plant, the sales area for <code>P200</code> as supplying
            plant, and so on.
          </div>
          <p className="note-text">
            📌 The audio refers to the five steps as: receiving plant as
            customer; material in both plants (with price and stock); define
            shipping data for plants (called the "third step" in the audio);
            assign delivery type and checking rule; and the last step, assign
            document type, one-step procedure, under delivery tolerance.
          </p>
        </div>

        {/* <!-- Section 5: STO key objects --> */}
        <div className="card green">
          <h2><span className="badge">5</span> STO — Key Objects and Movement Types</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Purchase order type</td><td><code>UB</code></td></tr>
              <tr><td>Delivery type</td><td><code>NL</code></td></tr>
              <tr><td>Item category</td><td><code>NLN</code></td></tr>
              <tr><td>Schedule line category</td><td><code>NN</code></td></tr>
              <tr><td>Movement type — two-step</td><td><code>641</code></td></tr>
              <tr><td>Movement type — one-step</td><td><code>647</code></td></tr>
              <tr><td>Copy control (PO → delivery)</td><td><code>DL</code> to <code>NL</code> — copies the data from the PO to the delivery in the STO process</td></tr>
            </tbody>
          </table>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Movement type</th>
                <th>Effect</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>641</code> (two-step)</td><td>Stock is <strong>reduced from the supplying plant</strong> and displayed as <strong>stock in transit in the receiving plant</strong>. Inventory accounting document: <strong>receiving plant debit, supplying plant credit</strong></td></tr>
              <tr><td><code>647</code> (one-step)</td><td>Stock is <strong>reduced from the supplying plant</strong> and <strong>directly added to the receiving plant</strong>. Inventory accounting document: <strong>receiving plant debit, supplying plant credit</strong></td></tr>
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
              <tr><td>What is the configuration for the make-to-order process?</td><td>Material master: item category group 0001 (sales org. 2 view) and strategy group 20 (MRP 3 view); item category TAK (special stock E); schedule line category CP; requirement type KE (from strategy group 20); requirement class 040 (special stock E, account assignment category E)</td></tr>
              <tr><td>Which item category does the system determine in make-to-order?</td><td>TAK (order type OR + item category group 0001)</td></tr>
              <tr><td>How does the system determine requirement type KE?</td><td>Based on strategy group 20</td></tr>
              <tr><td>Purpose of special stock E in the TAK item category?</td><td>When you do delivery in make-to-order, the system considers only sales order stock</td></tr>
              <tr><td>Purpose of special stock E in requirement class 040?</td><td>When you manufacture the goods in make-to-order, the stock is reserved to that particular sales order number</td></tr>
              <tr><td>Purpose of account assignment category E in requirement class 040?</td><td>When you manufacture the goods or do the delivery, the system does not generate an inventory accounting document, because the cost of goods is directly assigned to that particular sales order number</td></tr>
              <tr><td>Which error appears when creating the make-to-order sales order, and how is it solved?</td><td>"No control data maintained for checking group P2 and checking rule AE" — OVZ9, copy 02 + AE to your checking group + AE</td></tr>
              <tr><td>How do you post sales order stock without a production order (practice)?</td><td>MB1C, movement type 561, special stock E, plant, storage location, sales order number and item</td></tr>
              <tr><td>What is STO?</td><td>Stock Transport Order — transferring stock between two plants (manufacturing plant to manufacturing plant, manufacturing plant to depot, depot to depot)</td></tr>
              <tr><td>Explain the STO process.</td><td>Receiving plant raises the PO to the supplying plant → supplying plant creates the delivery with reference to the PO (stock reduced from supplying plant, stock in transit in receiving plant, inventory document: receiving plant debit, supplying plant credit) → supplying plant creates the proforma invoice → receiving plant does MIGO (stock in transit becomes actual stock)</td></tr>
              <tr><td>Which plant does which step in STO?</td><td>PO — receiving plant; delivery — supplying plant; proforma invoice — supplying plant; MIGO — receiving plant</td></tr>
              <tr><td>Can STO be done between plants of different company codes?</td><td>No — normal (intra-company) STO needs the same company code; different company codes use inter-company STO</td></tr>
              <tr><td>What information does the delivery need in STO, and where is it determined?</td><td>Shipping point, customer, sales area and delivery type — all determined in the STO purchase order and copied to the delivery</td></tr>
              <tr><td>What is the configuration for the STO process?</td><td>Create receiving plant as customer; create material in both plants (with price and stock in supplying plant); define shipping data for plants; assign delivery type and checking rule; assign document type, one-step procedure, under delivery tolerance</td></tr>
              <tr><td>Why do we create the receiving plant as a customer?</td><td>For the delivery address — the delivery takes its address from this customer</td></tr>
              <tr><td>What is the purpose of defining shipping data for plants?</td><td>Receiving plant + customer number — determines the customer in the STO PO; supplying plant + sales area — determines the sales area in the STO PO; both copy to the delivery</td></tr>
              <tr><td>What is assigned in "assign delivery type and checking rule"?</td><td>Delivery type NL and checking rule B to the combination of purchase order type UB and supplying plant — determines the delivery type in the STO PO</td></tr>
              <tr><td>What does "assign document type, one-step procedure, under delivery tolerance" control?</td><td>Whether STO is allowed between the two plants (supplying plant + receiving plant + PO type UB); one-step normally left unchecked; done for one direction only</td></tr>
              <tr><td>PO type, delivery type, item category and schedule line category in STO?</td><td>UB, NL, NLN, NN</td></tr>
              <tr><td>Movement types of STO two-step and one-step, and their effects?</td><td>641: stock reduced from supplying plant and shown as stock in transit in receiving plant; 647: stock reduced from supplying plant and added directly to receiving plant; in both, receiving plant debit and supplying plant credit</td></tr>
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
              <tr><td><span className="tcode">MM01</span></td><td>Create the MTO material (item category group <code>0001</code>, strategy group <code>20</code>) and the STO material <code>PSTO</code> in both plants</td></tr>
              <tr><td><span className="tcode">VOV4</span></td><td>Item category determination — <code>OR</code> + <code>0001</code> = <code>TAK</code></td></tr>
              <tr><td><span className="tcode">VOV7</span></td><td>Item category <code>TAK</code> — special stock <code>E</code></td></tr>
              <tr><td>SPRO → Sales and Distribution → Basic Functions → Availability Check and Transfer of Requirements → Transfer of Requirements</td><td>Define requirement types (<code>KE</code>) and requirement classes (<code>040</code>: special stock <code>E</code>, account assignment category <code>E</code>)</td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Maintain the price (<code>PR00</code>) for the new materials</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the make-to-order sales order (quantity 100)</td></tr>
              <tr><td><span className="tcode">OVZ9</span></td><td>Checking group / checking rule control data — copy <code>02</code> + <code>AE</code> to <code>P2</code> + <code>AE</code></td></tr>
              <tr><td><span className="tcode">MB1C</span></td><td>Post stock directly — movement type <code>561</code>: sales order stock (special stock <code>E</code>) for MTO; plain stock (10,000) in the supplying plant for STO</td></tr>
              <tr><td><span className="tcode">MMBE</span></td><td>Stock overview — see the sales order stock and the order number</td></tr>
              <tr><td><span className="tcode">VA02</span></td><td>Change the order — availability check on the Schedule Lines tab</td></tr>
              <tr><td><span className="tcode">VL01N</span></td><td>Delivery (shipping point <code>P102</code>) and PGI</td></tr>
              <tr><td><span className="tcode">VF01</span></td><td>Create the invoice</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>Create the receiving plant <code>P200</code> as a customer (<code>617609</code>) for the delivery address</td></tr>
              <tr><td>SPRO → Materials Management → Purchasing → Purchase Order → Set Up Stock Transport Order</td><td>Define Shipping Data for Plants; Assign Delivery Type and Checking Rule; Assign Document Type, One-Step Procedure, Underdelivery Tolerance</td></tr>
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
              <tr><td>MTO material master</td><td>Item category group <code>0001</code> (sales org. 2 view); strategy group <code>20</code> (MRP 3 view)</td></tr>
              <tr><td>MTO objects</td><td>Item category <code>TAK</code>; schedule line category <code>CP</code>; requirement type <code>KE</code>; requirement class <code>040</code></td></tr>
              <tr><td><code>TAK</code> control</td><td>Special stock <code>E</code> — delivery uses only sales order stock</td></tr>
              <tr><td><code>040</code> controls</td><td>Special stock <code>E</code> (stock reserved to the sales order on manufacturing); account assignment category <code>E</code> (no inventory accounting document; cost of goods assigned directly to the sales order)</td></tr>
              <tr><td>MTO demo values</td><td>Material <code>P MTO</code>; plant <code>P100</code>; storage location <code>P103</code>; sales order <code>20933</code>; quantity 100; shipping point <code>P102</code>; MB1C <code>561</code> special stock <code>E</code></td></tr>
              <tr><td>Checking rule error</td><td>Checking group <code>P2</code> + rule <code>AE</code> — copy <code>02</code> + <code>AE</code> in <span className="tcode">OVZ9</span></td></tr>
              <tr><td>STO plants</td><td>Supplying plant <code>P100</code> (Mumbai); receiving plant <code>P200</code> (Vapi); same company code</td></tr>
              <tr><td>STO numbers</td><td>Stock 10,000 in supplying plant; PO 4,000; after delivery 6,000 in supplying plant and 4,000 in transit; storage locations <code>P103</code> (supplying) and <code>P203</code> (receiving)</td></tr>
              <tr><td>Receiving plant customer</td><td>Customer <code>617609</code> for plant <code>P200</code>; shipping condition <code>01</code>; address, terms of payment, account assignment group, tax classification</td></tr>
              <tr><td>Define shipping data for plants</td><td>Receiving plant <code>P200</code> → customer <code>617609</code>; supplying plant <code>P100</code> → sales area <code>P100</code> / <code>P1</code> / <code>P1</code></td></tr>
              <tr><td>Delivery type assignment</td><td>PO type <code>UB</code> + supplying plant <code>P100</code> = delivery type <code>NL</code>, checking rule <code>B</code></td></tr>
              <tr><td>Document type / one-step</td><td>Supplying plant <code>P100</code>, receiving plant <code>P200</code>, PO type <code>UB</code>; one-step <strong>unchecked</strong>; one direction only</td></tr>
              <tr><td>STO objects</td><td>PO type <code>UB</code>; delivery type <code>NL</code>; item category <code>NLN</code>; schedule line category <code>NN</code>; movement types <code>641</code> (two-step) and <code>647</code> (one-step)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The class taught the <strong>make-to-order configuration</strong>:
            material master item category group <code>0001</code> (sales org. 2
            view) and strategy group <code>20</code> (MRP 3 view); the system
            then determines item category <code>TAK</code> (special stock
            <code>E</code> — delivery only from sales order stock), schedule
            line category <code>CP</code>, requirement type <code>KE</code>
            (from the strategy group) and requirement class <code>040</code>
            (special stock <code>E</code> reserves manufactured stock to the
            sales order; account assignment category <code>E</code> avoids the
            inventory accounting document because cost goes directly to the
            sales order). In the demo the material <code>P MTO</code> was
            created, the order raised the <span className="tcode">OVZ9</span> error
            for checking group <code>P2</code> / rule <code>AE</code>, the sales
            order stock was posted through <span className="tcode">MB1C</span>
            (<code>561</code>, special stock <code>E</code>), the availability
            check confirmed the quantity, and delivery with PGI and the invoice
            completed the process. The <strong>STO (Stock Transport Order)
              process</strong> was then introduced: stock transferred between two
            plants of the same company code — the receiving plant raises the PO,
            the supplying plant delivers with reference to the PO (stock
            reduced, stock in transit in the receiving plant, receiving plant
            debit and supplying plant credit) and creates the proforma invoice,
            and the receiving plant does MIGO to turn stock in transit into
            actual stock. Because the delivery needs a shipping point, customer,
            sales area and delivery type, all of which are determined in the PO,
            the five configuration steps are: receiving plant as customer,
            material in both plants with price and stock, shipping data for
            plants (customer and sales area), delivery type <code>NL</code> with
            checking rule <code>B</code> for PO type <code>UB</code>, and the
            document type / one-step assignment between the two plants. The key
            objects are <code>UB</code>, <code>NL</code>, <code>NLN</code>,
            <code>NN</code> and movement types <code>641</code> (two-step) and
            <code>647</code> (one-step). The STO process in the system follows
            next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>MTO = 0001 + strategy group 20</strong> in the material master; the system then picks TAK, CP, KE and 040</li>
            <li><strong>Special stock E and account assignment category E</strong> — stock belongs to the sales order and no inventory accounting document is generated</li>
            <li><strong>MB1C 561 with special stock E</strong> is only a practice shortcut for sales order stock</li>
            <li><strong>STO = stock between two plants of the same company code</strong>; PO — receiving plant, delivery and proforma invoice — supplying plant, MIGO — receiving plant</li>
            <li><strong>STO configuration is about the PO:</strong> determine customer, sales area and delivery type there so they copy to the delivery</li>
            <li><strong>UB, NL, NLN, NN; 641 two-step (stock in transit) vs. 647 one-step (direct)</strong> — memorize them</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> STO process in the system.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 120 Notes — Make-to-Order Process &amp; Stock Transport Order (STO) 🎓
      </p>
    </div>
  );
};

export default Freegoods120;
