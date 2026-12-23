const Freegoods97 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-green">
        <h1>🛡️ Lecture 97 — Availability Check: Scope of Check Controls</h1>
        <p>
          SAP SD | Inside Carry Out Control for Availability Check (OVZ9):
          inward vs. outward movements, then Include Safety Stock, Stock in
          Transfer (STO process) and Include Quality Inspection Stock — each
          tested live in the system
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 96 created the <strong>Scope of Check</strong> entries
            (Carry Out Control for Availability Check) for our own checking
            groups: <code>P2 / A</code> (order) and <code>P2 / B</code>
            (delivery), with Include Sales Requirements and Include Deliveries
            checked. Today we open each entry and study the
            <strong>controls inside it</strong> — the main controls of
            availability check.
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
            📌 Direct T-code for this step: <span className="tcode">OVZ9</span>.
            Remember the combination: <strong>Availability Check + Checking
              Rule</strong> — rule <code>A</code> = order, rule <code>B</code>
            = delivery.
          </p>
        </div>

        {/* <!-- Section 1: Overview of controls --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> The Controls Inside Scope of Check</h2>
          <p>
            Open the <code>P2 / A</code> entry. The controls are grouped as
            follows (all of them are checkboxes unless stated otherwise):
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Group</th>
                <th>Control</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              <tr><td rowspan="4">Stocks</td><td>Include Safety Stock</td><td>Checkbox</td></tr>
              <tr><td>Stock in Transfer</td><td>Checkbox</td></tr>
              <tr><td>Include Quality Inspection Stock</td><td>Checkbox</td></tr>
              <tr><td>Include Blocked Stock</td><td>Checkbox</td></tr>
              <tr><td>Replenishment Lead Time</td><td>Check Without RLT</td><td>Checkbox</td></tr>
              <tr><td rowspan="6">Inward / Outward Movements</td><td>Include Purchase Orders</td><td>Field (not a checkbox)</td></tr>
              <tr><td>Include Purchase Requisitions</td><td>Checkbox</td></tr>
              <tr><td>Include Sales Requirements</td><td>Checkbox</td></tr>
              <tr><td>Include Deliveries</td><td>Checkbox</td></tr>
              <tr><td>Include Planned Orders</td><td>Field (not a checkbox)</td></tr>
              <tr><td>Include Production Orders</td><td>Field (not a checkbox)</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            🚧 <strong>Covered today:</strong> Include Safety Stock, Stock in
            Transfer, Include Quality Inspection Stock. The remaining controls
            (Include Blocked Stock, Check Without RLT and the movement
            controls) continue in the next class. For each checkbox we study
            the same two questions: <em>what happens if you check it, and
              what happens if you uncheck it?</em>
          </div>
        </div>

        {/* <!-- Section 2: Inward / outward --> */}
        <div className="card purple">
          <h2><span className="badge">2</span> Inward vs. Outward Movements</h2>
          <div className="callout purple">
            💡 <strong>Inward movement</strong> = stock will <strong>add</strong>.
            <strong>Outward movement</strong> = stock will
            <strong>reduce</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Document / Control</th>
                <th>Movement</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Purchase Order</td><td><span className="tag tag-green">Inward</span></td><td>The PO is sent to the vendor, who will supply goods — stock will increase</td></tr>
              <tr><td>Purchase Requisition</td><td><span className="tag tag-green">Inward</span></td><td>It is the request that leads to a purchase order, so it also represents expected incoming stock</td></tr>
              <tr><td>Planned Order / Production Order</td><td><span className="tag tag-green">Inward</span></td><td>A production order is a plan to manufacture goods — when manufactured, stock is updated</td></tr>
              <tr><td>Sales Requirement (Sales Order)</td><td><span className="tag tag-red">Outward</span></td><td>Stock is going to reduce once the ordered goods are delivered</td></tr>
              <tr><td>Delivery</td><td><span className="tag tag-red">Outward</span></td><td>Goods leave the plant</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 3: Include Safety Stock --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> Include Safety Stock</h2>
          <div className="callout orange">
            💡 <strong>Safety stock</strong> is the <strong>minimum stock the
              company has to maintain to meet future emergency
              requirements</strong>. It is kept aside and used only in an
            emergency.
          </div>
          <p>
            The Safety Stock value itself is maintained in the Material
            Master, <strong>MRP 2 view</strong>.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Include Safety Stock</th>
                <th>Effect on Availability Check (Sales Order and Delivery)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>❌ Unchecked (normal)</td><td>The system does <strong>not</strong> consider safety stock — it is subtracted from the available quantity</td></tr>
              <tr><td>✅ Checked</td><td>The system <strong>also considers safety stock</strong> as available</td></tr>
            </tbody>
          </table>
          <h3>Worked Example — Stock 10,000, Safety Stock 6,000</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>Quantity</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Total stock</td><td>10,000</td></tr>
              <tr><td>Safety stock (MRP 2)</td><td>6,000</td></tr>
              <tr><td>Available quantity shown in MD04</td><td className="price-final">4,000</td></tr>
            </tbody>
          </table>
          <p>
            A customer orders <strong>4,500</strong>:
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Case</th>
                <th>Result in Schedule Lines</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Include Safety Stock <strong>unchecked</strong></td>
                <td>
                  <strong>4,000</strong> confirmed on the first possible date
                  (today + pick/pack 3 days + loading 2 days — the 12th in the
                  live test, with today the 7th). The remaining
                  <strong>500</strong> is confirmed on a future date,
                  considering the <strong>RLT of 15 days</strong> (the 26th in
                  the live test)
                </td>
              </tr>
              <tr>
                <td>Include Safety Stock <strong>checked</strong></td>
                <td>The entire <strong>4,500</strong> is confirmed immediately — the system treats the full 10,000 as available</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 As seen in Lecture 93, the practice system's dates run one day
            earlier than a manual calculation — the logic (pick/pack +
            loading, then RLT for the shortfall) is what matters.
          </p>
          <div className="callout red">
            ⚠️ <strong>When is it checked? Only in emergencies.</strong>
            Typical emergencies: a machinery breakdown that takes ~15 days
            (engineers must come from another country), a labour strike, or
            a COVID-type shutdown — situations where goods cannot be
            manufactured. The <strong>client informs the consultant</strong>
            that they want to use safety stock; only then do you go to this
            configuration step and check the box. In normal cases it stays
            <strong>unchecked</strong>. It is <em>not</em> a fallback for
            ordinary "no stock" situations.
          </div>
          <div className="callout blue">
            🔁 <strong>Does safety stock expire or stay depleted?</strong> It
            is a <strong>rotation</strong>, not a frozen pile. When new
            stock is manufactured, it flows into safety stock and the
            existing safety stock is moved to customers. After using, say,
            500 from safety stock, the next manufacturing receipt tops it up
            so safety stock returns to the full 6,000.
          </div>

          <h3>Live Test — Step by Step</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> — create a new material (e.g., <code>PAVL1</code>) by copying an existing one (plant <code>P100</code>, storage location <code>P103</code>, sales org <code>P100</code>, distribution channel <code>P1</code>).</div>
            <div className="step">MRP 2 view → <strong>Safety Stock = 6,000</strong>; MRP 3 view → maintain the <strong>Replenishment Lead Time</strong> (15 days). In the Material Master, set the Availability Check to your own checking group <code>P2</code> (not the copied <code>02</code>).</div>
            <div className="step"><span className="tcode">MB1C</span> — post stock of <strong>10,000</strong> to <code>P100 / P103</code>. If the error <em>"Posting only possible in periods…"</em> appears, run <span className="tcode">MMPV</span> (company code <code>P100</code>, today's date, execute) to open the period, then post again.</div>
            <div className="step"><span className="tcode">VK11</span> — maintain a price (condition type <code>PPR0</code>, e.g., 3,000) for the material and sales organization <code>P100</code>.</div>
            <div className="step"><span className="tcode">MD04</span> — confirm: total stock 10,000, safety stock 6,000, <strong>available 4,000</strong>.</div>
            <div className="step"><span className="tcode">VA01</span> — create an order for 4,500 (remove the transportation zone / route to keep dates simple) and check <strong>Schedule Lines</strong>: 4,000 now, balance on the RLT date.</div>
            <div className="step">Check <strong>Include Safety Stock</strong> in <span className="tcode">OVZ9</span> and create the order again — the full 4,500 is now confirmed. Verify under <strong>Environment → Availability</strong>: it shows the Scope of Check (<code>P2 / A</code>) and the checked box.</div>
          </div>

          <h3>Important Finding — Order vs. Delivery Needs Separate Settings</h3>
          <div className="callout red">
            ⚠️ After checking Include Safety Stock <strong>only</strong> in
            <code>P2 / A</code> (order), the sales order confirmed 4,500 —
            but when the <strong>delivery</strong> was created it offered only
            <strong>4,000</strong>. The reason: the delivery uses the
            <code>P2 / B</code> entry, where the box was still unchecked.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Entry</th>
                <th>Controls availability check in…</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>P2 / A</code></td><td>The <strong>sales order</strong></td></tr>
              <tr><td><code>P2 / B</code></td><td>The <strong>delivery</strong></td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Rule:</strong> if you want a control to apply in the
            sales order, set it in the <strong>A</strong> combination; if you
            want it in the delivery, set it in the <strong>B</strong>
            combination. To use safety stock end to end, check it in
            <strong>both</strong> <code>P2 / A</code> and <code>P2 / B</code>.
          </div>
        </div>

        {/* <!-- Section 4: Stock in Transfer --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> Stock in Transfer (STO Process)</h2>
          <div className="callout gold">
            💡 <strong>Stock in Transfer</strong> is applicable to the
            <strong>STO process</strong>. STO = <strong>Stock Transport
              Order</strong> — transferring stock <strong>between two
                plants</strong>.
          </div>
          <h3>The STO Process — Our Plants</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Role</th>
                <th>Plant</th>
                <th>Stock of Material X</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Supplying plant</td><td>P100 (Mumbai)</td><td>10,000</td></tr>
              <tr><td>Receiving plant</td><td>P200 (Vapi)</td><td>0</td></tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step">
              <strong>Purchase Order:</strong> the receiving plant raises a
              purchase order on the supplying plant for, say,
              <strong>4,000</strong>.
            </div>
            <div className="step">
              <strong>Delivery:</strong> the supplying plant creates the
              delivery with reference to the PO (T-code
              <span className="tcode">VL10D</span>). Stock reduces in the
              supplying plant (10,000 → 6,000) and the receiving plant shows
              <strong>4,000 as Stock in Transit</strong> — it is not actual
              stock yet; it is goods on the way.
            </div>
            <div className="step">
              <strong>Goods receipt:</strong> when the goods physically arrive
              at the receiving plant, <span className="tcode">MIGO</span> is
              posted and the stock in transit becomes <strong>actual
                stock</strong>.
            </div>
          </div>
          <h3>Effect on Availability Check</h3>
          <p>
            Suppose a customer orders <strong>500</strong> from the
            <em>receiving</em> plant P200 while the goods are still in
            transit — P200 has no actual stock, only stock in transit.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Stock in Transfer</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>❌ Unchecked</td>
                <td>Stock in transit is <strong>not considered</strong>; the order is confirmed only on a <strong>future date considering RLT</strong></td>
              </tr>
              <tr>
                <td>✅ Checked</td>
                <td>The system <strong>also considers stock in transit</strong> while performing availability check in the sales order — the order is confirmed <strong>immediately</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 5: Include Quality Inspection Stock --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> Include Quality Inspection Stock</h2>
          <div className="callout indigo">
            💡 After manufacturing, goods do not go directly to unrestricted
            stock — they are first placed in <strong>quality inspection
              stock</strong>. If the inspection is fine, the stock moves to
            unrestricted stock after the quality period.
          </div>
          <h3>Worked Example — 5 Days of Quality Inspection</h3>
          <p>
            10,000 units were manufactured today (the 7th) and moved to
            quality inspection; inspection takes <strong>5 days</strong>, so
            unrestricted stock becomes available on the <strong>12th</strong>.
            Pick/pack time is 3 days and loading time is 2 days. A customer
            orders 500 today.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Include Quality Inspection Stock</th>
                <th>Calculation</th>
                <th>Confirmed Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>❌ Unchecked</td>
                <td>Wait for unrestricted stock: 7 + 5 (quality) = 12 → + 3 (pick/pack) = 15 → + 2 (loading) = 17</td>
                <td className="price-final">17th</td>
              </tr>
              <tr>
                <td>✅ Checked</td>
                <td>Quality stock is treated as available: 7 + 3 (pick/pack) + 2 (loading) = 12</td>
                <td className="price-final">12th</td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            ❓ <strong>Student question — "quality inspection is 5 days, so why
              a 10-day gap (7th to 17th)?"</strong> Because the 5 inspection
            days are <em>added to</em> the 3-day pick/pack time and the 2-day
            loading time: 5 + 3 + 2 = <strong>10 days</strong>. It is the
            loading time (not the replenishment lead time) that is included
            here.
          </div>
          <div className="callout green">
            ✅ <strong>Rule:</strong> checked → the system also considers
            quality inspection stock while performing availability check in
            the sales order. Unchecked → it does not.
          </div>

          <h3>Live Test — Step by Step</h3>
          <div className="stepper">
            <div className="step">Create a new material (e.g., <code>PAVL2</code>) by copying <code>PAVL1</code>; keep the Availability Check as <code>P2</code> and <strong>remove the safety stock</strong>.</div>
            <div className="step"><span className="tcode">MB1C</span> — use <strong>movement type 503</strong> (quality inspection stock) to post 10,000 into quality inspection. Check it in <span className="tcode">MMBE</span> — it appears as <em>quality inspection stock</em>, not unrestricted.</div>
            <div className="step">With the box <strong>unchecked</strong>, create an order for 500: the quality stock is ignored and the system confirms on the <strong>RLT date (15 days)</strong> instead.</div>
            <div className="step">Check <strong>Include Quality Inspection Stock</strong> in <span className="tcode">OVZ9</span> and create the order again: it is confirmed immediately on the first possible date (pick/pack 3 + loading 2 days — the 12th).</div>
          </div>
          <div className="callout gold">
            📌 <strong>Why the live test shows RLT instead of the 5-day
              example date:</strong> the actual quality inspection duration is
            maintained in <strong>QM (Quality Management) configuration</strong>,
            not on this screen. Availability check here only decides whether
            quality stock is <em>counted as available stock</em>; it does not
            schedule the inspection time. With the box unchecked and the
            quality days not driving the date, the system falls back to the
            RLT.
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
              <tr><td>What is the direct T-code for Carry Out Control for Availability Check?</td><td>OVZ9 — also called Scope of Check</td></tr>
              <tr><td>What is the difference between inward and outward movements?</td><td>Inward movements add stock (purchase orders, purchase requisitions, planned/production orders); outward movements reduce stock (sales orders, deliveries)</td></tr>
              <tr><td>What is safety stock, and where is it maintained?</td><td>The minimum stock a company must maintain to meet future emergency requirements; maintained in the Material Master, MRP 2 view</td></tr>
              <tr><td>What happens if Include Safety Stock is checked / unchecked?</td><td>Checked: the system also considers safety stock in availability check in the sales order and delivery. Unchecked: it does not consider safety stock</td></tr>
              <tr><td>Stock is 10,000, safety stock is 6,000 and an order for 4,500 arrives. What is confirmed with the box unchecked?</td><td>4,000 immediately; the remaining 500 on a future date by RLT. With the box checked, all 4,500 is confirmed immediately</td></tr>
              <tr><td>When would a client want Include Safety Stock checked?</td><td>Only in emergencies (machinery breakdown, labour strike, COVID-type shutdown) — the client informs the consultant; normally it stays unchecked</td></tr>
              <tr><td>Why does the order confirm 4,500 but the delivery show only 4,000?</td><td>Include Safety Stock was checked only in the order entry (checking rule A); it must also be checked in the delivery entry (checking rule B)</td></tr>
              <tr><td>Which combination controls availability check in the order and which in the delivery?</td><td>Availability check + checking rule A = sales order; checking rule B = delivery</td></tr>
              <tr><td>What is an STO?</td><td>Stock Transport Order — transferring stock between two plants</td></tr>
              <tr><td>What is stock in transit, and when does it become actual stock?</td><td>Goods delivered by the supplying plant but not yet physically received at the receiving plant; it becomes actual stock when MIGO is posted at the receiving plant</td></tr>
              <tr><td>What does the Stock in Transfer checkbox do?</td><td>When checked, the system also considers stock in transit while performing availability check in the sales order, so the order can be confirmed immediately; when unchecked it confirms on a future date by RLT</td></tr>
              <tr><td>What does Include Quality Inspection Stock do?</td><td>When checked, quality inspection stock is treated as available stock in the sales order availability check; when unchecked it is ignored</td></tr>
              <tr><td>Quality inspection takes 5 days, pick/pack 3, loading 2. When is an order placed on the 7th confirmed with the box unchecked / checked?</td><td>Unchecked: the 17th (5 + 3 + 2 = 10 days). Checked: the 12th (pick/pack + loading only)</td></tr>
              <tr><td>Which movement type posts stock to quality inspection in MB1C?</td><td>503</td></tr>
              <tr><td>What is the fix for "Posting only possible in periods…" during stock posting?</td><td>T-code MMPV — enter the company code and today's date and execute</td></tr>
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
              <tr><td><span className="tcode">OVZ9</span></td><td>Direct T-code for Carry Out Control for Availability Check (Scope of Check)</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>Create the test materials (safety stock in MRP 2, RLT in MRP 3, availability check P2)</td></tr>
              <tr><td><span className="tcode">MB1C</span></td><td>Post stock (unrestricted, or movement type 503 for quality inspection stock)</td></tr>
              <tr><td><span className="tcode">MMPV</span></td><td>Open the posting period when MB1C reports "Posting only possible in periods…"</td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Maintain the price (PPR0) so the test order can be created</td></tr>
              <tr><td><span className="tcode">MD04</span></td><td>Stock/requirements list — shows total stock, safety stock and available quantity</td></tr>
              <tr><td><span className="tcode">MMBE</span></td><td>Stock overview — shows whether stock sits in unrestricted or quality inspection</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the test orders and check Schedule Lines and Environment → Availability</td></tr>
              <tr><td><span className="tcode">VL10D</span></td><td>Create the delivery with reference to the PO in the STO process</td></tr>
              <tr><td><span className="tcode">MIGO</span></td><td>Goods receipt at the receiving plant — converts stock in transit into actual stock</td></tr>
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
              <tr><td>Scope of Check keys</td><td>Availability check + checking rule: P2 / A (order), P2 / B (delivery)</td></tr>
              <tr><td>Stocks group</td><td>Include Safety Stock, Stock in Transfer, Include Quality Inspection Stock, Include Blocked Stock</td></tr>
              <tr><td>Normal setting for Include Safety Stock</td><td>Unchecked — checked only when the client announces an emergency, and in both A and B</td></tr>
              <tr><td>Safety stock example</td><td>Stock 10,000, safety stock 6,000, available 4,000; order 4,500 → 4,000 now + 500 by RLT (15 days)</td></tr>
              <tr><td>Safety Stock field location</td><td>Material Master, MRP 2 view</td></tr>
              <tr><td>STO plants</td><td>Supplying P100 (Mumbai), receiving P200 (Vapi)</td></tr>
              <tr><td>STO example quantity</td><td>4,000 (10,000 → 6,000 at supplying plant; 4,000 stock in transit at receiving plant)</td></tr>
              <tr><td>Quality inspection example</td><td>5 days quality + 3 pick/pack + 2 loading → 17th unchecked, 12th checked (from the 7th)</td></tr>
              <tr><td>Movement type for quality inspection stock</td><td>503</td></tr>
              <tr><td>Quality inspection duration is configured in</td><td>QM (Quality Management) configuration, not in Scope of Check</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture opened the controls inside <strong>Scope of Check</strong>
            (<code>OVZ9</code>). The controls were grouped into stocks
            (safety stock, stock in transfer, quality inspection stock,
            blocked stock), replenishment lead time, and inward/outward
            movement controls, with inward movements (purchase orders and
            requisitions, planned and production orders) adding stock and
            outward movements (sales orders, deliveries) reducing it.
            <strong>Include Safety Stock</strong> was explained with a
            10,000/6,000 example — unchecked, only 4,000 is available; checked,
            all 4,500 is confirmed — together with when it is used
            (emergencies only, on the client's instruction), how it rotates,
            and the key lesson that a control must be set in <code>P2 / A</code>
            for the order <em>and</em> <code>P2 / B</code> for the delivery.
            <strong>Stock in Transfer</strong> was tied to the STO process
            (purchase order → delivery → MIGO) and the stock-in-transit state
            between delivery and goods receipt. <strong>Include Quality
              Inspection Stock</strong> was shown with a 5-day inspection
            example (17th vs. 12th) and tested live using movement type 503,
            with the note that the inspection days themselves live in QM
            configuration. Include Blocked Stock, Check Without RLT and the
            movement controls continue next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Check vs. uncheck</strong> is the question for every Scope of Check control — always test both and read the result in Schedule Lines</li>
            <li><strong>Safety stock</strong> = emergency-only stock; leave <strong>Include Safety Stock unchecked</strong> unless the client asks</li>
            <li>Settings are per combination: <strong>A for sales order, B for delivery</strong> — set both when the behaviour must hold end to end</li>
            <li><strong>Stock in Transfer</strong> lets availability check count stock in transit (STO process) at the receiving plant</li>
            <li><strong>Include Quality Inspection Stock</strong> counts stock still under inspection as available; the inspection days are a QM setting</li>
            <li>Use <strong>MD04</strong> (available quantity) and <strong>MMBE</strong> (which stock type) to understand results before blaming the configuration</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the remaining Scope of Check controls — Include Blocked Stock, Check Without RLT and the inward/outward movement controls.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 97 Notes — Availability Check: Scope of Check Controls 🎓
      </p>
    </div>
  );
};

export default Freegoods97;
