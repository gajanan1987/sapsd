const Hana8 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-gold">
        <h1>
          💰 Lecture HANA 8 — Rebate Configuration &amp; the Accruals
          Concept
        </h1>
        <p>
          SAP SD on S/4HANA | Building the full Rebate Processing
          configuration — condition tables, access sequence, condition
          type, pricing procedure link, agreement types, condition type
          groups, account determination — then maintaining a Rebate
          Agreement and understanding Accruals through a worked
          multi-customer example
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Last class introduced <strong>Rebate Management</strong> — a
            special, conditional discount valid over a specific period —
            along with its three prerequisites and the three rebate types
            (Group, Material, Customer), each tied to an Agreement Type,
            Condition Type Group, and Condition Type (BO01/BO02/BO03).
            Today builds the <strong>actual configuration</strong> for
            Material Rebate end-to-end, then explains the
            <strong>Accruals</strong> concept with a detailed worked
            example.
          </div>
        </div>

        {/* <!-- Section 1: Condition Tables for Rebate --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Condition Technique for Rebate Processing — Step 1: Condition Tables</h2>
          <p>
            Path: <strong>SPRO → Sales and Distribution → Billing → Rebate
              Processing → Condition Technique for Rebate Processing →
              Maintain Condition Tables for Rebate</strong>.
          </p>
          <div className="callout teal">
            💡 Unlike pricing/output tables, rebate condition tables must
            be given a <strong>manual table number</strong> (via F4 to see
            the free standard range). Sales Organization appears by
            default on every rebate table; what you add alongside it
            depends on the rebate type.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Rebate Type</th>
                <th>Table Fields</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Material Rebate</td><td>Sales Organization + Customer + Material</td></tr>
              <tr><td>Group Rebate</td><td>Sales Organization + Customer + Volume Rebate Group</td></tr>
              <tr><td>Customer Rebate</td><td>Sales Organization + Customer</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            🔗 <strong>Why Customer is always included:</strong> rebates are
            always announced to a <strong>customer</strong>, never
            anonymously — so Customer is common across all three table
            types, alongside whichever product-level field (Material,
            Volume Rebate Group, or nothing) the rebate type needs.
          </div>
          <p className="note-text">
            📌 Practice table created for Material Rebate: mention the
            table number manually as <strong>501</strong>, Generate ("Do
            you want to generate?" → Yes), Package <strong>Z001</strong> →
            Save.
          </p>
        </div>

        {/* <!-- Section 2: Access Sequence --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Step 2 — Maintain Access Sequence</h2>
          <div className="callout red">
            ⚠️ <strong>Easy to miss:</strong> when creating an access
            sequence for rebates, you must set
            <strong>Access Category = 1</strong> (specifically for
            rebates) on the access sequence header — this is the one step
            that is different from the output/pricing access sequences
            built in earlier classes.
          </div>
          <div className="callout blue">
            📌 <strong>Transcription correction:</strong> the standard
            rebate access sequences correspond to the standard condition
            types — <strong>BO01</strong> (Group Rebate),
            <strong>BO02</strong> (Material Rebate), and
            <strong>BO03</strong> (Customer Rebate).
          </div>
          <div className="stepper">
            <div className="step">Go to <strong>Maintain Access Sequence</strong> → New Entries → Access Sequence <strong>YO02</strong> ("Material Rebate") → set <strong>Access Category = 1</strong>.</div>
            <div className="step">Select the access sequence → double-click <strong>Accesses</strong> → New Entries: Sequence <strong>10</strong>, Table <strong>501</strong>, check <strong>Exclusive</strong>.</div>
            <div className="step">Select the access → double-click <strong>Fields</strong> (confirm any warning message with Enter) → Save.</div>
          </div>
        </div>

        {/* <!-- Section 3: Condition Type --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Step 3 — Define Condition Type</h2>
          <div className="stepper">
            <div className="step">Copy the standard <strong>BO02</strong> (Material Rebate) → mention your own condition type <strong>YO02</strong>.</div>
            <div className="step">Assign Access Sequence <strong>YO02</strong>.</div>
            <div className="step">Mention Calculation Type = <strong>Percentage</strong> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 4: Pricing Procedure link --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Step 4 — Link Rebate into the Pricing Procedure</h2>
          <div className="callout red">
            💡 Two new steps are added to the practice pricing procedure
            (built in an earlier session) so rebate values can be
            calculated and tracked.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Condition Type</th>
                <th>Key Settings</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>20</td>
                <td>Net Value (existing subtotal step)</td>
                <td>Check <strong>Statistics</strong>; <strong>Subtotal = 7</strong> (the subtotal reserved for feeding rebate processing)</td>
              </tr>
              <tr>
                <td>30</td>
                <td>YO02 (Material Rebate)</td>
                <td>Check <strong>Statistics</strong>; <strong>Requirement 24</strong>; Account Keys <strong>ERB</strong> (rebate / sales deduction) and <strong>ERU</strong> (accruals)</td>
              </tr>
            </tbody>
          </table>
          <div className="callout gold">
            🔑 <strong>Why Requirement 24 matters:</strong> Requirement 24
            checks that the document is a <strong>Billing document</strong>
            — this is exactly why
            <strong>rebate condition types never appear in the Sales
              Order</strong>, only directly in the Billing document (the
            invoice), since the sales order isn't a billing document and
            fails this requirement check.
          </div>
        </div>

        {/* <!-- Section 5: Rebate Agreements - Agreement Type --> */}
        <div className="card green">
          <h2><span className="badge">5</span> Rebate Agreements — Step 1: Define Agreement Type</h2>
          <div className="stepper">
            <div className="step">Path: <strong>SPRO → Sales and Distribution → Billing → Rebate Processing → Rebate Agreements → Define Agreement Types</strong>.</div>
            <div className="step">Copy the standard <strong>0002</strong> (Material Rebate) → mention your own <strong>Y002</strong> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 6: Rebate Agreements - Condition Type Group --> */}
        <div className="card gold">
          <h2><span className="badge">6</span> Rebate Agreements — Step 2: Define Condition Type Groups</h2>
          <div className="stepper">
            <div className="step">Standard Condition Type Group for Material Rebate is <strong>K002</strong>; create your own: New Entries → <strong>Y002</strong>, description "Material Rebate" → Save.</div>
          </div>
        </div>

        {/* <!-- Section 7: Rebate Agreements - Assign tables --> */}
        <div className="card indigo">
          <h2><span className="badge">7</span> Rebate Agreements — Step 3: Assign Condition Type/Tables to the Condition Type Group</h2>
          <div className="stepper">
            <div className="step">Go to <strong>Assign Condition Type Tables to the Condition Type Groups</strong> → New Entries.</div>
            <div className="step">Condition Type Group <strong>Y002</strong>, Condition Type <strong>YO02</strong> (select via F4), Table <strong>501</strong> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 8: Rebate Agreements - Assign to Agreement Type --> */}
        <div className="card brown">
          <h2><span className="badge">8</span> Rebate Agreements — Step 4: Assign Condition Type Group to Agreement Type</h2>
          <div className="stepper">
            <div className="step">Go to <strong>Assign Condition Type Groups to the Agreement Types</strong>.</div>
            <div className="step">Agreement Type <strong>Y002</strong>, Condition Type Group <strong>Y002</strong> → Save.</div>
          </div>
          <div className="callout blue">
            🔗 <strong>The common thread:</strong> in Step 3, you link the
            Condition Type Group to the Condition Type/Table; in Step 4,
            you link the same Condition Type Group to the Agreement Type.
            The Condition Type Group sitting in both steps is exactly why
            it is "the link between Agreement Type and Condition Type," as
            established last class.
          </div>
        </div>

        {/* <!-- Section 9: Account Determination --> */}
        <div className="card cyan">
          <h2><span className="badge">9</span> Account Determination for Rebates</h2>
          <div className="callout cyan">
            💡 Two account keys drive rebate postings: <strong>ERB</strong>
            (the actual rebate / sales deduction account) and
            <strong>ERU</strong> (the accruals / provision account).
          </div>
          <div className="stepper">
            <div className="step">Open the account-determination table (application <strong>V</strong>, condition type <strong>KOFI</strong>) → New Entries.</div>
            <div className="step">Application <strong>V</strong>, Condition Type <strong>KOFI</strong>, Chart of Accounts, Sales Organization <strong>Y100</strong>, Account Key <strong>ERB</strong> → mention the rebate G/L account.</div>
            <div className="step">Repeat for Account Key <strong>ERU</strong> (accruals) → mention the accruals/provision G/L account.</div>
            <div className="step">Save.</div>
          </div>
          <p className="note-text">
            📌 The exact G/L account numbers used in class were read out
            quickly and the audio is not fully clear — maintain your own
            G/L accounts for ERB and ERU (an existing revenue-type account
            and a dedicated accruals/provision account) and record them in
            your Excel sheet for reference.
          </p>
        </div>

        {/* <!-- Section 10: Maintain Rebate Agreement --> */}
        <div className="card pink">
          <h2><span className="badge">10</span> Maintain Rebate Agreement — T-Code VBO1</h2>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">VBO1</span> → Agreement Type <strong>Y002</strong> → Enter.</div>
            <div className="step">Mention Sales Organization <strong>Y100</strong>, Distribution Channel <strong>Y1</strong>, Division <strong>Y1</strong> → click <strong>Copy</strong>.</div>
            <div className="step">Mention the <strong>Rebate Recipient</strong> — your practice customer number (e.g., 300305).</div>
            <div className="step">Go to <strong>Conditions</strong> → mention Sales Organization, Customer, Material → mention the <strong>Rebate Rate (e.g., 10%)</strong> and the <strong>Accrual Rate (e.g., 4%)</strong>.</div>
            <div className="step">Go to <strong>Scales</strong> → mention the Validity Period (<strong>1-Jan to 31-Dec</strong>, a one-year period) and the <strong>Quantity</strong> the customer must purchase to qualify (example used 10,000; a smaller figure is fine for practice) → Save.</div>
            <div className="step">The system generates an <strong>Agreement Number</strong> (example: in the 90-series, e.g. 90xxx).</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Known open issue:</strong> while maintaining the
            condition records on the agreement in class, the system hit
            the <strong>same unresolved database error</strong> seen
            earlier when maintaining pricing condition records — so the
            agreement's condition records could not be completed live.
            This is to be resolved and demonstrated the following class;
            the configuration itself (Steps 1–9 above) is complete
            regardless.
          </div>
        </div>

        {/* <!-- Section 11: SE38 program step --> */}
        <div className="card indigo">
          <h2><span className="badge">11</span> Critical Step — Run Program SDBONT06 (T-code SE38)</h2>
          <div className="callout indigo">
            📌 <strong>Transcription correction:</strong> the transaction
            referenced as "SITA-T8" / "SA38" in the audio is
            <strong>SE38</strong> (the ABAP Editor / program execution
            transaction).
          </div>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">SE38</span> → Program <strong>SDBONT06</strong> → Execute.</div>
            <div className="step">Mention the <strong>Rebate Agreement Number</strong> just created (the rebate recipient's agreement).</div>
            <div className="step">Leave <strong>Test</strong> <strong>unchecked</strong> (unchecked by default) → Execute.</div>
            <div className="step">Only after this step, create Order → Delivery → Invoice for that customer — the invoice will then show condition type <strong>YO02</strong> with the accrual percentage (e.g., 4%) applied.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Never skip SE38/SDBONT06</strong> after creating a
            rebate agreement — in real-time projects, running this program
            is supported by the ABAP/SD technical team, but functionally it
            is this step that makes new billing documents pick up the
            rebate condition type correctly.
          </div>
          <p className="note-text">
            📌 <strong>Rebate agreements are always customer-specific</strong>
            — there is no such thing as a single rebate agreement covering
            a group of customers; each customer who needs to participate in
            a rebate must have their own agreement maintained.
          </p>
        </div>

        {/* <!-- Section 12: Accruals concept --> */}
        <div className="card teal">
          <h2><span className="badge">12</span> The Accruals Concept</h2>
          <div className="callout teal">
            💡 <strong>Accrual</strong> is a <strong>provisional (internal)
              account</strong> that sets aside a percentage of money from
            every transaction, to meet the future requirement of
            settling rebates to customers.
          </div>
          <div className="callout blue">
            📊 <strong>How it works:</strong> from the date a rebate is
            announced, every time a customer makes a payment, a percentage
            of that payment (the accrual rate — lower than the rebate rate
            itself) is transferred into a separate, internal provision
            account. This builds up a fund so that, at year-end
            settlement, the company has liquid funds on hand to actually
            pay out the rebates — rather than discovering at settlement
            time that it has promised discounts it cannot immediately
            cover.
          </div>
          <div className="callout gold">
            🔑 <strong>Key rule:</strong> the accrual percentage is always
            <strong>lower than the rebate percentage</strong> — it is an
            internal reserve, not the actual payout amount. In real
            projects, the accrual rate is set close to the expected rebate
            rate based on past experience, to minimize the gap between
            what's provisioned and what's actually owed at settlement.
          </div>
        </div>

        {/* <!-- Section 13: Worked example --> */}
        <div className="card orange">
          <h2>
            <span className="badge">13</span> Worked Example — Rebate vs.
            Accrual Across Five Customers
          </h2>
          <div className="callout orange">
            📊 <strong>Condition:</strong> customer must purchase
            <strong>100 units</strong> of the material to be eligible for
            the rebate. Unit price = ₹3,000. Rebate rate = 10%. Accrual
            rate = 6%.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Quantity Purchased</th>
                <th>Invoice Value</th>
                <th>Accrual (6%)</th>
                <th>Eligible for Rebate?</th>
                <th>Rebate Payable (10%)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1001</td><td>100</td><td>₹3,00,000</td><td>₹18,000</td><td>Yes (met 100-unit condition)</td><td>₹30,000</td></tr>
              <tr><td>1002</td><td>90</td><td>₹2,70,000</td><td>₹16,200</td><td>No (below 100 units)</td><td>₹0</td></tr>
              <tr><td>1003</td><td>80</td><td>₹2,40,000</td><td>₹14,400</td><td>No (below 100 units)</td><td>₹0</td></tr>
              <tr><td>1004</td><td>100</td><td>₹3,00,000</td><td>₹18,000</td><td>Yes (met 100-unit condition)</td><td>₹30,000</td></tr>
              <tr><td>1005</td><td>90</td><td>₹2,70,000</td><td>₹16,200</td><td>No (below 100 units)</td><td>₹0</td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Totals:</strong> only customers 1001 and 1004 met
            the 100-unit purchase condition, so only they are eligible —
            <strong>total rebate payable = ₹60,000</strong> (₹30,000 ×
            2). <strong>Total accruals collected across all five
              customers = ₹82,800</strong> — more than the ₹60,000 actually
            owed, so the <strong>excess accrual (₹22,800) is reversed</strong>
            once settlement is done, rather than paid out.
          </div>
          <p className="note-text">
            📌 Had the rebate and accrual percentages been set closer
            together (e.g., a 4% accrual rate based on real historical
            experience), the total accrued amount would land much closer
            to the actual rebate payable — minimizing both shortfall and
            excess. This is why, in real projects, the accrual percentage
            is set using past settlement experience rather than an
            arbitrary round number.
          </p>
          <div className="callout red">
            ⚠️ <strong>Rebate is not paid immediately at settlement
              time</strong> — companies typically wait a few months (the
            class mentioned settling around <strong>March</strong> rather
            than January) before finalizing rebate settlement, specifically
            to allow time for any <strong>customer returns</strong> to be
            processed. A return reduces the customer's net purchase
            quantity, which can make them fall below the eligibility
            threshold, and the system automatically adjusts the rebate
            accordingly once a return is posted and cleared.
          </div>
        </div>

        {/* <!-- Section 14: Q&A --> */}
        <div className="card purple">
          <h2><span className="badge">💬</span> Class Q&amp;A</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Can a group of customers share one rebate agreement?</td>
                <td>No — a rebate agreement is always maintained per individual customer, never for a group of customers at once</td>
              </tr>
              <tr>
                <td>What happens to accrued money if a customer never meets the rebate condition?</td>
                <td>The accrual remains an internal provision; since it was never promised to the customer, it is reversed/retained internally rather than paid out</td>
              </tr>
              <tr>
                <td>Can other customers' accrual amounts be used to settle a different customer's rebate payout?</td>
                <td>Yes — accruals are tracked customer-wise, but the actual settlement draws from the pooled accrual account amount in total, not strictly ring-fenced per customer</td>
              </tr>
              <tr>
                <td>Who runs the SE38 / SDBONT06 program in a real project?</td>
                <td>Typically the ABAP or SD technical team, not the functional consultant directly, though the functional consultant must know the step exists and when it is required</td>
              </tr>
              <tr>
                <td>Does a customer return after rebate settlement affect anything?</td>
                <td>Returns are handled before final settlement specifically to avoid this — settlement is deliberately delayed (e.g., to March) to give time for returns to be processed, since a return can make a customer newly ineligible or change the rebate amount</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 15: Coming up --> */}
        <div className="card green">
          <h2><span className="badge">🔜</span> Coming Up Next</h2>
          <div className="callout green">
            💡 Next class: resolve the outstanding condition-record error,
            demonstrate the <strong>complete Rebate process</strong> live
            in the system (agreement → order → delivery → invoice →
            settlement), and then begin the actual
            <strong>BP (Business Partner) Configurations</strong>.
          </div>
        </div>

        {/* <!-- Extra: Interview Questions --> */}
        <div className="card gold">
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
              <tr><td>What fields typically make up a Material Rebate, Group Rebate, and Customer Rebate condition table?</td><td>Material Rebate: Sales Org + Customer + Material; Group Rebate: Sales Org + Customer + Volume Rebate Group; Customer Rebate: Sales Org + Customer</td></tr>
              <tr><td>What critical setting must be made on a rebate access sequence that isn't needed for pricing/output access sequences?</td><td>Access Category = 1 (specifically marks the access sequence as being for rebate processing)</td></tr>
              <tr><td>What two new steps are added to the pricing procedure for rebates, and what do they configure?</td><td>The existing Net Value step gets Statistics checked and Subtotal 7; a new step for the rebate condition type (e.g., YO02) gets Statistics checked, Requirement 24, and Account Keys ERB and ERU</td></tr>
              <tr><td>Why do rebate condition types never appear in the Sales Order?</td><td>Because Requirement 24 on the rebate condition type checks that the document is a Billing document — the sales order fails this check, so rebate conditions only surface in the invoice</td></tr>
              <tr><td>What is the Condition Type Group, and where is it used twice in rebate agreement configuration?</td><td>It is the link between the Agreement Type and the Condition Type; it is used both in "Assign Condition Type Tables to Condition Type Groups" and in "Assign Condition Type Groups to Agreement Types"</td></tr>
              <tr><td>What are account keys ERB and ERU used for?</td><td>ERB posts the actual rebate (sales deduction) account; ERU posts the accruals (provision) account</td></tr>
              <tr><td>What T-code creates a Rebate Agreement?</td><td>VBO1</td></tr>
              <tr><td>What program must be run after creating a rebate agreement, and why?</td><td>Program SDBONT06 via SE38 — it updates relevant billing documents/processing so that subsequent invoices correctly pick up the new rebate condition type and agreement</td></tr>
              <tr><td>What is an Accrual, and why is its rate always lower than the rebate rate?</td><td>A provisional/internal account that sets aside a percentage of every transaction's value to fund future rebate settlement; its rate is set lower (and ideally close to the real eventual rebate rate, based on experience) so the reserved fund approximates — without wildly exceeding — the eventual payout</td></tr>
              <tr><td>In the worked example, why did only 2 of 5 customers receive a rebate?</td><td>Because the rebate agreement's condition required purchasing at least 100 units — only customers who met or exceeded that quantity threshold qualified, regardless of their accrual amount</td></tr>
              <tr><td>Why do companies often delay rebate settlement (e.g., to March rather than January)?</td><td>To allow time for customer returns to be processed first, since a return can reduce the customer's net eligible purchase quantity and change or eliminate their rebate</td></tr>
              <tr><td>Can rebate configuration or rebate data be migrated from ECC to S/4HANA?</td><td>No — rebate cannot be moved to S/4HANA; Settlement Management in S/4HANA is a different concept and must be configured fresh there</td></tr>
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
              <tr><td><span className="tcode">VBO1</span></td><td>Create/Maintain a Rebate Agreement</td></tr>
              <tr><td><span className="tcode">SE38</span></td><td>Execute ABAP program SDBONT06 to update billing documents for a new rebate agreement</td></tr>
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
              <tr><td>Rebate condition table (Material Rebate)</td><td>Table 501 — Sales Org + Customer + Material, Package Z001</td></tr>
              <tr><td>Rebate access sequence</td><td>YO02, Access Category = 1, Sequence 10 / Table 501 / Exclusive</td></tr>
              <tr><td>Rebate condition type</td><td>YO02 (copy of standard BO02), Calculation Type = Percentage</td></tr>
              <tr><td>Pricing procedure — rebate link</td><td>Step 20 Net Value: Statistics checked, Subtotal 7; Step 30 YO02: Statistics checked, Requirement 24, Account Keys ERB/ERU</td></tr>
              <tr><td>Rebate agreement type</td><td>Y002 (copy of standard 0002, Material Rebate)</td></tr>
              <tr><td>Rebate condition type group</td><td>Y002 (standard: K002)</td></tr>
              <tr><td>Account determination</td><td>Application V, Condition Type KOFI, Sales Org Y100, Account Keys ERB (rebate) and ERU (accruals)</td></tr>
              <tr><td>Rebate agreement example values</td><td>Rebate rate 10%, Accrual rate 4–6%, Validity 1-Jan to 31-Dec, quantity threshold per practice (e.g., 10,000 in the real-world illustration, smaller for practice)</td></tr>
              <tr><td>Worked-example eligibility threshold</td><td>100 units purchased; unit price ₹3,000; rebate 10%; accrual 6%</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture completed the <strong>Rebate Processing
              configuration</strong> for Material Rebate end-to-end: a
            condition table (501: Sales Org + Customer + Material), an
            access sequence (YO02, with the rebate-specific Access
            Category = 1), a condition type (YO02, copied from standard
            BO02), and two new pricing-procedure steps linking Net Value
            (Subtotal 7) and the rebate condition type (Requirement 24,
            Account Keys ERB/ERU) — explaining along the way why rebate
            conditions only ever surface in the billing document. It then
            configured the Rebate Agreements side: Agreement Type Y002,
            Condition Type Group Y002 (the pivot linking agreement type and
            condition type), and Account Determination for the ERB (rebate)
            and ERU (accrual) account keys. A Rebate Agreement was begun
            via <strong>VBO1</strong> (blocked mid-way by a known,
            to-be-resolved system error), with the critical reminder to
            always run program <strong>SDBONT06</strong> via SE38 after
            creating an agreement. The lecture closed with a thorough
            explanation of <strong>Accruals</strong> — the internal,
            provisional account that reserves a (lower-than-rebate)
            percentage from every transaction to fund future rebate
            settlement — illustrated with a five-customer worked example
            showing exactly how eligibility, rebate payout, and accrual
            totals interact, and why settlement is deliberately delayed to
            account for customer returns.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li>
              <strong>Access Category = 1 is the one rebate-specific
                setting</strong> that's easy to forget when building a rebate
              access sequence — everything else mirrors pricing/output
              configuration
            </li>
            <li>
              <strong>Requirement 24 is why rebates live only in
                billing</strong> — a clean, interview-ready fact
            </li>
            <li>
              <strong>Condition Type Group is the agreement-type-to-
                condition-type pivot</strong> — appears in two separate
              assignment steps for exactly that reason
            </li>
            <li>
              <strong>Never forget SDBONT06 after VBO1</strong> — skipping
              it means new invoices will not reflect the agreement
            </li>
            <li>
              <strong>Accrual rate &lt; Rebate rate, always</strong> — and
              the gap between accrued funds and actual payout is what gets
              reversed or carried forward at settlement
            </li>
            <li>
              <strong>Settlement waits for returns</strong> — a real-world
              process detail as important as the configuration itself
            </li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> resolve the condition-record
            error, walk through the complete live Rebate process, then
            begin the actual BP (Business Partner) Configurations.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 8 Notes — Rebate Configuration &amp; the Accruals
        Concept 🎓
      </p>
    </div>
  );
};

export default Hana8;
