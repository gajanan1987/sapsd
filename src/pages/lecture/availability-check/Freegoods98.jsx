const Freegoods98 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-gold">
        <h1>
          🛒 Lecture 98 — Scope of Check: Blocked Stock, Check Without RLT,
          Purchase Orders &amp; Purchase Requisitions
        </h1>
        <p>
          SAP SD | Continuing Carry Out Control for Availability Check (OVZ9):
          Include Blocked Stock, Check Without RLT, Include Purchase Orders and
          Include Purchase Requisitions — each tested live, including the MM
          configuration needed to create a purchase order
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 97 covered Include Safety Stock, Stock in Transfer and
            Include Quality Inspection Stock inside the Scope of Check. Today
            continues in the same entry — <code>P2 / A</code> — with the next
            controls: <strong>Include Blocked Stock</strong>,
            <strong>Check Without RLT</strong>, <strong>Include Purchase
              Orders</strong> and <strong>Include Purchase Requisitions</strong>.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Availability Check and Transfer of Requirements</span><span className="sep">→</span>
            <span className="node">Availability Check</span><span className="sep">→</span>
            <span className="node">Availability Check with ATP Logic or Against Planning</span><span className="sep">→</span>
            <span className="node">Carry Out Control for Availability Check</span>
          </div>
          <p className="note-text">
            📌 Direct T-code: <span className="tcode">OVZ9</span>. Combination used
            in class: <strong>Availability Check + Checking Rule</strong> —
            <code>P2 / A</code> (sales order). As learned last class, repeat
            the setting in <code>P2 / B</code> if the behaviour must also apply
            in the delivery.
          </p>
        </div>

        {/* <!-- Section 1: Include Blocked Stock --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Include Blocked Stock</h2>
          <div className="callout teal">
            💡 Controls whether the system counts <strong>blocked stock</strong>
            as available while performing availability check in the sales
            order.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Include Blocked Stock</th>
                <th>System Behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>✅ Checked</td>
                <td>System <strong>also considers blocked stock</strong> while performing availability check in the sales order</td>
              </tr>
              <tr>
                <td>❌ Unchecked</td>
                <td>System <strong>does not consider blocked stock</strong> while performing availability check in the sales order</td>
              </tr>
            </tbody>
          </table>
          <h3>Live Test — Step by Step</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> — create a new material (<code>PAVL3</code>) with <strong>Replenishment Lead Time (RLT) = 15 days</strong> in the MRP 3 view.</div>
            <div className="step"><span className="tcode">MB1C</span> — post <strong>movement type 505</strong> (blocked stock) for plant <code>P100</code>, storage location <code>P103</code>, material <code>PAVL3</code>, quantity <code>10,000</code> → Save.</div>
            <div className="step"><span className="tcode">MMBE</span> — unrestricted stock is <code>0</code>; scroll to the right and the <code>10,000</code> appears under <strong>Blocked Stock</strong>.</div>
            <div className="step"><strong>Unchecked:</strong> create an order for <code>500</code> — blocked stock is ignored, so the quantity is confirmed on a <strong>future date considering RLT</strong>.</div>
            <div className="step"><strong>Checked</strong> (in <span className="tcode">OVZ9</span>, <code>P2 / A</code>): create the same order — the system now counts blocked stock and confirms on the <strong>13th</strong> (today the 8th + pick/pack 3 days + loading 2 days).</div>
          </div>
        </div>

        {/* <!-- Section 2: Check Without RLT --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Check Without RLT</h2>
          <div className="callout orange">
            💡 <strong>RLT (Replenishment Lead Time)</strong> is the fallback the
            system uses to confirm a shortfall on a future date. This checkbox
            decides whether that fallback is allowed at all.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Check Without RLT</th>
                <th>System Behavior When Stock Is Not Available</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>✅ Checked</td>
                <td>The system <strong>does not confirm</strong> the quantities — no future-date confirmation by RLT</td>
              </tr>
              <tr>
                <td>❌ Unchecked (normal)</td>
                <td>Even with no stock, the system <strong>confirms the quantities on a future date by considering the RLT</strong></td>
              </tr>
            </tbody>
          </table>
          <h3>Live Test (material PAVL3 — unrestricted stock is zero)</h3>
          <div className="stepper">
            <div className="step"><strong>Checked:</strong> create the order → an information message appears → click <strong>Continue</strong> → double-click the item → <strong>Schedule Lines</strong> → <strong>Confirmed Quantity = 0</strong>. Nothing is confirmed.</div>
            <div className="step"><strong>Unchecked:</strong> create the same order → the quantity is confirmed on a future date, <strong>27th</strong> in the live system, because the <strong>15-day RLT</strong> (plus pick/pack and loading) is considered. Verify in Schedule Lines.</div>
          </div>
          <p className="note-text">
            📌 The dates shown in the live system include pick/pack and loading
            time on top of RLT — the logic (RLT confirmed vs. nothing confirmed)
            is what matters for the exam and for the client.
          </p>
        </div>

        {/* <!-- Section 3: Include Purchase Orders --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Include Purchase Orders</h2>
          <div className="callout purple">
            💡 If you <strong>maintain</strong> this control, the system
            considers <strong>open purchase order quantities</strong> while
            performing availability check in the sales order. If you do not
            maintain it, open purchase orders are ignored — the confirmation
            is based on the <strong>planned delivery time</strong> instead.
          </div>
          <div className="callout blue">
            🔗 <strong>Applies to trading goods (HAWA):</strong> goods we buy
            from a vendor are purchased with a purchase order. For HAWA
            materials the system <strong>does not use RLT</strong> — it uses the
            <strong>Planned Delivery Time</strong> maintained in the Material
            Master (<strong>MRP 2 view</strong>), here 15 days.
          </div>
          <p className="note-text">
            📌 In the configuration screen this is a <strong>field, not a
              checkbox</strong> (as listed in Lecture 97) — enter <code>X</code>
            to consider open purchase orders; leave it blank to ignore them.
          </p>
          <h3>Worked Example — Material PAVL4 (HAWA), Planned Delivery Time 15 Days</h3>
          <div className="callout blue">
            📊 Stock = 0, available quantity = 0. A purchase order for
            <code>10,000</code> units is created on <strong>1st October</strong>;
            the system proposes delivery on the <strong>15th October</strong>
            (1st + 15 days). Today is the <strong>8th October</strong>. A
            customer orders <code>500</code>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Include Purchase Orders</th>
                <th>Sales Order Confirms On</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>X</code> (maintained)</td>
                <td className="price-final">15th October — the open PO's expected date</td>
              </tr>
              <tr>
                <td>Blank</td>
                <td className="price-final">23rd October — today (8th) + planned delivery time (15 days)</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 With the shipping point's pick/pack and loading time included, the
            live system adds 5 days (e.g., 20th and 28th). The class removed
            these times temporarily so the dates match the manual calculation.
          </p>
        </div>

        {/* <!-- Section 4: Config to create a PO --> */}
        <div className="card indigo">
          <h2><span className="badge">4</span> Configuration Needed Before Creating a Purchase Order (MM)</h2>
          <div className="callout indigo">
            💡 Creating a PO is <strong>Materials Management (MM)</strong>
            work — the MM consultant normally configures it. As an SD
            consultant you only set up the minimum needed to practice.
          </div>
          <div className="stepper">
            <div className="step">
              <strong>Maintain Purchase Organization:</strong>
              <code>SPRO → Enterprise Structure → Definition → Materials Management → Maintain Purchase Organization</code>
              → New Entries → <code>P100</code> (Alchem Purchase Organization) → Save.
            </div>
            <div className="step">
              <strong>Assign Purchase Organization to Company Code:</strong>
              <code>SPRO → Enterprise Structure → Assignment → Materials Management → Assign Purchase Organization to Company Code</code>
              → purchase organization <code>P100</code> → company code <code>P100</code> → Save.
            </div>
            <div className="step">
              <strong>Assign Purchase Organization to Plant:</strong> same path,
              the option just below → New Entries → purchase organization
              <code>P100</code> with plant <code>P100</code> and with plant
              <code>P200</code> → Save.
            </div>
            <div className="step">
              <strong>Create Vendor</strong> — <span className="tcode">XK01</span>:
              vendor <code>PVENDOR</code>, company code <code>P100</code>,
              purchase organization <code>P100</code>, account group
              <code>0001</code> → Enter → country <code>IN</code> → continue
              through the tabs. In the Accounting view: reconciliation account
              <code>160000</code> and cash management group <code>A1</code> (both
              mandatory). In the Purchasing view: order currency
              <code>INR</code> (mandatory) → Save.
            </div>
            <div className="step">
              <strong>Create Material</strong> — <span className="tcode">MM01</span>,
              <code>PAVL4</code>, material type <strong>HAWA</strong>: account
              assignment group <code>01</code> (trading goods); availability
              check is proposed by default (<code>02</code> in the class
              system); Purchasing view: purchase group <code>001</code>,
              <strong>planned delivery time = 15 days</strong> (mandatory);
              Accounting 1: valuation class <code>3100</code>, moving price
              <code>1000</code>. <strong>Do not maintain stock.</strong>
            </div>
          </div>
          <h3>Create the Purchase Order — ME21N</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">ME21N</span> → vendor <code>PVENDOR</code>, purchase organization <code>P100</code>, purchase group <code>001</code>, company code <code>P100</code>.</div>
            <div className="step">Item: material <code>PAVL4</code>, quantity <code>10,000</code>, <strong>delivery date 15-10</strong> (entered manually to match the example), plant <code>P100</code>, storage location <code>P103</code>, price condition <code>PBXX</code> = <code>1000</code> → Save. The system returns the PO number (<code>4500022576</code> in the live system).</div>
            <div className="step"><span className="tcode">MD04</span> — material <code>PAVL4</code>: stock is zero, and on <strong>15th October</strong> the PO shows <code>10,000</code> with a <strong>plus</strong> sign — a purchase order is an <strong>inward movement</strong>, so it adds stock.</div>
          </div>
          <h3>Test Both Settings</h3>
          <div className="stepper">
            <div className="step">Maintain <code>X</code> in <strong>Include Purchase Orders</strong> (<span className="tcode">OVZ9</span>, <code>P2 / A</code>) → create an order for <code>500</code> → <strong>Schedule Lines</strong> → confirmed on the <strong>15th</strong>.</div>
            <div className="step">Blank the field → create the order again → confirmed on the <strong>23rd</strong> (8th + 15 days of planned delivery time) — the open PO is ignored.</div>
          </div>
          <div className="callout gold">
            🔧 To make the dates easy to read, the class temporarily cleared the
            pick/pack and loading times on the shipping point
            (<code>SPRO → Enterprise Structure → Definition → Logistics
              Execution → Define Shipping Point</code>, <code>P101</code>,
            <code>P102</code> …). With them in place, the first test confirms on
            15 + 3 + 2 = <strong>20th</strong>.
          </div>
        </div>

        {/* <!-- Section 5: Include Purchase Requisitions --> */}
        <div className="card red">
          <h2><span className="badge">5</span> Include Purchase Requisitions</h2>
          <div className="callout red">
            ⚠️ <strong>Generally NOT checked.</strong> All purchase requisitions
            may not be converted into purchase orders. If the PR is never
            converted, the goods never arrive — yet the sales order was already
            confirmed based on it, which is wrong. That is the reason this is
            left unchecked.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Include Purchase Requisitions</th>
                <th>System Behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>✅ Checked</td>
                <td>The system considers open purchase requisition quantities and confirms on the PR's date</td>
              </tr>
              <tr>
                <td>❌ Unchecked (normal)</td>
                <td>Open purchase requisitions are ignored; confirmation is based on the planned delivery time</td>
              </tr>
            </tbody>
          </table>
          <h3>Worked Example — Material PAVL5 (HAWA), Planned Delivery Time 15 Days</h3>
          <div className="callout blue">
            📊 A purchase requisition for <code>10,000</code> is created on
            <strong>25th September</strong>; with 15 days of planned delivery
            time the system proposes <strong>10th October</strong> as the
            delivery date. Today is the <strong>8th October</strong>. A
            customer orders <code>500</code>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Include Purchase Requisitions</th>
                <th>Sales Order Confirms On</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Checked</td><td className="price-final">10th October</td></tr>
              <tr><td>Unchecked</td><td className="price-final">23rd October (8th + 15 days)</td></tr>
            </tbody>
          </table>
          <h3>Live Test — Step by Step</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> — create <code>PAVL5</code> by copying <code>PAVL4</code> (HAWA, planned delivery time 15 days in MRP 2). Do <strong>not</strong> maintain stock.</div>
            <div className="step"><span className="tcode">ME51N</span> — create a purchase requisition → <strong>Item Overview</strong> → material, quantity <code>10,000</code>, delivery date <code>10th October</code>, plant <code>P100</code>, storage location <code>P103</code> → Enter → Save. (In real time the date is determined automatically from the planned delivery time; the class entered a past date manually to match the example.)</div>
            <div className="step"><span className="tcode">MD04</span> — material <code>PAVL5</code>: the PR number appears on <strong>10th October</strong> for <code>10,000</code>.</div>
            <div className="step">Check <strong>Include Purchase Requisitions</strong> → order <code>500</code> → confirmed on the <strong>10th</strong>. Uncheck it → same order → confirmed on the <strong>23rd</strong> by planned delivery time.</div>
          </div>
        </div>

        {/* <!-- Section 6: Summary comparison --> */}
        <div className="card cyan">
          <h2><span className="badge">📌</span> Key Nuance — Today's Four Controls Side by Side</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Control</th>
                <th>Applies To</th>
                <th>If Set</th>
                <th>If Not Set</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Include Blocked Stock</td>
                <td>Stock (movement type 505)</td>
                <td>Blocked stock counts as available</td>
                <td>Blocked stock ignored; confirmed by RLT</td>
              </tr>
              <tr>
                <td>Check Without RLT</td>
                <td>Shortfall handling</td>
                <td>No confirmation if stock isn't available</td>
                <td>Confirmed on a future date by RLT</td>
              </tr>
              <tr>
                <td>Include Purchase Orders</td>
                <td>HAWA materials</td>
                <td>Confirmed on the PO's expected date</td>
                <td>Confirmed by planned delivery time</td>
              </tr>
              <tr>
                <td>Include Purchase Requisitions</td>
                <td>HAWA materials</td>
                <td>Confirmed on the PR's date (risky — usually left unchecked)</td>
                <td>Confirmed by planned delivery time</td>
              </tr>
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
              <tr><td>What does Include Blocked Stock do?</td><td>Checked: the system also considers blocked stock while performing availability check in the sales order. Unchecked: blocked stock is not considered</td></tr>
              <tr><td>Which movement type posts blocked stock in MB1C?</td><td>505</td></tr>
              <tr><td>What does Check Without RLT do when checked?</td><td>If stock is not available, the system does not confirm the quantities (confirmed quantity = 0)</td></tr>
              <tr><td>What happens when Check Without RLT is unchecked and there is no stock?</td><td>The system confirms the quantities on a future date by considering the RLT</td></tr>
              <tr><td>Which materials does Include Purchase Orders apply to, and why?</td><td>Trading goods (HAWA) — they are procured from vendors through purchase orders</td></tr>
              <tr><td>Which lead time does the system use for HAWA materials — RLT or planned delivery time?</td><td>Planned delivery time (Material Master, MRP 2 view); RLT is not used for HAWA</td></tr>
              <tr><td>Open PO of 10,000 expected 15th, today is the 8th, planned delivery time 15 days. When is an order of 500 confirmed with and without Include Purchase Orders?</td><td>With: 15th (the PO's expected date). Without: 23rd (8th + 15 days). The live system adds pick/pack and loading time on top</td></tr>
              <tr><td>Is a purchase order an inward or outward movement?</td><td>Inward — it adds stock, shown with a plus sign in MD04</td></tr>
              <tr><td>Why is Include Purchase Requisitions generally left unchecked?</td><td>Not all purchase requisitions get converted into purchase orders; confirming a sales order against a PR that never becomes a PO promises goods that never arrive</td></tr>
              <tr><td>Which T-codes create a purchase order and a purchase requisition?</td><td>ME21N (purchase order) and ME51N (purchase requisition)</td></tr>
              <tr><td>Which T-code creates a vendor, and which two accounting fields are mandatory?</td><td>XK01; reconciliation account (160000) and cash management group (A1)</td></tr>
              <tr><td>Which consultant normally configures the purchase organization and its assignments?</td><td>The MM (Materials Management) consultant</td></tr>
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
              <tr><td><span className="tcode">OVZ9</span></td><td>Carry Out Control for Availability Check (Scope of Check)</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>Create test materials (PAVL3 with RLT; PAVL4/PAVL5 as HAWA with planned delivery time)</td></tr>
              <tr><td><span className="tcode">MB1C</span></td><td>Post blocked stock using movement type 505</td></tr>
              <tr><td><span className="tcode">MMBE</span></td><td>Stock overview — shows unrestricted vs. blocked stock</td></tr>
              <tr><td><span className="tcode">XK01</span></td><td>Create vendor master (PVENDOR)</td></tr>
              <tr><td><span className="tcode">ME21N</span></td><td>Create purchase order</td></tr>
              <tr><td><span className="tcode">ME51N</span></td><td>Create purchase requisition</td></tr>
              <tr><td><span className="tcode">MD04</span></td><td>Stock/requirements list — shows the PO or PR with its expected date and quantity</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create test orders and read Schedule Lines for the confirmed date</td></tr>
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
              <tr><td>Scope of Check key used</td><td>P2 / A (sales order); repeat in P2 / B for the delivery</td></tr>
              <tr><td>Blocked stock example</td><td>PAVL3, movement type 505, P100 / P103, 10,000; order of 500 confirmed on the 13th when checked (8th + 3 + 2)</td></tr>
              <tr><td>Check Without RLT example</td><td>Checked → confirmed quantity 0; unchecked → confirmed on a future date by 15-day RLT</td></tr>
              <tr><td>Purchase order example</td><td>PAVL4 (HAWA), PO 10,000 created 1st Oct, delivery 15th Oct; order confirms 15th (X) vs. 23rd (blank)</td></tr>
              <tr><td>Purchase requisition example</td><td>PAVL5 (HAWA), PR 10,000 created 25th Sep, delivery 10th Oct; order confirms 10th (checked) vs. 23rd (unchecked)</td></tr>
              <tr><td>Lead time used for HAWA</td><td>Planned delivery time, 15 days (Material Master MRP 2 view)</td></tr>
              <tr><td>Purchase organization</td><td>P100 (Alchem Purchase Organization) → company code P100 → plants P100 and P200</td></tr>
              <tr><td>Vendor master PVENDOR</td><td>Account group 0001, country IN, reconciliation account 160000, cash management group A1, order currency INR</td></tr>
              <tr><td>HAWA material settings</td><td>Account assignment group 01, purchase group 001, valuation class 3100, moving price 1000</td></tr>
              <tr><td>PO price condition</td><td>PBXX = 1000</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture continued the controls inside <strong>Scope of
              Check</strong> (<code>OVZ9</code>, <code>P2 / A</code>).
            <strong>Include Blocked Stock</strong> makes the system count
            blocked stock (posted with movement type 505) as available; unchecked,
            the order is confirmed on a future date by RLT.
            <strong>Check Without RLT</strong>, when checked, stops the system
            from confirming anything when stock is short (confirmed quantity 0);
            unchecked, the shortfall is confirmed on a future date by RLT.
            <strong>Include Purchase Orders</strong> applies to trading goods
            (HAWA), which use the planned delivery time rather than RLT: with
            <code>X</code> maintained the order confirms on the open PO's
            expected date (15th), without it on today plus 15 days (23rd). To
            practice it, the class set up the MM prerequisites — purchase
            organization, its assignment to company code and plants, a vendor
            (XK01) and a HAWA material — and created a PO in ME21N.
            <strong>Include Purchase Requisitions</strong> works the same way
            with a PR (ME51N), but is generally left unchecked because not
            every PR becomes a PO. Next class: Include Production Orders,
            Include Planned Orders and the two SD-specific controls, Include
            Sales Requirements and Include Deliveries.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Blocked stock is ignored by default</strong> — check Include Blocked Stock only when the client wants blocked quantities treated as available</li>
            <li><strong>Check Without RLT</strong> is the switch between "confirm on a future date" (unchecked, normal) and "confirm nothing if stock is short" (checked)</li>
            <li><strong>HAWA uses planned delivery time, FERT uses RLT</strong> — so Include Purchase Orders only matters for procured goods</li>
            <li><strong>Include Purchase Orders</strong> uses real, open POs and is reasonable; <strong>Include Purchase Requisitions</strong> uses unapproved intentions and is usually left unchecked</li>
            <li>Always read the date in <strong>Schedule Lines</strong> and cross-check the supply element in <strong>MD04</strong></li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> Include Production Orders, Include Planned Orders, and the SD-relevant controls Include Sales Requirements and Include Deliveries — completing the Scope of Check controls.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 98 Notes — Availability Check Scope of Check: Blocked Stock, Check Without RLT, Purchase Orders &amp; Purchase Requisitions 🎓
      </p>
    </div>
  );
};

export default Freegoods98;
