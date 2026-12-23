const Freegoods93 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-teal">
        <h1>🚚 Lecture 93 — Delivery Scheduling: Backward &amp; Forward Scheduling, Scenarios &amp; Route Setup</h1>
        <p>
          SAP SD | How the system proposes delivery dates and confirmed
          quantities — worked date calculations, stock vs. no-stock
          behaviour, delivery creation date, complete delivery, and the
          route configuration that adds transportation lead time and
          transit time
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 92 introduced <strong>Delivery Scheduling</strong> —
            the process of determining delivery dates and confirmed
            quantities — and its parameters. Today is the working
            explanation: how the system actually calculates the dates, with
            a live scenario for each combination.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Where Maintained</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Pick / Pack Time</td><td>Shipping Point or Route-dependent</td></tr>
              <tr><td>Loading Time</td><td>Shipping Point or Route-dependent</td></tr>
              <tr><td>Replenishment Lead Time (RLT) — finished goods</td><td>Material Master — MRP 3</td></tr>
              <tr><td>Planned Delivery Time — trading goods</td><td>Material Master — MRP 2</td></tr>
              <tr><td>Transportation Lead Time</td><td>Route</td></tr>
              <tr><td>Transit Time</td><td>Route</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 1: Process --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> The Process — Backward First, Then Forward</h2>
          <div className="callout teal">
            💡 The system <strong>always performs backward scheduling
              first</strong>. <strong>If backward scheduling fails, it
                performs forward scheduling.</strong>
          </div>
          <div className="flow">
            <div className="flow-step flow-teal">Backward Scheduling (from Customer Requested Delivery Date)</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">Fails? (date falls before today)</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">Forward Scheduling (from today's date)</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Type</th>
                <th>Based On</th>
                <th>When It Fails / Succeeds</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Backward Scheduling</td>
                <td>The <strong>customer requested delivery date</strong></td>
                <td>Fails if the final (system-proposed) date it works out goes beyond today's date — i.e., lands before today, leaving no time to do the work</td>
              </tr>
              <tr>
                <td>Forward Scheduling</td>
                <td><strong>Today's date</strong></td>
                <td>Adds the time parameters forward from today; the resulting date is what the system proposes</td>
              </tr>
            </tbody>
          </table>
          <div className="callout gold">
            📌 <strong>Stock rule:</strong> the system considers RLT (or
            planned delivery time) <strong>only if stock is not
              available</strong>.
          </div>
        </div>

        {/* <!-- Section 2: Worked example 1 --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Worked Example 1 — Stock Available</h2>
          <div className="callout orange">
            📊 <strong>Set-up:</strong> today = <code>30/09/2026</code>;
            Pick/Pack Time = 3 days; Loading Time = 2 days; material
            <code>PDEL1</code> (finished goods, RLT 15 days) with
            <strong>stock 100</strong>. Customer <code>100553</code>
            orders <strong>60</strong> and requests delivery on
            <code>02/10/2026</code>.
          </div>
          <h3>Backward Scheduling (from the requested date)</h3>
          <table className="table-reponsive">
            <thead>
              <tr><th>Step</th><th>Calculation</th><th>Date</th></tr>
            </thead>
            <tbody>
              <tr><td>Customer requested delivery date</td><td>—</td><td>02/10/2026</td></tr>
              <tr><td>Minus Loading Time</td><td>− 2 days</td><td>30/09/2026</td></tr>
              <tr><td>Minus Pick/Pack Time</td><td>− 3 days</td><td><strong>27/09/2026</strong> (final date)</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Backward scheduling fails:</strong> the final date
            (27/09) is before today (30/09), so the goods can't be ready in
            time.
          </div>
          <h3>Forward Scheduling (from today)</h3>
          <table className="table-reponsive">
            <thead>
              <tr><th>Step</th><th>Calculation</th><th>Date</th></tr>
            </thead>
            <tbody>
              <tr><td>Today</td><td>—</td><td>30/09/2026</td></tr>
              <tr><td>Plus Pick/Pack Time</td><td>+ 3 days</td><td>03/10/2026</td></tr>
              <tr><td>Plus Loading Time</td><td>+ 2 days</td><td><strong>05/10/2026</strong></td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Forward scheduling succeeds</strong> — the system
            finally proposes <strong>5th October</strong>.
          </div>
        </div>

        {/* <!-- Section 3: Setup in system --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Setting Up the Scenario in the System</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> — create <code>PDEL1</code> as <strong>FERT</strong> (copy from an existing material) and maintain <strong>RLT = 15 days in MRP 3</strong>; create <code>PDEL2</code> as <strong>HAWA</strong> (copy from an existing HAWA) and maintain <strong>Planned Delivery Time = 15 days in MRP 2</strong>.</div>
            <div className="step"><span className="tcode">MB1C</span>, movement type <code>561</code> — post <strong>100</strong> stock for each of PDEL1 and PDEL2; maintain a price (<code>PPR0</code>).</div>
            <div className="step">Maintain pick/pack and loading time at the shipping point (below).</div>
          </div>
          <h3>Shipping Point — Pick/Pack and Loading Time</h3>
          <div className="path">
            <span className="node">Enterprise Structure</span><span className="sep">→</span>
            <span className="node">Definition</span><span className="sep">→</span>
            <span className="node">Logistics Execution</span><span className="sep">→</span>
            <span className="node">Define, Copy, Delete, Check Shipping Point</span><span className="sep">→</span>
            <span className="node">Define Shipping Point</span>
          </div>
          <div className="stepper">
            <div className="step">Select the shipping point (e.g., <code>P102</code>) → Details.</div>
            <div className="step"><strong>Determine Load Time = <code>C</code></strong> (take from the shipping point) and Loading Time = <code>2</code> days. (<code>A</code> would take it from the route instead.)</div>
            <div className="step"><strong>Determine Pick/Pack Time = <code>C</code></strong> and Pick/Pack Time = <code>3</code> days → Save.</div>
            <div className="step">Repeat for <strong>every</strong> shipping point in use (P101, P102, P103).</div>
          </div>
          <div className="callout purple">
            💡 Pick/pack and loading time can be maintained either in the
            <strong>shipping point</strong> or <strong>route-dependent</strong>
            — the <code>C</code> / <code>A</code> control decides which.
          </div>
        </div>

        {/* <!-- Section 4: Calendar --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> Testing — and the Factory Calendar Gotcha</h2>
          <div className="stepper">
            <div className="step">Create an order (course's custom order type, Sales Area P100/P1/P1) for customer <code>100553</code>.</div>
            <div className="step"><strong>Enter the customer requested delivery date (e.g., 02/10) before entering the material</strong>, then material <code>PDEL1</code>, quantity <code>60</code> → Enter.</div>
            <div className="step">Double-click the item → <strong>Schedule Lines</strong>.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>First result was 6th October, not 5th.</strong> The
            cause: Sunday was a non-working day in the factory calendar,
            which pushed the date. Use <span className="tcode">SCAL</span> to
            check the calendar assigned to the <strong>plant</strong>,
            <strong>shipping point</strong>, <strong>sales
              organization</strong> (all <code>P2</code> here) and any
            calendar on the <strong>customer master</strong> (unloading
            points), and make <strong>Monday to Sunday all working
              days</strong> — otherwise the dates will confuse the example.
          </div>
          <h3>Result After Fixing the Calendar</h3>
          <table className="table-reponsive">
            <thead>
              <tr><th>Schedule Line</th><th>Type</th><th>Date</th><th>Confirmed Qty</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Backward scheduling (fails)</td><td>02/10 — customer's requested date</td><td>0</td></tr>
              <tr><td>2</td><td>Forward scheduling (success)</td><td>05/10 — system-proposed</td><td>60</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔎 <strong>When backward scheduling fails you always see
              multiple schedule lines:</strong> the first shows the customer's
            requested date with confirmed quantity 0, and the next shows
            what the system can actually do.
          </div>
          <div className="callout">
            📌 <strong>Trading goods (PDEL2, HAWA):</strong> with stock
            available the result for 60 units is the same, because planned
            delivery time (instead of RLT) is only considered when stock is
            <em>not</em> available.
          </div>
        </div>

        {/* <!-- Section 5: No stock --> */}
        <div className="card red">
          <h2><span className="badge">5</span> Worked Example 2 — Quantity Exceeds Stock (160 vs. 100)</h2>
          <div className="callout red">
            💡 If the order is for <strong>160</strong> but stock is only
            <strong>100</strong>, the system confirms what it has, then
            schedules the rest using <strong>RLT</strong> (finished goods).
          </div>
          <div className="stepper">
            <div className="step"><strong>Backward scheduling</strong> for the requested date (2nd) fails.</div>
            <div className="step"><strong>Forward scheduling for 100 units</strong> (stock available) succeeds — 5th October.</div>
            <div className="step"><strong>Second forward scheduling for the remaining 60 units</strong> (no stock) uses RLT.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr><th>Step (60 units, no stock)</th><th>Calculation</th><th>Date</th></tr>
            </thead>
            <tbody>
              <tr><td>Today</td><td>—</td><td>30/09/2026</td></tr>
              <tr><td>Plus RLT</td><td>+ 15 days</td><td>15/10/2026</td></tr>
              <tr><td>Plus Pick/Pack Time</td><td>+ 3 days</td><td>18/10/2026</td></tr>
              <tr><td>Plus Loading Time</td><td>+ 2 days</td><td><strong>20/10/2026</strong></td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            📋 <strong>Result: three schedule lines</strong> — one backward
            (fails, confirmed qty 0) and two forward (100 units on the
            5th; 60 units later, using RLT).
          </div>
          <div className="callout">
            📌 <strong>Practice-system quirk:</strong> in the system the
            dates came out <strong>one day earlier</strong> than the manual
            calculation (19th instead of 20th) because the practice system
            calculates from 29th rather than 30th. The instructor's view:
            it can't be corrected by changing the date and it is "not an
            issue" — the logic is what matters.
          </div>
        </div>

        {/* <!-- Section 6: Delivery creation date --> */}
        <div className="card green">
          <h2><span className="badge">6</span> Delivery Creation Date</h2>
          <div className="callout green">
            💡 <strong>Delivery Creation Date</strong> = when the system
            proposes this order as <strong>due for delivery</strong>. Users
            then create deliveries from the delivery due list
            (<span className="tcode">VL10A</span> / <span className="tcode">VL10C</span>)
            on that date.
          </div>
          <div className="callout gold">
            📖 <strong>Rule:</strong> the delivery creation date is
            <strong>either the material availability date or the
              transportation planning date, whichever is earlier</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr><th>Schedule Line (160 order)</th><th>Delivery Creation Date</th><th>Meaning</th></tr>
            </thead>
            <tbody>
              <tr><td>Line for 100 units</td><td>30th (today)</td><td>If delivery creation is run today, this order is proposed for 100 units</td></tr>
              <tr><td>Line for 60 units (RLT-based)</td><td>14th October (system, one day early per the quirk above)</td><td>Stock only becomes available around mid-October, so the order is proposed only then</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 To see it: select the schedule line → <strong>Shipping</strong>
            tab.
          </p>
        </div>

        {/* <!-- Section 7: Complete delivery --> */}
        <div className="card indigo">
          <h2><span className="badge">7</span> Complete Delivery in Scheduling</h2>
          <div className="callout indigo">
            💡 Recap of Lecture 32: with <strong>Complete Delivery
              Required</strong> checked and <strong>Partial Delivery per
                Item = C</strong> on the Customer Master's shipping tab, partial
            confirmation is not allowed.
          </div>
          <div className="stepper">
            <div className="step">Customer Master → Shipping tab → check <strong>Complete Delivery Required</strong> and set <strong>Partial Delivery per Item = C</strong> (replacing the default 9).</div>
            <div className="step">Create the order again (requested date 2nd, quantity 160). A pop-up says the customer wants complete delivery — <strong>click Complete Delivery</strong>, or the system keeps reminding you.</div>
            <div className="step">Check Schedule Lines: all <strong>160</strong> are confirmed on the later date (19th in the system, 20th by calculation) — <strong>even though 100 units are available now</strong>.</div>
          </div>
        </div>

        {/* <!-- Section 8: Route --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> Adding Route — Transportation Lead Time &amp; Transit Time</h2>
          <div className="callout cyan">
            💡 Transportation lead time and transit time are maintained in
            the <strong>route</strong>. Example parameters now:
            Pick/Pack 3 days, Loading 2 days, RLT 15 days,
            <strong>Transportation Lead Time (TLT) 7 days</strong>,
            <strong>Transit Time (TT) 5 days</strong>.
          </div>

          <h3>Step 1 — Define Routes and Stages</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Logistics Execution</span><span className="sep">→</span>
            <span className="node">Transportation</span><span className="sep">→</span>
            <span className="node">Basic Transportation Functions</span><span className="sep">→</span>
            <span className="node">Routes</span><span className="sep">→</span>
            <span className="node">Define Routes</span><span className="sep">→</span>
            <span className="node">Define Routes and Stages</span>
          </div>
          <div className="stepper">
            <div className="step">New Entries → Route <code>PROUTE</code>, "Test Route for Delivery Scheduling".</div>
            <div className="step">Maintain <strong>Transit Time = 5 days</strong> and <strong>Transportation Lead Time = 7 days</strong> (the day-based fields; the hours-based travel duration field between them is not used here) → Save.</div>
          </div>

          <h3>Step 2 — Define Transportation Zones</h3>
          <div className="stepper">
            <div className="step">Back → <strong>Route Determination → Define Transportation Zones</strong> → New Entries.</div>
            <div className="step">Country <code>IN</code> → zone <code>P00001</code> (departure zone); Country <code>IN</code> → zone <code>P00002</code> (destination/receiving zone) → Save.</div>
          </div>

          <h3>Step 3 — Departure Zone on the Shipping Points</h3>
          <div className="stepper">
            <div className="step">Maintain Country and Transportation Zone for Shipping Point → for <code>P101</code>, <code>P102</code>, <code>P103</code> enter departure zone <code>P00001</code> → Save.</div>
          </div>

          <h3>Step 4 — Maintain Route Determination</h3>
          <div className="stepper">
            <div className="step">New Entries → Departure Country <code>IN</code>, Departure Zone <code>P00001</code>; Destination Country <code>IN</code>, Receiving Zone <code>P00002</code>.</div>
            <div className="step">Select the row → double-click <strong>Route Determination without Weight Group</strong> → New Entries → Shipping Condition <code>01</code>, Transportation Group <code>0001</code> → Route <code>PROUTE</code> → Save.</div>
          </div>

          <h3>Step 5 — Customer Master</h3>
          <div className="stepper">
            <div className="step">Customer Master → <strong>Address</strong> → Transportation Zone <code>P00002</code> → <strong>Save</strong>.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>"Route not determined" in the first test</strong> —
            the transportation zone had been typed into the Customer
            Master but <strong>not saved</strong>. After saving, a new order
            shows the route in the item's <strong>Shipping</strong> tab.
          </div>
          <p className="note-text">
            📌 The route is found from <strong>Departure Zone + Receiving
              Zone + Shipping Condition + Transportation Group</strong>. The
            shipping condition (01) comes from the Customer Master (Lecture
            32); the transportation group is normally maintained on the
            Material Master.
          </p>
        </div>

        {/* <!-- Section 9: Worked example with route --> */}
        <div className="card brown">
          <h2><span className="badge">9</span> Worked Example 3 — With Route (TLT 7, TT 5)</h2>
          <div className="callout brown">
            📊 Today = <code>30/09/2026</code>; customer <code>100553</code>,
            material <code>PDEL1</code>, quantity 60 (stock available),
            requested delivery date <code>10/10/2026</code>.
          </div>
          <h3>Backward Scheduling</h3>
          <table className="table-reponsive">
            <thead>
              <tr><th>Step</th><th>Calculation</th><th>Date</th></tr>
            </thead>
            <tbody>
              <tr><td>Requested delivery date</td><td>—</td><td>10/10/2026</td></tr>
              <tr><td>Minus Transit Time</td><td>− 5 days</td><td>05/10/2026</td></tr>
              <tr><td>Minus Loading Time</td><td>− 2 days</td><td>03/10/2026</td></tr>
              <tr><td>Minus Transportation Lead Time</td><td>− 7 days</td><td><strong>26/09/2026</strong> (final date)</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ 26/09 is before today (30/09) → <strong>backward scheduling
              fails</strong>.
          </div>
          <h3>Forward Scheduling</h3>
          <table className="table-reponsive">
            <thead>
              <tr><th>Step</th><th>Calculation</th><th>Date</th></tr>
            </thead>
            <tbody>
              <tr><td>Today</td><td>—</td><td>30/09/2026</td></tr>
              <tr><td>Plus Transportation Lead Time</td><td>+ 7 days</td><td>07/10/2026</td></tr>
              <tr><td>Plus Loading Time</td><td>+ 2 days</td><td>09/10/2026</td></tr>
              <tr><td>Plus Transit Time</td><td>+ 5 days</td><td><strong>14/10/2026</strong></td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ Success — in the system the schedule line is confirmed on
            <strong>14th October</strong>.
          </div>
          <div className="callout blue">
            📖 <strong>Delivery creation date here:</strong> the
            <strong>transportation planning date</strong> is earlier than
            the material availability date, so it becomes the delivery
            creation date — the same "whichever is earlier" rule, but with
            a transportation lead time in play, the transportation planning
            date wins.
          </div>
        </div>

        {/* <!-- Section 10: Which time wins --> */}
        <div className="card pink">
          <h2><span className="badge">10</span> Which Lead Time Does the System Use?</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Stock Situation</th>
                <th>System Considers (the Higher of)</th>
                <th>Example (TLT 7, Pick/Pack 3, RLT 15)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Stock available</td>
                <td>Transportation Lead Time <em>or</em> Pick/Pack Time</td>
                <td>7 vs. 3 → <strong>7 days</strong> is used (pick/pack ignored)</td>
              </tr>
              <tr>
                <td>Stock not available</td>
                <td>(RLT + Pick/Pack Time) <em>or</em> Transportation Lead Time</td>
                <td>18 vs. 7 → <strong>18 days</strong> is used (TLT ignored)</td>
              </tr>
            </tbody>
          </table>
          <div className="callout pink">
            💡 This is why the route example above (stock available) used
            the 7-day transportation lead time in place of the 3-day
            pick/pack time.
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
              <tr><td>Which scheduling does the system perform first?</td><td>Backward scheduling, always; if it fails, forward scheduling</td></tr>
              <tr><td>What is each scheduling type based on?</td><td>Backward: the customer requested delivery date; Forward: today's date</td></tr>
              <tr><td>When does backward scheduling fail?</td><td>When the final (system-proposed) date it works out goes beyond today's date, i.e. falls before today</td></tr>
              <tr><td>Walk through backward and forward scheduling for requested date 02/10, today 30/09, pick/pack 3, loading 2.</td><td>Backward: 02/10 − 2 = 30/09, − 3 = 27/09 → before today, fails. Forward: 30/09 + 3 = 03/10, + 2 = 05/10 → proposed date 5th October</td></tr>
              <tr><td>When does the system consider RLT or planned delivery time?</td><td>Only when stock is not available — RLT for finished goods, planned delivery time for trading goods</td></tr>
              <tr><td>What does an order for 160 with stock 100 produce?</td><td>Three schedule lines: backward (fails, 0), forward for 100 on the first available date, and a later forward line for 60 that includes RLT + pick/pack + loading</td></tr>
              <tr><td>How do you control whether loading and pick/pack time come from the shipping point or the route?</td><td>In the shipping point definition: Determine Load Time / Pick-Pack Time = C (shipping point) or A (route-dependent)</td></tr>
              <tr><td>Why might the confirmed date be a day later than expected?</td><td>The factory calendar (plant, shipping point, sales organization, customer) may treat some days (e.g., Sunday) as non-working</td></tr>
              <tr><td>What is the delivery creation date?</td><td>The date the order becomes due for delivery (seen in VL10A/VL10C); the earlier of the material availability date and the transportation planning date</td></tr>
              <tr><td>What happens to scheduling when Complete Delivery Required and Partial Delivery per Item = C are set?</td><td>The whole quantity is confirmed on the later date, even if part of the stock is available now</td></tr>
              <tr><td>Where are transportation lead time and transit time maintained, and what ties a route to an order?</td><td>In the route (Define Routes and Stages); route determination uses departure zone, receiving zone, shipping condition and transportation group</td></tr>
              <tr><td>How does backward scheduling work with a route?</td><td>Requested date − transit time − loading time − transportation lead time</td></tr>
              <tr><td>How does forward scheduling work with a route?</td><td>Today + transportation lead time + loading time + transit time</td></tr>
              <tr><td>Which lead time is used when both TLT and pick/pack exist?</td><td>Stock available: the higher of TLT or pick/pack; stock not available: the higher of (RLT + pick/pack) or TLT</td></tr>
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
              <tr><td><span className="tcode">MM01</span></td><td>Create the test materials (PDEL1 FERT with RLT in MRP 3; PDEL2 HAWA with planned delivery time in MRP 2)</td></tr>
              <tr><td><span className="tcode">MB1C</span></td><td>Post stock (movement type 561)</td></tr>
              <tr><td><span className="tcode">SCAL</span></td><td>Check/maintain the factory calendar (all days Monday–Sunday working for the demo)</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the test sales orders and inspect Schedule Lines</td></tr>
              <tr><td><span className="tcode">VL10A</span> / <span className="tcode">VL10C</span></td><td>Delivery due lists — where orders appear on their delivery creation date</td></tr>
              <tr><td>SPRO → Enterprise Structure → Definition → Logistics Execution → Define, Copy, Delete, Check Shipping Point</td><td>Pick/pack and loading time at the shipping point</td></tr>
              <tr><td>SPRO → Logistics Execution → Transportation → Basic Transportation Functions → Routes → Define Routes</td><td>Routes and stages, transportation zones, route determination</td></tr>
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
              <tr><td>Demo materials</td><td>PDEL1 (FERT, RLT 15 days, MRP 3); PDEL2 (HAWA, planned delivery time 15 days, MRP 2); stock 100 each</td></tr>
              <tr><td>Shipping point settings</td><td>Determine Load Time = C, 2 days; Determine Pick/Pack Time = C, 3 days (all shipping points)</td></tr>
              <tr><td>Calendar</td><td>P2 on plant, shipping point and sales organization — all weekdays working</td></tr>
              <tr><td>Route</td><td>PROUTE: Transit Time 5 days, Transportation Lead Time 7 days</td></tr>
              <tr><td>Transportation zones</td><td>IN / P00001 (departure), IN / P00002 (destination)</td></tr>
              <tr><td>Route determination entry</td><td>Departure P00001 → Receiving P00002; Shipping Condition 01, Transportation Group 0001 → PROUTE</td></tr>
              <tr><td>Customer Master</td><td>Address tab: Transportation Zone P00002 (must be saved)</td></tr>
              <tr><td>Complete delivery scenario</td><td>Complete Delivery Required checked, Partial Delivery per Item = C</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture explained how <strong>delivery scheduling</strong>
            works in practice. The system always tries
            <strong>backward scheduling</strong> first (from the customer
            requested delivery date, subtracting loading time and
            pick/pack time) and, if the result falls before today, switches
            to <strong>forward scheduling</strong> (from today, adding
            pick/pack and loading time) — giving the schedule lines
            students see in the order: a failed backward line with
            confirmed quantity 0 followed by the achievable forward line.
            When the quantity exceeds stock, an extra forward line adds
            <strong>RLT</strong> (finished goods) or planned delivery time
            (trading goods) for the shortfall, and the
            <strong>delivery creation date</strong> — the earlier of the
            material availability and transportation planning dates —
            decides when each part appears for delivery. Complete delivery
            settings force the whole quantity onto the later date. The
            lecture then added a <strong>route</strong> (PROUTE with
            transit time 5 and transportation lead time 7) through
            transportation zones, route determination and the customer's
            zone, and showed the changed calculations (backward: minus
            transit, loading, TLT; forward: plus TLT, loading, transit),
            ending with the rule for which lead time the system uses when
            stock is or isn't available.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Backward first, forward second</strong> — and a failed backward line always shows up as a zero-quantity schedule line</li>
            <li><strong>RLT / planned delivery time only matter when stock is missing</strong></li>
            <li><strong>Calendars can quietly shift dates</strong> — check plant, shipping point, sales organization and customer calendars when results look a day off</li>
            <li><strong>Delivery creation date = earlier of material availability date and transportation planning date</strong></li>
            <li><strong>With a route, TLT replaces pick/pack when it is higher</strong> (stock available) — and is ignored when RLT + pick/pack is higher (no stock)</li>
            <li><strong>Save the customer's transportation zone</strong> — "route not determined" is often just an unsaved field</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the two or three remaining
            configuration steps of delivery scheduling.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 93 Notes — Delivery Scheduling: Backward &amp; Forward
        Scheduling, Scenarios &amp; Route Setup 🎓
      </p>
    </div>
  );
};

export default Freegoods93;
