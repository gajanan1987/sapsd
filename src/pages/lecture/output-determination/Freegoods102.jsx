const Freegoods102 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-blue">
        <h1>
          🚚 Lecture 102 — Output Determination for Delivery Output (Delivery
          Challan)
        </h1>
        <p>
          SAP SD | Repeating the condition-technique chain for the delivery:
          condition table 530, access sequence P001, output type PD00,
          procedure P10000, assignment to delivery type PPLF, output condition
          records — and a first look at the billing output print preview
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 101 built the <strong>sales order confirmation</strong>
            output (<code>PA00</code>) with the condition technique. Today
            repeats the same six-step chain for the
            <strong>delivery output — the delivery challan</strong>. Output
            type controls (the fields inside the output type) are deferred to
            next class.
          </div>
          <div className="flow">
            <div className="flow-step">Condition Table</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-teal">Access Sequence</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">Output Type</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">Output Determination Procedure</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-gold">Assign to Delivery Type</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-teal">Condition Records</div>
          </div>
        </div>

        {/* <!-- Section 1: Path --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Where Delivery Output Is Configured</h2>
          <div className="callout teal">
            💡 Unlike the sales order output (under Sales and Distribution),
            delivery output sits under <strong>Logistics Execution</strong>.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Logistics Execution</span><span className="sep">→</span>
            <span className="node">Shipping</span><span className="sep">→</span>
            <span className="node">Basic Shipping Functions</span><span className="sep">→</span>
            <span className="node">Output Control</span><span className="sep">→</span>
            <span className="node">Output Determination</span><span className="sep">→</span>
            <span className="node">Maintain Output Determination for Outbound Deliveries</span>
          </div>
        </div>

        {/* <!-- Section 2: Condition table --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Step 1 — Condition Table</h2>
          <div className="stepper">
            <div className="step">Maintain Condition Tables → <strong>Maintain Output Condition Table for Deliveries</strong> → change mode → Condition → <strong>Create</strong> → Enter.</div>
            <div className="step">Combination: <strong>Sales Organization + Delivery Type</strong> → Generate (answer <strong>Yes</strong> to "Do you want to generate the condition table?") → mention the package. The generated table is <code>530</code>.</div>
          </div>
          <p className="note-text">
            📌 For the sales order output the combination was Sales
            Organization + <em>Sales Document Type</em> (table 529); here the
            second field is the <em>Delivery Type</em>.
          </p>
        </div>

        {/* <!-- Section 3: Access sequence --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Step 2 — Access Sequence</h2>
          <div className="callout purple">
            📖 Standard access sequences for the delivery output:
            <code>0001</code>, <code>0002</code>, <code>0003</code>,
            <code>0004</code> and also <code>0005</code> — use them as the
            requirement demands. We create our own.
          </div>
          <div className="stepper">
            <div className="step">Maintain Access Sequence → New Entries → <code>P001</code>, "Delivery Output".</div>
            <div className="step">Select it → <strong>Accesses</strong> → New Entries → sequence <code>10</code>, table <code>530</code>, check <strong>Exclusive</strong>.</div>
            <div className="step">Select the access → <strong>Fields</strong> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 4: Output type --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Step 3 — Output Type</h2>
          <div className="callout red">
            📖 Standard output type for the delivery challan:
            <code>LD00</code>. Ours: <code>PD00</code>.
          </div>
          <div className="stepper">
            <div className="step">Maintain Output Types → change mode → New Entries → <code>PD00</code>, "Delivery Challan" → access sequence <code>P001</code> → check <strong>Access to Conditions</strong>.</div>
            <div className="step"><strong>Default Values:</strong> dispatch time <code>4</code>, transmission medium <code>1</code> (Printout), partner function <code>SH</code> (Ship-to Party) → Save.</div>
            <div className="step"><strong>Processing Routines</strong> → New Entries → medium <code>1</code> (Printout), program <code>RLE_DELNOTE</code>, form routine <code>ENTRY</code>, form <code>RVADELNODE</code> (as dictated), PDF/Smart Form <code>LE_SHP_DELNOTE</code>.</div>
            <div className="step"><strong>Partner Functions</strong> → New Entries → medium <code>1</code> (Printout), partner function <code>SH</code> → Save.</div>
          </div>
          <div className="callout gold">
            🔗 <strong>Partner function rule:</strong> sales document output
            uses <code>SP</code> (Sold-to Party); delivery output uses
            <code>SH</code> (Ship-to Party).
          </div>
        </div>

        {/* <!-- Section 5: Procedure & assignment --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> Steps 4 &amp; 5 — Procedure and Assignment</h2>
          <div className="stepper">
            <div className="step"><strong>Maintain Output Determination Procedure:</strong> standard procedure for delivery output is <code>V10000</code>. New Entries → <code>P10000</code>, "Delivery Output Procedure" → select it → <strong>Control Data</strong> → New Entries → step <code>10</code>, condition type <code>PD00</code> → Save.</div>
            <div className="step"><strong>Assign Output Determination Procedure:</strong> double-click <strong>Assign Delivery Headers</strong> → your delivery type (<code>PPLF</code>) → output determination procedure <code>P10000</code>, output type <code>PD00</code> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 6: Condition records --> */}
        <div className="card gold">
          <h2><span className="badge">6</span> Step 6 — Output Condition Records</h2>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">VV21</span> → output type <code>PD00</code> → Enter → mention the <strong>Sales Organization</strong> and <strong>Billing Type</strong> (as dictated in class) → Enter.</div>
            <div className="step">Mention language <code>EN</code> → select the record → <strong>Communication</strong> → output device <code>LP01</code> → Save. (The output device is mandatory — see Lecture 101.)</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Flag — please verify this step.</strong> In standard
            SAP, <span className="tcode">VV21</span> maintains
            <strong>billing</strong> output condition records (key: Sales
            Organization + Billing Type), while records for a
            <strong>delivery</strong> output type with a Sales Organization +
            Delivery Type table are normally maintained in
            <span className="tcode">VV31</span>. The recording uses VV21 with
            "billing type" here and then tests with an invoice (next
            section), so this part of the lecture appears to mix the delivery
            and billing outputs. Confirm the T-code and key fields with the
            trainer before relying on this step for the delivery challan.
          </div>
        </div>

        {/* <!-- Section 7: Test --> */}
        <div className="card green">
          <h2><span className="badge">7</span> Testing — Billing Output Print Preview</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">VF01</span> → create the invoice → go to <strong>Header Output</strong>: the output type <code>PD00</code> is proposed → Save.</div>
            <div className="step">Wait — saving takes time in the practice system. Go to change mode → <strong>Billing Document → Issue Output To</strong>.</div>
            <div className="step">Select <code>PD00</code> → click <strong>Print Preview</strong>.</div>
          </div>
          <h3>What the Billing Output Shows</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Section</th>
                <th>Content</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Customer information</td><td>Customer name, address, customer number</td></tr>
              <tr><td>Document references</td><td>Invoice number, invoice date, delivery number, order number, reference number (the customer's PO number)</td></tr>
              <tr><td>Totals</td><td>Currency and amount</td></tr>
              <tr><td>Item details</td><td>Item 10 material with base price, discount, surcharge and other pricing conditions</td></tr>
              <tr><td>Tax</td><td>Tax conditions at the bottom of the output</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The delivery challan itself (printed from the delivery) and the
            configuration of invoice output as a separate chain are not shown
            separately in this recording; the controls inside the output type
            are covered next class.
          </p>
        </div>

        {/* <!-- Section 8: Comparison --> */}
        <div className="card brown">
          <h2><span className="badge">📌</span> Key Nuance — Sales Order Output vs. Delivery Output</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>Sales Order Confirmation (Lecture 101)</th>
                <th>Delivery Challan (Lecture 102)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>SPRO area</td><td>Sales and Distribution → Basic Functions → Output Control</td><td>Logistics Execution → Shipping → Basic Shipping Functions → Output Control</td></tr>
              <tr><td>Condition table (combination)</td><td>529 — Sales Org + Sales Document Type</td><td>530 — Sales Org + Delivery Type</td></tr>
              <tr><td>Access sequence</td><td>P001 (standard 0001–0004)</td><td>P001 (standard 0001–0005)</td></tr>
              <tr><td>Output type</td><td>PA00 (standard BA00)</td><td>PD00 (standard LD00)</td></tr>
              <tr><td>Partner function</td><td>SP</td><td>SH</td></tr>
              <tr><td>Program / form</td><td>RVADOR01 / RVORDER01</td><td>RLE_DELNOTE / RVADELNODE; Smart Form LE_SHP_DELNOTE</td></tr>
              <tr><td>Procedure</td><td>P10000 (standard V10000)</td><td>P10000 (standard V10000)</td></tr>
              <tr><td>Assignment node</td><td>Allocate Sales Document Header — order type</td><td>Assign Delivery Headers — delivery type PPLF</td></tr>
              <tr><td>Condition record T-code</td><td>VV11</td><td>VV21 as dictated (see flag above)</td></tr>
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
              <tr><td>Where is delivery output determination configured?</td><td>SPRO → Logistics Execution → Shipping → Basic Shipping Functions → Output Control → Output Determination → Maintain Output Determination for Outbound Deliveries</td></tr>
              <tr><td>Which condition table combination is used for delivery output?</td><td>Sales Organization + Delivery Type (table 530 in class)</td></tr>
              <tr><td>What are the standard access sequences for delivery challan output?</td><td>0001, 0002, 0003, 0004 and 0005</td></tr>
              <tr><td>What is the standard output type for the delivery challan?</td><td>LD00 (we created PD00)</td></tr>
              <tr><td>Which partner function is used for delivery output versus sales document output?</td><td>Delivery output: SH (Ship-to Party); sales document output: SP (Sold-to Party)</td></tr>
              <tr><td>Which program drives the delivery challan printout?</td><td>RLE_DELNOTE, with form routine ENTRY and Smart Form LE_SHP_DELNOTE</td></tr>
              <tr><td>What is the standard output determination procedure for delivery output?</td><td>V10000 (ours is P10000)</td></tr>
              <tr><td>Where is the procedure assigned for deliveries?</td><td>Assign Output Determination Procedure → Assign Delivery Headers, against the delivery type (PPLF)</td></tr>
              <tr><td>What must be maintained in the condition record for the output to be determined?</td><td>Language (EN) and, under Communication, the output device (LP01)</td></tr>
              <tr><td>How do you view and print an output after saving a billing document?</td><td>Billing Document → Issue Output To → select the output type → Print Preview or print</td></tr>
              <tr><td>Which standard T-code maintains condition records for billing versus delivery output?</td><td>VV21 for billing; VV31 for delivery (shipping) output — note the class used VV21 for the delivery configuration</td></tr>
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
              <tr><td><span className="tcode">VV21</span></td><td>Create output condition records (used in class with output type PD00, sales organization and billing type)</td></tr>
              <tr><td><span className="tcode">VV31</span></td><td>Standard SAP T-code for delivery (shipping) output condition records — see the flag in Section 6</td></tr>
              <tr><td><span className="tcode">VF01</span></td><td>Create the invoice to test the output (Header Output, then Issue Output To)</td></tr>
              <tr><td>SPRO → Logistics Execution → Shipping → Basic Shipping Functions → Output Control</td><td>Condition table, access sequence, output type, procedure and assignment for deliveries</td></tr>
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
              <tr><td>Condition table</td><td>530 — Sales Organization + Delivery Type</td></tr>
              <tr><td>Access sequence</td><td>P001 "Delivery Output", step 10, table 530, Exclusive checked</td></tr>
              <tr><td>Output type</td><td>PD00 "Delivery Challan" (standard LD00), access sequence P001, Access to Conditions checked</td></tr>
              <tr><td>Default values</td><td>Dispatch time 4, medium 1 (Printout), partner function SH</td></tr>
              <tr><td>Processing routine</td><td>Medium 1, program RLE_DELNOTE, form routine ENTRY, form RVADELNODE (as dictated), Smart Form LE_SHP_DELNOTE</td></tr>
              <tr><td>Output determination procedure</td><td>P10000 "Delivery Output Procedure" (standard V10000), step 10 with PD00</td></tr>
              <tr><td>Assignment</td><td>Assign Delivery Headers: delivery type PPLF → procedure P10000, output type PD00</td></tr>
              <tr><td>Condition record</td><td>Output type PD00, language EN, output device LP01 (Communication)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture repeated the output determination chain for the
            <strong>delivery output (delivery challan)</strong> under
            Logistics Execution: condition table <code>530</code> (Sales
            Organization + Delivery Type), access sequence <code>P001</code>,
            output type <code>PD00</code> (standard <code>LD00</code>; dispatch
            time 4, medium Printout, partner function <code>SH</code>, program
            <code>RLE_DELNOTE</code>, Smart Form <code>LE_SHP_DELNOTE</code>),
            procedure <code>P10000</code> (standard <code>V10000</code>),
            assignment to delivery type <code>PPLF</code>, and output
            condition records with language EN and output device LP01. The
            recording then tested with an invoice in VF01: output
            <code>PD00</code> appeared in the header output, and Issue Output
            To → Print Preview showed the customer details, document
            references, items with pricing conditions, and tax. The condition
            record step used VV21 with a billing type, which differs from the
            standard delivery T-code (VV31) and should be verified. Next class
            covers the controls inside the output type.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Same six-step chain every time</strong> — only the area, the second table field and the partner function change between sales order, delivery and billing output</li>
            <li><strong>SP for sales documents, SH for deliveries</strong> — a common interview question</li>
            <li><strong>Always maintain language and output device</strong> in the condition record, otherwise no output is determined</li>
            <li><strong>Check the T-code against the document</strong> — VV11 sales, VV21 billing, VV31 delivery</li>
            <li><strong>Issue Output To</strong> in the document is where you print or preview the determined output</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the controls (fields) inside the output type.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 102 Notes — Output Determination for Delivery Output (Delivery Challan) 🎓
      </p>
    </div>
  );
};

export default Freegoods102;
