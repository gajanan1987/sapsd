const Freegoods94 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-orange">
        <h1>⚙️ Lecture 94 — Delivery Scheduling Configuration &amp; Transfer of Requirements</h1>
        <p>
          SAP SD | Switching scheduling on per document type, shipping-point
          vs. route-dependent durations — then a new concept: how a sales
          order feeds MRP through requirement types and requirement classes
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 93 worked through delivery scheduling
            <strong>scenarios</strong> (backward/forward scheduling, stock
            vs. no stock, routes). Today covers the
            <strong>configuration</strong> that makes those scenarios work,
            and then opens a new concept —
            <strong>Transfer of Requirements</strong>.
          </div>
        </div>

        {/* <!-- Section 1: Scheduling by sales document type --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Define Scheduling by Sales Document Type</h2>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Delivery Scheduling and Transportation Scheduling</span><span className="sep">→</span>
            <span className="node">Define Scheduling by Sales Document Type</span>
          </div>
          <div className="callout teal">
            💡 Find your sales document type (the course's custom order
            type — spoken as "POR", i.e. the <code>PPOR</code> used in
            earlier lectures) and maintain the scheduling controls below.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>Setting</th>
                <th>Effect if Not Maintained</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Delivery Scheduling</td>
                <td><code>X</code></td>
                <td>System <strong>will not consider pick/pack time and loading time</strong> while performing delivery scheduling</td>
              </tr>
              <tr>
                <td>Transportation Scheduling</td>
                <td>Checked</td>
                <td>System <strong>will not consider transportation lead time and transit time</strong> while performing delivery scheduling</td>
              </tr>
            </tbody>
          </table>
          <div className="callout gold">
            📌 <strong>Normally both are switched on</strong> — maintain
            <code>X</code> for Delivery Scheduling and check Transportation
            Scheduling. (Removing them in the demo showed the parameters
            dropping out of the calculation.)
          </div>
        </div>

        {/* <!-- Section 2: Backwards --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> The "Backwards" Checkbox — Always Backward Scheduling</h2>
          <div className="callout orange">
            💡 If this is <strong>checked</strong>, backward scheduling will
            <strong>always succeed as long as stock is available</strong> —
            whatever date the customer asks for, the system confirms it.
            <strong>Generally it is not checked.</strong>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Case</th>
                <th>Customer Asks</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Unchecked (normal)</td>
                <td>2nd or 3rd (today = 1st; pick/pack 3 days, loading 2 days)</td>
                <td>Not possible → forward scheduling → 1st + 3 = 4th, + 2 = <strong>6th</strong> confirmed</td>
              </tr>
              <tr>
                <td>Checked</td>
                <td>2nd or 3rd</td>
                <td>Confirmed on the <strong>requested date</strong> (stock available)</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The audio calls this field "backwards"; it corresponds to the
            "always backward scheduling" control.
          </p>
        </div>

        {/* <!-- Section 3: Scheduling by shipping point --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Define Scheduling by Shipping Point</h2>
          <div className="callout purple">
            💡 Go to <strong>Define Scheduling by Shipping Point</strong>
            and maintain the two "determine" fields for each shipping point,
            one by one.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>What It Controls</th>
                <th>Values</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Determine Load Time</td>
                <td>From where the <strong>loading time</strong> is determined — shipping point or route</td>
                <td><code>A</code> = route dependent; <code>C</code> = shipping point</td>
              </tr>
              <tr>
                <td>Determine Pick/Pack Time</td>
                <td>From where the <strong>pick/pack time</strong> is determined — shipping point or route</td>
                <td><code>A</code> = route dependent; <code>C</code> = shipping point</td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔁 <code>C</code> is what was used in Lecture 93 (times typed
            directly into the shipping point). Today <code>A</code> is set
            for both fields on every shipping point so the times come from
            the route instead.
          </div>
        </div>

        {/* <!-- Section 4: Maintain duration --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> Maintain Duration — Route-Dependent Pick/Pack &amp; Loading Time</h2>
          <div className="callout gold">
            💡 <strong>Maintain Duration</strong> is where pick/pack time
            and loading time are maintained <strong>route dependent</strong>
            (once the "determine" fields are <code>A</code>).
          </div>
          <div className="stepper">
            <div className="step">Open <strong>Maintain Duration</strong> → double-click <strong>Pick/Pack Time</strong> → New Entries → Shipping Point, Route and <strong>Pick/Pack days</strong> (e.g., <code>5</code> instead of the earlier 3) → enter every shipping point → Save.</div>
            <div className="step">Double-click <strong>Loading Time</strong> → New Entries → Shipping Point, Route and <strong>Loading days</strong> (e.g., <code>4</code>) → Save.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> delivery scheduling now uses
            <strong>pick/pack 5 days and loading time 4 days</strong> for
            that shipping point/route combination.
          </div>
          <p className="note-text">
            📌 Different shipping points (e.g., a manual vs. an automatic
            one) can be given <strong>different durations</strong> —
            that flexibility is the reason to go route dependent.
          </p>
        </div>

        {/* <!-- Section 5: Transfer of requirements concept --> */}
        <div className="card red">
          <h2><span className="badge">5</span> New Concept — Transfer of Requirements</h2>
          <div className="callout red">
            💡 <strong>Transfer of Requirements</strong> is the process of
            <strong>transferring the sales order requirements to MRP</strong>
            (Materials Requirement Planning).
          </div>
          <div className="callout blue">
            📖 When a sales order is created, the system transfers the
            requirements to MRP <strong>in the background</strong>. The
            result is seen in <span className="tcode">MD04</span>; the T-codes
            to <em>run</em> MRP are <span className="tcode">MD01</span> or
            <span className="tcode">MD02</span>.
          </div>
          <div className="callout gold">
            🔗 It is an <strong>integration between SD, MM, PP and
              FICO</strong> — all the core modules.
          </div>
        </div>

        {/* <!-- Section 6: Requirement type -> class --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> Requirement Type → Requirement Class → Transfer</h2>
          <div className="flow">
            <div className="flow-step flow-teal">Sales Order Created</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">Requirement Type determined</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">Requirement Class determined</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-gold">Class controls how requirements go to MRP</div>
          </div>
          <p>
            In the sales order's <strong>Procurement tab</strong> the system
            shows the <strong>Requirement Type</strong> (standard
            <code>041</code>). The requirement type helps determine the
            <strong>Requirement Class</strong> (standard also
            <code>041</code>), and the requirement class
            <strong>controls how the requirements are transferred to
              MRP</strong>.
          </p>
        </div>

        {/* <!-- Section 7: Prerequisites --> */}
        <div className="card green">
          <h2><span className="badge">7</span> The Four Prerequisites for Transfer of Requirements</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Prerequisite</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Maintain the <strong>Availability Check</strong> field in the Material Master (Sales/General Plant view) — it <strong>cannot be blank</strong></td></tr>
              <tr><td>2</td><td>Check <strong>Requirements</strong> and <strong>Availability</strong> in the <strong>Schedule Line Category</strong></td></tr>
              <tr><td>3</td><td>Check <strong>Requirements</strong> and <strong>Availability</strong> in the <strong>Requirement Class</strong></td></tr>
              <tr><td>4</td><td>The <strong>Requirement Type</strong> must be determined into the sales document</td></tr>
            </tbody>
          </table>
          <h3>Prerequisite 1 — Availability Check Values (Material Master)</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Value</th>
                <th>Meaning</th>
                <th>How It Updates MRP</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>01</td>
                <td>Daily requirements</td>
                <td>The system <strong>cumulates the sales order quantities of a particular day</strong> and updates them as a <strong>single line</strong> in MRP</td>
              </tr>
              <tr>
                <td>02</td>
                <td>Individual requirements</td>
                <td><strong>Each sales order's quantity is updated separately</strong> in MRP, along with the sales order number</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 This is the same availability check field covered earlier in
            the Material Master lectures.
          </p>
        </div>

        {/* <!-- Section 8: Criteria + standard table --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> How the Requirement Type Is Determined</h2>
          <div className="callout cyan">
            💡 The criteria to determine the requirement type into the sales
            document, in order:
          </div>
          <div className="stepper">
            <div className="step"><strong>Strategy Group</strong></div>
            <div className="step"><strong>MRP Group</strong></div>
            <div className="step"><strong>Item Category + MRP Type</strong></div>
          </div>
          <h3>Standard Requirement Types and Classes</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Process</th>
                <th>Requirement Type</th>
                <th>Requirement Class</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Standard</td><td>041</td><td>041</td></tr>
              <tr><td>Make to Order (MTO)</td><td>KE</td><td>040</td></tr>
              <tr><td>IPO (Individual Purchase Order)</td><td>KEB</td><td>KEB</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 9: Define requirement classes --> */}
        <div className="card brown">
          <h2><span className="badge">9</span> Configuration — Define Requirement Classes</h2>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Availability Check and Transfer of Requirements</span><span className="sep">→</span>
            <span className="node">Transfer of Requirements</span><span className="sep">→</span>
            <span className="node">Define Requirement Classes</span>
          </div>
          <div className="stepper">
            <div className="step">Standard classes: <code>041</code> (standard), <code>040</code> (make to order), <code>KEB</code> (IPO).</div>
            <div className="step">New Entries → custom class <code>P41</code> → check <strong>Availability Check</strong> and <strong>Requirements Transfer</strong> → Save.</div>
          </div>
          <div className="callout brown">
            🔗 <strong>The requirement class configuration is itself an
              integration between SD, MM, PP and FICO</strong> — its controls
            belong to different modules.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Control Area in the Class</th>
                <th>Module (as grouped in class)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Availability check, requirements transfer</td><td>SD</td></tr>
              <tr><td>Product allocation, configuration</td><td>PP</td></tr>
              <tr><td>Costing</td><td>CO</td></tr>
              <tr><td>Account assignment</td><td>FI</td></tr>
              <tr><td>Assembly</td><td>MM</td></tr>
            </tbody>
          </table>
          <div className="callout">
            📌 <strong>For the custom P41 (a standard-type class)</strong>
            only the two SD checkboxes need checking — special stock and
            account assignment settings are relevant only for make to order
            and IPO.
          </div>
        </div>

        {/* <!-- Section 10: MTO 040 --> */}
        <div className="card pink">
          <h2><span className="badge">10</span> Make to Order (Class 040) — Special Stock E &amp; Account Assignment Category E</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Control (in class 040)</th>
                <th>What It Does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Special Stock = E</strong></td>
                <td>When goods are manufactured in the make-to-order process, the <strong>stock is reserved to that particular sales order number</strong></td>
              </tr>
              <tr>
                <td><strong>Account Assignment Category = E</strong></td>
                <td>When goods are manufactured in make to order, the system <strong>does not generate an inventory accounting document</strong>, because the <strong>cost of goods is assigned directly to that sales order number</strong></td>
              </tr>
            </tbody>
          </table>
          <div className="callout pink">
            💡 Normally manufacturing generates an inventory accounting
            document; account assignment category E is what removes that
            for the make-to-order process.
          </div>
        </div>

        {/* <!-- Section 11: IPO KEB --> */}
        <div className="card teal">
          <h2><span className="badge">11</span> IPO (Class KEB) — Special Stock E &amp; Account Assignment Category E</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Control (in class KEB)</th>
                <th>What It Does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Special Stock = E</strong></td>
                <td>When <span className="tcode">MIGO</span> is done in the IPO process, the <strong>stock is reserved to that particular sales order number</strong></td>
              </tr>
              <tr>
                <td><strong>Account Assignment Category = E</strong></td>
                <td>When MIGO is done in the IPO process, the system <strong>does not generate an inventory accounting document</strong>, because the <strong>cost is assigned directly to that sales order number</strong></td>
              </tr>
            </tbody>
          </table>
          <div className="callout teal">
            📌 Only <strong>make to order and IPO</strong> carry special
            stock; the standard process (041 / custom P41) does not.
            Remaining requirement-class and transfer-of-requirements
            topics continue next class.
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
              <tr><td>What happens if "Delivery Scheduling" is not maintained as X for the sales document type?</td><td>The system won't consider pick/pack time and loading time in delivery scheduling</td></tr>
              <tr><td>What happens if Transportation Scheduling is unchecked?</td><td>The system won't consider transportation lead time and transit time</td></tr>
              <tr><td>What does the "always backward scheduling" checkbox do?</td><td>Backward scheduling always succeeds when stock is available — the system confirms whatever date the customer asks for; generally left unchecked</td></tr>
              <tr><td>What do Determine Load Time and Determine Pick/Pack Time control?</td><td>Where the time comes from: A = route dependent, C = shipping point</td></tr>
              <tr><td>Where do you maintain route-dependent pick/pack and loading time?</td><td>Maintain Duration (Pick/Pack Time and Loading Time), per shipping point and route</td></tr>
              <tr><td>What is Transfer of Requirements?</td><td>The process of transferring sales order requirements to MRP, done in the background when a sales order is created</td></tr>
              <tr><td>Where do you see the result, and which T-codes run MRP?</td><td>Result in MD04; MRP is run with MD01 or MD02</td></tr>
              <tr><td>Which modules does transfer of requirements integrate?</td><td>SD, MM, PP and FICO</td></tr>
              <tr><td>How does the system decide how requirements are transferred?</td><td>The sales order determines a requirement type, which determines a requirement class; the class controls how requirements transfer to MRP</td></tr>
              <tr><td>What are the four prerequisites for transfer of requirements?</td><td>Availability check in the Material Master; requirements and availability in the schedule line category; requirements and availability in the requirement class; requirement type determined in the sales document</td></tr>
              <tr><td>What is the difference between availability check 01 and 02?</td><td>01 = daily requirements (a day's orders cumulated in one MRP line); 02 = individual requirements (each order separately with its number)</td></tr>
              <tr><td>What criteria determine the requirement type?</td><td>Strategy group, then MRP group, then item category + MRP type</td></tr>
              <tr><td>What are the standard requirement types and classes?</td><td>Standard 041/041; make to order KE/040; IPO KEB/KEB</td></tr>
              <tr><td>What do special stock E and account assignment category E do in class 040?</td><td>Special stock E reserves the manufactured stock to the sales order; account assignment E means no inventory accounting document, as cost goes directly to the sales order</td></tr>
              <tr><td>What do the same settings do in class KEB?</td><td>Special stock E reserves the stock on MIGO in the IPO process to the sales order; account assignment E means no inventory accounting document on MIGO, cost assigned to the sales order</td></tr>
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
              <tr><td><span className="tcode">MD04</span></td><td>Stock/requirements list — see the sales order requirements transferred to MRP</td></tr>
              <tr><td><span className="tcode">MD01</span> / <span className="tcode">MD02</span></td><td>Run MRP</td></tr>
              <tr><td><span className="tcode">MIGO</span></td><td>Goods movement in the IPO process — reserves stock to the sales order (class KEB)</td></tr>
              <tr><td>SPRO → SD → Basic Functions → Delivery Scheduling and Transportation Scheduling</td><td>Scheduling by sales document type, scheduling by shipping point, Maintain Duration</td></tr>
              <tr><td>SPRO → SD → Basic Functions → Availability Check and Transfer of Requirements → Transfer of Requirements → Define Requirement Classes</td><td>Requirement classes (040, 041, KEB, custom P41)</td></tr>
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
              <tr><td>Scheduling by document type</td><td>Delivery Scheduling = X; Transportation Scheduling checked; "always backward" normally unchecked</td></tr>
              <tr><td>Scheduling by shipping point</td><td>Determine Load Time / Pick-Pack Time: A = route dependent, C = shipping point</td></tr>
              <tr><td>Maintain Duration example</td><td>Pick/pack 5 days, loading 4 days (per shipping point and route)</td></tr>
              <tr><td>Standard requirement type / class</td><td>041 / 041</td></tr>
              <tr><td>Make to order</td><td>Requirement type KE, class 040 (special stock E, account assignment category E)</td></tr>
              <tr><td>IPO</td><td>Requirement type KEB, class KEB (special stock E, account assignment category E)</td></tr>
              <tr><td>Custom requirement class</td><td>P41 — Availability Check and Requirements Transfer checked</td></tr>
              <tr><td>Material Master availability check</td><td>01 daily requirements, 02 individual requirements (not blank)</td></tr>
              <tr><td>Requirement type determination order</td><td>Strategy group → MRP group → item category + MRP type</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture completed the <strong>delivery scheduling
              configuration</strong>. Under Define Scheduling by Sales
            Document Type, Delivery Scheduling <code>X</code> switches on
            pick/pack and loading time, Transportation Scheduling switches
            on transportation lead time and transit time, and the
            (normally unchecked) "always backward" option makes the system
            confirm any requested date when stock exists. Under Define
            Scheduling by Shipping Point, <code>A</code>/<code>C</code> on
            Determine Load Time and Pick/Pack Time choose route-dependent
            or shipping-point times, with route-dependent values held in
            Maintain Duration (e.g., 5 days pick/pack, 4 days loading). The
            lecture then opened <strong>Transfer of Requirements</strong> —
            the background transfer of sales order requirements to MRP
            (seen in MD04), an SD–MM–PP–FICO integration driven by
            requirement type (041) → requirement class (041). Its four
            prerequisites were listed (availability check 01/02 in the
            Material Master; requirements and availability in the schedule
            line category and requirement class; requirement type
            determined via strategy group, MRP group, or item category +
            MRP type), the standard type/class pairs were tabled
            (041/041, KE/040, KEB/KEB), a custom class <code>P41</code> was
            created, and the special stock E and account assignment
            category E controls of the make-to-order (040) and IPO (KEB)
            classes were explained.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Scheduling must be switched on per document type</strong> — otherwise the time parameters are silently ignored</li>
            <li><strong>A vs. C</strong> decides whether pick/pack and loading time come from the route or the shipping point</li>
            <li><strong>Transfer of requirements is automatic</strong> — but only works if all four prerequisites are in place</li>
            <li><strong>Requirement type → requirement class → transfer behaviour</strong> is the chain to remember</li>
            <li><strong>Special stock E / account assignment category E</strong> tie stock and cost to the individual sales order in make to order and IPO</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> completing Transfer of
            Requirements.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 94 Notes — Delivery Scheduling Configuration &amp; Transfer
        of Requirements 🎓
      </p>
    </div>
  );
};

export default Freegoods94;
