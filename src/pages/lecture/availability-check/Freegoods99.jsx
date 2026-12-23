const Freegoods99 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-indigo">
        <h1>
          🏭 Lecture 99 — Scope of Check: Production Orders, Planned
          Orders, Sales Requirements &amp; Deliveries
        </h1>
        <p>
          SAP SD | Continuing the Availability Check "Scope of Check"
          configuration (OVZ9) — how Include Production Orders and Include
          Planned Orders affect confirmation dates, the SD-relevant
          controls Include Sales Requirements and Include Deliveries, and
          the full config steps (OPL8, OPU3, OPJG) needed before a
          Production Order can even be created
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Last class covered the <strong>P2 Checking Group / Scope of
              Check (OVZ9)</strong> controls <strong>Include Purchase
                Orders</strong> and <strong>Include Purchase Requisitions</strong>.
            Today continues the same T-code and the same worked-example
            pattern for two more supply-side controls —
            <strong>Include Production Orders</strong> and
            <strong>Include Planned Orders</strong> — then moves to the two
            controls most relevant to SD itself:
            <strong>Include Sales Requirements</strong> and
            <strong>Include Deliveries</strong>.
          </div>
        </div>

        {/* <!-- Section 1: Include Production Orders --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Include Production Orders</h2>
          <div className="callout teal">
            💡 Controls whether the system considers
            <strong>open Production Order quantities</strong> (finished
            goods already in production, not yet received into stock) when
            performing the Availability Check in the Sales Order.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Setting</th>
                <th>System Behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Checked (✔)</td>
                <td>System considers open Production Order quantities while performing the Availability Check in Sales Order</td>
              </tr>
              <tr>
                <td>Unchecked (☐)</td>
                <td>System does not consider open Production Order quantities</td>
              </tr>
            </tbody>
          </table>

          <h3>Worked Example — Material PAVL6 (FERT), RLT 15 Days</h3>
          <div className="callout blue">
            📊 Material PAVL6, material type <strong>FERT</strong>
            (Finished Goods), current stock = 0. RLT (Replenishment Lead
            Time) = 15 days. A Production Order is created on
            <strong>1-Oct</strong> with delivery/finish date
            <strong>15-Oct</strong> (Production Order number 60006145).
            Today's date in the example is <strong>12-Oct</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Include Production Orders</th>
                <th>Sales Order Confirms On</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Checked</td>
                <td>15-Oct (the Production Order's own finish date)</td>
              </tr>
              <tr>
                <td>Unchecked</td>
                <td>27-Oct (today 12-Oct + RLT 15 days, ignoring the production order entirely)</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Checking MD04 for PAVL6 after the order is created shows the
            Production Order updating the stock/requirements list,
            confirming the 10,000-unit quantity on 15-Oct against the
            production order number.
          </p>
        </div>

        {/* <!-- Section 2: Config Prerequisites for Production Order --> */}
        <div className="card orange">
          <h2>
            <span className="badge">2</span> Prerequisite Configuration — Before
            Creating a Production Order
          </h2>
          <div className="callout orange">
            ⚠️ Creating a Production Order (T-code <span className="tcode">CO01</span>)
            directly will throw errors unless three configuration steps are
            completed first for the plant(s) in scope — here, plants
            <strong>P100</strong> and <strong>P200</strong>.
          </div>
          <div className="stepper">
            <div className="step">
              <strong>Step 1 — T-code OPL8 (Production Scheduling Profile /
                Order Type-Dependent Parameters):</strong> select the standard
              combination <strong>1000 + PP01</strong>, copy it, and change
              the plant to your own (P100, then repeat for P200). Remove
              the <strong>Reduction Strategy</strong>, remove/substitute the
              <strong>MRP Controller</strong>, and remove/substitute the
              <strong>Scheduler</strong> fields (these otherwise throw save
              errors), then save.
            </div>
            <div className="step">
              <strong>Step 2 — T-code OPU3 (Scheduling / Production
                Scheduling parameters):</strong> copy the standard combination
              <strong>1000 + PP01 + "*" (star)</strong>, change the plant to
              P100 (and repeat for P200), and save.
            </div>
            <div className="step">
              <strong>Step 3 — T-code OPJG (Control Key assignment for
                routing/operations):</strong> go to new entries for your
              plant and maintain: Control Key
              <strong>PP01</strong>, Task List Usage
              <strong>ST</strong>, Usage <strong>1</strong> (Production),
              Numerator <strong>1</strong>, Denominator <strong>1</strong>,
              Base Quantity <strong>1</strong>, Work Center not required,
              Operation <strong>0010</strong>, Description
              <strong>"Default operation"</strong>. Save, then repeat the
              same entries for plant P200.
            </div>
          </div>
        </div>

        {/* <!-- Section 3: Creating the Production Order --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Creating a Production Order — T-Code CO01</h2>
          <div className="stepper">
            <div className="step">Go to T-code <span className="tcode">CO01</span>. Mention Material (PAVL6), Production Plant (P100), Order Type <strong>PP01</strong> (standard). Press Enter.</div>
            <div className="step">Mention Quantity (10,000) and Dates: Start Date 1-Oct, Finish/End Date 15-Oct (as per the worked example).</div>
            <div className="step">On the pop-up, click <strong>"Reference Operation Set"</strong>, then close/cancel the dialog.</div>
            <div className="step">On the next pop-up ("No valid BOM exists"), click <strong>Yes</strong>, then cancel the following dialog.</div>
            <div className="step">Click the flag symbol (release indicator) and save. A warning message appears — continue past it.</div>
            <div className="step">System generates the Production Order number (example: <strong>60006145</strong>).</div>
            <div className="step">Verify in <span className="tcode">MD04</span> for material PAVL6 — the production order's 10,000-unit quantity appears against 15-Oct.</div>
          </div>
        </div>

        {/* <!-- Section 4: Include Planned Orders --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Include Planned Orders</h2>
          <div className="callout red">
            💡 Controls whether the system considers
            <strong>open Planned Order quantities</strong> when performing
            the Availability Check in the Sales Order. A Planned Order is
            an earlier-stage planning document than a Production Order —
            it has not yet been converted into one.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Setting</th>
                <th>System Behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Checked (✔)</td>
                <td>System considers open Planned Order quantities while performing the Availability Check in Sales Order</td>
              </tr>
              <tr>
                <td>Unchecked (☐)</td>
                <td>System does not consider open Planned Order quantities</td>
              </tr>
            </tbody>
          </table>

          <h3>Worked Example — Material PAVL7 (FERT)</h3>
          <div className="callout blue">
            📊 New material PAVL7 (material type FERT), created via MM01.
            A Planned Order is created via T-code
            <strong>MD11</strong>, using Planned Order profile
            <strong>"LA"</strong>, MRP Area P100, Quantity 10,000, Start
            Date 1-Oct, End Date 15-Oct, Storage Location P103. System
            generates Planned Order number <strong>86019</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Include Planned Orders</th>
                <th>Sales Order Confirms On</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Checked</td>
                <td>15-Oct (the planned order's own end date)</td>
              </tr>
              <tr>
                <td>Unchecked</td>
                <td>27-Oct (today 12-Oct + RLT 15 days)</td>
              </tr>
            </tbody>
          </table>
          <div className="callout gold">
            ⭐ <strong>Important rule:</strong> Include Planned Orders is
            generally <strong>left unchecked</strong> in practice — for the
            same reason Include Purchase Requisitions is usually left
            unchecked: <strong>not all planned orders get converted into
              production orders</strong>, so counting their quantities as
            "available" can overstate what will actually be produced.
          </div>
        </div>

        {/* <!-- Section 5: Checking linked documents --> */}
        <div className="card gold">
          <h2><span className="badge">5</span> Q&amp;A — Where Do Production/Planned Orders Show at Sales Order Level?</h2>
          <div className="callout gold">
            💬 <strong>Question:</strong> Can a linked Planned Order or
            Production Order be seen directly at the Sales Order's
            Schedule Line level?
          </div>
          <div className="callout blue">
            💡 <strong>Answer:</strong> Not directly in general scenarios —
            to see the linked supply element, check
            <strong>T-code MD04</strong> (Stock/Requirements List) for the
            material, which shows the Production Order or Planned Order
            number against its confirmed date and quantity. The exception
            is the <strong>Third-Party Order process</strong>, where a
            linked <strong>Purchase Requisition</strong> number does show
            directly in the sales document flow — but even there, the
            resulting <strong>Purchase Order</strong> must be checked via
            <strong>Document Flow</strong>, not the schedule line itself.
          </div>
        </div>

        {/* <!-- Section 6: Include Sales Requirements --> */}
        <div className="card pink">
          <h2><span className="badge">6</span> Include Sales Requirements (SD-Relevant)</h2>
          <div className="callout pink">
            💡 Controls whether the system considers
            <strong>open Sales Order quantities</strong> (quantity already
            confirmed/committed on other open sales orders) while
            performing the Availability Check in a Sales Order.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Setting</th>
                <th>System Behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Checked (✔)</td>
                <td>System considers open Sales Order quantities while performing the Availability Check in Sales Order</td>
              </tr>
              <tr>
                <td>Unchecked (☐)</td>
                <td>System does not consider open Sales Order quantities</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 7: Include Deliveries --> */}
        <div className="card brown">
          <h2><span className="badge">7</span> Include Deliveries (SD-Relevant)</h2>
          <div className="callout brown">
            💡 Controls whether the system considers
            <strong>open Delivery quantities</strong> while performing the
            Availability Check.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Setting</th>
                <th>System Behavior</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Checked (✔)</td>
                <td>System considers open Delivery quantities while performing the Availability Check in Sales Order and Delivery</td>
              </tr>
              <tr>
                <td>Unchecked (☐)</td>
                <td>System does not consider open Delivery quantities while performing the Availability Check in Sales Order and Delivery</td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            📌 <strong>Scope clarification:</strong> both
            <strong>Include Sales Requirements</strong> and
            <strong>Include Deliveries</strong> affect the Availability
            Check at <em>both</em> the Sales Order level and the Delivery
            level — not Sales Order alone, even though they are sometimes
            spoken of loosely as "sales order only."
          </div>
        </div>

        {/* <!-- Section 8: Coming Up --> */}
        <div className="card cyan">
          <h2><span className="badge">🔜</span> Coming Up Next</h2>
          <div className="callout cyan">
            💡 Next class: worked examples for Include Sales Requirements
            and Include Deliveries (checked vs. unchecked), completing the
            Availability Check topic with
            <strong>Backorder Processing</strong> and
            <strong>Rescheduling</strong>. After that: Output Determination
            and Credit Management — both especially relevant for S/4HANA —
            starting with Output Determination since it takes a few days to
            cover, then Credit Management.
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
              <tr>
                <td>What does "Include Production Orders" control?</td>
                <td>Whether open Production Order quantities are considered during the Availability Check in the Sales Order</td>
              </tr>
              <tr>
                <td>In the PAVL6 example (RLT 15 days, production order finishing 15-Oct, today 12-Oct), when does the sales order confirm with and without Include Production Orders checked?</td>
                <td>Checked → confirms 15-Oct (the production order's finish date); unchecked → confirms 27-Oct (today + 15-day RLT)</td>
              </tr>
              <tr>
                <td>What three config T-codes must be set up before a Production Order can be created, and what do they configure?</td>
                <td>OPL8 (order type-dependent parameters — remove Reduction Strategy, MRP Controller, Scheduler), OPU3 (scheduling parameters), and OPJG (control key/routing usage, numerator/denominator, base quantity, operation)</td>
              </tr>
              <tr>
                <td>What T-code creates a Production Order, and what T-code creates a Planned Order?</td>
                <td>CO01 for Production Order; MD11 for Planned Order</td>
              </tr>
              <tr>
                <td>What does "Include Planned Orders" control, and why is it generally left unchecked?</td>
                <td>Whether open Planned Order quantities are considered in the Availability Check; left unchecked because not all planned orders get converted into production orders, similar to why Include Purchase Requisitions is usually left unchecked</td>
              </tr>
              <tr>
                <td>What material type is used for Production Order / Planned Order examples, versus Purchase Order / Purchase Requisition examples?</td>
                <td>FERT (Finished Goods) for production/planned orders; HAWA (trading goods) for purchase orders/requisitions</td>
              </tr>
              <tr>
                <td>Where can a linked Production Order or Planned Order be checked against a material?</td>
                <td>T-code MD04 (Stock/Requirements List) — shows the order number against its confirmed date and quantity</td>
              </tr>
              <tr>
                <td>What does "Include Sales Requirements" control?</td>
                <td>Whether open Sales Order quantities are considered during the Availability Check, at both Sales Order and Delivery level</td>
              </tr>
              <tr>
                <td>What does "Include Deliveries" control?</td>
                <td>Whether open Delivery quantities are considered during the Availability Check, at both Sales Order and Delivery level</td>
              </tr>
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
              <tr>
                <td><span className="tcode">OPL8</span></td>
                <td>Maintain order type-dependent parameters for Production Orders (per plant/order type)</td>
              </tr>
              <tr>
                <td><span className="tcode">OPU3</span></td>
                <td>Maintain scheduling parameters for Production Orders</td>
              </tr>
              <tr>
                <td><span className="tcode">OPJG</span></td>
                <td>Maintain control key / task list usage settings per plant and order type</td>
              </tr>
              <tr>
                <td><span className="tcode">CO01</span></td>
                <td>Create a Production Order</td>
              </tr>
              <tr>
                <td><span className="tcode">MD11</span></td>
                <td>Create a Planned Order</td>
              </tr>
              <tr>
                <td><span className="tcode">MD04</span></td>
                <td>Display Stock/Requirements List for a material (confirms dates/quantities from production orders, planned orders, POs, PRs, sales orders, deliveries)</td>
              </tr>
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
              <tr>
                <td>OPL8 standard reference combination</td>
                <td>Plant 1000 + Order Type PP01; copy to P100/P200, remove Reduction Strategy, MRP Controller, Scheduler</td>
              </tr>
              <tr>
                <td>OPU3 standard reference combination</td>
                <td>Plant 1000 + Order Type PP01 + "*" (star); copy to P100/P200</td>
              </tr>
              <tr>
                <td>OPJG entries</td>
                <td>Control Key PP01, Task List Usage ST, Usage 1 (Production), Numerator 1, Denominator 1, Base Quantity 1, Operation 0010 ("Default operation")</td>
              </tr>
              <tr>
                <td>Include Production Orders — worked example</td>
                <td>Material PAVL6 (FERT), RLT 15 days, PO date 1-Oct, finish date 15-Oct, today 12-Oct → confirms 15-Oct (checked) vs. 27-Oct (unchecked)</td>
              </tr>
              <tr>
                <td>Include Planned Orders — worked example</td>
                <td>Material PAVL7 (FERT), Planned Order via MD11, profile LA, MRP Area P100, Qty 10,000, 1-Oct to 15-Oct, Storage Location P103 → confirms 15-Oct (checked) vs. 27-Oct (unchecked)</td>
              </tr>
              <tr>
                <td>Material types by scenario</td>
                <td>FERT: Production Orders, Planned Orders; HAWA: Purchase Orders, Purchase Requisitions</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture continued the Availability Check
            <strong>Scope of Check</strong> configuration (OVZ9) with two
            more supply-side controls: <strong>Include Production
              Orders</strong> and <strong>Include Planned Orders</strong>,
            each illustrated with a worked FERT-material example (PAVL6 and
            PAVL7) showing how the confirmed date shifts between the
            order's own finish date and today-plus-RLT depending on whether
            the control is checked. Before the production order example,
            the lecture walked through the three mandatory configuration
            steps — <strong>OPL8, OPU3, and OPJG</strong> — needed before
            CO01 can successfully create a Production Order, and then the
            CO01 creation steps themselves. It also established the rule
            that <strong>Include Planned Orders is generally left
              unchecked</strong>, mirroring the earlier rule for Purchase
            Requisitions, since not every planned order converts into an
            actual production order. Finally, it introduced the two
            SD-specific controls — <strong>Include Sales
              Requirements</strong> and <strong>Include Deliveries</strong> —
            both of which affect the Availability Check at both Sales
            Order and Delivery level, with worked examples promised for the
            next class, which will also complete the topic with Backorder
            Processing and Rescheduling before moving into Output
            Determination and Credit Management.
          </p>
        </div>
      </div>
      <p className="footer-note">
        Lecture 99 Notes — Availability Check Scope of Check: Production
        Orders, Planned Orders, Sales Requirements &amp; Deliveries 🎓
      </p>
    </div>
  );
};

export default Freegoods99;
