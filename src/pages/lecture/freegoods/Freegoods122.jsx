const Freegoods122 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-cyan">
        <h1>
          🔀 Lecture 122 — STO One-Step, STO Returns &amp; Intercompany STO
        </h1>
        <p>
          SAP SD | The OMS2 "material not subject to inventory management"
          error, the STO one-step process and its one configuration change, the
          STO return process (return PO, return MIGO, return delivery) with its
          objects, and the intercompany STO process between two company codes
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 121 ran the two-step STO (<code>UB</code>, <code>NL</code>,
            <code>641</code>) and copied the PO price into the proforma invoice.
            Today the class opens with a PO error, then covers the <strong>STO
              one-step process</strong>, the <strong>STO return process</strong>,
            and the <strong>intercompany STO</strong> process. The configuration
            of intercompany STO follows next class.
          </div>
        </div>

        {/* <!-- Section 1: Troubleshooting --> */}
        <div className="card red">
          <h2><span className="badge">1</span> Troubleshooting — "Material Not Subject to Inventory Management in Plant"</h2>
          <div className="callout red">
            ⚠️ <strong>Error:</strong> <em>"Material not subject to inventory
              management in plant …"</em> (shown for the student's second plant,
            the receiving plant). It looks like a warning, but it is an
            <strong>error</strong> and it does not allow you to move forward in
            the PO.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Check</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Is the material created in <strong>both plants</strong>, with <strong>all the views</strong> selected?</td><td>Extend the material to the second plant (<span className="tcode">MM01</span>) and select all views — if the views are not selected, you also get this error</td></tr>
              <tr><td>2</td><td>Are quantity and value updating active for the material type + plant combination?</td><td><span className="tcode">OMS2</span> → material type <code>FERT</code> and the plant combination, for <strong>both plants</strong> (<code>P100</code> and <code>P200</code>) → check <strong>Quantity updating</strong> and <strong>Value updating</strong> → Save</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>Why it appears now:</strong> until now the second plant
            was not used. Now it is used as the <strong>receiving plant</strong>
            in STO, so its material type settings in
            <span className="tcode">OMS2</span> must also be correct.
          </div>
        </div>

        {/* <!-- Section 2: One-step --> */}
        <div className="card teal">
          <h2><span className="badge">2</span> STO One-Step Process</h2>
          <div className="callout teal">
            💡 In the one-step process the same receiving plant raises the PO to
            the supplying plant, but <strong>stock is added directly to the
              receiving plant on delivery</strong> — no stock in transit and no
            manual MIGO.
          </div>
          <div className="flow">
            <div className="flow-step">1. PO — receiving plant</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. Delivery with reference to PO — supplying plant</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">3. Proforma invoice — supplying plant</div>
          </div>
          <div className="callout purple">
            📖 <strong>Notes — delivery in the supplying plant (one-step):</strong>
            <br />1. <strong>Stock movement:</strong> stock is reduced from the
            supplying plant and <strong>directly added to the receiving plant</strong>.
            <br />2. <strong>Accounting:</strong> an inventory accounting
            document is generated — <strong>receiving plant debit, supplying
              plant credit</strong>.
            <br />3. <strong>MIGO is not required</strong>, because the stock is
            added directly to the receiving plant. (MIGO actually happens
            automatically in the backend along with the one-step process, so we
            do not do MIGO manually.)
            <br />4. <strong>Movement type:</strong> the system determines
            <strong><code>647</code></strong> — stock is reduced from the
            supplying plant and directly added to the receiving plant.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Stock (MMBE)</th>
                <th>Supplying plant</th>
                <th>Receiving plant</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Before (after two earlier STOs of 3,000 and 100)</td><td>6,900</td><td>3,100</td></tr>
              <tr><td>After one-step delivery for PO quantity 500</td><td>6,400</td><td>3,600</td></tr>
            </tbody>
          </table>

          <h3>Configuration for the STO One-Step Process</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Materials Management</span><span className="sep">→</span>
            <span className="node">Purchasing</span><span className="sep">→</span>
            <span className="node">Purchase Order</span><span className="sep">→</span>
            <span className="node">Set Up Stock Transport Order</span><span className="sep">→</span>
            <span className="node">Assign Document Type, One-Step Procedure, Underdelivery Tolerance</span>
          </div>
          <div className="callout blue">
            📖 Go inside, locate the combination of your <strong>supplying plant
              <code>P100</code> and receiving plant <code>P200</code></strong>, and
            <strong>check the One-Step checkbox</strong> (in Lecture 120 it was
            kept unchecked for the two-step process) → Save.
          </div>

          <h3>Process Execution</h3>
          <div className="stepper">
            <div className="step"><strong>Create the PO:</strong> <span className="tcode">ME21N</span> → PO type <code>UB</code> (if the codes are not shown: Customize Local Layout → Options → Interaction Design → Visualization 1 → check <strong>Show Keys</strong> and <strong>Sort by Keys</strong> → Apply → OK) → supplying plant <code>P100</code>, purchasing organization <code>P100</code>, purchasing group <code>001</code>, company code <code>P100</code> → material, quantity <strong>500</strong>, receiving plant <code>P200</code>, receiving storage location <code>P203</code> → Conditions: price → Save.</div>
            <div className="step"><strong>Create the delivery:</strong> <span className="tcode">VL10D</span> → shipping point → Execute → select the line → <strong>Background</strong> → <strong>Log</strong> → select the line → <strong>Documents</strong> → select the delivery → <strong>Display Document</strong>.</div>
            <div className="step"><strong>Picking and PGI:</strong> change mode → picking → PGI.</div>
            <div className="step"><strong>Check the stock:</strong> <span className="tcode">MMBE</span> → supplying plant <strong>6,400</strong>; receiving plant <strong>3,600</strong> (directly added).</div>
            <div className="step"><strong>Proforma invoice:</strong> <span className="tcode">VF01</span> → Save.</div>
            <div className="step"><strong>Document flow check:</strong> delivery in change mode → Document Flow → Display Document → you see movement type <strong><code>647</code></strong> (reduces / adds stock) and <strong><code>101</code></strong> (the MIGO that happens automatically in the backend).</div>
          </div>
          <p className="note-text">
            📌 The audio gives company code <code>U100</code> in the PO step;
            every other lecture (and the rest of this step) uses
            <code>P100</code>, so it is written as <code>P100</code> here.
          </p>
        </div>

        {/* <!-- Section 3: Returns --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> STO Return Process</h2>
          <div className="callout orange">
            💡 If the <strong>receiving plant finds damaged or defective
              goods</strong> after receiving them, it sends them back to the
            supplying plant.
          </div>
          <div className="stepper">
            <div className="step"><strong>Return PO</strong> (for 300) — raised with the <strong>Returns</strong> indicator; delivery type becomes <code>NLR</code>.</div>
            <div className="step"><strong>Return MIGO</strong> (receiving plant) — stock is <strong>reduced from the receiving plant</strong> (3,600 → <strong>3,300</strong>).</div>
            <div className="step"><strong>Return delivery with reference to the PO</strong> (supplying plant) — stock is <strong>added back to the supplying plant</strong> (6,400 → <strong>6,700</strong>).</div>
          </div>
          <h3>Technical Details</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>PO type</td><td><code>UB</code></td></tr>
              <tr><td>Delivery type</td><td><code>NLR</code></td></tr>
              <tr><td>Item category</td><td><code>NLRN</code></td></tr>
              <tr><td>Schedule line category</td><td><code>NR</code></td></tr>
              <tr><td>Movement type — two-step</td><td><code>671</code></td></tr>
              <tr><td>Movement type — one-step</td><td><code>677</code></td></tr>
              <tr><td>Copy control (PO → delivery)</td><td>Between <code>DLR</code> and the return delivery type (the audio cuts off while naming the target)</td></tr>
            </tbody>
          </table>

          <h3>Configuration for the STO Return Process</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Materials Management</span><span className="sep">→</span>
            <span className="node">Purchasing</span><span className="sep">→</span>
            <span className="node">Purchase Order</span><span className="sep">→</span>
            <span className="node">Returns Order</span><span className="sep">→</span>
            <span className="node">Store Return / Return Plant to Plant</span>
          </div>
          <div className="callout blue">
            📖 Go to the combination of PO type <code>UB</code> and supplying
            plant <code>P100</code> (or create it with New Entries) and mention
            the <strong>delivery type <code>NLR</code></strong> → Save. This is
            what makes the return PO determine delivery type <code>NLR</code>.
          </div>

          <h3>Process Execution</h3>
          <div className="stepper">
            <div className="step"><strong>Return PO:</strong> <span className="tcode">ME21N</span> → PO type <code>UB</code>, supplying plant <code>P100</code>, purchasing organization, purchasing group, company code, material, quantity <strong>300</strong>, receiving plant <code>P200</code>, receiving storage location → scroll right and <strong>check the Returns checkbox</strong> → Enter → open the <strong>Shipping</strong> tab: the delivery type is now automatically <strong><code>NLR</code></strong> (if you uncheck Returns it changes back to <code>NL</code>) → Save.</div>
            <div className="step"><strong>Return MIGO:</strong> <span className="tcode">MIGO</span> → take the reference PO (<code>22589</code>) → check <strong>Item OK</strong> → Check → Post. The movement type is <strong><code>161</code></strong> (the normal one is <code>101</code>); stock reduces in the receiving plant.</div>
            <div className="step"><strong>Return delivery:</strong> <span className="tcode">VL10D</span> → supplying shipping point → Execute → select the PO → Background → Log → select the line → Documents → select the delivery → Display Document → change mode → mention the storage location (use <code>P102</code> or <code>P103</code> if the storage location in the audio — <code>P105</code> — is not extended) → click <strong>Post Goods Receipt</strong>.</div>
            <div className="step"><strong>Check the stock:</strong> <span className="tcode">MMBE</span> → refresh → receiving plant <strong>3,300</strong>; supplying plant <strong>6,700</strong>.</div>
          </div>
        </div>

        {/* <!-- Section 4: Intercompany --> */}
        <div className="card purple">
          <h2><span className="badge">4</span> Intercompany STO Process — Introduction</h2>
          <div className="callout purple">
            💡 <strong>Definition:</strong> transferring stock between two plants
            that belong to <strong>two different company codes</strong>. (In
            normal / intra-company STO both plants are in the same company
            code.)
          </div>
          <h3>Organizational Structures Needed for Practice</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Role</th>
                <th>Plant</th>
                <th>Company code</th>
                <th>Sales organization</th>
                <th>Distribution channel</th>
                <th>Division</th>
                <th>Other</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Supplying plant</td><td><code>L100</code></td><td><code>L100</code></td><td><code>L100</code></td><td><code>L1</code></td><td><code>L1</code></td><td>Stock of <strong>10,000</strong></td></tr>
              <tr><td>Receiving plant</td><td><code>P100</code></td><td><code>P100</code></td><td><code>P100</code></td><td><code>P1</code></td><td><code>P1</code></td><td>Purchasing organization <code>P100</code></td></tr>
            </tbody>
          </table>
          <h3>Process Flow (3,000 Quantity)</h3>
          <div className="flow">
            <div className="flow-step">1. PO — receiving plant</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. Delivery with reference to PO — supplying plant</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">3. Intercompany invoice — supplying plant</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">4. MIGO — receiving plant</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">5. MIRO — receiving plant</div>
          </div>
          <div className="stepper">
            <div className="step"><strong>Receiving plant raises the PO</strong> for 3,000.</div>
            <div className="step"><strong>Supplying plant creates the delivery with reference to the PO:</strong> stock reduces from the supplying plant (10,000 → <strong>7,000</strong>) and is displayed as <strong>stock in transit</strong> (3,000) in the receiving plant.</div>
            <div className="step"><strong>Intercompany invoice</strong> — created by the supplying plant with reference to the delivery.</div>
            <div className="step"><strong>MIGO</strong> — receiving plant, with reference to the delivery; <strong>stock in transit becomes actual stock</strong>.</div>
            <div className="step"><strong>MIRO</strong> — receiving plant (the audio says "with reference to delivery").</div>
          </div>
          <h3>Technical Details — Intra-Company vs. Intercompany</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Normal (intra-company) STO</th>
                <th>Intercompany STO</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>PO type</td><td><code>UB</code></td><td><code>NB</code> (not <code>UB</code>)</td></tr>
              <tr><td>Delivery type</td><td><code>NL</code></td><td><code>NLCC</code></td></tr>
              <tr><td>Item category</td><td><code>NLN</code></td><td><code>NLC</code></td></tr>
              <tr><td>Schedule line category</td><td><code>NN</code></td><td><code>NC</code></td></tr>
              <tr><td>Movement type — two-step</td><td><code>641</code></td><td><code>643</code></td></tr>
              <tr><td>Movement type — one-step</td><td><code>647</code></td><td><code>645</code></td></tr>
              <tr><td>Copy control (PO → delivery)</td><td><code>DL</code> to <code>NL</code></td><td><code>DL</code> to <code>NLCC</code></td></tr>
              <tr><td>Invoice</td><td>Proforma invoice (<code>F8</code>)</td><td>Intercompany invoice, followed by MIRO in the receiving plant</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The intercompany STO configuration and the complete process in
            the system follow next class.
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
              <tr><td>"Material not subject to inventory management in plant" while creating the STO PO — how do you solve it?</td><td>Check that the material is extended to both plants with all views, and in OMS2 check Quantity updating and Value updating for material type FERT and both plants</td></tr>
              <tr><td>Explain the STO one-step process.</td><td>Receiving plant raises the PO → supplying plant creates the delivery with reference to the PO (stock reduced from the supplying plant and directly added to the receiving plant) → proforma invoice. MIGO is not required</td></tr>
              <tr><td>What is the configuration for the STO one-step process?</td><td>In "Assign Document Type, One-Step Procedure, Underdelivery Tolerance", check the One-Step checkbox for the supplying plant + receiving plant combination</td></tr>
              <tr><td>Why is MIGO not required in the one-step process?</td><td>Stock is added directly to the receiving plant; MIGO happens automatically in the backend (movement type 101 in the document flow)</td></tr>
              <tr><td>Which movement type does the one-step process use and what does it do?</td><td>647 — stock reduced from the supplying plant and directly added to the receiving plant; receiving plant debit, supplying plant credit</td></tr>
              <tr><td>Explain the STO return process.</td><td>Return PO (Returns checked, delivery type NLR) → return MIGO from the receiving plant (stock reduced) → return delivery with reference to the PO from the supplying plant (stock added back)</td></tr>
              <tr><td>Delivery type, item category, schedule line category and movement types of STO returns?</td><td>NLR, NLRN, NR; two-step 671, one-step 677</td></tr>
              <tr><td>What is the configuration for STO returns?</td><td>Assign delivery type NLR to the combination of PO type UB and supplying plant (Returns Order node in SPRO); in the PO check the Returns indicator</td></tr>
              <tr><td>What happens to the delivery type when Returns is checked in the STO PO?</td><td>It changes from NL to NLR (unchecking it changes it back to NL)</td></tr>
              <tr><td>Which movement type does the return MIGO use?</td><td>161 (normal MIGO is 101)</td></tr>
              <tr><td>What is intercompany STO?</td><td>Transferring stock between two plants of two different company codes</td></tr>
              <tr><td>Explain the intercompany STO process.</td><td>Receiving plant raises PO → supplying plant delivers with reference to the PO (stock in transit in the receiving plant) → supplying plant raises the intercompany invoice → receiving plant does MIGO (stock in transit becomes actual stock) → receiving plant does MIRO</td></tr>
              <tr><td>PO type, delivery type, item category, schedule line category and movement types of intercompany STO?</td><td>NB, NLCC, NLC, NC; two-step 643, one-step 645; copy control DL to NLCC</td></tr>
              <tr><td>What is the difference between normal STO and intercompany STO?</td><td>Same company code vs. different company codes; PO type UB vs. NB; proforma invoice vs. intercompany invoice with MIRO; different delivery type, item category, schedule line category and movement types</td></tr>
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
              <tr><td><span className="tcode">OMS2</span></td><td>Material type settings per plant — Quantity updating and Value updating (type <code>FERT</code>, both plants); solves "material not subject to inventory management"</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>Extend the material to the second plant with all views</td></tr>
              <tr><td>SPRO → Materials Management → Purchasing → Purchase Order → Set Up Stock Transport Order → Assign Document Type, One-Step Procedure, Underdelivery Tolerance</td><td>Check the <strong>One-Step</strong> checkbox for <code>P100</code> → <code>P200</code></td></tr>
              <tr><td>SPRO → Materials Management → Purchasing → Purchase Order → Returns Order → Store Return / Return Plant to Plant</td><td>Assign delivery type <code>NLR</code> to <code>UB</code> + supplying plant</td></tr>
              <tr><td><span className="tcode">ME21N</span></td><td>Create the STO PO (<code>UB</code>) and the return PO (Returns checked, delivery type <code>NLR</code>)</td></tr>
              <tr><td><span className="tcode">VL10D</span></td><td>Create the delivery from the PO (Background → Log → Documents → Display Document); return delivery with Post Goods Receipt</td></tr>
              <tr><td><span className="tcode">VF01</span></td><td>Proforma invoice in one-step STO (and the intercompany invoice in intercompany STO)</td></tr>
              <tr><td><span className="tcode">MIGO</span></td><td>Return MIGO against the PO (movement type <code>161</code>); MIGO in intercompany STO against the delivery</td></tr>
              <tr><td><span className="tcode">MMBE</span></td><td>Check supplying and receiving plant stock after each step</td></tr>
              <tr><td><span className="tcode">MIRO</span></td><td>Receiving plant invoice verification in intercompany STO</td></tr>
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
              <tr><td>OMS2 fix</td><td>Material type <code>FERT</code>, plants <code>P100</code> and <code>P200</code>: Quantity updating and Value updating checked</td></tr>
              <tr><td>Two-step vs. one-step</td><td>Movement type <code>641</code> (stock in transit, MIGO needed) vs. <code>647</code> (stock directly added, MIGO automatic, one-step checked)</td></tr>
              <tr><td>One-step configuration</td><td>One-Step checkbox for supplying plant <code>P100</code> + receiving plant <code>P200</code> (+ PO type <code>UB</code>)</td></tr>
              <tr><td>One-step demo values</td><td>Stock 6,900 / 3,100; PO quantity 500; after delivery 6,400 / 3,600; document flow shows <code>647</code> and <code>101</code></td></tr>
              <tr><td>STO return objects</td><td>PO type <code>UB</code>; delivery type <code>NLR</code>; item category <code>NLRN</code>; schedule line category <code>NR</code>; movement types <code>671</code> (two-step) and <code>677</code> (one-step); return MIGO <code>161</code></td></tr>
              <tr><td>STO return configuration</td><td><code>UB</code> + supplying plant <code>P100</code> = delivery type <code>NLR</code>; Returns checkbox in the PO</td></tr>
              <tr><td>STO return demo values</td><td>Return quantity 300; stock 6,400 / 3,600 → 6,700 / 3,300; reference PO <code>22589</code></td></tr>
              <tr><td>Intercompany supplying plant</td><td><code>L100</code> — company code <code>L100</code>, sales org <code>L100</code>, channel <code>L1</code>, division <code>L1</code>, stock 10,000</td></tr>
              <tr><td>Intercompany receiving plant</td><td><code>P100</code> — company code <code>P100</code>, sales org <code>P100</code>, channel <code>P1</code>, division <code>P1</code>, purchasing organization <code>P100</code></td></tr>
              <tr><td>Intercompany objects</td><td>PO type <code>NB</code>; delivery type <code>NLCC</code>; item category <code>NLC</code>; schedule line category <code>NC</code>; movement types <code>643</code> / <code>645</code>; copy control <code>DL</code> to <code>NLCC</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The class started by clearing the <strong>"material not subject to
              inventory management"</strong> error: extend the material to both
            plants with all views, and activate quantity and value updating for
            material type <code>FERT</code> in <span className="tcode">OMS2</span>
            for both plants. The <strong>STO one-step process</strong> was then
            taught: the same PO and delivery flow, but the delivery adds the
            stock directly to the receiving plant (movement type
            <code>647</code>; receiving plant debit, supplying plant credit),
            MIGO is not needed (it happens automatically in the backend as
            movement type <code>101</code>), and the only configuration is the
            <strong>One-Step</strong> checkbox for the plant combination (demo:
            500 quantity, 6,900 / 3,100 → 6,400 / 3,600). The <strong>STO
              return process</strong> handles damaged goods: a return PO with the
            Returns indicator (delivery type <code>NLR</code>, item category
            <code>NLRN</code>, schedule line category <code>NR</code>, movement
            types <code>671</code> / <code>677</code>), a return MIGO (movement
            type <code>161</code>) that reduces the receiving plant, and a
            return delivery that adds the stock back to the supplying plant
            (demo: 300 quantity, 6,400 / 3,600 → 6,700 / 3,300). Finally, the
            <strong>intercompany STO</strong> was introduced for plants of
            different company codes (supplying plant <code>L100</code>,
            receiving plant <code>P100</code>): PO (type <code>NB</code>),
            delivery (<code>NLCC</code>, stock in transit), intercompany
            invoice, MIGO and MIRO, with item category <code>NLC</code>,
            schedule line category <code>NC</code> and movement types
            <code>643</code> / <code>645</code>. The intercompany configuration
            is taught next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>OMS2 + all views</strong> — both fixes for "material not subject to inventory management" in the receiving plant</li>
            <li><strong>One-step = one checkbox</strong> — stock goes directly to the receiving plant (647); MIGO happens automatically</li>
            <li><strong>STO returns: Returns checkbox in the PO</strong> switches the delivery type from NL to NLR; return MIGO is 161</li>
            <li><strong>Remember the objects:</strong> NLR / NLRN / NR / 671 / 677 for returns; NB / NLCC / NLC / NC / 643 / 645 for intercompany</li>
            <li><strong>Intercompany STO needs two company codes</strong> and adds an intercompany invoice and MIRO</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> intercompany STO configuration and the complete process.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 122 Notes — STO One-Step, STO Returns &amp; Intercompany STO 🎓
      </p>
    </div>
  );
};

export default Freegoods122;
