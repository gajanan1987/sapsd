const Freegoods113 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-teal">
        <h1>
          🏁 Lecture 113 — Copy Controls Concluded: Delivery &amp; Invoice
        </h1>
        <p>
          SAP SD | Copy controls between sales document and delivery (VTLA)
          and between delivery and invoice (VTFL) — copy requirements
          001/051/003/011/009, assignment and reference number, pricing
          exchange rate type, cumulate cost and price source
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 112 ended with <strong>Positive/Negative
              Quantity</strong>, the last field in the copy controls between
            <strong>sales document → sales document</strong>
            (<span className="tcode">VTAA</span>). Today moves to the next copy
            controls: <strong>sales document → delivery</strong>
            (<span className="tcode">VTLA</span>) and <strong>delivery →
              invoice</strong> (<span className="tcode">VTFL</span>).
          </div>
        </div>

        {/* <!-- Section 1: VTLA header --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Copy Controls: Sales Document → Delivery (VTLA)</h2>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Logistics Execution</span><span className="sep">→</span>
            <span className="node">Shipping</span><span className="sep">→</span>
            <span className="node">Copying Control</span><span className="sep">→</span>
            <span className="node">Specify Copy Control for Deliveries</span>
          </div>
          <div className="callout teal">
            💡 Change mode → combination: <strong>delivery type</strong>
            <code>PPLF</code> (custom delivery type) and <strong>sales
              document type</strong> <code>POR</code> → select → Details.
          </div>

          <h3>Copy Requirement (Header)</h3>
          <div className="callout gold">
            📖 The <strong>standard copy requirement for sales document →
              delivery is <code>001</code></strong>. (Select it and click
            <em>Source text</em> to read the logic.) It checks:
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>What 001 Checks</th>
                <th>If Not Fulfilled</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>The reference document should be an <strong>order</strong></td><td>Delivery cannot be created</td></tr>
              <tr><td>2</td><td>The order should <strong>not be blocked by automatic credit check</strong></td><td>Delivery cannot be created (credit-blocked order)</td></tr>
            </tbody>
          </table>

          <h3>Combination Requirement</h3>
          <div className="callout orange">
            💡 The <strong>combination requirement</strong> comes into the
            picture only when you are <strong>combining multiple orders (of
              the same customer) into a single delivery</strong>.
          </div>
          <div className="callout blue">
            🔗 Normally, when combining orders into one delivery the system
            already checks the split criteria for deliveries: <strong>customer,
              Incoterms, shipping point, ship-to party, route and delivery date
              must be the same</strong>. The standard combination requirement
            <strong><code>051</code></strong> adds three more checks:
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Combination Requirement 051 Checks</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><strong>Delivery type</strong> should be the same for all documents</td></tr>
              <tr><td>2</td><td><strong>Billing type</strong> should be the same</td></tr>
              <tr><td>3</td><td><strong>Sales organization</strong> should be the same</td></tr>
            </tbody>
          </table>

          <h3>Data Transfer &amp; Copy Item Number</h3>
          <p>
            <strong>Data transfer routines</strong> copy the <strong>header
              data</strong> from the sales document to the delivery. <strong>Copy
                item number</strong> checked: the line item number is copied as it
            is from the source document to the target document.
          </p>

          <h3>Item Level</h3>
          <div className="callout green">
            ✅ Double-click <strong>Item</strong> → item category
            <code>PTAN</code> → Details. The controls are the ones already
            known: <strong>item copy requirement</strong>,
            <strong>data transfer routines</strong> (copy item data),
            <strong>update document flow</strong> (line item data goes to
            <code>VBFA</code> and the status is updated) and
            <strong>positive/negative quantity</strong> (positive effect —
            the line item quantity is deducted from the open quantity of the
            source document). Nothing new was added here.
          </div>
        </div>

        {/* <!-- Section 2: VTFL header --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Copy Controls: Delivery → Invoice (VTFL)</h2>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Billing</span><span className="sep">→</span>
            <span className="node">Billing Documents</span><span className="sep">→</span>
            <span className="node">Maintain Copy Control for Billing Documents</span>
          </div>
          <div className="callout orange">
            💡 Double-click <strong>Delivery Document to Billing Document</strong>
            → change mode → billing type <code>PPF2</code>, delivery type
            <code>PPLF</code> → select → Details.
          </div>

          <h3>Copy Requirement 003 (Standard)</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Status Checked by 003</th>
                <th>Effect</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><strong>Billing block</strong></td><td>If the order has a billing block, no invoice can be created</td></tr>
              <tr><td>2</td><td><strong>Billing status</strong></td><td>If an invoice is already created, billing status is complete — system will not allow one more invoice</td></tr>
              <tr><td>3</td><td><strong>Goods movement status (PGI status)</strong></td><td>If PGI is not done, no invoice can be created</td></tr>
              <tr><td>4</td><td><strong>POD status</strong></td><td>If the item is relevant for POD, no invoice is created until POD is done</td></tr>
              <tr><td>5</td><td><strong>Incomplete status</strong></td><td>If the order is incomplete, no invoice can be created</td></tr>
            </tbody>
          </table>

          <div className="callout red">
            ❓ <strong>Q: The client wants to create the invoice without PGI —
              where is the control?</strong> A: Maintain copy requirement
            <strong><code>011</code></strong>, which does <strong>not check
              the PGI status</strong>.
            <br />📖 <strong>Business reason (export process):</strong> the
            invoice is created first because the export documents submitted to
            the customs department are generated only after the invoice; the
            actual PGI is done later.
          </div>
          <div className="callout gold">
            📖 <strong>Delivery → pro forma invoice (F8):</strong> the copy
            requirement is <strong><code>009</code></strong>, which checks
            <strong>only the billing block</strong>.
          </div>

          <h3>Assignment Number &amp; Reference Number</h3>
          <div className="callout purple">
            💡 These fields <strong>pass sales document information from the
              invoice to the accounting document, for FI reference
              purposes</strong>. The options are the <strong>sales order
                number</strong>, the <strong>PO number</strong>, the
            <strong>delivery number</strong> or the <strong>billing document
              number</strong>.
          </div>
          <div className="stepper">
            <div className="step">Maintain <strong>assignment number = PO number</strong> and <strong>reference number = sales order number</strong> → Save.</div>
            <div className="step">Create order <code>POR</code> (order <code>20909</code>, PO number <code>1</code>) → delivery → invoice (account assignment group <code>P1</code>).</div>
            <div className="step">Invoice header: reference number = sales order number, assignment number = PO number. Save → accounting document: reference = order number; double-click the customer line → assignment number = PO number.</div>
          </div>
          <div className="callout red">
            ❓ <strong>Q: split criteria is the same (payer, payment terms,
              billing date …) but the system still splits the invoice — what
              could be the reason?</strong> A: <strong>Assignment number /
                reference number.</strong> If, say, the reference number is the
            sales order number, two orders (<code>20909</code>,
            <code>20910</code>) of the same customer can be combined into one
            <em>delivery</em>, but they cannot be combined into one
            <em>invoice</em> — the invoice header can carry only one order
            number, so the system creates invoice 1 and invoice 2.
          </div>

          <h3>Item Level</h3>
          <p>
            <strong>Pricing type</strong> (B — carry out new pricing, C, etc.)
            was already covered in the pricing concept and is not repeated.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Control</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Pricing exchange rate type</td>
                <td>Controls <strong>based on which date the exchange rate is determined</strong> for the invoice. Options: copy from the sales order, billing date, current date, service rendered (delivery date)</td>
              </tr>
              <tr>
                <td>Cumulate cost</td>
                <td>If checked, the system <strong>copies the cost of the free goods item to the main item</strong></td>
              </tr>
              <tr>
                <td>Price source</td>
                <td>Controls <strong>from which document the pricing is copied into the invoice</strong></td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            📊 <strong>Pricing exchange rate type — example:</strong> order
            date rate 90, delivery on 8/11 rate 91, invoice today 10/11 rate
            92. An invoice for 10,000 USD must be converted into INR when the
            accounting document is generated — whether the system takes the
            rate from the order, the delivery or the invoice is decided by
            this field.
          </div>
          <div className="callout gold">
            📊 <strong>Cumulate cost — example:</strong> transfer the 30,000
            cost of the free goods item to the main item: cost becomes
            1,50,000 against a value of 2,00,000, so the profit is
            <strong>50,000</strong>.
          </div>
          <div className="callout green">
            📖 <strong>Price source:</strong> an order has pricing, the
            delivery has none, yet the invoice created with reference to the
            delivery shows pricing — it is copied from the order. Value
            <strong><code>E</code></strong> = copy the price from the
            <strong>sales order</strong>; <strong><code>A</code></strong> =
            copy the price from the <strong>purchase order</strong>. In the
            <strong>STO process</strong> the price source is <code>A</code>
            (billing type <code>F8</code>, delivery type <code>NL</code>,
            item category <code>NLN</code>).
          </div>
        </div>

        {/* <!-- Section 3: Sales doc to billing --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Copy Controls: Sales Document → Billing Document (VTFA)</h2>
          <div className="callout purple">
            💡 This copy control is generally used for the <strong>third party
              process</strong>: billing type <code>PPF2</code>, sales document
            type <code>POR</code> → item category <code>TAS</code> (third
            party) → Details. The last field here, <strong>Billing Quantity
              <code>F</code></strong>, will be explained tomorrow in the third
            party process.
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
              <tr><td>What is the T-code and SPRO path for copy control between sales document and delivery?</td><td>VTLA; SPRO → Logistics Execution → Shipping → Copying Control → Specify Copy Control for Deliveries</td></tr>
              <tr><td>What is the standard copy requirement for sales document to delivery and what does it check?</td><td>001 — the reference document is an order, and the order is not blocked by automatic credit check</td></tr>
              <tr><td>When does the combination requirement come into the picture, and what does 051 check?</td><td>When multiple orders of the same customer are combined into one delivery; 051 checks the delivery type, billing type and sales organization are the same</td></tr>
              <tr><td>What are the normal split criteria checked when combining orders into one delivery?</td><td>Customer, Incoterms, shipping point, ship-to party, route and delivery date</td></tr>
              <tr><td>What is the T-code and SPRO path for delivery to invoice copy control?</td><td>VTFL; SPRO → Sales and Distribution → Billing → Billing Documents → Maintain Copy Control for Billing Documents</td></tr>
              <tr><td>What does the standard copy requirement 003 check?</td><td>Billing block, billing status, goods movement (PGI) status, POD status and incomplete status</td></tr>
              <tr><td>The client wants to create the invoice without PGI. Where is the control?</td><td>Copy requirement 011, which does not check PGI status (typical in the export process, where the invoice is needed for customs documents before PGI)</td></tr>
              <tr><td>What is the copy requirement for delivery to pro forma invoice and what does it check?</td><td>009 — only the billing block</td></tr>
              <tr><td>What is the purpose of assignment number and reference number?</td><td>To pass sales document information (order number, PO number, delivery number, billing document number) from the invoice to the accounting document for FI reference</td></tr>
              <tr><td>The split criteria is the same but the system still splits the invoice. Why?</td><td>Assignment number / reference number is set to the order number, which differs between orders, so they cannot be combined into one invoice</td></tr>
              <tr><td>What does pricing exchange rate type control?</td><td>The date on which the exchange rate is determined for the invoice — order, billing date, current date or service rendered (delivery date)</td></tr>
              <tr><td>What does cumulate cost do?</td><td>Copies the cost of the free goods item to the main item (30,000 added, so cost 1,50,000 and profit 50,000 on a value of 2,00,000)</td></tr>
              <tr><td>What does price source control, and what do E and A mean?</td><td>The document from which pricing is copied to the invoice; E = sales order, A = purchase order (used in the STO process)</td></tr>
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
              <tr><td><span className="tcode">VTLA</span></td><td>Copy control: sales document → delivery</td></tr>
              <tr><td><span className="tcode">VTFL</span></td><td>Copy control: delivery → invoice</td></tr>
              <tr><td><span className="tcode">VTFA</span></td><td>Copy control: sales document → invoice (generally third party)</td></tr>
              <tr><td><span className="tcode">VF02</span></td><td>Change invoice — view header reference number</td></tr>
              <tr><td>SPRO → Logistics Execution → Shipping → Copying Control</td><td>Specify Copy Control for Deliveries</td></tr>
              <tr><td>SPRO → Sales and Distribution → Billing → Billing Documents</td><td>Maintain Copy Control for Billing Documents</td></tr>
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
              <tr><td>VTLA combination used</td><td>Delivery type <code>PPLF</code> ← sales document type <code>POR</code>; item category <code>PTAN</code></td></tr>
              <tr><td>Copy requirement (sales doc → delivery)</td><td>001: order, not credit-blocked</td></tr>
              <tr><td>Combination requirement</td><td>051: same delivery type, billing type, sales organization (plus the normal split criteria)</td></tr>
              <tr><td>VTFL combination used</td><td>Billing type <code>PPF2</code> ← delivery type <code>PPLF</code></td></tr>
              <tr><td>Copy requirement (delivery → invoice)</td><td>003 standard (billing block, billing status, PGI status, POD status, incomplete status); 011 = invoice without PGI; 009 = pro forma F8, billing block only</td></tr>
              <tr><td>Assignment / reference number demo</td><td>Assignment = PO number (1); reference = sales order number (20909); account assignment group <code>P1</code></td></tr>
              <tr><td>Pricing exchange rate type</td><td>Order / billing date / current date / service rendered (delivery date)</td></tr>
              <tr><td>Price source</td><td><code>E</code> = sales order; <code>A</code> = purchase order (STO: F8, delivery type NL, item category NLN)</td></tr>
              <tr><td>VTFA example</td><td>Billing type <code>PPF2</code> ← <code>POR</code>, item category <code>TAS</code>; billing quantity <code>F</code> next class</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture finished copy controls. For <strong>sales document →
              delivery</strong> (<span className="tcode">VTLA</span>, SPRO →
            Logistics Execution → Shipping → Copying Control) the standard
            copy requirement <code>001</code> checks that the reference is an
            order that is not blocked by automatic credit check, while the
            combination requirement <code>051</code> applies when several
            orders go into one delivery and checks delivery type, billing
            type and sales organization on top of the normal split criteria;
            the item controls repeated what was already known. For
            <strong>delivery → invoice</strong> (<span className="tcode">VTFL</span>)
            the standard requirement <code>003</code> checks billing block,
            billing status, PGI status, POD status and incomplete status;
            <code>011</code> allows an invoice without PGI (export process)
            and <code>009</code> checks only the billing block for the pro
            forma invoice. <strong>Assignment and reference number</strong>
            pass sales document information to the accounting document, and
            can also force invoice splitting when set to the order number. At
            item level, <strong>pricing exchange rate type</strong> decides
            the exchange rate date, <strong>cumulate cost</strong> moves free
            goods cost to the main item, and <strong>price source</strong>
            (<code>E</code> sales order, <code>A</code> purchase order for
            STO) decides where invoice pricing comes from. Sales document →
            billing (VTFA) is used generally for third party; its billing
            quantity field is explained next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Remember the requirement numbers by purpose</strong> — 001 (order, no credit block), 051 (combine orders), 003 (invoice checks), 011 (no PGI check), 009 (pro forma)</li>
            <li><strong>Invoice before PGI is an export-process requirement</strong> — answer with copy requirement 011</li>
            <li><strong>Assignment/reference number can split invoices</strong> — the classic "same split criteria but still split" interview question</li>
            <li><strong>Price source E vs. A</strong> — sales order for normal sales, purchase order for STO</li>
            <li><strong>Pricing exchange rate type</strong> decides which date's rate converts the invoice into local currency</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the <strong>third party process</strong> starts (including billing quantity <code>F</code> from VTFA).
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 113 Notes — Copy Controls Concluded: Delivery &amp; Invoice 🎓
      </p>
    </div>
  );
};

export default Freegoods113;
