const Freegoods131 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-teal">
        <h1>📨 Lecture 131 — ALE Order Confirmation to PO &amp; ASAP: Business Blueprint and Realization</h1>
        <p>
          SAP SD | ALE configuration for order confirmation to PO (ORDRSP —
          BD64, WE20, process code ORDR) with three live runs showing how the
          confirmed date and replenishment lead time update the PO — then ASAP
          phase 2 (requirement gathering, as-is / to-be, BBP sign-off) and
          phase 3 (development server clients 100 / 200 / 300, baseline and
          final configuration, transport requests, test cases, user manual,
          configuration document)
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 130 completed <strong>PO to SO</strong> (<code>ORDERS</code>):
            the PO created in 800 (Apollo) became a sales order in 810 (Alkem).
            Today the <strong>reverse flow</strong> is configured — the
            <strong>order confirmation goes back from the sales order to the
              PO</strong> (<code>ORDRSP</code>). This finishes the ALE series.
            The second half of the class continues the <strong>ASAP
              methodology</strong> from Lecture 128 (Project Preparation) with
            phase 2, <strong>Business Blueprint</strong>, and phase 3,
            <strong>Realization</strong>.
          </div>
        </div>

        {/* <!-- Section 1: Scenario --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Order Confirmation to PO — Roles Reversed</h2>
          <div className="callout teal">
            💡 The confirmation is sent <strong>from 810 to 800</strong>, so
            <strong>810 is now the sender (outbound) system</strong> and
            <strong>800 is the receiver (inbound) system</strong> — the opposite
            of the PO to SO scenario.
          </div>
          <div className="flow">
            <div className="flow-step">800: PO (ME21N) with acknowledgement</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">IDoc ORDERS → 810 SO created</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">810: confirmation IDoc ORDRSP (dir. 1)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">800: inbound ORDRSP (dir. 2), process code ORDR</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">PO updated with SO number and date</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>Client 810 (Alkem)</th>
                <th>Client 800 (Apollo)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Role for <code>ORDRSP</code></td><td><strong>Sender / outbound</strong></td><td><strong>Receiver / inbound</strong></td></tr>
              <tr><td>Logical system</td><td><code>PSD810</code></td><td><code>PSD800</code></td></tr>
              <tr><td>Message type</td><td colspan="2"><code>ORDRSP</code> (order confirmation to PO) — basic type <code>ORDERS05</code>, inbound process code <code>ORDR</code></td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Always check the logical systems first on a shared
              online system.</strong> Other students keep changing them while
            practising. Before any ALE work, confirm client 800 is assigned
            <code>PSD800</code> and client 810 is assigned <code>PSD810</code>
            (<span className="tcode">SALE</span>).
          </div>
        </div>

        {/* <!-- Section 2: BD64 --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> Step 5 — Maintain Distribution Model (BD64) in Client 810</h2>
          <div className="callout indigo">
            💡 Done by the <strong>functional consultant</strong>, this time in
            <strong>client 810</strong> because 810 is the sender.
          </div>
          <h3>Client 810 — Create and Distribute</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">BD64</span> in 810 → <strong>change mode</strong> → select <strong>Model Views</strong> → <strong>Create Model View</strong>.</div>
            <div className="step">Short text <strong>"P PROPEL confirmation"</strong>, technical name <strong>"P PROPEL CON"</strong> (must be unique on the shared server) → Continue → Save.</div>
            <div className="step">Scroll down, select the distribution model → <strong>Add Message Type</strong> → sender <code>PSD810</code>, receiver <code>PSD800</code>, message type <strong><code>ORDRSP</code></strong> → Continue → Save.</div>
            <div className="step">Select the model → <strong>Environment → Generate Partner Profile</strong> → Execute → go back.</div>
            <div className="step">Select the model → <strong>Edit → Model View → Distribute</strong> → Continue — no error.</div>
          </div>
          <h3>Client 800 — Check</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">BD64</span> in 800 → just <strong>check that "P PROPEL CON" appears</strong> (it arrives because it was distributed from 810).</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Error seen in class — RFC destination error on Distribute.</strong>
            The first distribution gave an error about the RFC destination
            <code>PSD810</code>. The cause was a <strong>changed logical system
              assignment</strong> on the shared server. The instructor reset the
            assignment (800 → <code>PSD800</code>, 810 → <code>PSD810</code>)
            and saved, tried Distribute again (error persisted), then
            <strong>deleted the model view and recreated it from the start</strong>
            (create model view → add message type → generate partner profile →
            distribute) — this time <strong>no error</strong>.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> in the re-created model the instructor
            reads out "PSD 800 sender, receiver PSD 810", although the first
            attempt (and the whole scenario) has 810 as the sender. Because the
            confirmation goes from 810 to 800 — and the partner profiles in the
            next step (810 outbound to <code>PSD800</code>, 800 inbound from
            <code>PSD810</code>) only make sense that way — the notes record
            <strong>sender <code>PSD810</code>, receiver <code>PSD800</code></strong>.
          </p>
        </div>

        {/* <!-- Section 3: WE20 --> */}
        <div className="card orange">
          <h2><span className="badge">6</span> Step 6 — Change / Create Partner Profile (WE20)</h2>
          <div className="callout orange">
            💡 Responsible: <strong>functional consultant</strong>. Change the
            <strong>outbound</strong> basic type in 810, and create the
            <strong>inbound parameter with process code <code>ORDR</code></strong>
            in 800.
          </div>
          <h3>Client 810 — Change (Outbound)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">WE20</span> → Partner Type <code>LS</code> → click <code>PSD800</code> → on the right side double-click the outbound entry <code>ORDRSP</code>.</div>
            <div className="step">The basic type contains <code>/NFM/</code> — <strong>remove <code>/NFM/</code></strong> and make it only <strong><code>ORDERS05</code></strong> → Save.</div>
          </div>
          <h3>Client 800 — Create (Inbound)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">WE20</span> → Partner Type <code>LS</code> → click <code>PSD810</code> → scroll down to <strong>Inbound Parameters</strong> (800 is the inbound system).</div>
            <div className="step">Click <strong>Create inbound parameter</strong> → message type <code>ORDRSP</code> → <strong>process code <code>ORDR</code></strong> → Save.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Scenario</th>
                <th>Message type</th>
                <th>Direction of IDoc</th>
                <th>Inbound process code</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Customer master</td><td><code>DEBMAS</code></td><td>800 → 810</td><td><code>DEBM</code></td></tr>
              <tr><td>Material master</td><td><code>MATMAS</code></td><td>800 → 810</td><td><code>MATM</code></td></tr>
              <tr><td>PO to SO</td><td><code>ORDERS</code></td><td>800 → 810</td><td><code>ORDE</code></td></tr>
              <tr><td>Order confirmation to PO</td><td><code>ORDRSP</code></td><td><strong>810 → 800</strong></td><td><code>ORDR</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 4: Practice run --> */}
        <div className="card green">
          <h2><span className="badge">🧪</span> Practice — Run 1: Full Round Trip (PO 4500022593)</h2>
          <p className="note-text">
            📌 Five checks to do in this order: create PO → <span className="tcode">WE02</span>
            direction 1 (800) → <span className="tcode">WE02</span> direction 2 (810)
            → <span className="tcode">WE02</span> direction 1 (810, confirmation)
            → <span className="tcode">WE02</span> direction 2 (800, confirmation).
          </p>
          <div className="stepper">
            <div className="step"><strong>Create the PO (800):</strong> <span className="tcode">ME21N</span> → vendor, material, quantity <code>500</code>, receiving plant and storage location. Material Data tab: <strong>same vendor material number</strong>. Conditions: price <code>1000</code> rupees → value <strong>5 lakhs</strong>.</div>
            <div className="step"><strong>Confirmations tab:</strong> confirmation control <code>0001</code> → check <strong>Acknowledgement Required</strong> → Save. PO number <strong><code>4500022593</code></strong>.</div>
            <div className="step"><strong>Outbound PO IDoc (800):</strong> <span className="tcode">WE02</span> → direction <code>1</code> → success.</div>
            <div className="step"><strong>Inbound PO IDoc (810):</strong> <span className="tcode">WE02</span> → direction <code>2</code> → success; the order created is <strong>97</strong>.</div>
            <div className="step"><strong>Check the SO (810):</strong> <span className="tcode">VA02</span> → order <code>97</code> → the PO number <code>4500022593</code> is there, and the order is confirmed (confirmation date <code>8</code>, i.e. 8/12).</div>
            <div className="step"><strong>Outbound confirmation IDoc (810):</strong> <span className="tcode">WE02</span> → direction <code>1</code> → status <code>03</code> — success.</div>
            <div className="step"><strong>Inbound confirmation IDoc (800):</strong> <span className="tcode">WE02</span> → direction <code>2</code> → success.</div>
            <div className="step"><strong>Verify in the PO:</strong> <span className="tcode">ME22N</span> → PO <code>22593</code> → item details → <strong>Confirmations</strong> tab: <strong>order number <code>97</code></strong>, <strong>delivery date <code>8/12</code></strong>, <strong>quantity <code>500</code></strong>.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> the confirmation from the SO has updated
            the PO — the SO number, confirmed delivery date and quantity now
            sit in the PO's confirmations.
          </div>
        </div>

        {/* <!-- Section 5: Lead time runs --> */}
        <div className="card gold">
          <h2><span className="badge">📅</span> Practice — Runs 2 and 3: Replenishment Lead Time Decides the Confirmed Date</h2>
          <div className="callout gold">
            💡 In Run 1 the order was confirmed on the same day. To show a
            <strong>later confirmed date</strong>, the instructor maintained in
            810's material master (<strong>MRP 3 view → replenishment lead time
              = 15 days</strong>). The SO's schedule line then falls
            <strong>15 days later</strong>, and that date is sent back to the PO.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Run</th>
                <th>PO (800)</th>
                <th>Quantity</th>
                <th>SO (810)</th>
                <th>Delivery date confirmed</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><code>4500022593</code></td><td><code>500</code></td><td><code>97</code></td><td>8/12 (same day — no lead time)</td></tr>
              <tr><td>2</td><td><code>4500022594</code></td><td><code>750</code></td><td><code>98</code></td><td><strong>30th</strong> (lead time 15 days; Saturday and Sunday holidays in calendar <code>01</code>)</td></tr>
              <tr><td>3</td><td><code>4500022595</code></td><td><code>1000</code></td><td><code>99</code></td><td><strong>23rd</strong> (8 + 15 days, weekends counted)</td></tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step"><strong>Run 2:</strong> create the PO again (<span className="tcode">ME21N</span>) with quantity <code>750</code>, confirmation control <code>0001</code>, acknowledgement required. Open <code>22594</code> → confirmations: order number <code>98</code>, but the date is the <strong>30th</strong> — more than 15 days.</div>
            <div className="step"><strong>Why 30th?</strong> A student asked whether the lead time is being used (and about the 22nd / 23rd). The instructor explained that the <strong>factory calendar <code>01</code> used in 810 treats Saturday and Sunday as holidays</strong>, so the 15 days are counted over working days only. <span className="tcode">VA02</span> → order <code>98</code> → <strong>Schedule Lines</strong> shows the same date, and the <strong>same date is updated in the PO</strong>.</div>
            <div className="step"><strong>Run 3:</strong> with Saturday and Sunday counted as working days (so the calendar no longer pushes the date), create one more PO, quantity <code>1000</code>, same confirmation settings. PO <code>22595</code> → order <code>99</code>, delivery date the <strong>23rd</strong> (8 + 15).</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio does not say exactly where the
            weekend setting was changed between Run 2 and Run 3, only that
            "if I check Saturday Sunday also" gives the correct date; it is the
            810 factory calendar <code>01</code> that was adjusted. Dates are
            recorded as the instructor said them (30th, then 23rd).
          </p>
        </div>

        {/* <!-- Section 6: ASAP overview --> */}
        <div className="card pink">
          <h2><span className="badge">A</span> ASAP Methodology — Where We Are (Phase 2 and Phase 3)</h2>
          <div className="callout pink">
            💡 Lecture 128 covered <strong>phase 1, Project Preparation</strong>
            (licence, landscape, infrastructure, team, go-live date and the
            kickoff meeting). After the kickoff meeting <strong>all consultants
              go to the client's place to implement SAP</strong>, and the second
            phase starts.
          </div>
          <div className="flow">
            <div className="flow-step done">1. Project Preparation (done)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. Business Blueprint (today)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">3. Realization (today)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">4. Final Preparation (next class)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">5. Go Live and Support (next class)</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Phase</th>
                <th>Activities</th>
                <th>Time (6-month project)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>2. Business Blueprint</td><td>Requirement gathering → BBP document preparation and sign-off</td><td>2 months + 1 month = <strong>3 months</strong></td></tr>
              <tr><td>3. Realization</td><td>Configuration (baseline, then final) → transport → test cases → testing → user manual → configuration document</td><td>Remaining time</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The instructor said notes are not needed during the ASAP part —
            the detailed ASAP notes are already sent to the class; these notes
            record what was explained in the session.
          </p>
        </div>

        {/* <!-- Section 7: Business Blueprint - start --> */}
        <div className="card brown">
          <h2><span className="badge">B</span> Phase 2 — Business Blueprint: How It Begins</h2>
          <div className="stepper">
            <div className="step"><strong>Day 1:</strong> introduction between the consultants and the <strong>core users</strong>.</div>
            <div className="step"><strong>First week:</strong> the core users take all the consultants for a <strong>manufacturing plant visit</strong> and explain the <strong>end-to-end process</strong> of the plant.</div>
            <div className="step"><strong>Where the team sits:</strong> implementations are normally done at <strong>one of the client's manufacturing plants</strong> — the core users also come there, so consultants and core users are together for the whole project (about six months).</div>
            <div className="step">After the plant visit, the <strong>first activity</strong> of Business Blueprint starts: <strong>requirement gathering</strong>.</div>
          </div>
        </div>

        {/* <!-- Section 8: Requirement gathering --> */}
        <div className="card teal">
          <h2><span className="badge">B1</span> Activity 1 — Requirement Gathering (2 Months)</h2>
          <div className="callout teal">
            💡 Consultants go to the <strong>core user's place</strong> with a
            <strong>questionnaire</strong>, ask the questions one by one and
            record the core user's answers.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Point</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Who provides the questionnaire</strong></td><td>The <strong>implementation partner</strong> (TCS in our example)</td></tr>
              <tr><td><strong>How it is organised</strong></td><td><strong>Module-wise</strong> (SD, MM, PP, FICO) and prepared <strong>industry-wise</strong> — a pharma client gets different questions from an automobile client</td></tr>
              <tr><td><strong>What the consultant does</strong></td><td>Note down whatever the core user explains and <strong>take a recording</strong>, so doubts can be cross-checked later when the documents are prepared</td></tr>
              <tr><td><strong>Daily routine</strong></td><td>Collect requirements at the core user's place; after finishing, go back and prepare the <strong>as-is document</strong>; repeat every day for two months</td></tr>
              <tr><td><strong>As-is document</strong></td><td>The <strong>present business process of the client</strong>, as the core user explains it</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 9: BBP document --> */}
        <div className="card purple">
          <h2><span className="badge">B2</span> Activity 2 — BBP Document Preparation and Sign-Off (1 Month)</h2>
          <div className="callout purple">
            💡 <strong>BBP = Business Blueprint.</strong> The BBP document is
            the <strong>as-is document plus the to-be document</strong>.
          </div>
          <div className="compare-grid">
            <div className="compare-col cc-calc">
              <h4>As-is</h4>
              <ul>
                <li>Present business process of the client</li>
                <li>As explained by the core user</li>
                <li>Already prepared during requirement gathering</li>
              </ul>
            </div>
            <div className="compare-col cc-base">
              <h4>To-be</h4>
              <ul>
                <li>How that business process is going to be in SAP</li>
                <li>Written in the consultants' terminology</li>
                <li>Added during this activity</li>
              </ul>
            </div>
          </div>
          <div className="stepper">
            <div className="step">Consultants <strong>send the BBP document by mail</strong> to the core user, with the document attached.</div>
            <div className="step">The core user goes through it — mainly the <strong>as-is</strong>; he does not follow the to-be because that is in the consultants' terminology.</div>
            <div className="step">If everything is fine the core user <strong>replies by mail that the BBP is fine and the team can proceed</strong> — this is the <strong>sign-off</strong> (sign-off = confirmation from the core user).</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Time split to remember:</strong> requirement gathering
            <strong>2 months</strong> + BBP preparation and sign-off <strong>1
              month</strong> = <strong>3 months</strong> — <strong>half of a
                six-month project</strong> is spent in the Business Blueprint phase.
          </div>
        </div>

        {/* <!-- Section 10: Realization --> */}
        <div className="card orange">
          <h2><span className="badge">R1</span> Phase 3 — Realization: Development Server and Its Three Clients</h2>
          <div className="callout orange">
            💡 After BBP sign-off, <strong>realization</strong> starts. The
            consultants receive <strong>access to the development server only</strong>
            — server details, user ID and initial password. They map the server
            in <strong>SAP Logon Pad</strong> and configure on the basis of the
            <strong>to-be document</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Client</th>
                <th>Name / purpose</th>
                <th>Used by</th>
                <th>Master and transaction data?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>100</code></td><td><strong>Golden client</strong> — actual configurations, pure configuration only</td><td>Functional consultants</td><td><strong>No</strong> — cannot create master data or transaction data</td></tr>
              <tr><td><code>200</code></td><td><strong>Internal (concept-wise) testing</strong></td><td>Functional consultants</td><td><strong>Yes</strong> — testing needs master and transaction data</td></tr>
              <tr><td><code>300</code></td><td><strong>Technical client</strong></td><td>ABAP and Basis (technical consultants)</td><td>—</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>Why internal testing in 200?</strong> Final testing is in
            the quality server, but after <strong>every concept</strong> (for
            example after pricing, after free goods) a consultant tests it in
            client 200. This way <strong>most errors are corrected early</strong>;
            if all errors appeared in the quality server, fixing them at the
            final testing stage would take much more time.
          </div>
          <div className="stepper">
            <div className="step">Configure in client <code>100</code>.</div>
            <div className="step">To test, <strong>import the request from client 100 to client 200</strong> — T-code <span className="tcode">SCC1</span> (the same way request import from 800 to 810 was done during the ALE practice).</div>
            <div className="step">Test in client 200 with master and transaction data; client 300 is used only by ABAP and Basis.</div>
          </div>
          <p className="note-text">
            📌 In class we used 800 / 810 on the training server; in real
            projects the development server has clients 100, 200 and 300 like
            this.
          </p>
        </div>

        {/* <!-- Section 11: Baseline vs Final --> */}
        <div className="card indigo">
          <h2><span className="badge">R2</span> Baseline Configuration vs Final Configuration</h2>
          <div className="compare-grid">
            <div className="compare-col cc-calc">
              <h4>Baseline configuration — done first</h4>
              <ul>
                <li>Specific to <strong>one module</strong></li>
                <li>Only <strong>one consultant</strong> (e.g. SD) can do it</li>
                <li>Examples: <strong>pricing, free goods</strong></li>
              </ul>
            </div>
            <div className="compare-col cc-base">
              <h4>Final configuration — done second</h4>
              <ul>
                <li>Needs the <strong>help of other module consultants</strong></li>
                <li>Examples: <strong>revenue account determination, credit management, availability check, transfer of requirements, third-party, IPO and STO processes</strong></li>
              </ul>
            </div>
          </div>
        </div>

        {/* <!-- Section 12: Transport requests --> */}
        <div className="card red">
          <h2><span className="badge">R3</span> Transport Requests — Types, Parent / Child, Release and Transport</h2>
          <div className="callout red">
            💡 Every configuration saved in SAP must be saved in a
            <strong>transport request number</strong>. To see requests, go to
            <span className="tcode">SE09</span> or <span className="tcode">SE10</span>
            → Display.
          </div>
          <h3>Types of Request</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Type</th>
                <th>What goes into it</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Workbench request</strong></td><td>What <strong>technical people</strong> do; in SAP SD also the <strong>condition table and access sequence</strong></td></tr>
              <tr><td><strong>Customizing request</strong></td><td>What <strong>functional consultants</strong> configure</td></tr>
            </tbody>
          </table>
          <h3>Parent and Child Request</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Part</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Child request</strong></td><td>Carries the <strong>configuration data</strong></td></tr>
              <tr><td><strong>Parent request</strong></td><td>Helps to <strong>transport the configurations from one server to another</strong></td></tr>
            </tbody>
          </table>
          <h3>Release and Move to Quality</h3>
          <div className="stepper">
            <div className="step">After configuration is done, <strong>release every request</strong>: <span className="tcode">SE09</span> or <span className="tcode">SE10</span> → expand each request.</div>
            <div className="step"><strong>Release the child request first</strong> → click Release (it is shown as in process for a moment, then the child is released).</div>
            <div className="step">Then select the <strong>parent request</strong> → click the release (truck) symbol. The request number (example <code>DPKK900136</code>) <strong>disappears from the modifiable list</strong> and appears under <strong>Released</strong>.</div>
            <div className="step">Place the released <strong>request numbers in an Excel sheet in sequence</strong> and <strong>send the sheet to the Basis consultant</strong>.</div>
            <div className="step">The <strong>Basis consultant transports the requests to the quality server</strong>.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the example request number is spoken as
            "DPKK900136"; recorded as heard.
          </p>
        </div>

        {/* <!-- Section 13: Test cases and testing --> */}
        <div className="card cyan">
          <h2><span className="badge">R4</span> Test Case Documents and Testing in the Quality Server</h2>
          <div className="callout cyan">
            💡 After the requests are moved, consultants prepare <strong>test
              case (or test scenario) documents</strong> and do the <strong>final
                testing in the quality server</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Column</th>
                <th>When it is filled</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>What to test</strong></td><td>Before testing</td><td>What scenario or configuration is being tested</td></tr>
              <tr><td><strong>How to test</strong></td><td>Before testing</td><td>The steps to test it</td></tr>
              <tr><td><strong>Expected result</strong></td><td>Before testing</td><td>What should happen</td></tr>
              <tr><td><strong>Actual result</strong></td><td>During testing in the system</td><td>What actually happened</td></tr>
              <tr><td><strong>Status</strong></td><td>During testing</td><td><strong>Success</strong> if expected and actual results are the same; <strong>fail</strong> if there is a difference</td></tr>
              <tr><td><strong>Tested document numbers</strong></td><td>During testing</td><td>The documents created while testing</td></tr>
            </tbody>
          </table>
          <h3>Unit Testing vs Integration Testing</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Type</th>
                <th>Meaning</th>
                <th>Examples</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Unit testing</strong></td><td>Testing specific to <strong>one module</strong></td><td>Pricing</td></tr>
              <tr><td><strong>Integration testing</strong></td><td>Testing that <strong>depends on other modules</strong></td><td>Revenue account determination, credit management, third party, IPO, STO</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 14: Documents --> */}
        <div className="card gold">
          <h2><span className="badge">R5</span> User Manual and Configuration Document</h2>
          <h3>User Manual</h3>
          <div className="callout gold">
            📖 <strong>User manual document</strong> = the <strong>step-by-step
              process of creating master data and transaction data, with
              screenshots</strong>. It is sent to the <strong>core users</strong>,
            who forward to each <strong>end user only the manual relevant to
              that user</strong> (e.g. an end user responsible for customer master
            gets only the customer-master manual).
          </div>
          <p>
            The transaction-data part covers <strong>every process</strong> in
            the client's scope: <strong>return, standard, cash sale,
              consignment, contract and third-party processes</strong>, and the
            <strong>IPO and STO processes</strong> if the client has them.
          </p>
          <h3>Configuration Document</h3>
          <div className="callout blue">
            📖 <strong>Configuration document</strong> = <strong>screenshots of
              all the configurations</strong> done. Its purpose is <strong>KT —
                knowledge transfer</strong>: later, other consultants who give
            support will read it to understand what was configured.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Document</th>
                <th>Prepared when</th>
                <th>For whom</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>As-is</td><td>Requirement gathering (daily)</td><td>Consultants / core users</td><td>Present process of the client</td></tr>
              <tr><td>BBP (as-is + to-be)</td><td>After requirement gathering</td><td>Core user sign-off</td><td>Agreement on the blueprint</td></tr>
              <tr><td>Test case document</td><td>Before and during quality testing</td><td>Consultants</td><td>Record of what, how, expected / actual result, status</td></tr>
              <tr><td>User manual</td><td>After testing</td><td>Core users → end users</td><td>How to create master and transaction data</td></tr>
              <tr><td>Configuration document</td><td>After testing</td><td>Future support consultants</td><td>KT (knowledge transfer)</td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ This completes the <strong>Realization phase</strong>. Phase 4
            (Final Preparation) and phase 5 (Go Live and Support) follow in the
            next class.
          </div>
        </div>

        {/* <!-- Section 15: Interview guidance Q&A --> */}
        <div className="card slate">
          <h2><span className="badge">💬</span> Instructor's Guidance — T-codes, Interviews and Practice Server</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question from class</th>
                <th>Instructor's answer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Are there separate lists of basic T-codes (FI, MM, SD)?</td><td>SD T-codes were taught inside the configurations; there are no separate FI / MM T-code lists. Basic T-codes (e.g. <span className="tcode">XD01</span> for customer master, <span className="tcode">MM01</span> for material master) are in the notes already</td></tr>
              <tr><td>What about real scenarios for interviews?</td><td>Revise the <strong>user exits</strong> from pricing — prepare about <strong>three user exits</strong> and explain them. Also revise the <strong>normal issues</strong> covered during configurations, and ASAP implementation and support topics</td></tr>
              <tr><td>How will interviews go?</td><td>"Tell me about yourself" first; then questions on the <strong>skill set in your resume — mainly pricing</strong>; then user exits, normal issues and ASAP implementation / support. The interview pattern will be explained in the next class</td></tr>
              <tr><td>Need more practice time — can the server be extended?</td><td>Yes — if the period is over, <strong>extend the server for one month</strong>; ask the provider to <strong>continue the same server</strong> (the data stays the same)</td></tr>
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
              <tr><td>Which message type sends the order confirmation to the PO, and which is the sender system?</td><td>ORDRSP; the system that holds the sales order (810) is the sender / outbound system and the PO system (800) is the receiver / inbound system</td></tr>
              <tr><td>What do you change in the sender's partner profile for ORDRSP?</td><td>Remove /NFM/ from the basic type and make it only ORDERS05 (WE20, partner type LS, receiver's logical system)</td></tr>
              <tr><td>What is the inbound process code for order confirmation, and where is it created?</td><td>ORDR; created as an inbound parameter in WE20 in the PO system (800) under partner type LS of the sender</td></tr>
              <tr><td>Which PO settings are needed to get the confirmation back?</td><td>Confirmation control 0001 and Acknowledgement Required on the PO's Confirmations tab</td></tr>
              <tr><td>How do you check the confirmation IDocs?</td><td>WE02 direction 1 in the sending client (status 03 = success) and direction 2 in the receiving client; then ME22N → item → Confirmations tab shows the SO number, date and quantity</td></tr>
              <tr><td>What decides the confirmed delivery date sent to the PO?</td><td>The SO schedule line: replenishment lead time in the MRP 3 view of the material (e.g. 15 days) counted on the plant's factory calendar (Saturday / Sunday holidays push the date out)</td></tr>
              <tr><td>The model view gives an RFC destination error on distribute — what do you do?</td><td>Check that the clients' logical systems have not been changed (800 = PSD800, 810 = PSD810), correct them, and recreate the model view if the error persists</td></tr>
              <tr><td>What is the first activity of Business Blueprint and how long does it take?</td><td>Requirement gathering — about 2 months</td></tr>
              <tr><td>What is the questionnaire and who prepares it?</td><td>A list of questions given by the implementation partner, module-wise and industry-wise, used to collect requirements from core users</td></tr>
              <tr><td>What are the as-is and to-be documents?</td><td>As-is: the client's present business process as explained by the core user. To-be: how that process will run in SAP. Together they form the BBP document</td></tr>
              <tr><td>What is BBP sign-off and how long do BBP preparation and sign-off take?</td><td>Confirmation by the core user (by mail) that the BBP is fine; about 1 month. Total Business Blueprint = 3 months = half of a 6-month project</td></tr>
              <tr><td>What are the three clients of the development server?</td><td>100 golden client (configuration only, no master / transaction data); 200 internal testing (master and transaction data allowed); 300 technical client for ABAP and Basis</td></tr>
              <tr><td>How do you move configuration from client 100 to 200 for testing?</td><td>Import the request with SCC1</td></tr>
              <tr><td>What are baseline and final configuration?</td><td>Baseline: specific to one module (pricing, free goods); final: needs other module consultants (revenue account determination, credit management, availability check, transfer of requirements, third party, IPO, STO)</td></tr>
              <tr><td>What types of transport request exist and where do you see them?</td><td>Workbench and customizing; SE09 / SE10. In SD, condition table and access sequence go to a workbench request</td></tr>
              <tr><td>What are parent and child requests, and what is the release order?</td><td>Child carries the configuration data, parent transports it between servers; release the child first, then the parent</td></tr>
              <tr><td>What happens after releasing the requests?</td><td>Request numbers go into an Excel sheet in sequence to the Basis consultant, who transports them to the quality server</td></tr>
              <tr><td>What does a test case document contain?</td><td>What to test, how to test, expected result; and during testing actual result, status (success / fail) and tested document numbers</td></tr>
              <tr><td>Unit testing vs integration testing?</td><td>Unit: one module (pricing); integration: depends on other modules (revenue account determination, credit management, third party, IPO, STO)</td></tr>
              <tr><td>What are the user manual and configuration documents?</td><td>User manual: step-by-step master and transaction data with screenshots, forwarded by core users to the relevant end users; configuration document: screenshots of configurations for KT</td></tr>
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
              <tr><td><span className="tcode">BD64</span></td><td>Distribution model in 810 — model view "P PROPEL CON", add message type <code>ORDRSP</code> (<code>PSD810</code> → <code>PSD800</code>), generate partner profile, distribute; check in 800</td></tr>
              <tr><td><span className="tcode">WE20</span></td><td>Partner profile — 810: outbound <code>ORDRSP</code> basic type <code>ORDERS05</code>; 800: inbound <code>ORDRSP</code> with process code <code>ORDR</code></td></tr>
              <tr><td><span className="tcode">SALE</span></td><td>Check that client 800 = <code>PSD800</code> and client 810 = <code>PSD810</code> before practising</td></tr>
              <tr><td><span className="tcode">ME21N</span> / <span className="tcode">ME22N</span></td><td>Create the PO with confirmation control <code>0001</code> and acknowledgement required / check the Confirmations tab afterwards</td></tr>
              <tr><td><span className="tcode">WE02</span></td><td>Display IDocs — direction 1 outbound, direction 2 inbound (PO IDoc and confirmation IDoc)</td></tr>
              <tr><td><span className="tcode">VA02</span></td><td>Open the SO created from the PO; check schedule lines and confirmed date</td></tr>
              <tr><td><span className="tcode">SCC1</span></td><td>Import a request from client 100 to client 200 (internal testing)</td></tr>
              <tr><td><span className="tcode">SE09</span> / <span className="tcode">SE10</span></td><td>Display and release transport requests (child first, then parent)</td></tr>
              <tr><td><span className="tcode">XD01</span> / <span className="tcode">MM01</span></td><td>Basic master data T-codes — customer master / material master</td></tr>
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
              <tr><td>Order confirmation roles</td><td>810 = sender / outbound; 800 = receiver / inbound; message type <code>ORDRSP</code></td></tr>
              <tr><td>Distribution model</td><td>Created in 810: "P PROPEL confirmation" / technical name "P PROPEL CON"; sender <code>PSD810</code>, receiver <code>PSD800</code>, message type <code>ORDRSP</code>; generate partner profile; distribute; check in 800</td></tr>
              <tr><td>Partner profile</td><td>810: <code>LS</code> → <code>PSD800</code> → outbound <code>ORDRSP</code>, basic type <code>ORDERS05</code> (remove /NFM/); 800: <code>LS</code> → <code>PSD810</code> → inbound <code>ORDRSP</code>, process code <code>ORDR</code></td></tr>
              <tr><td>Process codes</td><td><code>DEBM</code> customer; <code>MATM</code> material; <code>ORDE</code> PO to SO; <code>ORDR</code> order confirmation</td></tr>
              <tr><td>PO settings</td><td>Confirmation control <code>0001</code>; acknowledgement required; vendor material number in Material Data; price <code>1000</code></td></tr>
              <tr><td>Demo runs</td><td>PO <code>4500022593</code> (500) → SO <code>97</code>, date 8/12; PO <code>4500022594</code> (750) → SO <code>98</code>, date 30th; PO <code>4500022595</code> (1000) → SO <code>99</code>, date 23rd</td></tr>
              <tr><td>Lead time</td><td>MRP 3 view in 810: replenishment lead time <code>15</code> days; factory calendar <code>01</code> (Saturday and Sunday holidays) affects the confirmed date</td></tr>
              <tr><td>Status numbers</td><td>Outbound confirmation IDoc <code>03</code> = success; inbound <code>53</code> success / <code>51</code> failure (Lecture 127)</td></tr>
              <tr><td>Business Blueprint timing</td><td>Requirement gathering 2 months + BBP preparation and sign-off 1 month = 3 months of a 6-month project</td></tr>
              <tr><td>Development server clients</td><td><code>100</code> golden (configuration only); <code>200</code> internal testing (import with <span className="tcode">SCC1</span>); <code>300</code> technical (ABAP, Basis)</td></tr>
              <tr><td>Configuration types</td><td>Baseline (one module: pricing, free goods) first; final (other modules: revenue account determination, credit management, availability check, transfer of requirements, third party, IPO, STO) second</td></tr>
              <tr><td>Transport requests</td><td>Workbench (technical; SD condition table and access sequence) and customizing (functional); parent transports, child carries data; release child then parent; Excel list to Basis</td></tr>
              <tr><td>Test case columns</td><td>What to test, how to test, expected result; actual result, status, tested document numbers</td></tr>
              <tr><td>Testing</td><td>Unit (one module) and integration (other modules); final testing in the quality server</td></tr>
              <tr><td>Documents</td><td>As-is; BBP; test cases; user manual (master and transaction data with screenshots); configuration document (KT)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The class completed the ALE series with the <strong>order
              confirmation to PO</strong> (<code>ORDRSP</code>). Because the
            confirmation goes from the sales-order system to the PO system,
            <strong>810 is the sender and 800 the receiver</strong>. The
            functional consultant created the distribution model in
            <span className="tcode">BD64</span> in 810 (after resetting the logical
            systems on the shared server and recreating the model view to clear
            an RFC destination error), changed the outbound basic type to
            <code>ORDERS05</code> in 810's partner profile and created the
            inbound parameter with process code <code>ORDR</code> in 800
            (<span className="tcode">WE20</span>). Running a PO with
            acknowledgement required and confirmation control <code>0001</code>
            showed the full round trip — <span className="tcode">WE02</span>
            direction 1 and 2 on both sides — and the PO's Confirmations tab
            received the SO number, date and quantity; setting a 15-day
            replenishment lead time in the MRP 3 view moved the confirmed date
            accordingly, with the factory calendar's weekend holidays pushing it
            to the 30th until weekends were counted (23rd). The <strong>ASAP
              methodology</strong> then continued with the <strong>Business
                Blueprint</strong>: after a day-one introduction and a one-week
            manufacturing plant visit, <strong>requirement gathering</strong>
            (2 months, questionnaire by the implementation partner, recordings,
            daily as-is document) and <strong>BBP preparation and sign-off</strong>
            (1 month, as-is plus to-be, confirmed by the core user's mail)
            together take half of a six-month project. In <strong>Realization</strong>
            the consultants get the development server — client <code>100</code>
            (golden, configuration only), <code>200</code> (internal testing,
            import by <span className="tcode">SCC1</span>) and <code>300</code>
            (technical) — configure baseline then final configurations, save
            them in workbench / customizing requests (parent and child),
            release child then parent in <span className="tcode">SE09</span> /
            <span className="tcode">SE10</span>, send the request list in Excel to
            Basis for transport to quality, prepare test cases, do unit and
            integration testing, and finally prepare the user manual and the
            configuration document (for KT). Final Preparation and Go Live and
            Support come next class, along with interview guidance.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>For ORDRSP the PO system is the receiver</strong> — outbound basic type <code>ORDERS05</code> in 810, inbound process code <code>ORDR</code> in 800</li>
            <li><strong>Check logical system assignments before every ALE practice</strong> on a shared server — changed assignments cause RFC destination errors</li>
            <li><strong>Acknowledgement required plus confirmation control <code>0001</code></strong> is what brings the SO number and date back into the PO</li>
            <li><strong>Half of the project time is Business Blueprint</strong> — 2 months requirement gathering plus 1 month BBP sign-off</li>
            <li><strong>Client 100 holds pure configuration; test in 200 after SCC1 import</strong></li>
            <li><strong>Release child request first, then parent</strong>, then send the Excel list to Basis</li>
            <li><strong>Baseline = one module; final = needs other modules</strong>; unit testing and integration testing follow the same logic</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class (last class of the course):</strong> ASAP
            phase 4 <strong>Final Preparation</strong> and phase 5 <strong>Go
              Live and Support</strong>, plus the interview pattern (pricing,
            user exits, normal issues, ASAP). After that comes the resume
            session.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 131 Notes — ALE Order Confirmation to PO &amp; ASAP Business Blueprint and Realization 🎓
      </p>
    </div>
  );
};

export default Freegoods131;
