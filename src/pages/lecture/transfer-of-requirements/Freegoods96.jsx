const Freegoods96 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-red">
        <h1>📦 Lecture 96 — Transfer of Requirements Completed &amp; Availability Check Begins</h1>
        <p>
          SAP SD | Requirement routines revisited, the PP-side configuration
          behind requirement type determination, then a new concept:
          Availability Check — checking groups, block quantity requirements,
          default values and scope of check
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 95 configured Transfer of Requirements (requirement
            types, determination, schedule line category checks, confirmation
            block and the requirement routines) and ended by announcing
            <strong>Availability Check</strong> as the next concept. Today
            closes the last two items of Transfer of Requirements, shows
            where requirement type determination lives in <strong>PP
              configuration</strong>, and then starts Availability Check.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Availability Check and Transfer of Requirements</span><span className="sep">→</span>
            <span className="node">Transfer of Requirements</span>
          </div>
        </div>

        {/* <!-- Section 1: Requirement routines recap --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Requirement Numbers (Routines) — What They Check</h2>
          <div className="callout teal">
            💡 Every requirement number is a small routine written in ABAP.
            You do not need to read the code — select the number, click
            <strong>Source Text</strong>, and the routine's own description
            tells you what it does.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Configuration Step</th>
                <th>Requirement Number</th>
                <th>Description Shown in Source Text</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Maintain Requirements for Transfer of Requirements</td>
                <td><code>101</code> or <code>901</code> (both behave the same — press F4 to see them)</td>
                <td>Remove the reservation of goods when the order is locked by credit</td>
                <td>While creating a sales order, if the order is <strong>blocked for credit</strong>, the system <strong>cancels the confirmed quantities</strong></td>
              </tr>
              <tr>
                <td>Maintain Requirements for Purchase and Assembly Orders (third-party and IPO processes)</td>
                <td><code>102</code></td>
                <td>No purchase requisition if a credit block exists</td>
                <td>In the third-party and IPO processes, if the order is blocked for credit, the system <strong>does not generate a purchase requisition</strong></td>
              </tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ This completes the configuration of <strong>Transfer of
              Requirements</strong> inside SD.
          </div>
        </div>

        {/* <!-- Section 2: PP configuration for requirement type determination --> */}
        <div className="card purple">
          <h2><span className="badge">2</span> PP Configuration for Requirement Type Determination</h2>
          <div className="callout purple">
            🔗 Recall the determination order: <strong>strategy group →
              MRP group → item category + MRP type</strong>. The last criterion
            is configured in SD (Lecture 95). The first two live in
            <strong>PP (Production Planning)</strong> configuration — and
            that is where today's step takes us.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Production</span><span className="sep">→</span>
            <span className="node">Production Planning</span><span className="sep">→</span>
            <span className="node">Demand Management</span><span className="sep">→</span>
            <span className="node">Planned Independent Requirements</span><span className="sep">→</span>
            <span className="node">Planning Strategy</span><span className="sep">→</span>
            <span className="node">Define Strategy</span>
          </div>
          <h3>Strategy Group → Requirement Type</h3>
          <p>
            The strategy group entered in the Material Master
            (<strong>MRP 3 view</strong>) points to a planning strategy. Open
            <strong>Define Strategy</strong> and drill into the strategy to
            see which requirement type and requirement class it determines.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Strategy / Strategy Group</th>
                <th>Process</th>
                <th>Requirement Type</th>
                <th>Requirement Class</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>20</code></td>
                <td>Make to Order</td>
                <td><code>KE</code></td>
                <td><code>040</code></td>
              </tr>
              <tr>
                <td><code>10</code> (reached through the MRP group)</td>
                <td>Make to Stock (planning with the MRP group's strategy)</td>
                <td><code>KSV</code></td>
                <td>Determined from the strategy</td>
              </tr>
            </tbody>
          </table>
          <h3>MRP Group → Strategy Group</h3>
          <p>
            When the requirement type has to come from the <strong>MRP
              group</strong> instead, use the third node under Planning
            Strategy — <strong>Assign MRP Group to Strategy Group</strong>.
            For our plant <code>P100</code> and the only MRP group we created,
            <code>0010</code>, the assignment shows <strong>strategy group
              10</strong>; strategy 10 in turn determines requirement type
            <code>KSV</code> — exactly the result seen when testing the MRP
            group in Lecture 95.
          </p>
          <div className="flow">
            <div className="flow-step">MRP Group 0010 (Plant P100)</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-teal">Strategy Group 10</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">Requirement Type KSV</div>
          </div>
        </div>

        {/* <!-- Section 3: Student troubleshooting --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> Troubleshooting — Strategy Group Maintained but Item Category + MRP Type Still Wins</h2>
          <div className="callout orange">
            ❓ <strong>Student scenario:</strong> strategy group and MRP group
            were maintained in the Material Master, Origin of Requirement
            Type was left blank, yet the sales order still determined the
            requirement type from <strong>item category + MRP type</strong>.
          </div>
          <div className="callout red">
            🔍 <strong>Likely cause — wrong plant.</strong> The Material
            Master was extended to <em>both</em> plants. The strategy group
            was maintained only for <code>P100</code>, but the sales order
            picked up plant <code>P200</code>. For <code>P200</code> the
            strategy group and MRP group are blank, so the system falls to the
            last criterion — item category + MRP type.
          </div>
          <div className="stepper">
            <div className="step">Check which <strong>plant</strong> is determined in the sales order item.</div>
            <div className="step">Open the Material Master in <span className="tcode">MM02</span> for <strong>that</strong> plant and maintain the strategy group (MRP 3) and MRP group (MRP 1) there too.</div>
            <div className="step">If the material is extended to many plants / distribution channels, maintain the values in <strong>every combination</strong> that can occur in an order.</div>
          </div>
          <p className="note-text">
            📌 The system does not make a mistake here — it always reads the
            values for the exact plant of the order item.
          </p>
        </div>

        {/* <!-- Section 4: Availability Check definition --> */}
        <div className="card indigo">
          <h2><span className="badge">4</span> New Concept — Availability Check</h2>
          <div className="callout indigo">
            💡 <strong>Availability Check</strong> is the process of
            <strong>checking the stock availability while creating the sales
              order and the delivery</strong>.
          </div>
          <div className="callout gold">
            🔗 It is an <strong>integration between SD, MM and PP</strong> —
            SD asks, MM holds the stock, PP supplies the planned receipts.
          </div>
          <h3>The Four Prerequisites (Same as Transfer of Requirements)</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Prerequisite</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Maintain the <strong>Availability Check</strong> field in the Material Master (Sales/General Plant view)</td></tr>
              <tr><td>2</td><td>Check <strong>Requirements</strong> and <strong>Availability</strong> in the <strong>Schedule Line Category</strong></td></tr>
              <tr><td>3</td><td>Check <strong>Requirements</strong> and <strong>Availability</strong> in the <strong>Requirement Class</strong></td></tr>
              <tr><td>4</td><td>The <strong>Requirement Type</strong> must be determined into the sales document</td></tr>
            </tbody>
          </table>
          <h3>Configuration Steps for Availability Check</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Availability Check and Transfer of Requirements</span><span className="sep">→</span>
            <span className="node">Availability Check</span><span className="sep">→</span>
            <span className="node">Availability Check with ATP Logic or Against Planning</span>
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
              <tr><td>1</td><td>Define Checking Groups</td><td>Today</td></tr>
              <tr><td>2</td><td>Define Material Block for Other Users</td><td>Today</td></tr>
              <tr><td>3</td><td>Define Checking Groups Default Value</td><td>Today</td></tr>
              <tr><td>4</td><td>Carry Out Control for Availability Check (Scope of Check)</td><td>Today — entries created; the controls inside are covered next class</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 5: Define checking groups --> */}
        <div className="card green">
          <h2><span className="badge">5</span> Define Checking Groups</h2>
          <div className="callout green">
            💡 A <strong>Checking Group</strong> is simply the
            <strong>Availability Check</strong> field of the Material Master —
            the two names mean the same thing.
          </div>
          <p>
            The standard checking groups are <code>01</code> (Daily
            Requirements) and <code>02</code> (Individual Requirements). We
            create our own: <code>P1</code> (Daily Requirements) and
            <code>P2</code> (Individual Requirements).
          </p>
          <h3>The Two Controls That Decide Daily vs. Individual</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Checking Group</th>
                <th>Total Sales</th>
                <th>Total Delivery Requirements</th>
                <th>Result in MRP (seen in MD04)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>01</code> / <code>P1</code> — Daily Requirements</td>
                <td><code>B</code> (total records per day)</td>
                <td><code>B</code> (total records per day)</td>
                <td>The quantities of a particular day are <strong>cumulated and updated as a single line</strong></td>
              </tr>
              <tr>
                <td><code>02</code> / <code>P2</code> — Individual Requirements</td>
                <td><code>A</code> (single records)</td>
                <td><code>A</code> (single records)</td>
                <td><strong>Every sales order (and every delivery) is updated separately</strong> along with its document number</td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            📌 Availability check runs for both <strong>orders and
              deliveries</strong>, which is why there are two fields: one for
            sales orders and one for deliveries.
          </div>
          <div className="stepper">
            <div className="step">New Entries → <code>P1</code>, "Daily Requirements" → Total Sales <code>B</code>, Total Delivery Requirements <code>B</code> → check <strong>Block Quantity Requirements</strong>.</div>
            <div className="step">New Entries → <code>P2</code>, "Individual Requirements" → Total Sales <code>A</code>, Total Delivery Requirements <code>A</code> → check <strong>Block Quantity Requirements</strong> → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Do not mix up A and B:</strong> <code>B</code> =
            total records per day (daily requirements, one cumulated line);
            <code>A</code> = single records (individual requirements, one
            line per document). A student answered "A" for the daily case —
            the correct answer is <strong>B</strong>.
          </div>
        </div>

        {/* <!-- Section 6: Block quantity requirements --> */}
        <div className="card gold">
          <h2><span className="badge">6</span> Block Quantity Requirements — Simultaneous Users</h2>
          <div className="callout gold">
            💡 In real time, <strong>many users create orders for the same
              material, in the same plant, at the same time</strong>. The
            <strong>Block Quantity Requirements</strong> checkbox decides how
            the system treats them.
          </div>
          <h3>Worked Example — Stock of 100</h3>
          <p>
            Material X has a stock of <strong>100</strong>. Four users enter
            orders at the same time: 75, 50, 80 and 90 units.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Order (in order of entry)</th>
                <th>Quantity</th>
                <th>Block Quantity Requirements <strong>checked</strong></th>
                <th>Block Quantity Requirements <strong>unchecked</strong></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>User 1</td>
                <td>75</td>
                <td>75 confirmed now (balance stock 25)</td>
                <td>Availability check runs; 75 confirmed</td>
              </tr>
              <tr>
                <td>User 2</td>
                <td>50</td>
                <td>25 confirmed now; remaining 25 confirmed on a future date (considering <strong>RLT</strong>)</td>
                <td>Material is <strong>blocked</strong> — message that the material is blocked for availability; the user must wait until User 1 saves</td>
              </tr>
              <tr>
                <td>User 3</td>
                <td>80</td>
                <td>Entire 80 confirmed on a future date (RLT)</td>
                <td>Blocked, same as above</td>
              </tr>
              <tr>
                <td>User 4</td>
                <td>90</td>
                <td>Entire 90 confirmed on a future date (RLT)</td>
                <td>Blocked, same as above</td>
              </tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>If checked:</strong> when multiple users perform
            availability check for the same material, same time and same
            plant, the system runs the check for <strong>all users</strong>.
            Where stock is available it confirms; where it is not, it
            confirms on a <strong>future date</strong>. Confirmation follows
            the sequence in which the users entered their orders. With a
            stock of, say, 1,000 everyone would simply be confirmed.
          </div>
          <div className="callout red">
            ⛔ <strong>If unchecked:</strong> the system performs
            availability check for the <strong>first user only</strong> and
            <strong>blocks availability for the other users</strong> on the
            same material, plant and time — they have to wait. This was the
            problem in the earlier versions; version 6 introduced the
            Block Quantity Requirements field to remove it.
          </div>
        </div>

        {/* <!-- Section 7: Material block for other users --> */}
        <div className="card brown">
          <h2><span className="badge">7</span> Define Material Block for Other Users</h2>
          <div className="callout brown">
            💡 With the combination of <strong>Availability Check +
              Initiator</strong>, the <strong>Block</strong> indicator can be
            checked. If checked, when multiple users perform availability
            check for the same material, plant and time, the system checks
            only the first user and blocks the others.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Initiator</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>A</code></td><td>Order</td></tr>
              <tr><td><code>B</code></td><td>Delivery</td></tr>
            </tbody>
          </table>
          <p>
            The <strong>initiator</strong> specifies the <em>transaction</em>
            you want to block — order, delivery, or both.
          </p>
          <div className="callout blue">
            🔁 <strong>Obsolete now, but still shown:</strong> because Block
            Quantity Requirements is checked in the checking groups, this
            step has <strong>no effect</strong> — the system only considers
            Block Quantity Requirements. Configure it only if you
            <em>uncheck</em> Block Quantity Requirements. For completeness,
            the four entries were created with Block checked:
            <code>P1/A</code>, <code>P1/B</code>, <code>P2/A</code>,
            <code>P2/B</code>.
          </div>
        </div>

        {/* <!-- Section 8: Checking group default value --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> Define Checking Groups Default Value</h2>
          <div className="callout cyan">
            💡 With the combination of <strong>Material Type + Plant</strong>
            we maintain the availability check. Result: while creating a
            Material Master, the system <strong>proposes this availability
              check by default</strong>.
          </div>
          <p>
            Whether the client wants daily or individual requirements is the
            <strong>client's decision</strong>; here we choose individual
            requirements (<code>P2</code>) everywhere.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Material Type</th>
                <th>Plant</th>
                <th>Default Checking Group</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>FERT (finished goods)</td><td>P100</td><td>P2</td></tr>
              <tr><td>FERT (finished goods)</td><td>P200</td><td>P2</td></tr>
              <tr><td>HAWA (trading goods)</td><td>P100</td><td>P2</td></tr>
              <tr><td>HAWA (trading goods)</td><td>P200</td><td>P2</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 New Entries → enter the four combinations → Save. Any new
            material created afterwards proposes <code>P2</code> in the
            Availability Check field.
          </p>
        </div>

        {/* <!-- Section 9: Carry out control = scope of check --> */}
        <div className="card pink">
          <h2><span className="badge">9</span> Carry Out Control for Availability Check — Scope of Check</h2>
          <div className="callout pink">
            💡 This step is also called the <strong>Scope of Check</strong>.
            It is configured with the combination of <strong>Availability
              Check + Checking Rule</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Checking Rule</th>
                <th>Transaction in Which Availability Check Is Performed</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>A</code></td><td>Sales Order</td></tr>
              <tr><td><code>B</code></td><td>Delivery</td></tr>
            </tbody>
          </table>
          <p>
            The checking rule works exactly like the initiator in the
            previous step: it specifies whether the check runs in the
            <strong>order</strong> or in the <strong>delivery</strong>.
          </p>
          <h3>Seeing the Scope of Check Live</h3>
          <div className="stepper">
            <div className="step">Open a sales order → item → <strong>Schedule Lines</strong> tab → <strong>Environment → Availability</strong>.</div>
            <div className="step">You will see the <strong>Scope of Check</strong>: the checking group (e.g., <code>02</code>) with checking rule <code>A</code> in the order.</div>
            <div className="step">Create the delivery (e.g., shipping point <code>P102</code>) and open <strong>Environment → Availability</strong> again — now the same checking group <code>02</code> shows checking rule <code>B</code>.</div>
          </div>
          <h3>Entries Created Today</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Availability Check</th>
                <th>Checking Rule</th>
                <th>Include Sales Requirements</th>
                <th>Include Deliveries</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>P1</td><td>A (order)</td><td>✅</td><td>✅</td></tr>
              <tr><td>P1</td><td>B (delivery)</td><td>✅</td><td>✅</td></tr>
              <tr><td>P2</td><td>A (order)</td><td>✅</td><td>✅</td></tr>
              <tr><td>P2</td><td>B (delivery)</td><td>✅</td><td>✅</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            🚧 For now only <strong>Include Sales Requirements</strong> and
            <strong>Include Deliveries</strong> are checked. The remaining
            controls inside Scope of Check — the main controls of
            availability check — are explained in the next class.
          </div>
          <p className="note-text">
            📌 <strong>Student clarification:</strong> the
            <em>Fixed date and quantity</em> indicator seen on the schedule
            line is a different control, not part of Scope of Check — it is
            discussed separately later.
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
              <tr><td>What do requirement numbers 101 / 901 check?</td><td>If the sales order is blocked for credit, the system cancels the confirmed quantities (the reservation of goods is removed)</td></tr>
              <tr><td>What does requirement number 102 check, and in which processes?</td><td>In the third-party and IPO processes, if the order is blocked for credit, no purchase requisition is generated</td></tr>
              <tr><td>How can you see what a requirement number does without reading ABAP?</td><td>Select the number and click Source Text — the routine's description states its purpose</td></tr>
              <tr><td>Where is the requirement type determination based on strategy group and MRP group configured?</td><td>In PP: SPRO → Production → Production Planning → Demand Management → Planned Independent Requirements → Planning Strategy (Define Strategy, Assign MRP Group to Strategy Group)</td></tr>
              <tr><td>Which requirement type and class does strategy group 20 determine?</td><td>Requirement type KE, requirement class 040 (make to order)</td></tr>
              <tr><td>Why might a sales order ignore the strategy group maintained in the Material Master?</td><td>The strategy group was maintained for a different plant than the one determined in the order, so the system falls to item category + MRP type</td></tr>
              <tr><td>What is Availability Check?</td><td>The process of checking stock availability while creating the sales order and the delivery</td></tr>
              <tr><td>Which modules does availability check integrate?</td><td>SD, MM and PP</td></tr>
              <tr><td>What are the prerequisites of availability check?</td><td>Availability check field in the Material Master; requirements and availability checked in the schedule line category and in the requirement class; requirement type determined in the sales document</td></tr>
              <tr><td>What is the relationship between "checking group" and "availability check"?</td><td>They are the same thing — the checking group is the availability check field of the Material Master</td></tr>
              <tr><td>Where is the control that checking group 01 cumulates a day's sales order quantities into a single line in MRP?</td><td>Total Sales and Total Delivery Requirements = B (total records per day)</td></tr>
              <tr><td>Where is the control that checking group 02 updates each sales order separately in MRP with its number?</td><td>Total Sales and Total Delivery Requirements = A (single records)</td></tr>
              <tr><td>What does Block Quantity Requirements do when checked?</td><td>When several users check availability for the same material, plant and time, the system checks for all of them, confirming available stock and confirming the rest on a future date (RLT)</td></tr>
              <tr><td>What happens if Block Quantity Requirements is unchecked?</td><td>Availability check runs only for the first user; the others are blocked until the first user saves</td></tr>
              <tr><td>Is "Define Material Block for Other Users" still needed?</td><td>No — with Block Quantity Requirements checked it has no effect; it matters only if that checkbox is unchecked</td></tr>
              <tr><td>What does the initiator specify?</td><td>The transaction to be blocked: A = order, B = delivery</td></tr>
              <tr><td>What does "Define Checking Groups Default Value" do?</td><td>With material type + plant, it proposes a default availability check when a Material Master is created</td></tr>
              <tr><td>What is Scope of Check and what does the checking rule specify?</td><td>"Carry Out Control for Availability Check"; configured per availability check + checking rule, where the rule says whether the check runs in the order (A) or the delivery (B)</td></tr>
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
              <tr><td><span className="tcode">MD04</span></td><td>Stock/requirements list — shows daily (one line) vs. individual (one line per document) requirements</td></tr>
              <tr><td><span className="tcode">MM02</span></td><td>Change Material Master — maintain strategy group / MRP group / availability check per plant</td></tr>
              <tr><td>SPRO → Production → Production Planning → Demand Management → Planned Independent Requirements → Planning Strategy</td><td>Define Strategy and Assign MRP Group to Strategy Group (PP side of requirement type determination)</td></tr>
              <tr><td>SPRO → SD → Basic Functions → Availability Check and Transfer of Requirements → Availability Check → Availability Check with ATP Logic or Against Planning</td><td>Checking groups, material block, default values and scope of check</td></tr>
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
              <tr><td>Requirement numbers</td><td>101 or 901 (transfer of requirements); 102 (purchase and assembly orders)</td></tr>
              <tr><td>Strategy 20 / strategy group 20</td><td>Requirement type KE, requirement class 040 (make to order)</td></tr>
              <tr><td>MRP group 0010 (plant P100)</td><td>Strategy group 10 → requirement type KSV</td></tr>
              <tr><td>Standard checking groups</td><td>01 Daily Requirements, 02 Individual Requirements</td></tr>
              <tr><td>Custom checking groups</td><td>P1 Daily Requirements, P2 Individual Requirements</td></tr>
              <tr><td>Total Sales / Total Delivery Requirements</td><td>B = total records per day; A = single records</td></tr>
              <tr><td>Block Quantity Requirements</td><td>Checked for both P1 and P2</td></tr>
              <tr><td>Initiator / checking rule</td><td>A = order, B = delivery</td></tr>
              <tr><td>Material block entries</td><td>P1/A, P1/B, P2/A, P2/B — Block checked (no effect with Block Quantity Requirements)</td></tr>
              <tr><td>Default checking group entries</td><td>FERT/P100, FERT/P200, HAWA/P100, HAWA/P200 → P2</td></tr>
              <tr><td>Scope of check entries</td><td>P1/A, P1/B, P2/A, P2/B — Include Sales Requirements and Include Deliveries checked</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture closed <strong>Transfer of Requirements</strong>:
            requirement numbers 101/901 cancel confirmed quantities and 102
            stops purchase requisitions when an order is credit-blocked, and
            the strategy-group and MRP-group halves of requirement type
            determination were located in <strong>PP configuration</strong>
            (strategy 20 → KE/040; MRP group 0010 → strategy group 10 →
            KSV). A troubleshooting case showed that the strategy group must
            be maintained for the plant actually determined in the order.
            The lecture then opened <strong>Availability Check</strong> — the
            SD–MM–PP integration that checks stock while creating orders and
            deliveries — with the same four prerequisites as transfer of
            requirements. Four configuration steps were started:
            <strong>checking groups</strong> (P1 daily with B/B, P2
            individual with A/A, both with Block Quantity Requirements),
            <strong>material block for other users</strong> (now obsolete),
            <strong>checking group default values</strong> by material type
            and plant, and <strong>Carry Out Control for Availability
              Check</strong> (scope of check) by availability check and
            checking rule, with the deeper controls left for the next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Source Text</strong> explains any requirement number in plain language — no ABAP reading needed</li>
            <li>Strategy group and MRP group determination is <strong>PP configuration</strong>; item category + MRP type is SD — and values must exist for the <strong>plant of the order</strong></li>
            <li><strong>Checking group = availability check</strong>; <strong>B</strong> gives one cumulated line per day, <strong>A</strong> gives one line per document</li>
            <li><strong>Block Quantity Requirements</strong> lets simultaneous users all be checked, instead of blocking everyone behind the first user</li>
            <li><strong>Material block for other users</strong> is redundant once Block Quantity Requirements is checked</li>
            <li><strong>Scope of Check</strong> = availability check + checking rule (A order, B delivery); visible via Schedule Lines → Environment → Availability</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the controls inside Scope of Check — the main controls of availability check.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 96 Notes — Transfer of Requirements Completed &amp; Availability Check Begins 🎓
      </p>
    </div>
  );
};

export default Freegoods96;
