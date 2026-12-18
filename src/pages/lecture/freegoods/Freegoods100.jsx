const Freegoods100 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-brown">
        <h1>
          🧮 Lecture 100 — Include Sales Requirements, Include Deliveries &amp;
          the Available Quantity Formula
        </h1>
        <p>
          SAP SD | Finishing the Scope of Check (OVZ9) with the two SD controls,
          four live scenarios built from open orders and open deliveries in
          MD04, the full ATP formula, and the remaining availability check
          configuration: requirement class, schedule line category, delivery
          item category, default settings and the backorder checking rule
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 99 introduced <strong>Include Sales Requirements</strong>
            and <strong>Include Deliveries</strong> by definition and promised
            worked examples. Today delivers them — four scenarios on one
            material — and then wraps up the availability check configuration
            with the remaining steps under the same SPRO node.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Availability Check and Transfer of Requirements</span><span className="sep">→</span>
            <span className="node">Availability Check</span><span className="sep">→</span>
            <span className="node">Availability Check with ATP Logic or Against Planning</span>
          </div>
        </div>

        {/* <!-- Section 1: Concept --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Include Sales Requirements &amp; Include Deliveries — Definitions</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Control</th>
                <th>Checked</th>
                <th>Unchecked</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Include Sales Requirements</td>
                <td>System considers <strong>open sales order quantities</strong> while performing availability check</td>
                <td>System does <strong>not</strong> consider open sales order quantities</td>
              </tr>
              <tr>
                <td>Include Deliveries</td>
                <td>System considers <strong>open delivery quantities</strong> while performing availability check</td>
                <td>System does <strong>not</strong> consider open delivery quantities</td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔗 Both controls are outward movements: they <strong>reduce</strong>
            the quantity available for the next customer. Normally
            <strong>both are checked</strong>.
          </div>
        </div>

        {/* <!-- Section 2: MD04 worked example --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Worked Example — How Open Orders and Open Deliveries Show in MD04</h2>
          <div className="callout orange">
            📊 Material X has <strong>stock = 100</strong>, so available
            quantity = 100. Three orders and two partial deliveries (no PGI yet)
            are created one after another.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>MD04 Line Added / Changed</th>
                <th>Available Quantity</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Start</td><td>Stock 100</td><td>100</td></tr>
              <tr><td>Order 1 for 20</td><td>Order 1: −20</td><td>80</td></tr>
              <tr><td>Order 2 for 25</td><td>Order 2: −25</td><td>55</td></tr>
              <tr><td>Order 3 for 30</td><td>Order 3: −30</td><td>25</td></tr>
              <tr><td>Delivery 1 for 15 (against Order 1, no PGI)</td><td>Order 1 open drops to −5; Delivery 1: −15</td><td>25</td></tr>
              <tr><td>Delivery 2 for 18 (against Order 2, no PGI)</td><td>Order 2 open drops to −7; Delivery 2: −18</td><td>25</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📌 <strong>Totals at the end:</strong> open order quantity =
            5 + 7 + 30 = <code>42</code>; open delivery quantity =
            15 + 18 = <code>33</code>.
          </div>
          <div className="callout purple">
            🔗 <strong>Why does a delivery show in MD04 at all?</strong> A
            delivery stays in MD04 until <strong>PGI</strong> is posted. After
            the delivery is created there is a gap — picking/packing (3 days in
            our example) and loading (2 days) — and only then is PGI posted.
            Until then the delivery is an open requirement; once PGI is done
            stock reduces and the delivery disappears from MD04. At the same
            time, delivering part of an order reduces that order's open
            quantity, so the same units are never counted twice.
          </div>
        </div>

        {/* <!-- Section 3: Scenarios --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> The Four Scenarios</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Scenario</th>
                <th>Include Sales Requirements</th>
                <th>Include Deliveries</th>
                <th>Calculation</th>
                <th>Available</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>✅</td><td>✅</td><td>100 − (42 + 33)</td><td className="price-final">25</td></tr>
              <tr><td>2</td><td>❌</td><td>✅</td><td>100 − (0 + 33)</td><td className="price-final">67</td></tr>
              <tr><td>3</td><td>✅</td><td>❌</td><td>100 − (42 + 0)</td><td className="price-final">58</td></tr>
              <tr><td>4</td><td>❌</td><td>❌</td><td>100 − (0 + 0)</td><td className="price-final">100</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            📊 <strong>Scenario 1 (both checked) — order of 40:</strong> only 25
            is available, so <strong>25 is confirmed immediately</strong> and
            the remaining <strong>15 is confirmed on a future date by
              considering the RLT</strong> (15 days — the 27th in the live
            system). The same logic as Delivery Scheduling: stock available →
            confirm now; shortfall → confirm by RLT.
          </div>
          <div className="callout blue">
            📊 <strong>Scenario 2:</strong> open orders are ignored, so 67 shows
            as available; an order of 50 is confirmed in full today.
          </div>
          <div className="callout blue">
            📊 <strong>Scenario 3:</strong> open deliveries are ignored, so 58
            shows as available; an order of 50 is confirmed in full.
          </div>
          <div className="callout blue">
            📊 <strong>Scenario 4:</strong> nothing is deducted, so 100 is
            available; orders of 95 or even 100 are confirmed in full — even
            though open orders and deliveries already exist, which is exactly
            why this is dangerous.
          </div>
          <div className="callout red">
            ⚠️ <strong>Normally both are checked.</strong> Unchecking either one
            makes the system over-promise stock that is already committed to
            other customers or to deliveries waiting for PGI.
          </div>
        </div>

        {/* <!-- Section 4: Live test --> */}
        <div className="card green">
          <h2><span className="badge">4</span> Live Test — Step by Step</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> — create <code>PAVL8</code> with <strong>RLT = 15 days</strong>; post <code>100</code> units of stock; <span className="tcode">VK11</span> — maintain the price.</div>
            <div className="step"><span className="tcode">VA01</span> — create three orders for <code>PAVL8</code>: 20 (first customer), 25 (customer <code>100554</code>) and 30 (customer <code>100640</code>). After each, check <span className="tcode">MD04</span>: available 80 → 55 → 25.</div>
            <div className="step"><span className="tcode">VL01N</span> (shipping point <code>P102</code>) — create a partial delivery of <code>15</code> against the first order: Picking tab → pick quantity 15 → Save. <strong>Do not post PGI.</strong> MD04 now shows Order 1 at −5 and the delivery at −15.</div>
            <div className="step">Create a partial delivery of <code>18</code> against the second order (set delivery quantity and pick quantity to 18) → Save, <strong>no PGI</strong>. MD04: Order 2 at −7 and the delivery at −18. Open orders = 42, open deliveries = 33.</div>
            <div className="step"><span className="tcode">OVZ9</span> — check <strong>Include Sales Requirements</strong> and <strong>Include Deliveries</strong> in <strong>both</strong> <code>P2 / A</code> and <code>P2 / B</code> (remember: A = order, B = delivery).</div>
            <div className="step">Create the test order for each scenario, open <strong>Schedule Lines</strong> for the confirmed quantity, then go to <strong>Environment → Availability</strong> and read the <strong>Simulated Requirements</strong> line — it shows the ordered quantity and the <strong>ATP (available) quantity</strong> the system used (25, 67, 58 or 100).</div>
          </div>
          <p className="note-text">
            📌 The class removed the output assignment from the order type
            because printing output slows down saving in the practice system;
            it will be configured again when Output Determination is covered.
          </p>
        </div>

        {/* <!-- Section 5: Formula --> */}
        <div className="card gold">
          <h2><span className="badge">5</span> The Actual Formula for Available Quantity</h2>
          <div className="formula-box">
            Available = Stock + Open Purchase Order Qty + Open Production Order Qty − (Open Order Qty + Open Delivery Qty)
          </div>
          <div className="callout gold">
            🔗 This pulls together every Scope of Check control from
            Lectures 96–100: supply side (stock, purchase orders, production
            orders) minus demand side (sales requirements, deliveries). Each
            term is counted only if its control is switched on.
          </div>
        </div>

        {/* <!-- Section 6: Prerequisite config nodes --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> Remaining Configuration Steps — The Prerequisites Revisited</h2>
          <div className="callout indigo">
            💡 Three more steps under the same SPRO node are the
            <strong>prerequisites</strong> listed in Lecture 96 — availability
            check cannot run without them.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Configuration Step</th>
                <th>Standard</th>
                <th>Ours</th>
                <th>Setting</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Define Procedure by Requirement Class</td>
                <td><code>041</code></td>
                <td><code>P41</code></td>
                <td>Check <strong>Availability</strong> and <strong>Requirements</strong></td>
              </tr>
              <tr>
                <td>Define Procedure for Each Schedule Line Category</td>
                <td><code>CP</code></td>
                <td><code>PO</code></td>
                <td>Check <strong>Availability</strong> and <strong>Requirements</strong></td>
              </tr>
              <tr>
                <td>Determine Procedure for Each Delivery Item Category</td>
                <td><code>TAN</code></td>
                <td><code>P10</code></td>
                <td><strong>Availability Check Off</strong> left blank</td>
              </tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Availability Check Off:</strong> blank means availability
            check <strong>is performed</strong> in the delivery; <code>X</code>
            means it is skipped. Since we want the check in the delivery as
            well, keep it blank.
          </div>
        </div>

        {/* <!-- Section 7: Default settings --> */}
        <div className="card pink">
          <h2><span className="badge">7</span> Define Default Settings</h2>
          <div className="callout pink">
            💡 Maintained per <strong>sales area</strong>; it carries two fields
            that influence how availability check behaves in the order.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>What It Does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Fixed Date and Quantity</td>
                <td>If checked, the confirmed quantities in the sales order <strong>cannot be changed</strong>, and <strong>backorder processing and rescheduling are not possible</strong> for those orders (they never appear for backorder processing). This is the indicator seen on the schedule line.</td>
              </tr>
              <tr>
                <td>Availability Check Rule</td>
                <td>Proposes the <strong>pop-up that appears when stock is short</strong> while creating a sales order. Normally blank; entering other values gives different pop-ups.</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 8: Backorder config --> */}
        <div className="card red">
          <h2><span className="badge">8</span> Configuration for Backorder Processing</h2>
          <div className="callout red">
            💡 To process backorders later, two settings must exist first. The
            process itself — backorder processing and rescheduling — is shown
            in the system <strong>next class</strong>.
          </div>
          <div className="stepper">
            <div className="step">
              <strong>Checking Rule for Updating Backorders:</strong> go to your
              plants (<code>P100</code>, <code>P200</code>) and enter checking
              rule <code>BO</code>.
            </div>
            <div className="step">
              <strong>Carry Out Control for Availability Check:</strong> copy
              your <code>P2 / A</code> entry (or standard <code>02 / A</code>)
              and create the new combination <code>P2 / BO</code> — availability
              check <code>P2</code> with checking rule <code>BO</code> (BO =
              backorder process). Check <strong>Include Sales
                Requirements</strong> and <strong>Include Deliveries</strong> →
              Save.
            </div>
          </div>
          <p className="note-text">
            📌 Checking rules so far: <code>A</code> = order,
            <code>B</code> = delivery, <code>BO</code> = backorder processing.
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
              <tr><td>What does Include Sales Requirements do?</td><td>Checked: the system considers open sales order quantities while performing availability check. Unchecked: it does not</td></tr>
              <tr><td>What does Include Deliveries do?</td><td>Checked: the system considers open delivery quantities (deliveries without PGI) while performing availability check. Unchecked: it does not</td></tr>
              <tr><td>Why does a delivery appear in MD04, and when does it disappear?</td><td>It is an open requirement until PGI is posted; once PGI reduces the stock, it disappears from MD04. Pick/pack and loading time sit between delivery creation and PGI</td></tr>
              <tr><td>What happens to the order's open quantity when a partial delivery is created?</td><td>It reduces by the delivered quantity (20 − 15 = 5), so the same units are not counted in both the order and the delivery</td></tr>
              <tr><td>Stock 100, open orders 42, open deliveries 33, both controls checked — what is available?</td><td>100 − (42 + 33) = 25</td></tr>
              <tr><td>With only Include Deliveries checked in the same example?</td><td>100 − (0 + 33) = 67</td></tr>
              <tr><td>With only Include Sales Requirements checked?</td><td>100 − (42 + 0) = 58</td></tr>
              <tr><td>With both unchecked?</td><td>100 — every order up to the full stock is confirmed, ignoring existing commitments</td></tr>
              <tr><td>If 25 is available and an order for 40 arrives, what is confirmed?</td><td>25 immediately; the remaining 15 on a future date by considering the RLT</td></tr>
              <tr><td>Write the full formula for available quantity.</td><td>Stock + Open Purchase Order Qty + Open Production Order Qty − (Open Order Qty + Open Delivery Qty)</td></tr>
              <tr><td>How do you see the ATP quantity the system used for an order?</td><td>In the order: Environment → Availability → the Simulated Requirements line</td></tr>
              <tr><td>What does "Availability Check Off" control on the delivery item category?</td><td>Whether availability check runs in the delivery — blank means it runs, X means it is skipped</td></tr>
              <tr><td>What does the Fixed Date and Quantity indicator do?</td><td>Prevents changing confirmed quantities in the order, and makes backorder processing and rescheduling impossible for that order</td></tr>
              <tr><td>What does the Availability Check Rule field do?</td><td>Proposes the pop-up shown when there is a quantity shortage while creating a sales order</td></tr>
              <tr><td>What two configurations are needed to process backorders?</td><td>Checking rule BO at plant level (Checking Rule for Updating Backorders) and a Carry Out Control entry P2 / BO with Include Sales Requirements and Include Deliveries checked</td></tr>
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
              <tr><td><span className="tcode">OVZ9</span></td><td>Carry Out Control for Availability Check — set Include Sales Requirements / Include Deliveries per checking rule (A, B, BO)</td></tr>
              <tr><td><span className="tcode">MD04</span></td><td>Stock/requirements list — shows open orders, open deliveries and available quantity</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>Create the test material (PAVL8, RLT 15 days)</td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Maintain the price so test orders can be created</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create test orders; Environment → Availability shows the ATP quantity</td></tr>
              <tr><td><span className="tcode">VL01N</span></td><td>Create partial deliveries (without PGI) against open orders</td></tr>
              <tr><td>SPRO → Availability Check with ATP Logic or Against Planning</td><td>Requirement class, schedule line category, delivery item category, default settings, checking rule for backorders</td></tr>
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
              <tr><td>Normal setting for both controls</td><td>Include Sales Requirements and Include Deliveries both checked, in P2 / A and P2 / B</td></tr>
              <tr><td>Worked example</td><td>Stock 100; orders 20 / 25 / 30; deliveries 15 and 18 → open orders 42, open deliveries 33 → available 25</td></tr>
              <tr><td>Scenario results</td><td>Both checked 25; deliveries only 67; sales requirements only 58; both unchecked 100</td></tr>
              <tr><td>Available quantity formula</td><td>Stock + Open PO + Open Production Order − (Open Orders + Open Deliveries)</td></tr>
              <tr><td>Requirement class</td><td>Standard 041, ours P41 — Availability and Requirements checked</td></tr>
              <tr><td>Schedule line category</td><td>Standard CP, ours PO — Availability and Requirements checked</td></tr>
              <tr><td>Delivery item category</td><td>Standard TAN, ours P10 — Availability Check Off blank</td></tr>
              <tr><td>Fixed Date and Quantity</td><td>Checked = confirmed quantities fixed; no backorder processing or rescheduling</td></tr>
              <tr><td>Backorder configuration</td><td>Checking rule BO at plants P100 and P200; Carry Out Control entry P2 / BO with both include controls checked</td></tr>
              <tr><td>Checking rule values</td><td>A = order, B = delivery, BO = backorder processing</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture completed the Scope of Check with
            <strong>Include Sales Requirements</strong> and
            <strong>Include Deliveries</strong>. Using one material with a
            stock of 100, three open orders (20, 25, 30) and two partial
            deliveries without PGI (15 and 18), MD04 showed open orders of 42
            and open deliveries of 33, and four scenarios gave an available
            quantity of 25 (both checked), 67 (deliveries only), 58 (sales
            requirements only) and 100 (neither). Where stock is short, the
            available part is confirmed immediately and the rest on a future
            date by RLT; the ATP quantity used can be read under Environment →
            Availability. The complete formula is Stock + Open Purchase Orders
            + Open Production Orders − (Open Orders + Open Deliveries). The
            lecture then finished the availability check configuration:
            availability and requirements checked in the requirement class
            (P41) and schedule line category (PO), Availability Check Off left
            blank on the delivery item category (P10), the Fixed Date and
            Quantity and Availability Check Rule default settings, and the two
            backorder prerequisites — checking rule BO at the plants and a
            P2 / BO Scope of Check entry. Backorder processing and rescheduling
            follow next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Check both</strong> sales requirements and deliveries — otherwise the system promises stock that is already committed</li>
            <li><strong>A delivery without PGI is still demand</strong> — it stays in MD04 and reduces available quantity until PGI</li>
            <li><strong>Available quantity = supply − demand</strong>; each term depends on its own control in Scope of Check</li>
            <li><strong>Environment → Availability → Simulated Requirements</strong> is the quickest way to see what ATP the system used</li>
            <li><strong>Fixed Date and Quantity blocks backorder processing</strong> — leave it unchecked if the business wants to reschedule</li>
            <li><strong>Backorders need two prerequisites</strong>: checking rule BO at the plant and a P2 / BO Scope of Check entry</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> Backorder Processing and Rescheduling in the system — then Output Determination and Credit Management.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 100 Notes — Include Sales Requirements, Include Deliveries &amp; the Available Quantity Formula 🎓
      </p>
    </div>
  );
};

export default Freegoods100;
