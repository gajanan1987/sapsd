const Freegoods95 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-purple">
        <h1>🧩 Lecture 95 — Transfer of Requirements Configuration</h1>
        <p>
          SAP SD | Requirement types, how the system chooses one (strategy
          group → MRP group → item category + MRP type), the Origin of
          Requirement Type override, the CO-area error fix, confirmation
          block, and requirement routines 101/901 and 102
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 94 introduced <strong>Transfer of Requirements</strong>
            (sales order requirements flowing to MRP via requirement type →
            requirement class) and created the custom requirement class
            <code>P41</code>. Today completes its configuration.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Availability Check and Transfer of Requirements</span><span className="sep">→</span>
            <span className="node">Transfer of Requirements</span>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Configuration Step</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Define Requirement Classes</td><td>Done — custom class <code>P41</code> with Availability Check and Requirements checked</td></tr>
              <tr><td>2</td><td>Define Requirement Types</td><td>Today</td></tr>
              <tr><td>3</td><td>Determination of Requirement Types Using Transaction</td><td>Today</td></tr>
              <tr><td>4</td><td>Define Procedure for Each Schedule Line Category</td><td>Today</td></tr>
              <tr><td>5</td><td>Block Quantity Confirmation in Delivery Blocks</td><td>Today</td></tr>
              <tr><td>6</td><td>Maintain Requirements for Transfer of Requirements</td><td>Today</td></tr>
              <tr><td>7</td><td>Maintain Requirements for Purchase and Assembly Orders</td><td>Today</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 1: Define requirement types --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Define Requirement Types</h2>
          <div className="callout teal">
            💡 The <strong>purpose of the requirement type</strong> is to
            <strong>help determine the requirement class</strong>.
          </div>
          <div className="stepper">
            <div className="step">Open <strong>Define Requirement Types</strong> → New Entries.</div>
            <div className="step">Create the custom requirement type <code>P41</code> and <strong>assign requirement class <code>P41</code></strong> → Save.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Process</th>
                <th>Standard Requirement Type</th>
                <th>Custom (this course)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Standard</td><td>041</td><td>P41</td></tr>
              <tr><td>Make to Order</td><td>KE</td><td>—</td></tr>
              <tr><td>IPO</td><td>KEB</td><td>—</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 2: Determination using transaction --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Determination of Requirement Types Using Transaction</h2>
          <div className="callout orange">
            💡 This step determines the requirement type based on
            <strong>item category + MRP type</strong> — the third of the
            three criteria.
          </div>
          <div className="stepper">
            <div className="step">Open <strong>Determination of Requirement Types Using Transaction</strong> → go inside.</div>
            <div className="step">Maintain the combination: Item Category <code>P10</code> + MRP Type <code>PD</code> → Requirement Type <code>P41</code> (standard would be <code>041</code>) → Save.</div>
            <div className="step">Create a sales order → <strong>Procurement tab</strong> → the requirement type shown is now <code>P41</code> instead of the standard 041.</div>
          </div>
          <div className="callout gold">
            📌 <strong>Where each criterion is configured:</strong> the
            strategy group and MRP group determination is in <strong>PP
              configuration</strong>; the item category + MRP type
            determination is here, in <strong>SD configuration</strong>.
          </div>
        </div>

        {/* <!-- Section 3: Strategy group --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Testing Strategy Group — and the "Plant Not Assigned to Controlling Area" Error</h2>
          <div className="callout purple">
            💡 In the Material Master → <strong>MRP 3 view</strong>, enter a
            <strong>Strategy Group</strong>. Strategy group <code>20</code>
            means <strong>make to order</strong>, so the order now gets a
            different requirement type.
          </div>
          <div className="callout red">
            ⚠️ <strong>Error on the Procurement tab:</strong> <em>"Plant
              P100 is not assigned to controlling area."</em> This is a
            prerequisite you will hit while practicing.
          </div>
          <h3>Fix — T-code OKKP</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">OKKP</span> → New Entries (P100 doesn't exist yet) → Controlling Area <code>P100</code>, with a name (spoken as "Alkem Controlling Area"; the practice client elsewhere is Alchem — the name is only a description).</div>
            <div className="step">Maintain: <strong>CoCd → CO Area = 2</strong> (Cross-company-code cost accounting); <strong>Currency Type = 10</strong> (company code currency); Currency <code>INR</code>; Chart of Accounts <code>INT</code>; Fiscal Year Variant <code>V3</code>; Hierarchy — any number (<code>9</code> was used).</div>
            <div className="step">Save → <em>"Standard hierarchy 9 does not exist, should it be created?"</em> → <strong>Yes</strong> → Continue.</div>
            <div className="step">Double-click <strong>Assignment of Company Codes</strong> → New Entries → company code <code>P100</code> → Save → Back.</div>
            <div className="step">Double-click <strong>Activate Components / Control Indicators</strong> → New Entries → Fiscal Year <code>2026</code>; Cost Centers: <strong>Component active</strong>; check <strong>Profit Center Accounting</strong>, <strong>Sales Orders</strong> and <strong>Cost Objects</strong> → Save.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Retest:</strong> the order's Procurement tab now
            shows requirement type <strong><code>KE</code></strong> (make to
            order), because strategy group 20 took priority.
          </div>
        </div>

        {/* <!-- Section 4: MRP group --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> Testing MRP Group</h2>
          <div className="callout gold">
            💡 Remove the strategy group and maintain an <strong>MRP
              Group</strong> (Material Master → <strong>MRP 1 view</strong>)
            instead. By default there are no values to pick from.
          </div>
          <div className="stepper">
            <div className="step">Press <strong>F4</strong> on MRP Group → <em>"Do you want to maintain entries?"</em> → <strong>Yes</strong> → "Continue without specifying project".</div>
            <div className="step">Select <strong>Material Requirements Planning → Carry out overall maintenance of MRP groups</strong> → Continue.</div>
            <div className="step">In the overall maintenance screen, choose <strong>Copy</strong> and copy from Plant <code>1000</code>, MRP Group <code>0010</code> (standard) to Plant <code>P100</code>, MRP Group <code>0010</code> → Continue → Back out.</div>
            <div className="step">Maintain MRP Group <code>0010</code> in the Material Master → Save.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> the Procurement tab now shows a
            different requirement type — <strong><code>KSV</code></strong>
            — determined from the MRP group (the strategy group being
            blank).
          </div>
        </div>

        {/* <!-- Section 5: Item category + MRP type, and all three --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> Item Category + MRP Type, and All Three Together</h2>
          <div className="callout indigo">
            💡 Remove the MRP group too → the system falls to the
            <strong>last preference</strong>: Item Category <code>P10</code>
            + MRP Type <code>PD</code> → requirement type
            <strong><code>P41</code></strong>.
          </div>
          <div className="callout blue">
            🔁 Maintain strategy group 20, MRP group 0010 <em>and</em> the
            item category/MRP type entry together → the Procurement tab
            shows <code>KE</code> — <strong>strategy group always gets
              first preference</strong>.
          </div>
        </div>

        {/* <!-- Section 6: Origin of requirement type --> */}
        <div className="card red">
          <h2><span className="badge">6</span> Origin of Requirement Type</h2>
          <div className="callout red">
            💡 In the same configuration (Determination of Requirement
            Types Using Transaction) there is a field
            <strong>Origin of Requirement Type</strong>. If you maintain
            <code>1</code>, the system gives <strong>first preference to
              item category + MRP type</strong> when determining the
            requirement type into the sales document — even if a strategy
            group and MRP group are maintained.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>What Is Maintained</th>
                <th>Origin = blank</th>
                <th>Origin = 1</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Only item category + MRP type (P10 + PD)</td><td>P41</td><td>P41</td></tr>
              <tr><td>Strategy group 20 (+ item category/MRP type)</td><td>KE</td><td>P41</td></tr>
              <tr><td>MRP group 0010 only (+ item category/MRP type)</td><td>KSV</td><td>P41</td></tr>
              <tr><td>Strategy group 20 + MRP group 0010 + item category/MRP type</td><td>KE (strategy group first)</td><td>P41 (item category + MRP type first)</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>Normal order:</strong> strategy group → (if blank)
            MRP group → (if blank) item category + MRP type. Setting
            Origin = 1 overrides that order in favour of item category +
            MRP type.
          </div>
        </div>

        {/* <!-- Section 7: Schedule line category --> */}
        <div className="card green">
          <h2><span className="badge">7</span> Define Procedure for Each Schedule Line Category</h2>
          <div className="callout green">
            💡 This step is <strong>one of the prerequisites for transfer of
              requirements</strong>: here you check <strong>Requirements</strong>
            and <strong>Availability</strong> in the schedule line category.
          </div>
          <p className="note-text">
            📌 Open the course's custom schedule line category (spoken as
            "PO") and check Availability and Requirements → Save. Without
            these checks in the schedule line category, requirements will
            not be transferred.
          </p>
        </div>

        {/* <!-- Section 8: Confirmation block --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> Block Quantity Confirmation in Delivery Blocks</h2>
          <div className="callout cyan">
            💡 Open <strong>Deliveries: Blocking Reasons</strong>. Each
            delivery block reason (01, 02 …) has a
            <strong>Confirmation Block</strong> checkbox. If it is checked
            and that <strong>delivery block is entered in the sales
              order</strong>, the system <strong>cancels the confirmed
                quantities</strong>.
          </div>
          <div className="stepper">
            <div className="step">Create an order and note the schedule line is confirmed (the route was removed so the date is simple: pick/pack 3 + loading 2 days).</div>
            <div className="step">Enter <strong>delivery block 01</strong> (a reason with Confirmation Block checked) → Save.</div>
            <div className="step"><span className="tcode">VA02</span> → item → Schedule Lines → <strong>confirmed quantity is now 0</strong>.</div>
          </div>
        </div>

        {/* <!-- Section 9: Requirement routines --> */}
        <div className="card brown">
          <h2><span className="badge">9</span> Requirement Numbers (Routines) for Transfer of Requirements</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Configuration Step</th>
                <th>Standard Requirement Number</th>
                <th>What It Checks</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Maintain Requirements for Transfer of Requirements</td>
                <td><code>101</code> or <code>901</code> (either can be used)</td>
                <td>If the order is <strong>blocked for credit</strong>, the system <strong>cancels the confirmed quantities</strong></td>
              </tr>
              <tr>
                <td>Maintain Requirements for Purchase and Assembly Orders</td>
                <td><code>102</code></td>
                <td>In the <strong>third-party and IPO processes</strong>, if the order is blocked for credit, the system <strong>does not generate a PR</strong> (Purchase Requisition)</td>
              </tr>
            </tbody>
          </table>
          <div className="callout brown">
            🔗 <strong>Pattern:</strong> both routines tie transfer of
            requirements to the <strong>credit check</strong> — a
            credit-blocked order should not reserve stock (101/901) or
            trigger procurement (102).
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
              <tr><td>What is the purpose of the requirement type?</td><td>It helps determine the requirement class</td></tr>
              <tr><td>What are the standard requirement types?</td><td>041 (standard), KE (make to order), KEB (IPO)</td></tr>
              <tr><td>In what order does the system determine the requirement type?</td><td>Strategy group, then MRP group, then item category + MRP type</td></tr>
              <tr><td>Where is each criterion configured?</td><td>Strategy group and MRP group: PP configuration; item category + MRP type: SD configuration (Determination of Requirement Types Using Transaction)</td></tr>
              <tr><td>Where are strategy group and MRP group maintained in the Material Master?</td><td>Strategy group: MRP 3 view; MRP group: MRP 1 view</td></tr>
              <tr><td>What requirement type results from strategy group 20?</td><td>KE (make to order)</td></tr>
              <tr><td>"Plant is not assigned to controlling area" — how do you fix it?</td><td>OKKP: create the controlling area, assign the company code, and activate components/control indicators (cost centers, profit center accounting, sales orders, cost objects)</td></tr>
              <tr><td>What does "Origin of Requirement Type = 1" do?</td><td>Gives first preference to item category + MRP type, even if strategy group and MRP group are maintained</td></tr>
              <tr><td>Why do we check requirements and availability in the schedule line category?</td><td>It is a prerequisite for transfer of requirements</td></tr>
              <tr><td>What does Confirmation Block on a delivery block reason do?</td><td>If that delivery block is entered in the sales order, the system cancels the confirmed quantities</td></tr>
              <tr><td>What do requirement numbers 101/901 check?</td><td>If the order is blocked for credit, the system cancels the confirmed quantities</td></tr>
              <tr><td>What does requirement number 102 check?</td><td>In third-party and IPO processes, a credit-blocked order does not generate a purchase requisition</td></tr>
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
              <tr><td><span className="tcode">OKKP</span></td><td>Maintain the controlling area, company code assignment and control indicators — fixes "plant not assigned to controlling area"</td></tr>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VA02</span></td><td>Create/change the order — check the requirement type on the Procurement tab and the confirmed quantity in Schedule Lines</td></tr>
              <tr><td>SPRO → SD → Basic Functions → Availability Check and Transfer of Requirements → Transfer of Requirements</td><td>Requirement classes, types, determination, schedule line procedure, delivery block confirmation, requirement routines</td></tr>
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
              <tr><td>Custom requirement class / type</td><td>P41 / P41</td></tr>
              <tr><td>Determination by transaction</td><td>Item category P10 + MRP type PD → P41 (standard 041)</td></tr>
              <tr><td>Test results</td><td>Strategy group 20 → KE; MRP group 0010 → KSV; neither → P41</td></tr>
              <tr><td>OKKP values</td><td>Controlling area P100; CoCd→CO area 2; currency type 10; INR; chart INT; fiscal year variant V3; hierarchy 9; company code P100; fiscal year 2026</td></tr>
              <tr><td>Origin of requirement type</td><td>1 = item category + MRP type first</td></tr>
              <tr><td>Schedule line category</td><td>Requirements and Availability checked</td></tr>
              <tr><td>Confirmation block</td><td>Checked on delivery block reason (e.g., 01) → confirmed quantity cancelled</td></tr>
              <tr><td>Requirement numbers</td><td>101 or 901 (transfer of requirements); 102 (purchase and assembly orders)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture finished the configuration of <strong>Transfer of
              Requirements</strong>. A custom requirement type
            <code>P41</code> was created and tied to requirement class
            <code>P41</code>. Requirement types are determined in a fixed
            order — <strong>strategy group</strong> (PP configuration,
            MRP 3 view), then <strong>MRP group</strong> (MRP 1 view),
            then <strong>item category + MRP type</strong> (SD
            configuration) — which was proved by testing: strategy group
            20 gave KE, MRP group 0010 gave KSV, and with both blank
            P10 + PD gave P41. A "plant not assigned to controlling area"
            error was fixed in OKKP, and the <strong>Origin of Requirement
              Type = 1</strong> option was shown to force item category + MRP
            type to the front. The remaining steps were the schedule line
            category checks (requirements and availability),
            <strong>Confirmation Block</strong> on delivery block reasons
            (confirmed quantity goes to zero when that block is entered),
            and requirement numbers <strong>101/901</strong> and
            <strong>102</strong>, which stop credit-blocked orders from
            keeping confirmations or generating purchase requisitions.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Strategy group &gt; MRP group &gt; item category + MRP type</strong> — memorize this order; the Procurement tab shows the result</li>
            <li><strong>Origin of Requirement Type = 1</strong> is the one switch that reverses the order</li>
            <li><strong>Controlling-area setup (OKKP)</strong> is a hidden prerequisite when strategy groups are used</li>
            <li><strong>Confirmation block and routines 101/901/102</strong> make sure blocked orders don't hold stock or trigger procurement</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> Availability Check.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 95 Notes — Transfer of Requirements Configuration 🎓
      </p>
    </div>
  );
};

export default Freegoods95;
