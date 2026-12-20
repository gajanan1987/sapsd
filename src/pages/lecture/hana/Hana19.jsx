const Hana19 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-purple">
        <h1>💳 Lecture HANA 19 — Credit Management in S/4HANA (Migration Project)</h1>
        <p>
          SAP SD on S/4HANA | Verifying migrated credit data in BP (role UKM000),
          the FI steps for credit management migration, what to check in credit
          management configuration — credit segment, scoring and credit limit
          rule, risk classes, checking rules — SD integration (credit control
          area, credit groups, automatic credit control), creating a credit
          customer in BP and testing the credit check at order, delivery and PGI
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Context --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Are</h2>
          <div className="callout blue">
            💡 Last class began the post-migration activities (BP-to-customer
            activations, number ranges, role category, number assignment). Today
            is <strong>credit management after migration</strong>: first the
            migrated credit data is verified in the BP, then the configuration
            that came across from ECC is <strong>checked</strong>, and finally
            the whole flow is tested with a new credit customer.
          </div>
          <div className="callout gold">
            📌 <strong>Scope in a migration project:</strong> the instructor
            stressed that in a <strong>migration project we mostly check, not
              create</strong> the credit management configuration — it is copied
            automatically from ECC. <strong>"Check" means it already exists,
              just cross-check; "Create" means a new thing</strong>. Credit
            management is covered again from scratch in the greenfield
            implementation part. Much of the scoring / rule work belongs to the
            FSCM consultant.
          </div>
          <div className="callout gold">
            📌 <strong>Terminology note:</strong> "UKM triple zero" is the BP
            role <code>UKM000</code>, "PGA" is PGI, and the many buzzer noises are
            recording noise. Unclear items are marked "as heard".
          </div>
        </div>

        {/* <!-- Section 1: credit data in BP --> */}
        <div className="card purple">
          <h2><span className="badge">1</span> Verifying the Migrated Credit Data in BP</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">BP</span> → customer → select the credit management role <strong><code>UKM000</code></strong>.</div>
            <div className="step"><strong>Credit Profile</strong> tab → <strong>risk class</strong> (e.g. <code>Y01</code> = high risk).</div>
            <div className="step"><strong>Credit Segment Data</strong> → <strong>credit limit</strong> and <strong>credit exposure</strong> (how much used).</div>
            <div className="step">Compare with <span className="tcode">FD33</span> (display mode of credit limits) → <strong>Status</strong> view: credit limit, receivables (credit exposure) and risk category.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Credit limit</th>
                <th>Credit exposure</th>
                <th>Risk class</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>300300</code></td><td>10 lakhs</td><td>about 3 lakhs (heard "3 lakh 3000")</td><td><code>Y01</code> — high risk</td></tr>
              <tr><td><code>300301</code></td><td>15 lakhs</td><td>2 lakhs</td><td><code>Y01</code></td></tr>
              <tr><td><code>300302</code></td><td>20 lakhs</td><td>3 lakhs</td><td><code>Y02</code> — medium risk</td></tr>
              <tr><td><code>300303</code></td><td>25 lakhs</td><td>nothing used</td><td><code>Y02</code></td></tr>
              <tr><td><code>300304</code></td><td>30 lakhs</td><td>zero</td><td><code>Y03</code> — low risk</td></tr>
            </tbody>
          </table>
          <div className="callout purple">
            💡 The data is <strong>migrated as it is</strong>. The risk
            category can be <strong>changed in BP</strong> afterwards. The
            objective is only to cross-check the risk class, credit limit and
            credit exposure against the old data.
          </div>
        </div>

        {/* <!-- Section 2: Credit management migration steps --> */}
        <div className="card indigo">
          <h2><span className="badge">2</span> Steps for Credit Management Migration (FI Activity)</h2>
          <div className="callout indigo">
            💡 <strong>FI people execute these steps in real time — SD does not.</strong>
            The instructor only showed the steps so that SD consultants know
            them. After these steps the credit data moves from
            <span className="tcode">FD32</span> / <span className="tcode">FD33</span> to
            the <strong>BP</strong>.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Conversion of Accounting to SAP S/4HANA</span><span className="sep">→</span>
            <span className="node">Data Migration</span><span className="sep">→</span>
            <span className="node">Credit Management</span>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Activity</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><strong>Migrate Credit Management Master Data</strong></td><td>Executed by FI</td></tr>
              <tr><td>2</td><td><strong>Display Status of Migration of Credit Management Master Data</strong></td><td>Shows "success"</td></tr>
              <tr><td>3</td><td><strong>Migrate Credit Management Exposure</strong></td><td>Executed by FI</td></tr>
              <tr><td>4</td><td><strong>Display Status of Credit Management Exposure Migration</strong></td><td>Status check</td></tr>
              <tr><td>5</td><td><strong>Initialize Documented Credit Decisions</strong></td><td>Already done by FI in our system</td></tr>
              <tr><td>6</td><td><strong>Display Status of Initialization of Documented Credit Decisions</strong></td><td>Status check</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the path is heard "SPRO → conversion of
            accounting to S/4HANA → data migration → credit management
            migration"; the activity names are as heard.
          </p>
        </div>

        {/* <!-- Section 3: Credit management configuration --> */}
        <div className="card teal">
          <h2><span className="badge">3</span> Credit Management Configuration in S/4HANA — What to Check</h2>
          <div className="callout teal">
            💡 In the migration project the configuration is already moved from
            ECC. <strong>The credit control area of ECC becomes the credit
              segment</strong> (here <code>Y100</code>). The three credit groups
            (<code>Y1</code>, <code>Y2</code>, <code>Y3</code>), the document
            type / delivery type / billing type assignment, and the three risk
            categories all carry over.
          </div>
          <h3>3.1 Credit Segment</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Financial Supply Chain Management</span><span className="sep">→</span>
            <span className="node">Credit Management</span><span className="sep">→</span>
            <span className="node">Credit Risk Monitoring</span><span className="sep">→</span>
            <span className="node">Master Data</span><span className="sep">→</span>
            <span className="node">Create Credit Segments</span>
          </div>
          <div className="stepper">
            <div className="step">Check that credit segment <code>Y100</code> exists — it is created <strong>automatically from the credit control area during migration</strong>.</div>
            <div className="step">Select it → <strong>Details</strong> → check <strong>credit check on segment level only</strong> (as heard) → Save.</div>
          </div>
          <h3>3.2 Rules for Scoring and Credit Limit Calculation</h3>
          <div className="stepper">
            <div className="step">Same path → <strong>Create Rule for Scoring and Credit Limit Calculation</strong>. Select the <strong>standard rule (heard "B2B exists")</strong> — in greenfield you create your own rule.</div>
            <div className="step">Double-click <strong>Score</strong> → the standard score formula <code>SCORE_B2B</code> (heard "score underscore B2B").</div>
            <div className="step">Double-click <strong>Credit Limit</strong> → New Entries → your <strong>credit segment <code>Y100</code></strong>, credit limit formula <code>LIMIT_B2B</code>, validity <strong>365 days</strong> → Save.</div>
          </div>
          <h3>3.3 Risk Classes</h3>
          <p>
            <strong>Create Risk Classes</strong> — all the ECC risk categories
            are copied here as risk classes: <code>Y01</code> high risk,
            <code>Y02</code> medium risk, <code>Y03</code> low risk. The standard
            classes for comparison:
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Standard class</th>
                <th>Score</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>A</code></td><td>80 – 100</td><td>No default risk</td></tr>
              <tr><td><code>B</code></td><td>60 – 79</td><td>Low default risk</td></tr>
              <tr><td><code>C</code></td><td>40 – 59</td><td>Medium default risk</td></tr>
              <tr><td><code>D</code></td><td>20 – 39</td><td>High default risk</td></tr>
              <tr><td><code>E</code></td><td>1 – 19</td><td>Very high default risk</td></tr>
            </tbody>
          </table>
          <div className="callout orange">
            💡 <strong>Score blank for our classes:</strong> the migrated
            classes <code>Y01</code>–<code>Y03</code> come with no score, so
            the system cannot assign them automatically. The instructor removed
            the standard score ranges (backup taken first) and maintained:
            <strong><code>Y01</code> high risk 1–19, <code>Y02</code> medium
              risk 20–49, <code>Y03</code> low risk 50–100</strong>. <strong>Score
                intervals must not overlap and cannot start at 0</strong> — the
            system gives a message otherwise. As per client requirement you can
            have fewer classes (minimum three: low, medium, high).
          </div>
          <h3>How the Score Is Calculated</h3>
          <p>
            The formula gives <strong>points per parameter</strong>, multiplied
            by a weighting, and sums them: <strong>legal form</strong> (e.g. legal
            form <code>01</code> = 10 points, <code>02</code> = 8, <code>03</code> =
            7, partnership = 5), <strong>industry</strong> (e.g. industry
            <code>1</code> = 10 points, industries 31 / 32 = 8) and
            <strong>country</strong> (EU / US / UK style values; the demo country
            <code>IN</code> gave 10). The values are <strong>defined by us as
              per requirement</strong>. The system <strong>calculates the score
                and then assigns the risk class automatically in the BP</strong>
            according to the score interval.
          </p>
          <p>
            <strong>Who does it:</strong> the <strong>FSCM consultant</strong> is
            responsible for the scoring and formulas; the instructor only showed
            them.
          </p>
          <h3>3.4 Credit Limit Check — Define Checking Rules</h3>
          <div className="stepper">
            <div className="step">Same path (master data is over) → <strong>Credit Limit Check → Define Checking Rules</strong>. The controls available: <strong>static</strong>, <strong>dynamic</strong>, <strong>document value</strong> and others. Standard rules exist (static / dynamic); you can also define your own.</div>
            <div className="step">New Entries → your own <strong>checking rule <code>Y1</code></strong> (heard "Y1") with a description.</div>
            <div className="step">Select it → double-click <strong>Checks</strong> → New Entries → choose <strong>Dynamic Check</strong> → double-click <strong>Credit Segment</strong> → New Entries → credit segment <code>Y100</code> and the <strong>horizon / origin period in days only (not months)</strong> — <strong>60 days</strong> (two months) → Save.</div>
            <div className="step">Go back → New Entries → <strong>Maximum Document Value</strong> check → double-click Credit Segment → <code>Y100</code> and the <strong>maximum document value (5 lakhs)</strong> → Save.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> formula names are heard as "score
            underscore B2B" and "limit underscore B2B"; point values are
            approximate in the audio. Whether the horizon figure is a "horizon"
            or "origin period" is heard as "origin period".
          </p>
        </div>

        {/* <!-- Section 4: SD integration --> */}
        <div className="card orange">
          <h2><span className="badge">4</span> Integration with Sales and Distribution — Our Part</h2>
          <div className="callout orange">
            💡 <strong>Here our (SD) role starts.</strong> Path: SPRO →
            Financial Supply Chain Management → Credit Management →
            <strong>Integration with Accounts Receivable Accounting and Sales
              and Distribution → Integration with Sales and Distribution</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Activity</th>
                <th>Value / action</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Define Credit Control Area</td><td>Cross-check <code>Y100</code>; it comes from ECC</td></tr>
              <tr><td>2</td><td>Define Credit Segment</td><td>New Entries → <code>Y100</code>, description — <strong>give the same code as the credit control area</strong> (heard "same here to give same")</td></tr>
              <tr><td>3</td><td>Assign Credit Control Area and Credit Segment</td><td>Credit control area <code>Y100</code> → credit segment <code>Y100</code> → Save</td></tr>
              <tr><td>4</td><td>Define Credit Groups</td><td><code>Y1</code> block at <strong>order</strong> (sales order), <code>Y2</code> block at <strong>delivery</strong>, <code>Y3</code> block at <strong>PGI</strong></td></tr>
              <tr><td>5</td><td>Assign Sales Documents and Delivery Documents</td><td>Sales document type (<code>YYOR</code>) → credit group <code>Y1</code>; delivery type (<code>YYLF</code>) → <code>Y2</code> (delivery credit group) and <code>Y3</code> (PGI credit group)</td></tr>
              <tr><td>6</td><td>Define Risk Categories</td><td>Credit control area <code>Y100</code> with <code>Y01</code>, <code>Y02</code>, <code>Y03</code></td></tr>
              <tr><td>7</td><td>Define Automatic Credit Control</td><td>Per credit control area + risk category + credit group combination (e.g. <code>Y100</code> / <code>Y01</code> / <code>Y1</code> = high risk, block at order): go inside → <strong>item check</strong>, <strong>SAP credit management</strong> active, <strong>reaction</strong> — default <code>A</code>, changed to <code>C</code> (as heard, warning plus the exceeded value) — and <strong>Check Status Block</strong> checked → Save. Repeat for each combination</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the meaning of reaction <code>C</code> is
            heard as "warning plus value exceed"; reaction <code>A</code> is kept
            as default by some — confirm the behaviour of each reaction in
            your system. The standard check steps are all active by default;
            only the reaction was changed.
          </p>
        </div>

        {/* <!-- Section 5: Test --> */}
        <div className="card pink">
          <h2><span className="badge">5</span> Creating a Credit Customer in BP</h2>
          <div className="callout pink">
            💡 If the BP number-range / BP role category / number assignment
            configurations from last class were not done, you <strong>cannot
              create a BP with that BP grouping</strong>. With them in place the
            grouping <code>Y003</code> comes by default.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">BP</span> → Organization → role <code>FLCU00</code> → grouping <code>Y003</code> (default) → name "credit customer 1", <strong>country <code>IN</code></strong>, <strong>language (important)</strong>.</div>
            <div className="step"><strong>Identification</strong> tab → <strong>legal form <code>01</code></strong> (gives score points). <strong>Industry:</strong> industry <code>31</code> gave the error "business partner could not be assigned"; use another standard industry sector (<code>0001</code> as heard).</div>
            <div className="step"><strong>Company code data:</strong> <code>Y100</code>, reconciliation account <code>140000</code> → Save. Customer number <code>300334</code> (heard "3 double 0 3 3 4").</div>
            <div className="step">Change mode → role <code>FLCU01</code> → <strong>Sales</strong>: sales area <code>Y100</code> / <code>Y1</code> / <code>Y1</code>; shipping condition <code>01</code>, delivering plant <code>Y100</code>; billing: incoterms <code>CIF</code>, incoterms location <code>1</code>; tax classification <code>1</code>; account assignment group <code>01</code> → Save.</div>
            <div className="step">Change mode → role <strong><code>UKM000</code></strong> → <strong>Credit Profile</strong>: <strong>rule = the standard B2B rule</strong>; <strong>risk class left blank — the system assigns it</strong>; <strong>checking rule <code>Y1</code></strong> (our own: dynamic check and document value).</div>
            <div className="step">Click <strong>Calculate Score / Calculate with Formula</strong> → total <strong>62</strong> → falls in the <strong>50 and above</strong> range → <strong>low risk (<code>Y03</code>)</strong> assigned by default. The detail view shows how the points add up (legal form × weighting, country, industry).</div>
            <div className="step"><strong>Credit Segment Data</strong> → credit segment <code>Y100</code> → credit limit (the demo entered 20 lakhs; later the credit limit is read as 30 lakhs in the exposure check) → Save.</div>
          </div>
          <div className="callout gold">
            📌 <strong>How the 62 arises (as heard):</strong> legal form 01 gives
            10 points × weighting 2 = 20; country <code>IN</code> adds 10 points;
            the industry points were not picked up at first (industry shown as 0)
            and were corrected; the running totals read 30 → 42 → 52 → 62. The
            exact weights are not clear in the audio.
          </div>
        </div>

        {/* <!-- Section 6: order test --> */}
        <div className="card green">
          <h2><span className="badge">6</span> Testing the Credit Check — Order, Delivery and PGI</h2>
          <h3>Errors Met Before the Test Worked</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Error</th>
                <th>Cause</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>MRP area for material (vaccine) in plant <code>Y100</code> not determined</strong></td><td>No MRP area defined for the plant (the material has MRP data but no MRP area)</td><td>SPRO → Production → Material Requirements Planning → Master Data → MRP Areas → <strong>Define MRP Areas for Plants/Storage Locations</strong> → New Entries → MRP area = plant (<code>Y100</code>), description, <strong>MRP area type: plant</strong>, plant → Save; do the same for the other plants</td></tr>
              <tr><td>No price in the order</td><td>No price condition record</td><td><span className="tcode">VK11</span> → condition type <code>PR00</code> (own price condition) → material vaccine → <strong>3,000 rupees</strong> → Save</td></tr>
            </tbody>
          </table>
          <h3>Low-Risk Customer</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VA01</span> → order type <code>YYOR</code>, customer <code>300334</code>, material vaccine, quantity <code>100</code> → value <strong>3 lakhs</strong> → Save.</div>
            <div className="step"><span className="tcode">BP</span> → <code>300334</code> → <code>UKM000</code> → Credit Segment Data: <strong>credit exposure of 3 lakhs is updated</strong>.</div>
            <div className="step">Create an order above <strong>5 lakhs</strong> (quantity 200 = 6 lakhs): <strong>no message in the order</strong> for a low-risk customer. Create the delivery → picking → PGI: the message <strong>"credit check SAP credit management for credit segment <code>Y100</code> of partner <code>300334</code>"</strong> appears <strong>at the time of PGI</strong>.</div>
          </div>
          <h3>High-Risk Customer</h3>
          <div className="stepper">
            <div className="step">Change the risk class of the customer in BP to <strong><code>Y01</code></strong> (high risk) → Save.</div>
            <div className="step">Create an order above 5 lakhs → message <strong>"maximum document value was exceeded by 1 lakh"</strong> (maximum document value is 5 lakhs) → Continue → Save → the message comes again → the order is saved.</div>
            <div className="step">Display the order → the status shows <strong>credit check not OK</strong>. Creating a delivery is <strong>not allowed — the order is blocked for delivery as a result of the credit check</strong>.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> the credit management configuration for
            the migration project works: the credit data updates in BP, low risk
            gets only a PGI-time message, high risk is blocked at the order.
          </div>
        </div>

        {/* <!-- Section 7: Q&A --> */}
        <div className="card cyan">
          <h2><span className="badge">7</span> Question From a Student — Credit Exposure Showing Zero</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Credit exposure shows zero in Credit Segment Data — why?</td><td>If no order, delivery or invoice has been created for that customer the credit exposure is zero. Exposure updates from orders, deliveries and invoices</td></tr>
              <tr><td>Will I see exposure once I create orders for a customer?</td><td>Yes — compare with <span className="tcode">FD33</span>; if FD33 also shows no exposure you will not see it in BP either</td></tr>
              <tr><td>If both are zero, is that an error?</td><td>No — if both show the same, there is no error</td></tr>
            </tbody>
          </table>
          <div className="callout cyan">
            📅 <strong>Next:</strong> credit management again in the
            <strong>greenfield</strong> implementation (from scratch) and the
            BRF+ topic (heard "VRF / BRF out"; the instructor tried it at the
            end of the session and got errors, so it moves to the next class).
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
              <tr><td>Where do you see credit data in S/4HANA?</td><td>BP — role UKM000 → credit profile (risk class) and credit segment data (limit and exposure); FD33 for display</td></tr>
              <tr><td>What happens to the credit control area in S/4HANA?</td><td>It is taken over as the credit segment during migration (e.g. Y100 becomes credit segment Y100)</td></tr>
              <tr><td>Who executes the credit management migration and what are the steps?</td><td>FI — migrate credit management master data, migrate exposure, initialize documented credit decisions (each with a display-status step), under Conversion of Accounting to S/4HANA → Data Migration</td></tr>
              <tr><td>Do we configure credit management in a migration project?</td><td>Mostly we only check the configuration that was copied from ECC; new configuration (own rules and formulas) is for greenfield</td></tr>
              <tr><td>What are risk classes and how are they assigned?</td><td>Classes like Y01 high, Y02 medium, Y03 low with score ranges (1–19, 20–49, 50–100); the system calculates the score from legal form, industry and country and sets the risk class automatically in the BP</td></tr>
              <tr><td>What are the standard risk classes A to E?</td><td>A 80–100 no default risk, B 60–79 low, C 40–59 medium, D 20–39 high, E 1–19 very high</td></tr>
              <tr><td>Can risk class score intervals overlap or start at 0?</td><td>No — the system gives a message; intervals start at 1 and must not overlap</td></tr>
              <tr><td>What checking rules exist?</td><td>Static, dynamic (horizon in days), maximum document value and others; you can define your own rule and mention it in the BP credit profile</td></tr>
              <tr><td>What is the SD integration for credit management?</td><td>Credit control area, credit segment, credit groups (order, delivery, PGI), assignment to sales and delivery document types, risk categories and automatic credit control</td></tr>
              <tr><td>What do credit groups Y1, Y2, Y3 mean?</td><td>Y1 block at the order, Y2 block at delivery, Y3 block at PGI</td></tr>
              <tr><td>Where does a low-risk customer get the credit message?</td><td>At delivery / PGI (not in the order); a high-risk customer gets the message and block already at the order</td></tr>
              <tr><td>Why would the credit exposure be zero?</td><td>No order, delivery or invoice created for the customer yet — compare with FD33</td></tr>
              <tr><td>What does the error "MRP area for the material not determined" mean?</td><td>No MRP area is defined for the plant — define MRP areas for plants / storage locations (MRP area type plant)</td></tr>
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
              <tr><td><span className="tcode">BP</span></td><td>Credit data in role UKM000 (credit profile, credit segment data); create credit customers; recalculate score, change risk class</td></tr>
              <tr><td><span className="tcode">FD33</span></td><td>Display credit limit, exposure and risk category (status view)</td></tr>
              <tr><td><span className="tcode">SPRO</span></td><td>FSCM credit management configuration, data migration steps, SD integration, MRP areas</td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Create the price condition record for the test material</td></tr>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VA02</span></td><td>Create / display the order — credit messages and blocks (standard code for "display mode")</td></tr>
              <tr><td><span className="tcode">VL01N</span></td><td>Create delivery, picking and PGI — credit message at PGI (standard code)</td></tr>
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
              <tr><td>Migrated credit data</td><td>300300: 10 lakhs, Y01; 300301: 15 lakhs, Y01; 300302: 20 lakhs, Y02; 300303: 25 lakhs, Y02; 300304: 30 lakhs, Y03</td></tr>
              <tr><td>FI migration steps</td><td>Migrate master data → status → migrate exposure → status → initialize documented credit decisions → status</td></tr>
              <tr><td>Credit segment</td><td>Y100 (from credit control area Y100); credit check at segment level only</td></tr>
              <tr><td>Scoring rule</td><td>Standard B2B rule; score formula <code>SCORE_B2B</code>; credit limit formula <code>LIMIT_B2B</code> for segment Y100, validity 365 days</td></tr>
              <tr><td>Risk classes</td><td>Y01 high 1–19; Y02 medium 20–49; Y03 low 50–100 (no overlaps, start at 1); standard A–E 80–100 / 60–79 / 40–59 / 20–39 / 1–19</td></tr>
              <tr><td>Score parameters</td><td>Legal form (01 = 10, 02 = 8, 03 = 7, partnership = 5), industry (1 = 10, 31 / 32 = 8), country; total 62 for the demo BP</td></tr>
              <tr><td>Checking rule</td><td>Own rule <code>Y1</code>: dynamic check (60 days, segment Y100) and maximum document value (5 lakhs)</td></tr>
              <tr><td>SD integration</td><td>Credit control area Y100 ↔ credit segment Y100; credit groups Y1 (order), Y2 (delivery), Y3 (PGI); order type YYOR → Y1; delivery type YYLF → Y2 / Y3; risk categories Y01–Y03; automatic credit control reaction A → C with status block</td></tr>
              <tr><td>Demo BP</td><td>Customer 300334: grouping Y003, roles FLCU00 / FLCU01 / UKM000, legal form 01, country IN, company code Y100 (reconciliation 140000), sales area Y100/Y1/Y1, rule B2B, checking rule Y1, score 62 → low risk, credit segment Y100</td></tr>
              <tr><td>MRP area fix</td><td>SPRO → Production → MRP → Master Data → MRP Areas → Define MRP Areas for Plants/Storage Locations: MRP area = plant Y100, type plant</td></tr>
              <tr><td>Test results</td><td>Order 100 qty × 3,000 = 3 lakhs updates exposure; low risk — message only at PGI; high risk Y01 — "maximum document value exceeded by 1 lakh", order blocked for delivery</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            Credit management after migration starts with verifying the migrated
            data: the BP role <code>UKM000</code> shows the <strong>risk
              class</strong> in the credit profile and the <strong>credit limit and
                exposure</strong> in the credit segment data, matching
            <span className="tcode">FD33</span>. The FI team moves the data from
            FD32 / FD33 to BP through the credit management migration steps
            (master data, exposure, documented credit decisions). In a migration
            project the configuration is mostly <em>checked</em>, not created:
            the ECC credit control area becomes the <strong>credit
              segment</strong> (<code>Y100</code>), the standard scoring rule and
            limit formulas are used, ECC risk categories become the risk
            classes <code>Y01</code>–<code>Y03</code> (given non-overlapping
            score intervals 1–19, 20–49, 50–100), and checking rules (dynamic
            check in days, maximum document value) are defined and referred to in
            the BP credit profile. The SD integration — credit control area and
            segment assignment, credit groups <code>Y1</code> (order),
            <code>Y2</code> (delivery) and <code>Y3</code> (PGI), their
            assignment to the order and delivery types, risk categories and
            automatic credit control with the reaction and status block — is the
            part SD consultants own. A new credit customer created in BP
            (legal form, country and industry feed the score formula, giving 62
            = low risk) was tested: after fixing the MRP area for the plant and
            creating the price record, a low-risk customer got the credit message
            only at PGI, while a high-risk customer exceeding the maximum
            document value of 5 lakhs had the order blocked for delivery.
            Credit exposure stays zero until orders, deliveries and invoices are
            created. Greenfield credit management and BRF+ follow.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Migration project = check; greenfield = create</strong> — credit control area becomes credit segment automatically</li>
            <li><strong>Risk class is assigned from the score</strong> — keep score intervals non-overlapping and starting at 1</li>
            <li><strong>Credit groups decide where the block happens</strong> — Y1 order, Y2 delivery, Y3 PGI</li>
            <li><strong>Low risk: message at PGI; high risk: block at the order</strong> in the demo setup</li>
            <li><strong>Credit exposure is zero until documents exist</strong> — compare with FD33 before suspecting an error</li>
            <li><strong>Define MRP areas for plants</strong> or the order gives "MRP area not determined"</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next:</strong> credit management from scratch
            (greenfield), BRF+, and then the new S/4HANA topics (output
            management, settlement management, advanced ATP and advanced returns
            management) after the migration question-and-answer session.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 19 Notes — Credit Management in S/4HANA 🎓
      </p>
    </div>
  );
};

export default Hana19;
