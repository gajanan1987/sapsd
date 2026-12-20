const Hana6 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-brown">
        <h1>
          💳 Lecture HANA 6 — Configuring Credit Management Practice Data
        </h1>
        <p>
          SAP SD on S/4HANA | Building the full credit management
          configuration from scratch (Credit Control Area → Risk Categories
          → Credit Groups → Automatic Credit Control → FD32), fixing every
          first-time-config error along the way, and proving the setup
          works end-to-end from Enquiry through Invoice
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 With the practice enterprise structure, customers, material,
            CMIR and pricing already built in earlier practice sessions,
            this class completes the remaining practice data:
            <strong>Credit Management configuration</strong>. This data
            matters for the migration project because
            <strong>Credit Management plays an important role once
              customers are migrated to Business Partner (BP)</strong> —
            after this, the course moves on to the actual BP configurations
            next week.
          </div>
        </div>

        {/* <!-- Section 1: Define Credit Control Area --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Step 1 — Define Credit Control Area</h2>
          <div className="callout teal">
            💡 A <strong>Credit Control Area</strong> is the organizational
            unit that specifies a group of people responsible for credit
            activities — in plain terms, the company's
            <strong>credit department</strong>, the team that manages
            credit activities for the business.
          </div>
          <p>
            Path: <strong>SPRO → Enterprise Structure → Definition →
              Financial Accounting → Define Credit Control Area</strong>.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Credit Control Area</td><td>Y100</td></tr>
              <tr><td>Currency</td><td>INR</td></tr>
              <tr><td>Update Group</td><td>00012 (as maintained — refer the standard 000012 entry if unsure)</td></tr>
              <tr><td>Fiscal Year Variant</td><td>V3</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 If you did not cover Credit Management in an earlier batch,
            just follow these steps directly in the practice system — refer
            to credit control area <strong>Y100</strong> in this practice
            system for the currency and update group values if unsure.
          </p>
        </div>

        {/* <!-- Section 2: Assign Company Code --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Step 2 — Assign Company Code to Credit Control Area</h2>
          <p>
            Path: <strong>SPRO → Enterprise Structure → Assignment →
              Financial Accounting → Assign Company Code to Credit Control
              Area</strong>.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Company Code</th>
                <th>Credit Control Area</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Y100</td><td>Y100</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 3: Define Risk Categories --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Step 3 — Define Risk Categories</h2>
          <p>
            Path: <strong>SPRO → Financial Accounting (New) → Accounts
              Receivable and Accounts Payable → Credit Management → Credit
              Control Account → Define Risk Categories</strong>.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Risk Category</th>
                <th>Credit Control Area</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Y01</td><td>Y100</td><td>High Risk</td></tr>
              <tr><td>Y02</td><td>Y100</td><td>Medium Risk</td></tr>
              <tr><td>Y03</td><td>Y100</td><td>Low Risk</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 4: High risk category for new customers --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Step 4 — High-Risk Category for New Customers</h2>
          <div className="callout red">
            💡 Go back to the Credit Control Area definition (
            <strong>SPRO → Enterprise Structure → Definition → Financial
              Accounting → Define Credit Control Area</strong>) and mention
            the <strong>risk category for new customers</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Credit Control Area</th>
                <th>Risk Category for New Customers</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Y100</td><td>Y01 (High Risk) — a conservative credit limit for any brand-new customer</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 5: Define Credit Groups --> */}
        <div className="card gold">
          <h2><span className="badge">5</span> Step 5 — Define Credit Groups</h2>
          <p>
            Path: <strong>SPRO → Sales and Distribution → Basic Functions →
              Credit Management/Risk Management → Credit Management/Risk
              Management → Define Credit Groups</strong>.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Credit Group</th>
                <th>Used For</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Y1</td><td>Block at Order (Sales Order credit check)</td></tr>
              <tr><td>Y2</td><td>Block at Delivery</td></tr>
              <tr><td>Y3</td><td>Block at PGI (Post Goods Issue)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 6: Create own doc types --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> Step 6 — Create Your Own Order, Delivery &amp; Billing Types</h2>
          <div className="callout indigo">
            💡 A shared practice server means everyone needs their
            <strong>own document types</strong> — you cannot all assign
            credit groups to the same standard order type, since that
            would affect every other student's testing too.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Document</th>
                <th>T-Code</th>
                <th>Copied From</th>
                <th>Your Own Code</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Sales Document Type</td><td>VOV8</td><td>OR (Standard Order)</td><td>YYOR</td></tr>
              <tr><td>Delivery Type</td><td>OVLK</td><td>LF (Standard Delivery)</td><td>YYLF</td></tr>
              <tr><td>Billing Type</td><td>VOFA</td><td>F2 (Standard Invoice)</td><td>YYF2</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 For each copy, when prompted <em>"Is this entry also
              relevant for copy control?"</em>, click <strong>Yes</strong> —
            this copies the standard copy-control routines along with the
            document type. After creating all three, go to
            <span className="tcode">VOV8</span> on sales document type
            <strong>YYOR</strong> and mention Delivery Type
            <strong>YYLF</strong> and Billing Type <strong>YYF2</strong>, so
            the whole chain (Order → Delivery → Invoice) uses only your own
            document types.
          </p>
        </div>

        {/* <!-- Section 7: Assign Sales/Delivery documents to credit groups --> */}
        <div className="card green">
          <h2><span className="badge">7</span> Step 7 — Assign Sales Documents and Delivery Documents</h2>
          <div className="callout green">
            💡 Path: <strong>Define Credit Groups</strong> node's sibling
            activity — <strong>Assign Sales Documents and Delivery
              Documents</strong> — has two sub-steps.
          </div>
          <h3>7a. Credit Limit Check for Order Types</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Sales Document Type</td><td>YYOR</td></tr>
              <tr><td>Check Credit</td><td>D — Automatic Credit Check</td></tr>
              <tr><td>Credit Group</td><td>Y1 (Block at Order)</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            📌 <strong>Check Credit field values:</strong> <code>A</code>,
            <code>B</code>, or <code>C</code> are used for a
            <strong>simple credit check</strong>; <code>D</code> means
            <strong>automatic credit check</strong> (the type used
            throughout this configuration).
          </div>
          <h3>7b. Credit Limit Check for Delivery Types</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Delivery Type</td><td>YYLF</td></tr>
              <tr><td>Delivery Credit Group</td><td>Y2 (Block at Delivery)</td></tr>
              <tr><td>Goods Issue (PGI) Credit Group</td><td>Y3 (Block at PGI)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 8: Automatic credit control --> */}
        <div className="card brown">
          <h2><span className="badge">8</span> Step 8 — Define Automatic Credit Control</h2>
          <div className="callout brown">
            💡 This is where the <strong>Credit Control Area, Risk
              Category and Credit Group</strong> combinations actually drive
            behavior. Three combinations are maintained, one per risk
            level.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Credit Control Area</th>
                <th>Risk Category</th>
                <th>Credit Group</th>
                <th>Description</th>
                <th>Key Settings</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Y100</td>
                <td>Y01</td>
                <td>Y1</td>
                <td>High Risk — Block at Order</td>
                <td>Check: Dynamic; Reaction: C; Status/Block: checked; Horizon: 2 months; Reaction on exceeding: Warning message showing the exceeded amount</td>
              </tr>
              <tr>
                <td>Y100</td>
                <td>Y02</td>
                <td>Y2</td>
                <td>Medium Risk — Block at Delivery</td>
                <td>Same pattern, copied and adjusted</td>
              </tr>
              <tr>
                <td>Y100</td>
                <td>Y03</td>
                <td>Y3</td>
                <td>Low Risk — Block at PGI</td>
                <td>Same pattern, copied and adjusted</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Reaction C</strong> with the status/block checkbox
            set means the order is put on credit block when the limit is
            exceeded, rather than merely warned. The
            <strong>Horizon</strong> field (maintained here as roughly 2
            months) controls how far into the future open sales
            values/deliveries are included in the dynamic credit check.
          </p>
        </div>

        {/* <!-- Section 9: Pricing procedure Subtotal --> */}
        <div className="card cyan">
          <h2><span className="badge">9</span> Step 9 — Pricing Procedure: Subtotal "A" (Link to Credit Management)</h2>
          <div className="callout cyan">
            💡 In your pricing procedure, go to the
            <strong>net value step</strong> (the step after all discounts
            and before tax) and mention <strong>Subtotal = A</strong>.
          </div>
          <div className="callout gold">
            🔗 <strong>Why this matters:</strong> Subtotal A is the
            <strong>link between Pricing and Credit Management</strong> —
            it tells the system which value from the pricing procedure
            should be posted to Credit Management as the order's net value.
            When a sales order is created, this net value is what updates
            the customer's credit exposure, visible later in
            <span className="tcode">FD32</span>.
          </div>
        </div>

        {/* <!-- Section 10: Maintain Credit Limits FD32 --> */}
        <div className="card pink">
          <h2><span className="badge">10</span> Step 10 — Maintain Credit Limits</h2>
          <div className="callout pink">
            📌 <strong>Transcription correction:</strong> the T-code for
            maintaining and displaying customer credit limits is
            <strong>FD32</strong> (the transcript alternates between
            "FD32" and "FB32" — FD32 is correct).
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Risk Category</th>
                <th>Credit Limit</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>300300</td><td>Y01 (High Risk)</td><td>₹15,00,000</td></tr>
              <tr><td>300301</td><td>Y02 (Medium Risk)</td><td>₹20,00,000</td></tr>
              <tr><td>300302</td><td>Y02 (Medium Risk)</td><td>₹25,00,000</td></tr>
              <tr><td>300303</td><td>Y02 (Medium Risk)</td><td>₹25,00,000 (as repeated)</td></tr>
              <tr><td>300304</td><td>Y03 (Low Risk)</td><td>(credit limit as per student's own data)</td></tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step">Go to <span className="tcode">FD32</span>, enter the customer and credit control area <strong>Y100</strong>, select the Overview, Address and Status views.</div>
            <div className="step">In the <strong>Status</strong> view, enter the Credit Limit and the Risk Category.</div>
            <div className="step">Save, and repeat for each of the five practice customers with their own risk category and limit.</div>
          </div>
        </div>

        {/* <!-- Section 11: Shipping point determination & config errors --> */}
        <div className="card indigo">
          <h2><span className="badge">11</span> Step 11 — Shipping Point Determination (OVL2) &amp; First-Time Stock-Posting Errors</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Shipping Condition</td><td>01</td></tr>
              <tr><td>Loading Group</td><td>0001</td></tr>
              <tr><td>Plant</td><td>Y100</td></tr>
              <tr><td>Shipping Point</td><td>Y100</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ Because company code <code>Y100</code> and its plants were
            only just created for practice, the first stock posting
            (<span className="tcode">MB1C</span>, movement type 561 — initial
            stock entry) throws a sequence of configuration errors. Each is
            listed below with its fix, in the order encountered.
          </div>

          <h3>Error 1 — "Parameters for plant Y100 not maintained in Inventory Management"</h3>
          <div className="stepper">
            <div className="step">SPRO → Materials Management → Inventory Management and Physical Inventory → Plant Parameters → select the standard plant <code>0001</code> → Copy → target plant <code>Y100</code> (repeat for <code>Y200</code>).</div>
            <div className="step">SPRO → Production → Material Requirements Planning → Plant Parameters → Carry Out Overall Maintenance of Plant Parameters → Copy from plant <code>0001</code> to <code>Y100</code> (repeat for <code>Y200</code>).</div>
          </div>

          <h3>Error 2 — "Combination of plant Y100 and material type … does not exist"</h3>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">OMS2</span> → select material type <strong>FERT</strong> (Finished Product) → double-click <strong>Quantity/Value Updating</strong> → for plants Y100 and Y200, check both <strong>Quantity Updating</strong> and <strong>Value Updating</strong> → Save (confirm the warning message).</div>
            <div className="step">Repeat the same for material type <strong>HAWA</strong> (Trading Goods) — check Quantity Updating and Value Updating for both plants (the heading "Valuation Area" simply means plant) → Save.</div>
          </div>

          <h3>Error 3 — "Account determination for entry … GBB … not possible"</h3>
          <div className="callout blue">
            📌 <strong>Transcription correction:</strong> the automatic
            account-determination T-code referenced here is
            <strong>OMWD</strong> (Define Valuation Grouping Code) — the
            audio also mentions a related display via account
            determination configuration (commonly <strong>OBYC</strong> in
            FI, shown to explain where account key <code>GBB</code> and
            valuation class map to a G/L account), but the actual fix
            applied in class was through <strong>OMWD</strong>.
          </div>
          <div className="stepper">
            <div className="step">The error referenced account-determination key <strong>GBB</strong>, valuation modifier <strong>INT</strong>, valuation class <strong>7920</strong> (the practice material's finished-goods valuation class) — meaning the system could not determine the inventory G/L account because the plant's <strong>Valuation Group Code</strong> was blank.</div>
            <div className="step">T-code <span className="tcode">OMWD</span> → select plants Y100 and Y200 → set <strong>Valuation Group Code = 0001</strong> → Save. With the valuation group code maintained, the system can now find the correct G/L account (e.g., inventory account <strong>7920</strong>) when generating the inventory accounting document.</div>
          </div>

          <h3>Error 4 — "Entry Y100 does not exist" in Table T169P</h3>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">SM30</span> → table <strong>T169P</strong> → Maintain.</div>
            <div className="step">Copy the standard entry <code>0001</code> → mention your company code <strong>Y100</strong> → Save.</div>
          </div>

          <h3>Error 5 — "Interval 49 does not exist for object RF_BELEG"</h3>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">FBN1</span> → mention company code Y100 → Change Intervals → Insert.</div>
            <div className="step">Number Range <strong>49</strong>, Year <strong>2026</strong>, From Number <strong>1</strong>, To Number <strong>999999999</strong> → Save.</div>
          </div>

          <div className="callout green">
            ✅ After fixing all five errors, <span className="tcode">MB1C</span>
            posts successfully — a Material Document and an Accounting
            Document are generated. Cross-check the accounting document and
            the material document in T-code <strong>MMBE</strong> (Stock
            Overview).
          </div>
        </div>

        {/* <!-- Section 12: End-to-end test --> */}
        <div className="card teal">
          <h2><span className="badge">12</span> Step 12 — Testing End-to-End: Enquiry → Quotation → Order → Delivery → Invoice</h2>
          <div className="callout teal">
            💡 With stock posted, documents created and credit management
            configured, the final practice step is to run the full cycle
            for each customer and confirm it updates <span className="tcode">FD32</span>.
          </div>
          <div className="stepper">
            <div className="step"><strong>Enquiry</strong> — T-code <span className="tcode">VA11</span>, document type <strong>IN</strong>, sales area Y100/Y1/Y1. Pricing is not mandatory at enquiry, but since the practice pricing records aren't picking up automatically, <strong>PR00</strong> is entered manually under Conditions (e.g., 3,000) and saved.</div>
            <div className="step"><strong>Quotation</strong> — T-code <span className="tcode">VA21</span>, document type <strong>QT</strong>, Create With Reference to the enquiry number → Copy. Conditions: mention PR00 manually again (price does <strong>not</strong> carry over from Enquiry automatically). Validity Period: Valid From / Valid To (e.g., one to two months). Correct the <strong>Pricing Date</strong> if the system defaults it one day early — enter it manually if required.</div>
            <div className="step"><strong>Sales Order</strong> — T-code <span className="tcode">VA01</span>, document type <strong>YYOR</strong>, Create With Reference to the quotation number → Copy (this time the price <strong>does</strong> copy over from the quotation). Enter the customer's PO Number for reference → Save.</div>
            <div className="step">Check <span className="tcode">FD32</span> for that customer — the order's net value now appears under <strong>Receivables/Sales Value</strong>, confirming Subtotal A is correctly linking pricing to credit management.</div>
            <div className="step"><strong>Delivery</strong> — create with Shipping Point Y100, delivery date as scheduled → do <strong>Picking</strong> → do <strong>PGI</strong> (storage location Y100).</div>
            <div className="step"><strong>Invoice</strong> — T-code <span className="tcode">VF01</span>. On first save, the system throws <strong>"Error in account determination"</strong>.</div>
          </div>

          <h3>Error 6 — Invoice "Error in Account Determination"</h3>
          <div className="callout blue">
            📌 <strong>Transcription correction:</strong> the T-code
            referenced is <strong>VKOA</strong> (Assign G/L Accounts —
            Account Determination for Revenue Account Determination), not
            "VK OA" as a separate concept.
          </div>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">VKOA</span> → double-click the relevant access sequence table (Condition Table 4 — Chart of Accounts/Sales Org/Account Assignment Group/Account Key combination) → maintain the entry for application <strong>V</strong>, condition type <strong>KOFI</strong> (account determination), Chart of Accounts, sales organization <strong>Y100</strong>, account key <strong>ERL</strong> → mention the <strong>G/L account</strong> (the revenue account, e.g. 800000-series "standard revenue" account) → Save.</div>
            <div className="step">Go back to <span className="tcode">VF02</span> (change mode of the invoice) and click the <strong>flag/release-to-accounting</strong> icon again.</div>
          </div>

          <h3>Error 7 — "Interval 14 does not exist for object RF_BELEG"</h3>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">FBN1</span> → company code Y100 → Change Intervals → Insert.</div>
            <div className="step">Number Range <strong>14</strong>, Year <strong>2026</strong>, From Number <strong>1400</strong> (next free number after the previously used range), To Number <strong>1499999</strong> → Save.</div>
            <div className="step">Return to <span className="tcode">VF02</span>, click the flag again — the <strong>Accounting Document is now generated successfully</strong>.</div>
          </div>
          <p className="note-text">
            📌 Repeat Enquiry → Quotation → Order → Delivery → Invoice for
            each of the five practice customers so every customer's credit
            exposure and documents exist for later cross-checking after
            migration.
          </p>
        </div>

        {/* <!-- Section 13: Credit limit exceed demo --> */}
        <div className="card orange">
          <h2><span className="badge">13</span> Demonstration — What Happens When the Credit Limit Is Exceeded</h2>
          <div className="callout orange">
            💡 Customer 300300 was given a High Risk credit limit of
            ₹15,00,000 via FD32. After the first order/invoice (3,000 unit
            price × 100 quantity = ₹3,00,000) posted successfully, a second
            test order for a much larger quantity was attempted to
            demonstrate the block — <strong>without saving it</strong>.
          </div>
          <div className="callout red">
            ⚠️ <strong>Result:</strong> creating an order whose cumulative
            value would exceed the configured credit limit (demonstrated
            with a quantity large enough to push the exposure past the
            limit) produces the system message:
            <em>"Dynamic credit check has been exceeded"</em> — along with
            the exact amount by which the limit is exceeded (shown in the
            example as approximately ₹20,000 over the ₹10,00,000 figure
            used in that illustration). Because <strong>Reaction C with
              Status/Block</strong> was configured for the high-risk
            combination, the order is blocked rather than merely warned.
          </div>
          <p className="note-text">
            📌 This confirms the entire chain works: Pricing (Subtotal A) →
            Sales Order net value → FD32 exposure → Automatic Credit
            Control (Dynamic check, Reaction C, Horizon) → block at the
            credit group's configured stage (Order/Delivery/PGI).
          </p>
        </div>

        {/* <!-- Section 14: Closing Q&A --> */}
        <div className="card purple">
          <h2><span className="badge">💬</span> Class Q&amp;A &amp; What's Next</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Why maintain Subtotal A specifically at the net-value step of the pricing procedure?</td>
                <td>Because only the net-value step needs to feed Credit Management — this subtotal is the designated link between the pricing procedure and credit exposure; it is not needed at every condition step, only at the one representing the order's real net value</td>
              </tr>
              <tr>
                <td>Who receives the practice data collected in this course — is it handed to a migration/Basis team?</td>
                <td>No — the data is collected and kept with the student only, to be used for the student's own further BP-related configurations; it is not handed over to anyone else</td>
              </tr>
              <tr>
                <td>Why wasn't the configuration path (SPRO navigation) always given in earlier SD topics?</td>
                <td>Because the batch already knows core SD configuration from the earlier course; for the upcoming BP configuration topics (new territory for the batch), the full path will be given step by step and the pace will be slower</td>
              </tr>
              <tr>
                <td>What comes after this practice data is complete?</td>
                <td>The actual BP Configuration (also called CVI Configuration — Customer Vendor Integration), covering the real-time migration-related configuration steps, starting the following Saturday</td>
              </tr>
              <tr>
                <td>Why was there a delay in resolving a student's earlier server issue?</td>
                <td>The Basis person supporting the batch's practice server is based in the US and was occupied; such delays are not typical and the issue was resolved by that evening</td>
              </tr>
            </tbody>
          </table>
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
              <tr><td>What is a Credit Control Area?</td><td>The organizational unit that specifies a group of people responsible for credit activities — effectively a company's credit department</td></tr>
              <tr><td>What is the sequence of Credit Management configuration steps?</td><td>Define Credit Control Area → Assign Company Code to Credit Control Area → Define Risk Categories → set the Risk Category for New Customers on the Credit Control Area → Define Credit Groups → create own Order/Delivery/Billing types and assign them → Assign Sales Documents and Delivery Documents (credit limit check for order/delivery types) → Define Automatic Credit Control → maintain Subtotal A in Pricing → Maintain Credit Limits (FD32)</td></tr>
              <tr><td>What do the three Credit Groups (Y1/Y2/Y3) represent in this setup?</td><td>Y1 = Block at Order, Y2 = Block at Delivery, Y3 = Block at PGI</td></tr>
              <tr><td>What does Check Credit value "D" mean, versus A/B/C?</td><td>D = Automatic Credit Check; A, B, C = Simple Credit Check</td></tr>
              <tr><td>What is Subtotal "A" in the pricing procedure used for?</td><td>It is the link between Pricing and Credit Management — it tells the system which pricing-procedure value (the net value) should update the customer's credit exposure</td></tr>
              <tr><td>What T-code maintains and displays customer credit limits?</td><td>FD32</td></tr>
              <tr><td>Why were separate document types (YYOR/YYLF/YYF2) created instead of using standard OR/LF/F2?</td><td>Because the practice server is shared — assigning credit groups to the standard document types would affect every student; each student needs their own order, delivery and billing type</td></tr>
              <tr><td>What does "Reaction C" with Status/Block checked achieve in Automatic Credit Control?</td><td>It blocks the document once the credit limit is exceeded (rather than only issuing a warning), using a Dynamic check over a configured Horizon period</td></tr>
              <tr><td>What message appears when a sales order would exceed the configured credit limit?</td><td>"Dynamic credit check has been exceeded," along with the amount by which it is exceeded</td></tr>
              <tr><td>Why did material/stock posting throw "Combination of plant and material type does not exist"?</td><td>Because Quantity Updating and Value Updating were not yet activated for that material type (FERT/HAWA) at that plant — fixed via OMS2</td></tr>
              <tr><td>Why did invoice release fail with "Error in account determination," and how is it fixed?</td><td>Because the revenue G/L account was not mapped for the application/condition type/sales org/account key combination; fixed via VKOA by maintaining the G/L account against account key ERL</td></tr>
              <tr><td>What causes "Interval … does not exist for object RF_BELEG," and how is it fixed?</td><td>The FI document number range interval for that number range object/year was never created; fixed via FBN1 by inserting the interval with From/To numbers for the current fiscal year</td></tr>
              <tr><td>Does the Enquiry's price automatically carry into the Quotation?</td><td>No — pricing is not mandatory at Enquiry and does not copy forward automatically; PR00 must be entered manually again in the Quotation. It then copies forward correctly from Quotation into the Sales Order</td></tr>
              <tr><td>What is BP/CVI configuration, and when does it start in this course?</td><td>Business Partner configuration, also called Customer Vendor Integration (CVI) — starting the following Saturday, after this practice data is complete</td></tr>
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
              <tr><td><span className="tcode">VOV8</span></td><td>Create own sales document type (YYOR, copied from OR)</td></tr>
              <tr><td><span className="tcode">OVLK</span></td><td>Create own delivery type (YYLF, copied from LF)</td></tr>
              <tr><td><span className="tcode">VOFA</span></td><td>Create own billing type (YYF2, copied from F2)</td></tr>
              <tr><td><span className="tcode">FD32</span></td><td>Maintain/display customer credit limit and risk category</td></tr>
              <tr><td><span className="tcode">OMS2</span></td><td>Maintain Quantity/Value Updating per material type and plant</td></tr>
              <tr><td><span className="tcode">OMWD</span></td><td>Define Valuation Grouping Code per plant (fixes account-determination GBB errors)</td></tr>
              <tr><td><span className="tcode">SM30</span></td><td>Maintain generic tables (used here for table T169P)</td></tr>
              <tr><td><span className="tcode">FBN1</span></td><td>Maintain FI document number range intervals (RF_BELEG object)</td></tr>
              <tr><td><span className="tcode">MB1C</span></td><td>Post initial stock (movement type 561)</td></tr>
              <tr><td><span className="tcode">MMBE</span></td><td>Stock Overview — cross-check posted stock</td></tr>
              <tr><td><span className="tcode">VA11 / VA21 / VA01</span></td><td>Create Enquiry / Quotation / Sales Order</td></tr>
              <tr><td><span className="tcode">VF01 / VF02</span></td><td>Create / change Billing document (Invoice)</td></tr>
              <tr><td><span className="tcode">VKOA</span></td><td>Assign G/L accounts for revenue account determination</td></tr>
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
              <tr><td>Credit Control Area</td><td>Y100, Currency INR, Fiscal Year Variant V3</td></tr>
              <tr><td>Risk Categories</td><td>Y01 High, Y02 Medium, Y03 Low (all under Y100)</td></tr>
              <tr><td>New-customer risk category</td><td>Y01 (High Risk) on Credit Control Area Y100</td></tr>
              <tr><td>Credit Groups</td><td>Y1 Block at Order, Y2 Block at Delivery, Y3 Block at PGI</td></tr>
              <tr><td>Own document types</td><td>YYOR (order, from OR), YYLF (delivery, from LF), YYF2 (billing, from F2)</td></tr>
              <tr><td>Order type credit settings</td><td>YYOR: Check Credit D, Credit Group Y1</td></tr>
              <tr><td>Delivery type credit settings</td><td>YYLF: Delivery Credit Group Y2, PGI Credit Group Y3</td></tr>
              <tr><td>Automatic Credit Control combinations</td><td>Y100/Y01/Y1, Y100/Y02/Y2, Y100/Y03/Y3 — each with Dynamic check, Reaction C, Status/Block checked, Horizon ~2 months</td></tr>
              <tr><td>Pricing procedure link</td><td>Subtotal = A at the net value step</td></tr>
              <tr><td>Credit limits (FD32)</td><td>300300: ₹15,00,000 (Y01); 300301: ₹20,00,000 (Y02); 300302/300303: ₹25,00,000 (Y02); 300304: Y03</td></tr>
              <tr><td>Stock posting fixes</td><td>Plant Parameters copy (0001→Y100/Y200) in both Inventory Management and MRP; OMS2 Quantity/Value Updating for FERT and HAWA; OMWD Valuation Group Code 0001; T169P via SM30 (entry Y100); FBN1 interval 49 (Year 2026, 1–999999999)</td></tr>
              <tr><td>Invoice fixes</td><td>VKOA G/L account for account key ERL; FBN1 interval 14 (Year 2026, From 1400)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture built the complete <strong>Credit Management
              practice configuration</strong> from the ground up: Credit
            Control Area (Y100), its assignment to Company Code Y100,
            three Risk Categories (Y01/Y02/Y03), the high-risk category for
            new customers, three Credit Groups (Y1/Y2/Y3 for Order/Delivery/
            PGI blocking), dedicated sales/delivery/billing document types
            (YYOR/YYLF/YYF2) so each student's credit testing stays
            isolated on the shared server, the Order/Delivery credit-check
            assignment, and the three Automatic Credit Control combinations
            (Dynamic check, Reaction C, Status/Block, ~2-month Horizon). It
            explained <strong>Subtotal A</strong> as the critical link
            between the pricing procedure's net value and the customer's
            credit exposure in <strong>FD32</strong>, where credit limits
            were then maintained for all five practice customers. The
            second half worked through the inevitable first-time
            configuration errors of a brand-new company code and
            plant — plant parameters (Inventory Management and MRP),
            Quantity/Value Updating (OMS2), Valuation Group Code (OMWD),
            table T169P (SM30), and FI number range intervals (FBN1) — to
            get stock posting (MB1C) working, then proved the whole chain
            end-to-end by creating Enquiry → Quotation → Sales Order →
            Delivery → Invoice, fixing an account-determination gap via
            VKOA and a second FBN1 interval along the way, and finally
            demonstrating a live credit-limit block with the "Dynamic
            credit check has been exceeded" message. The class closes with
            this being the <strong>last piece of practice data</strong>;
            next Saturday the course begins the real-time
            <strong>BP (Business Partner) / CVI configurations</strong>.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li>
              <strong>Build your own credit groups and document
                types</strong> on a shared practice server — never modify
              shared standard objects that other students also use
            </li>
            <li>
              <strong>Subtotal A is the single most important link</strong>
              between Pricing and Credit Management — without it, FD32
              never reflects a sales order's value
            </li>
            <li>
              A new company code/plant always needs
              <strong>Plant Parameters, Quantity/Value Updating, Valuation
                Group Code, and number range intervals</strong> configured
              before postings succeed — treat these as a standard
              first-time checklist
            </li>
            <li>
              <strong>Reaction C + Status/Block</strong> in Automatic
              Credit Control is what actually stops an order, delivery, or
              PGI — a plain warning message alone will not block anything
            </li>
            <li>
              Keep <strong>every number, code and limit in Excel</strong> —
              you will need them to verify the data after it is migrated
              to S/4HANA
            </li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class (next Saturday):</strong> Begin the
            actual <strong>BP Configuration (CVI — Customer Vendor
              Integration)</strong> — the real-time migration-related
            configuration steps, covered slowly and with full navigation
            paths since this is new territory for the batch.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 6 Notes — Configuring Credit Management Practice Data 🎓
      </p>
    </div>
  );
};

export default Hana6;
