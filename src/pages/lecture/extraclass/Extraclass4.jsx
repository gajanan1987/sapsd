const Extraclass4 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-indigo">
        <h1>💸 Rebates — Concept, Configuration, Agreement &amp; Settlement</h1>
        <p>
          SAP SD | Rebate as a conditional discount valid over a period,
          retroactive billing and accruals, the three prerequisites, the three
          types of rebate (group, material, customer), the condition technique
          for material rebate (table 505, access sequence, condition type,
          pricing procedure with requirement 24 and subtotal 7, agreement type,
          condition type group), GL accounts and account determination, the
          rebate agreement (VBO1), retroactive update (VBOF), order, delivery and
          invoice with accruals, rebate sales volume (VBO2), and partial and final
          settlement through credit memo requests — with the errors met and fixed
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 1: Concept --> */}
        <div className="card indigo">
          <h2><span className="badge">1</span> What Is a Rebate</h2>
          <div className="callout indigo">
            💡 <strong>A rebate is a special kind of discount — a conditional
              discount — which is valid over a specific period of time.</strong>
          </div>
          <div className="callout gold">
            📖 <strong>Example:</strong> if the customer purchases material X of
            <strong>10,000 quantity from 1 January to 31 December</strong>, then
            he is eligible for a rebate of <strong>10%</strong>.
          </div>
          <div className="callout purple">
            💡 <strong>Remember:</strong> <strong>a rebate is a retroactive
              billing.</strong>
          </div>
        </div>

        {/* <!-- Section 2: Retroactive billing --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Retroactive Billing</h2>
          <div className="callout orange">
            💡 <strong>Retroactive billing means updating the previous billing
              documents into the current rebate agreement.</strong> The T-code is
            <span className="tcode">VBOF</span>.
          </div>
          <h3>Example</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Invoice 1</td><td>1 December — quantity 1,500</td></tr>
              <tr><td>Invoice 2</td><td>6 December — quantity 2,000</td></tr>
              <tr><td>Invoice 3</td><td>11 December — quantity 1,000</td></tr>
              <tr><td>Rebate agreement</td><td>Created on <strong>15 December</strong> but <strong>valid from 1 December to 31 March</strong>; the customer must purchase <strong>20,000</strong> quantity</td></tr>
              <tr><td>Problem</td><td>Three invoices (<strong>4,500</strong> quantity) already exist from 1 December onwards — they must be included in the agreement</td></tr>
              <tr><td>Solution</td><td>Retroactive billing (<span className="tcode">VBOF</span>) updates the previous billing documents into the rebate agreement</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio first says the agreement is for
            10,000 quantity and then corrects to 20,000 (the demo agreement
            uses 20,000); 20,000 is used here.
          </p>
        </div>

        {/* <!-- Section 3: Accruals --> */}
        <div className="card teal">
          <h2><span className="badge">3</span> Accruals</h2>
          <div className="callout teal">
            💡 <strong>Accruals is a provisional account which helps to keep
              some money aside from each transaction, to meet the future
              requirement of rebate settlement.</strong>
          </div>
          <p>
            Whenever a rebate is announced, from that date onwards some
            percentage (e.g. 4% or 5%) of every customer payment is kept aside.
            Example: on 10 lakhs received at 4%, <strong>40,000</strong> is kept
            aside in a separate account — that is the accrual.
          </p>
        </div>

        {/* <!-- Section 4: Prerequisites --> */}
        <div className="card green">
          <h2><span className="badge">4</span> Prerequisites to Process Rebates</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Prerequisite</th>
                <th>Where / how</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Rebate process active in the sales organization</td><td>SPRO → Enterprise Structure → Definition → Sales and Distribution → Define, Copy, Delete, Check Sales Organization → Define Sales Organization → your sales organization → Details → check <strong>Rebate process active</strong> → Save</td></tr>
              <tr><td>2</td><td>Rebate in the customer master</td><td>Create a new customer (demo "rebate customer test", company code data with reconciliation account; sales area data with shipping condition and plant) → <strong>Billing</strong> tab → check <strong>Rebate</strong> → Save</td></tr>
              <tr><td>3</td><td>Relevant for rebate in the billing type</td><td><span className="tcode">VOFA</span> → your billing type (demo copy of <code>F2</code>, heard "MMF2") → check <strong>Relevant for rebate</strong> → Save</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 5: Types of rebate --> */}
        <div className="card purple">
          <h2><span className="badge">5</span> The Three Types of Rebate</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Type</th>
                <th>Meaning</th>
                <th>Condition table combination</th>
                <th>Standard agreement type</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tag tag-purple">Group rebate</span></td><td>Announcing rebate on a <strong>group of materials</strong></td><td>Sales organization + customer + <strong>volume rebate group</strong> (a field in the material master)</td><td><code>0001</code></td></tr>
              <tr><td><span className="tag tag-blue">Material rebate</span></td><td>Announcing rebate on a <strong>specific material</strong></td><td>Sales organization + customer + material</td><td><code>0002</code></td></tr>
              <tr><td><span className="tag tag-teal">Customer rebate</span></td><td>Announcing rebate <strong>irrespective of material</strong></td><td>Sales organization + customer (no material)</td><td><code>0003</code></td></tr>
            </tbody>
          </table>
          <h3>Examples</h3>
          <div className="stepper">
            <div className="step"><strong>Group rebate:</strong> if the customer purchases materials X, Y, Z of 20,000 quantity from 1 January to 31 December, he is eligible for 10%. In the material master of X, Y, Z maintain the <strong>same volume rebate group</strong> (e.g. <code>010101</code>) — that is how multiple materials are grouped.</div>
            <div className="step"><strong>Material rebate:</strong> a rebate on one specific material (configured in this lecture).</div>
            <div className="step"><strong>Customer rebate:</strong> if the customer purchases goods worth <strong>1 crore</strong> from 1 January to 31 December, he is eligible for 10% — no material is involved.</div>
          </div>
          <div className="callout purple">
            💡 This lecture configures the <strong>material rebate</strong>;
            group and customer rebate can be practised the same way.
          </div>
        </div>

        {/* <!-- Section 6: Config overview --> */}
        <div className="card cyan">
          <h2><span className="badge">6</span> Configuration Overview — Material Rebate</h2>
          <div className="callout cyan">
            💡 Path: <span className="tcode">SPRO</span> → <strong>Sales and
              Distribution</strong> → <strong>Billing</strong> → <strong>Rebate
                Processing</strong> → <strong>Condition Technique for Rebate
                  Processing</strong>; then <strong>Rebate Agreements</strong> and
            <strong>Account Determination for Rebates</strong>.
          </div>
          <div className="flow">
            <div className="flow-step">Condition table (505)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">Access sequence (K002)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">Condition type (K002)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">Pricing procedure (step 300)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">Agreement type K222 + group KGRP + GL accounts</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Step</th>
                <th>Standard object</th>
                <th>Our own object</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Condition table — sales organization, customer, material</td><td>—</td><td>Table <code>505</code> (number given manually)</td></tr>
              <tr><td>2</td><td>Access sequence</td><td><code>B001</code> group, <code>B002</code> material, <code>B003</code> customer</td><td><code>K002</code>, access sequence type <code>1</code></td></tr>
              <tr><td>3</td><td>Condition type</td><td><code>B001</code>, <code>B002</code>, <code>B003</code></td><td><code>K002</code> (copy of <code>B002</code>), calculation type <code>A</code></td></tr>
              <tr><td>4</td><td>Pricing procedure</td><td>—</td><td>Step <code>300</code>, <code>K002</code>, statistical, requirement <code>24</code>, subtotal <code>7</code>, keys <code>ERB</code> / <code>ERU</code></td></tr>
              <tr><td>5</td><td>Agreement type</td><td><code>0001</code> group, <code>0002</code> material, <code>0003</code> customer</td><td><code>K222</code> (copy of <code>0002</code>)</td></tr>
              <tr><td>6</td><td>Condition type group</td><td><code>0001</code>, <code>0002</code>, <code>0003</code></td><td><code>KGRP</code></td></tr>
              <tr><td>7</td><td>Assign condition type + table to the group; group to the agreement type</td><td>—</td><td><code>KGRP</code> ← <code>K002</code> + <code>505</code>; <code>K222</code> ← <code>KGRP</code></td></tr>
              <tr><td>8</td><td>GL accounts and account determination</td><td>Procedure <code>KOFI00</code></td><td>Rebate <code>101110</code>, accruals <code>202220</code></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "BO01 / BO02 / BO03" and
            "KO02" — the standards start with the letter <code>B</code> and the
            own objects are written here as <code>K002</code> (and later
            <code>KGRP</code>). The agreement-type naming is confused in the
            audio ("K111 material rebate, K222 material rebate"); the one used
            is <code>K222</code>, a copy of <code>0002</code>.
          </p>
        </div>

        {/* <!-- Step 1 condition table --> */}
        <div className="card orange">
          <h2><span className="badge">7</span> Step 1 — Condition Table for Rebate</h2>
          <div className="stepper">
            <div className="step">SPRO → Sales and Distribution → Billing → Rebate Processing → Condition Technique for Rebate Processing → <strong>Maintain Condition Tables for Rebate</strong>.</div>
            <div className="step"><strong>Give the table number manually</strong> — any number <strong>above 500</strong> (demo <code>505</code>). Check that the number is available first; if it is already used the system will not accept it.</div>
            <div className="step">Sales organization comes by default; add <strong>customer</strong> and <strong>material</strong> → Generate → Yes → package (demo <code>ZSD0</code>) → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Give the number manually</strong> — do not try to
            generate an internal number like pricing tables; otherwise you get an
            error later.
          </div>
        </div>

        {/* <!-- Step 2 access sequence --> */}
        <div className="card pink">
          <h2><span className="badge">8</span> Step 2 — Access Sequence (K002)</h2>
          <div className="stepper">
            <div className="step"><strong>Maintain Access Sequence</strong> → New Entries → <code>K002</code>, description "material rebate" (standard: <code>B001</code> group, <code>B002</code> material, <code>B003</code> customer — only the material one is done).</div>
            <div className="step"><strong>Set the access sequence type to <code>1</code> (relevant for rebate)</strong> — missed first and corrected in class by deleting and recreating.</div>
            <div className="step">Select it → double-click <strong>Accesses</strong> → New Entries → <strong>sequence <code>10</code>, table <code>505</code>, Exclusive checked</strong> → Enter → select the table → double-click <strong>Fields</strong> → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Correction made in class:</strong> the access sequence
            <strong>must have access sequence type 1</strong>, otherwise it is not
            relevant for rebate.
          </div>
        </div>

        {/* <!-- Step 3 condition type --> */}
        <div className="card brown">
          <h2><span className="badge">9</span> Step 3 — Condition Type (K002)</h2>
          <div className="stepper">
            <div className="step"><strong>Define Condition Types</strong> (same path). Standard <code>B001</code>, <code>B002</code>, <code>B003</code>.</div>
            <div className="step"><strong>Copy <code>B002</code></strong> → mention <code>K002</code>, material rebate → <strong>assign access sequence <code>K002</code></strong>.</div>
            <div className="step"><strong>Calculation type <code>A</code></strong> (percentage — we want a percentage rebate) → Enter → Save.</div>
          </div>
        </div>

        {/* <!-- Step 4 pricing procedure --> */}
        <div className="card red">
          <h2><span className="badge">10</span> Step 4 — Maintain the Pricing Procedure</h2>
          <div className="stepper">
            <div className="step"><strong>Maintain Pricing Procedures</strong> → select your pricing procedure → double-click <strong>Control Data</strong> → New Entries.</div>
            <div className="step"><strong>Step <code>300</code>, condition type <code>K002</code>, From = <code>10</code></strong> (the <code>PR00</code> step; our demo procedure is a simple one without a net value step). In a normal procedure use the <strong>net value step (<code>120</code>)</strong> as From.</div>
            <div className="step">Check <strong>Statistical</strong>; <strong>requirement <code>24</code></strong>; <strong>account key <code>ERB</code></strong> (rebate) and <strong>accruals <code>ERU</code></strong>.</div>
            <div className="step">Go to the <strong>From</strong> step (<code>10</code> here, or <code>120</code>) and set <strong>subtotal <code>7</code></strong> on that step → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Why subtotal 7:</strong> subtotal <code>7</code> helps to
            <strong>update the billing document values into the rebate
              agreement</strong>. <strong>Requirement 24</strong> checks that the
            document is a <strong>billing document</strong> — that is why the
            rebate condition type is determined <strong>directly in the invoice</strong>
            (not in the order).
          </div>
          <p>
            The <strong>account keys</strong> — <code>ERB</code> for rebate and
            <code>ERU</code> for rebate accruals — must be maintained in the
            pricing procedure; they are used in account determination later.
          </p>
        </div>

        {/* <!-- Step 5 agreement type --> */}
        <div className="card gold">
          <h2><span className="badge">11</span> Step 5 — Agreement Type, Condition Type Group and Assignments</h2>
          <div className="stepper">
            <div className="step"><strong>Rebate Agreements → Define Agreement Types:</strong> standard <code>0001</code> group rebate, <code>0002</code> material rebate, <code>0003</code> customer rebate. <strong>Copy <code>0002</code></strong> → mention <code>K222</code> → Enter → Save.</div>
            <div className="step"><strong>Define Condition Type Groups:</strong> standard <code>0001</code>, <code>0002</code>, <code>0003</code>; New Entries → <code>KGRP</code> (condition type group for material rebate) → Save.</div>
            <div className="step"><strong>Assign Condition Type Tables to Condition Type Groups:</strong> New Entries → group <code>KGRP</code>, condition type <code>K002</code>, table <code>505</code> → Enter → Save.</div>
            <div className="step"><strong>Assign Condition Type Groups to Rebate Agreement Types:</strong> agreement type <code>K222</code> → condition type group <code>KGRP</code> → Save.</div>
          </div>
          <div className="callout gold">
            💡 <strong>The condition type group is a mediator</strong> — a link
            between the agreement type and the condition type. First assign the
            condition type (and table) to the group, then assign the group to the
            agreement type.
          </div>
        </div>

        {/* <!-- Step 6 GL accounts --> */}
        <div className="card green">
          <h2><span className="badge">12</span> Step 6 — GL Accounts and Account Determination</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">FS00</span> → create the <strong>rebate GL</strong> (demo <code>101110</code>) <strong>with template 800000</strong> for the company code (heard "8 lakhs", "M100") — change the short and long text to rebate → Save.</div>
            <div className="step">Create the <strong>accruals GL</strong> (demo <code>202220</code>) the same way with template <code>800000</code>; texts "accruals" → Save.</div>
            <div className="step"><strong>Account Determination for Rebates:</strong> assign the <strong>account determination procedure <code>KOFI00</code></strong> in the billing type (<span className="tcode">VOFA</span> → your billing type → standard procedure <code>KOFI00</code>) — this avoids confusion; you can also double-click the table in the account determination step.</div>
            <div className="step"><strong>Assign GL accounts</strong> → double-click <strong>account key</strong> → table <code>005</code> (standard) → New Entries: application <code>V</code>, procedure <code>KOFI00</code>, chart of accounts (heard "IND"), sales organization (<code>M100</code>-type), account key <code>ERB</code> → GL <code>101110</code>; account key <code>ERU</code> → GL <code>202220</code>.</div>
            <div className="step">For <code>ERU</code> (accruals) <strong>maintain the GL in both places — the account and the provision account</strong> (<code>202220</code> in both) → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Accruals GL in both places:</strong> that is why the
            accounting document later shows the accruals GL posted twice — debit
            and credit.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the template account is heard "8 lakhs" —
            read as <code>800000</code>; the chart of accounts is heard "IND"
            and the sales organization "M100" — use your own values. The
            assignment transaction (usually <span className="tcode">VKOA</span>) is
            not named in the audio; it is reached through the account
            determination step.
          </p>
        </div>

        {/* <!-- Step 7 VBO1 --> */}
        <div className="card indigo">
          <h2><span className="badge">13</span> Step 7 — Create the Rebate Agreement (VBO1)</h2>
          <div className="callout indigo">
            💡 Path: Easy Access → Logistics → Sales and Distribution → Master
            Data → Agreements → <strong>Rebate Agreement → Create</strong> —
            T-code <span className="tcode">VBO1</span>.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">VBO1</span> → agreement type <code>K222</code> → Enter → <strong>rebate recipient</strong> = the new customer (demo <code>100566</code>).</div>
            <div className="step">Go to <strong>Conditions</strong>: sales organization, customer, validity (from – to), <strong>material</strong> (demo material <code>1500</code>), <strong>rebate 10%</strong> and <strong>accruals 4%</strong> (a second line).</div>
            <div className="step">Select the rebate line → <strong>Scales</strong> → enter the quantity <code>20,000</code> (the rebate applies after this quantity is reached) → Enter → go back.</div>
            <div className="step"><strong>Settlement materials:</strong> for <strong>group rebate or customer rebate</strong> a settlement material must be maintained (a dummy / any existing material — the system will ask for one). For material rebate it is not asked.</div>
            <div className="step">Save — the system gives the <strong>agreement number</strong> (demo <code>90</code>). Make a note of it.</div>
          </div>
          <div className="callout orange">
            💡 <strong>Retroactive billing:</strong> after creating the agreement
            run <span className="tcode">VBOF</span> with the agreement number and date
            and <strong>execute</strong> — this step is <strong>mandatory</strong>.
            There were no previous billing documents in the demo, but if there
            were, they would be updated.
          </div>
          <div className="callout red">
            ⚠️ <strong>Missed in class:</strong> the first VBOF was run in test
            mode. In VBOF <strong>uncheck "Test run" and execute</strong>;
            otherwise the invoices do not update the agreement (shown below).
          </div>
        </div>

        {/* <!-- Step 8 process --> */}
        <div className="card teal">
          <h2><span className="badge">14</span> Process — Order, Delivery, Invoice and Rebate Sales Volume</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">VA01</span> → order for customer <code>100566</code>, material <code>1500</code>, quantity <code>2,500</code> → conditions: <strong>there is no rebate condition in the order</strong> — it is determined directly in the invoice → Save.</div>
            <div className="step">Create the delivery (shipping point <code>M102</code>) → pick the quantity → <strong>post goods issue</strong>.</div>
            <div className="step">Create the invoice → double-click the item → Conditions: <code>K002</code> shows only the <strong>4% accruals</strong>. Invoice value <strong>2 crore 50 lakhs</strong>, 4% = <strong>10 lakhs</strong> kept aside.</div>
            <div className="step">Accounting document: the <strong>accruals GL is posted two times (debit and credit)</strong> because the GL was maintained in two places.</div>
            <div className="step"><span className="tcode">VBO2</span> → agreement <code>90</code> → Extras → <strong>Rebate Payments → Sales Volume</strong>: the invoice is updated — see the table below.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Troubleshooting seen:</strong> the first invoice did not
            update the sales volume because VBOF had been run in test mode. After
            running <span className="tcode">VBOF</span> for agreement <code>90</code>
            with <strong>test run unchecked</strong> and creating a fresh order /
            invoice, the sales volume updated.
          </div>
          <h3>Sales Volume After Each Invoice</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Order</th>
                <th>Quantity</th>
                <th>Cumulative quantity</th>
                <th>Cumulative invoice value</th>
                <th>Accruals (4%)</th>
                <th>Rebate</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>2,500</td><td>2,500</td><td>2 crore 50 lakhs</td><td>10 lakhs</td><td>0 — 20,000 not reached</td></tr>
              <tr><td>2</td><td>5,000</td><td>7,500</td><td>7 crore 50 lakhs</td><td>30 lakhs (10 + 20)</td><td>0 — still below 20,000</td></tr>
              <tr><td>3</td><td>12,500</td><td>20,000</td><td>20 crore</td><td>80 lakhs (30 + 50)</td><td className="amount">2 crores (10%)</td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Result:</strong> the third invoice (12,500 quantity)
            carries 4% = 50 lakhs accruals; the customer has now reached 20,000
            quantity, so the <strong>rebate of 10% = 2 crores</strong> appears in
            the sales volume — but only <strong>80 lakhs</strong> was accrued.
            The customer is eligible for the full 2 crores.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "1 lakh we keep aside, 4%
            on 25 lakhs" and corrects itself to "2 crore 50 lakhs, 10 lakhs";
            the total of 20 crore for 20,000 quantity is derived (7.5 crore for
            7,500 quantity → 1 lakh per unit). The first condition-line text in
            the audio ("pick quantity…") is trimmed here.
          </p>
        </div>

        {/* <!-- Step 9 settlement --> */}
        <div className="card purple">
          <h2><span className="badge">15</span> Rebate Settlement — Partial and Final</h2>
          <div className="callout purple">
            💡 <strong>To settle the rebate to the customer:</strong>
            <span className="tcode">VBO2</span> → change mode → rebate → Enter →
            set <strong>agreement status <code>B</code></strong> (released for
            settlement) → Save. Then go inside again and click <strong>Pay</strong>.
          </div>
          <h3>Partial Settlement</h3>
          <div className="stepper">
            <div className="step">Click <strong>Pay</strong> and enter the partial amount — <strong>up to the accruals value only (80 lakhs); you cannot exceed it</strong>. Demo: <strong>30 lakhs</strong> out of 80 lakhs → Save.</div>
            <div className="step">The system creates a <strong>rebate credit memo request</strong> and gives its number (demo <code>640160</code>) — <span className="tcode">VA02</span> shows net value 30 lakhs, no quantity, and conditions <code>K002</code> (two lines — not an issue).</div>
            <div className="step">Create the invoice (credit memo) with <span className="tcode">VF01</span> — remove any billing block — <code>K002</code> 30 lakhs → Save. The accounting document posts to the <strong>rebate GL</strong> <code>101110</code>.</div>
          </div>
          <h3>Final Settlement</h3>
          <div className="stepper">
            <div className="step">Total rebate 2 crores, 30 lakhs already paid → <strong>balance 1 crore 70 lakhs</strong>.</div>
            <div className="step"><span className="tcode">VBO2</span> → agreement <code>90</code> → Rebate Payments → <strong>Final Settlement using the Payments Screen</strong> → balance <strong>1 crore 70 lakhs</strong> shows → Save.</div>
            <div className="step">Another credit memo request is generated (demo <code>640161</code>) → <span className="tcode">VA02</span> (1 crore 70 lakhs) → <span className="tcode">VF01</span> → create the invoice → Save.</div>
          </div>
        </div>

        {/* <!-- Errors --> */}
        <div className="card red">
          <h2><span className="badge">🛠️</span> Errors Found During Settlement and How They Were Fixed</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Error</th>
                <th>Cause</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>"Error creating rebate credit memos" — <strong>order type <code>R3</code> has not been defined in the sales area</strong></td><td>The credit memo request type used for settlement is not permitted for the sales area</td><td>SPRO → Sales and Distribution → Sales → Sales Documents → Sales Document Header → <strong>Assign Sales Area to Sales Document Types</strong>: <strong>Combine sales organizations</strong> (same sales organization as reference), <strong>combine distribution channels</strong> (same as reference), <strong>combine divisions</strong> (same as reference) → Save each. Then <strong>Assign Sales Order Types Permitted for Sales Areas</strong> → New Entries → sales organization / distribution channel / division with <code>R3</code>, and the final settlement types <code>B1</code>, <code>B2</code>, <code>B3</code>, <code>B4</code> (as heard) → Save</td></tr>
              <tr><td>Second error on settlement (item division)</td><td>Item division is checked for the document types</td><td><span className="tcode">VOV8</span> → <strong>uncheck "Item division"</strong> for <code>R3</code> and <code>B1</code> → Save; then repeat VBO2 → Pay → 30 lakhs → the credit memo request number appears</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the order / settlement document types are
            heard "R3", "R1", "B1", "B2", "B3", "B4"; the standard settlement
            credit memo request types in SAP are normally <code>B1</code> /
            <code>B2</code> / <code>B3</code> / <code>B4</code>-family — they are
            noted here as heard, so verify them in your system.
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
              <tr><td>What is a rebate?</td><td>A special, conditional discount valid over a specific period of time — e.g. 10% if the customer buys 10,000 quantity from 1 January to 31 December</td></tr>
              <tr><td>What is retroactive billing and which T-code?</td><td>Updating the previous billing documents into the current rebate agreement — T-code VBOF; a rebate is retroactive billing</td></tr>
              <tr><td>What are accruals?</td><td>A provisional account that keeps some money aside from each transaction (e.g. 4%) to meet the future requirement of rebate settlement</td></tr>
              <tr><td>What are the prerequisites to process rebates?</td><td>Rebate process active in the sales organization; rebate checked in the customer master (billing tab); "relevant for rebate" checked in the billing type (VOFA)</td></tr>
              <tr><td>What are the three types of rebate?</td><td>Group rebate (group of materials through the volume rebate group), material rebate (specific material) and customer rebate (irrespective of material)</td></tr>
              <tr><td>Which table combinations do the three types use?</td><td>Group: sales organization + customer + volume rebate group; material: sales organization + customer + material; customer: sales organization + customer</td></tr>
              <tr><td>What are the configuration steps for rebates?</td><td>Condition table (number given manually) → access sequence (type 1) → condition type (copy B002, calculation type A) → pricing procedure (requirement 24, subtotal 7, keys ERB / ERU) → agreement type → condition type group → assign group to agreement type → GL accounts and account determination</td></tr>
              <tr><td>Why is the condition table number given manually?</td><td>Rebate tables must be given a number above 500 manually; an internal number as in pricing tables gives an error later</td></tr>
              <tr><td>Why must the access sequence type be 1?</td><td>It makes the access sequence relevant for rebate</td></tr>
              <tr><td>What is the purpose of requirement 24 and subtotal 7?</td><td>Requirement 24 checks that the document is a billing document (so the rebate condition is determined in the invoice); subtotal 7 updates the billing document values into the rebate agreement</td></tr>
              <tr><td>What are the account keys for rebate?</td><td>ERB for rebate and ERU for rebate accruals</td></tr>
              <tr><td>What is the condition type group?</td><td>A mediator between the agreement type and the condition type — assign the condition type and table to the group, then the group to the agreement type</td></tr>
              <tr><td>When is a settlement material required?</td><td>For group rebate and customer rebate agreements; not for material rebate</td></tr>
              <tr><td>Where is the rebate condition determined — order or invoice?</td><td>Directly in the invoice; the order does not show the rebate condition</td></tr>
              <tr><td>How do you check the status of a rebate agreement?</td><td>VBO2 → Extras → Rebate Payments → Sales Volume (invoice value, accruals, rebate)</td></tr>
              <tr><td>How do you settle a rebate?</td><td>VBO2 → agreement status B → Pay; partial payment up to the accruals value; final settlement through the payments screen for the balance; each creates a credit memo request, then the credit memo is created with VF01</td></tr>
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
              <tr><td><span className="tcode">SPRO</span></td><td>Rebate processing configuration (Billing → Rebate Processing), sales organization setting, sales-area / order-type assignments</td></tr>
              <tr><td><span className="tcode">VOFA</span></td><td>Billing type — check "relevant for rebate" and the account determination procedure <code>KOFI00</code></td></tr>
              <tr><td><span className="tcode">FS00</span></td><td>Create the rebate GL (<code>101110</code>) and accruals GL (<code>202220</code>) from a template</td></tr>
              <tr><td><span className="tcode">VBO1</span></td><td>Create a rebate agreement</td></tr>
              <tr><td><span className="tcode">VBOF</span></td><td>Retroactive billing — update previous billing documents into the agreement (uncheck test run)</td></tr>
              <tr><td><span className="tcode">VBO2</span></td><td>Change / display the rebate agreement — rebate sales volume, agreement status B, partial and final settlement</td></tr>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VL01N</span> / <span className="tcode">VF01</span></td><td>Order / delivery with PGI / invoice (and credit memo from the request) — standard codes, the audio only says "create order, delivery, invoice"</td></tr>
              <tr><td><span className="tcode">VA02</span></td><td>View the rebate credit memo request (<code>640160</code>, <code>640161</code>)</td></tr>
              <tr><td><span className="tcode">VOV8</span></td><td>Sales document type — uncheck item division for <code>R3</code> and <code>B1</code></td></tr>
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
              <tr><td>Path</td><td>SPRO → Sales and Distribution → Billing → Rebate Processing → Condition Technique for Rebate Processing; Rebate Agreements; Account Determination for Rebates</td></tr>
              <tr><td>Prerequisites</td><td>Rebate process active (sales organization); rebate checkbox in customer master billing tab; relevant for rebate in the billing type</td></tr>
              <tr><td>Condition table</td><td>Table <code>505</code> — sales organization + customer + material; number given manually above 500; package <code>ZSD0</code></td></tr>
              <tr><td>Access sequence</td><td>Standard <code>B001</code> / <code>B002</code> / <code>B003</code>; ours <code>K002</code>; access sequence type <code>1</code>; sequence <code>10</code>, table <code>505</code>, exclusive</td></tr>
              <tr><td>Condition type</td><td><code>K002</code> copied from <code>B002</code>; access sequence <code>K002</code>; calculation type <code>A</code></td></tr>
              <tr><td>Pricing procedure</td><td>Step <code>300</code>, <code>K002</code>, from <code>10</code> (net value step <code>120</code> in a normal procedure), statistical, requirement <code>24</code>, subtotal <code>7</code> on the From step, account keys <code>ERB</code> / <code>ERU</code></td></tr>
              <tr><td>Agreement type</td><td>Standard <code>0001</code> group, <code>0002</code> material, <code>0003</code> customer; ours <code>K222</code> (copy of <code>0002</code>)</td></tr>
              <tr><td>Condition type group</td><td><code>KGRP</code> ← condition type <code>K002</code> + table <code>505</code>; assigned to agreement type <code>K222</code></td></tr>
              <tr><td>GL accounts</td><td>Rebate <code>101110</code>; accruals <code>202220</code> (accruals in both account and provision account); template <code>800000</code>; procedure <code>KOFI00</code>, table <code>005</code>, keys <code>ERB</code> / <code>ERU</code></td></tr>
              <tr><td>Agreement</td><td>Type <code>K222</code>; customer <code>100566</code>; material <code>1500</code>; rebate 10%, accruals 4%; scale 20,000; agreement number <code>90</code></td></tr>
              <tr><td>Sales volume check</td><td>2,500 → 10 lakhs accruals; +5,000 → 30 lakhs; +12,500 → 80 lakhs accruals, rebate 2 crores</td></tr>
              <tr><td>Settlement</td><td>Agreement status <code>B</code>; partial 30 lakhs (max 80 lakhs accruals), credit memo request <code>640160</code>; final settlement balance 1 crore 70 lakhs, request <code>640161</code></td></tr>
              <tr><td>Settlement errors</td><td>Order type <code>R3</code> not defined in sales area → combine sales organizations / distribution channels / divisions and assign order types; VOV8 → uncheck item division for <code>R3</code> and <code>B1</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            A <strong>rebate</strong> is a special, conditional discount valid
            over a specific period and is processed through <strong>retroactive
              billing</strong> (<span className="tcode">VBOF</span>) — updating
            previous billing documents into the current agreement —
            supported by <strong>accruals</strong>, a provisional amount (e.g.
            4%) kept aside from each transaction for the future settlement. Three
            prerequisites are needed: rebate process active in the sales
            organization, the rebate checkbox in the customer master and
            "relevant for rebate" in the billing type. There are three types —
            group (volume rebate group), material and customer rebate. For the
            material rebate the condition technique uses table <code>505</code>
            (number given manually), access sequence <code>K002</code> of type 1,
            condition type <code>K002</code> copied from <code>B002</code> with
            calculation type A, and a pricing procedure step <code>300</code>
            that is statistical with requirement 24, subtotal 7 and account keys
            <code>ERB</code> / <code>ERU</code>. The agreement type
            <code>K222</code> (copy of <code>0002</code>) is linked to the
            condition type through the condition type group <code>KGRP</code>.
            GL accounts for rebate and accruals are created with
            <span className="tcode">FS00</span> and assigned through account
            determination (<code>KOFI00</code>, table 005). The agreement is
            created with <span className="tcode">VBO1</span> (customer, material,
            10% rebate, 4% accruals, scale 20,000) and updated with
            <span className="tcode">VBOF</span> (test run unchecked). The rebate is
            determined in the invoice — three invoices of 2,500, 5,000 and
            12,500 quantity gave accruals of 80 lakhs and, once 20,000 quantity
            was reached, a rebate of 2 crores shown in
            <span className="tcode">VBO2</span>. After setting agreement status
            <code>B</code>, a partial settlement of 30 lakhs (limited to the
            accruals) and a final settlement of the 1 crore 70 lakhs balance
            each created a credit memo request and a credit memo
            (<span className="tcode">VF01</span>); two configuration errors
            (order type not defined for the sales area, and item division in
            <span className="tcode">VOV8</span>) were fixed on the way.
          </p>
        </div>

        {/* <!-- Best Practice --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways</h2>
          <ul>
            <li><strong>Rebate = conditional discount over a period = retroactive billing</strong>; accruals keep money aside for settlement</li>
            <li><strong>Three prerequisites:</strong> sales organization, customer master, billing type</li>
            <li><strong>Table number manually above 500; access sequence type 1</strong> — otherwise errors</li>
            <li><strong>Requirement 24 + subtotal 7</strong> make the rebate an invoice-level, agreement-updating condition</li>
            <li><strong>Condition type group links the agreement type and the condition type</strong></li>
            <li><strong>Always run VBOF with test run unchecked</strong> after creating the agreement</li>
            <li><strong>Partial settlement cannot exceed accruals; final settlement pays the balance</strong> — both through credit memo requests</li>
          </ul>
        </div>
      </div>
      <p className="footer-note">
        Rebates Notes — Concept, Configuration &amp; Settlement 🎓
      </p>
    </div>
  );
};

export default Extraclass4;
