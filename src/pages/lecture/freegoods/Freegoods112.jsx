const Freegoods112 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-blue">
        <h1>
          📑 Lecture 112 — Copy Controls, Part 3: Item-Level Controls
        </h1>
        <p>
          SAP SD | Item-level controls inside copy controls: Update Document
          Flow (VBFA table and line item status), Copy Schedule Lines,
          Re-Explode Structure or Free Goods, and Positive/Negative Quantity
          with live demonstrations
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 111 covered the header-level controls and the first
            item-level ones:
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Control</th>
                <th>Recap</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Copy requirement <code>001</code></td><td>Checks whether the reference document is fully referred or complete, and that currency, validity period, customer and sales area are right. <code>002</code> is maintained to change the customer in the target document</td></tr>
              <tr><td>Data transfer routines</td><td>Copy the data from source document to target document</td></tr>
              <tr><td>Copy item number</td><td>Checked: the line item number is copied as it is</td></tr>
              <tr><td>Complete reference</td><td>Checked: items cannot be selected or deselected in the target document — the total document is copied</td></tr>
              <tr><td>Item copy requirement <code>301</code></td><td>Do not copy completed or rejected items</td></tr>
              <tr><td>Item data transfer routines</td><td>Copy the line item data from source to target</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Today continues in the item part of the copy control entry (the
            source item category's Details screen in <span className="tcode">VTAA</span>).
          </p>
        </div>

        {/* <!-- Section 1: Update document flow --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Update Document Flow</h2>
          <div className="callout teal">
            💡 If <strong>Update Document Flow</strong> is maintained as
            <code>X</code>, then whenever a document is created with
            reference to another document, the <strong>line item data is
              updated into the table <code>VBFA</code></strong> (the document
            flow table), and as a result the <strong>status of the line item
              is updated</strong>.
          </div>
          <div className="callout red">
            ⚠️ If it is <strong>not</strong> maintained, the line item data is
            <strong>not</strong> updated into <code>VBFA</code>, and the
            status of the line item is <strong>never updated — it always
              stays Open</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Update Document Flow</th>
                <th>Line Item Data in VBFA</th>
                <th>Line Item Status</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>X</code></td><td>Updated</td><td>Updated (Open → Being processed, etc.)</td></tr>
              <tr><td>Blank</td><td>Not updated</td><td>Always Open</td></tr>
            </tbody>
          </table>

          <h3>Demonstration</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VA22</span> → quotation with three line items (10, 20, 30); remove the reason for rejection used last class. Status of all three items: <strong>Open</strong>.</div>
            <div className="step"><span className="tcode">VA01</span> → order type <code>POR2</code> → Create with Reference → quotation → Item Selection → select only the <strong>third line item, 100 out of 250</strong> → Copy → Save (order <code>20905</code>).</div>
            <div className="step"><span className="tcode">VA22</span> → status: first and second items Open, <strong>third item Being processed</strong>.</div>
            <div className="step"><span className="tcode">SE16N</span> → table <code>VBFA</code> → preceding document = quotation number, subsequent (follow-on) document = <code>20905</code> → Execute. The first row is the <strong>header</strong> (no item number — always updated); the next row shows <strong>item 30, quantity 100</strong>.</div>
            <div className="step">Now remove Update Document Flow (<strong>and Positive/Negative Quantity along with it</strong> — otherwise an error comes) → Save. Create another order (<code>20906</code>) for the <strong>second item, 50 out of 200</strong>.</div>
            <div className="step"><span className="tcode">SE16N</span> → <code>VBFA</code> for <code>20906</code>: only the header row; <strong>item 20 is not updated</strong>. Status of the second item stays <strong>Open</strong> even though 50 quantity was ordered.</div>
          </div>
          <div className="callout gold">
            📖 <strong>Maintain <code>X</code> for Update Document Flow and
              <code>+</code> (plus) for Positive/Negative Quantity.</strong>
            The two fields are related and are removed or maintained
            together.
          </div>
        </div>

        {/* <!-- Section 2: Copy schedule lines --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Copy Schedule Lines</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Setting</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Checked</td><td>The system copies the <strong>schedule line data as it is</strong> from the source document to the target document</td></tr>
              <tr><td>Unchecked</td><td>The system does <strong>not</strong> copy the schedule line data from the source document to the target document</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 3: Re-explode --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Re-Explode Structure or Free Goods</h2>
          <div className="callout purple">
            💡 Here <strong>"structure" means BOM</strong>. This control
            decides, when the target document is created, whether the BOM
            (and free goods) are copied from the source document or
            determined again.
          </div>
          <div className="callout blue">
            📊 <strong>Example:</strong> a quotation is created on 10 October
            for the BOM material <strong>Computer</strong> — components CPU,
            monitor, keyboard, mouse — valid for 30 days. On 1 November a
            <strong>new BOM</strong> comes with an extra component,
            <strong>speakers</strong>. The order is created on 6 November
            (6/11). Which BOM should the order take — the one copied from the
            quotation, or the new one? This field controls it.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Re-Explode Structure or Free Goods</th>
                <th>Result While Creating the Target Document</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Checked</td><td>System <strong>determines the new BOM and free goods</strong> (order gets CPU, monitor, keyboard, mouse <em>and</em> speakers)</td></tr>
              <tr><td>Unchecked</td><td>System <strong>copies the BOM and free goods as they are</strong> from the source document to the target document</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The control applies to <strong>free goods as well</strong>, not
            only to BOM.
          </p>
        </div>

        {/* <!-- Section 4: Positive/Negative quantity --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Positive / Negative Quantity</h2>
          <div className="callout red">
            💡 This field decides how the quantity of a document created with
            reference affects the <strong>open quantity of the source
              document</strong>. Three possibilities exist — <strong>positive
                effect</strong>, <strong>negative effect</strong> and <strong>no
                  effect</strong>. Today covered positive effect in full and
            introduced negative effect. It works together with Update
            Document Flow.
          </div>

          <h3>Positive Effect (Plus Symbol) — the Normal Case</h3>
          <div className="callout gold">
            📖 <strong>Two results:</strong> (1) whenever a document is
            created with reference to another document, the <strong>referred
              quantity is deducted from the open quantity of the source
              document</strong>; (2) the system <strong>copies the open
                quantity</strong> into the next document.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Quantity Ordered</th>
                <th>Open Quantity of Quotation After</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Quotation (100 quantity)</td><td>—</td><td>100</td></tr>
              <tr><td>Order 1</td><td>20</td><td>80</td></tr>
              <tr><td>Order 2 (item selection proposes 80; changed to 25)</td><td>25</td><td>55</td></tr>
              <tr><td>Order 3 (item selection proposes 55)</td><td>30 (example)</td><td>25</td></tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step"><span className="tcode">VA21</span> → quotation <code>PQT2</code>, customer <code>100553</code>, 100 quantity → Save.</div>
            <div className="step"><span className="tcode">VA01</span> → Create with Reference → quotation → reduce to <strong>20</strong> → Save. Open quantity of the quotation becomes 80.</div>
            <div className="step">Create another order with reference to the same quotation → Item Selection shows <strong>80</strong> → change to <strong>25</strong> → Save. The next order will show <strong>55</strong>.</div>
          </div>

          <h3>Negative Effect (Minus Symbol) — Only for Return Order from Quantity Contract</h3>
          <div className="callout orange">
            💡 Negative effect is the <strong>reverse</strong>: the quantity of
            the new document is <strong>added back</strong> to the open
            quantity of the source document. It is maintained <strong>only
              when a return order is created with reference to a quantity
              contract</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Document</th>
                <th>Quantity</th>
                <th>Effect</th>
                <th>Open Quantity of Contract</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Quantity contract (<code>QC</code>)</td><td>1,000</td><td>—</td><td>1,000</td></tr>
              <tr><td>Release order 1</td><td>250</td><td>Positive</td><td>750</td></tr>
              <tr><td>Release order 2</td><td>300</td><td>Positive</td><td>450</td></tr>
              <tr><td>Return order (<code>RE</code>) — customer returns goods</td><td>90</td><td><strong>Negative</strong></td><td>540</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔗 <strong>Where to see it:</strong> <span className="tcode">VTAA</span>
            → target <code>RE</code> / source <code>QC</code> → double-click
            Item → source item category <code>KMN</code> → Details. Only in
            this one combination (target <code>RE</code>, source
            <code>QC</code>) the Positive/Negative field carries the
            <strong>negative</strong> symbol; in every other combination it is
            positive.
          </div>
          <p className="note-text">
            📌 <strong>Correction:</strong> at the end of the class the
            sentence was spoken as "when you create quantity contract with
            reference to return order, the quantity will be added to open
            quantity". The example just given shows the direction is the
            other way — the <strong>return order is created with reference to
              the quantity contract</strong> — and the notes follow that. The
            "no effect" option was named but not explained; negative effect
            is to be taken up again next class.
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
              <tr><td>What does Update Document Flow do?</td><td>When maintained (X), line item data is updated into table VBFA whenever a document is created with reference, and the status of the line item is updated</td></tr>
              <tr><td>What happens if Update Document Flow is not maintained?</td><td>Line item data is not updated into VBFA and the status of the line item always remains Open</td></tr>
              <tr><td>Which table is the document flow table, and how do you view it?</td><td>VBFA; SE16N → table VBFA → enter the preceding (quotation) and subsequent (order) document numbers</td></tr>
              <tr><td>Why is there a header row without an item number in VBFA?</td><td>The header-level document flow is always updated; line item rows appear only when Update Document Flow is maintained</td></tr>
              <tr><td>Which two fields are related and maintained/removed together?</td><td>Update Document Flow (X) and Positive/Negative Quantity (+)</td></tr>
              <tr><td>What does Copy Schedule Lines do?</td><td>Checked: copies the schedule line data as it is from source to target document; unchecked: does not copy it</td></tr>
              <tr><td>What does Re-Explode Structure or Free Goods do?</td><td>Checked: the system determines the new BOM and free goods while creating the target document; unchecked: copies the BOM and free goods as they are from the source document</td></tr>
              <tr><td>A quotation was made with an old BOM and a new BOM now exists. Where do you control which BOM the order takes?</td><td>Re-Explode Structure or Free Goods in the item copy control — checked takes the new BOM, unchecked copies the old</td></tr>
              <tr><td>What are the two results of positive effect?</td><td>The referred quantity is deducted from the open quantity of the source document, and the system copies the open quantity</td></tr>
              <tr><td>Quotation 100, orders for 20 and 25 — what open quantity does the next order show?</td><td>55 (100 − 20 = 80, 80 − 25 = 55)</td></tr>
              <tr><td>When is negative effect maintained, and what does it do?</td><td>Only for a return order created with reference to a quantity contract (RE from QC); the returned quantity is added back to the contract's open quantity</td></tr>
              <tr><td>Contract 1,000, release orders 250 and 300, return of 90 — what is the open quantity?</td><td>540 (1,000 − 250 − 300 + 90)</td></tr>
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
                <th>T-Code / Table</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">VTAA</span></td><td>Copy control (sales document → sales document); item Details hold Update Document Flow, Copy Schedule Lines, Re-Explode Structure or Free Goods and Positive/Negative Quantity</td></tr>
              <tr><td><span className="tcode">VA21</span> / <span className="tcode">VA22</span></td><td>Create / change quotation; VA22 used to read the line item status</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create order with reference to a quotation (item selection, partial quantity)</td></tr>
              <tr><td><span className="tcode">SE16N</span></td><td>Table display — used to view <code>VBFA</code></td></tr>
              <tr><td><code>VBFA</code></td><td>Sales document flow table — updated with line item data when Update Document Flow is maintained</td></tr>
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
              <tr><td>Update Document Flow</td><td><code>X</code> → VBFA updated, status updated; blank → VBFA not updated, status always Open</td></tr>
              <tr><td>Positive/Negative Quantity</td><td><code>+</code> standard (pairs with Update Document Flow X); negative only for target <code>RE</code> / source <code>QC</code> (source item category <code>KMN</code>)</td></tr>
              <tr><td>Copy Schedule Lines</td><td>Checked → copied as is; unchecked → not copied</td></tr>
              <tr><td>Re-Explode Structure or Free Goods</td><td>Checked → new BOM and free goods determined; unchecked → copied as is</td></tr>
              <tr><td>Status demo</td><td>Quotation items 10/20/30 Open; order for item 30 (100 of 250, order 20905) → item 30 Being processed; VBFA row item 30, quantity 100. Without the control: order 20906 (item 20, 50 of 200) → no VBFA item row, status Open</td></tr>
              <tr><td>Open quantity examples</td><td>Quotation 100 → 80 → 55; contract 1,000 → 750 → 450 → 540 after a 90 return</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            After a recap of the header and first item controls, this lecture
            covered four more item-level controls of a copy control entry.
            <strong>Update Document Flow</strong> (<code>X</code>) writes the
            line item data into table <code>VBFA</code> and updates the line
            item status (shown live: item 30 moved from Open to Being
            processed, and the <code>VBFA</code> row showed item 30 with
            quantity 100); without it nothing is written and the status
            always stays Open. <strong>Copy Schedule Lines</strong> copies
            the schedule line data as it is when checked.
            <strong>Re-Explode Structure or Free Goods</strong> makes the
            system determine the new BOM and free goods in the target
            document when checked (the Computer BOM with new speakers
            example), and copy them as they are when unchecked.
            <strong>Positive/Negative Quantity</strong>: with positive
            effect the referred quantity is deducted from the source
            document's open quantity and the open quantity is proposed in the
            next document (100 → 80 → 55); negative effect is maintained only
            for a return order created with reference to a quantity contract,
            where the returned quantity is added back (450 → 540). Negative
            effect and the rest of copy controls continue next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Update Document Flow drives line item status</strong> — no VBFA update means the item stays Open forever</li>
            <li><strong>Update Document Flow and Positive/Negative Quantity go together</strong> — remove one and you must remove the other</li>
            <li><strong>Re-Explode applies to BOM and free goods</strong> — checked picks up the latest structure, unchecked keeps the quotation's</li>
            <li><strong>Positive effect deducts, and proposes the remainder</strong> — the item selection screen shows the open quantity</li>
            <li><strong>Negative effect is the single exception</strong> — return order (RE) from quantity contract (QC), source item category KMN</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> negative effect is revisited and the copy controls topic continues.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 112 Notes — Copy Controls, Part 3: Item-Level Controls 🎓
      </p>
    </div>
  );
};

export default Freegoods112;
