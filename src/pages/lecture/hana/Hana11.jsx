const Hana11 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-purple">
        <h1>
          🧾 Lecture HANA 11 — Partner Functions &amp; Vendor-to-BP
          Migration
        </h1>
        <p>
          SAP SD on S/4HANA | Fixing a second industry-mapping gap
          (incoming vs. outgoing), configuring the full Sold-to/Ship-to/
          Payer/Bill-to partner function scenario with separate number
          ranges, and completing the first Vendor Master-to-BP migration
          — including the purchasing-organization and partner-
          determination prerequisites for Vendor Master itself
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Last class got the Y005 migration working by mapping
            Industry and Legal Status. Today starts by confirming the
            rebate "bonus procedure not active" issue is still open (and
            only testable in the designated practice system, not a general
            ECC instance), then uncovers a second gap in Industry mapping,
            builds the full <strong>Partner Function</strong> scenario
            (Sold-to/Ship-to/Payer/Bill-to) with separate number ranges,
            and finally begins the <strong>Vendor Master-to-BP</strong>
            side of BP Configuration.
          </div>
        </div>

        {/* <!-- Section 1: Rebate status check --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Status Check — Rebate "Bonus Procedure Not Active" Error</h2>
          <div className="callout red">
            ⚠️ The error from the previous session is <strong>still
              unresolved</strong>. Clarification given: this rebate process
            can only be <strong>practiced in the designated training
              system</strong> set up for this batch — not in a generic ECC
            system a student might have separate access to, since the
            rebate configuration built in class lives specifically there.
          </div>
        </div>

        {/* <!-- Section 2: New customer / auto BP --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Creating a New Customer After BP Configuration</h2>
          <div className="stepper">
            <div className="step">Create a new customer under account group <strong>Y005</strong> → system generates number <strong>900102</strong>.</div>
            <div className="step">Run <span className="tcode">MDS_LOAD_COCKPIT</span> (Customer → Business Partner), Account Group Y005 → Execute → the new customer 900102 migrates successfully.</div>
            <div className="step">Go to T-code <span className="tcode">BP</span> → 900102 → BP Role <strong>ZLCU00</strong> → <strong>Identification</strong> tab — Legal Form shows <strong>01</strong>, confirming the Legal Status mapping done last class is working correctly for new records too.</div>
          </div>
          <p className="note-text">
            📌 In a fully live system, new customers created after BP
            configuration convert to BP automatically without a manual
            cockpit run; in this training environment the cockpit is still
            run as a quick, visible way to confirm each new test customer
            migrates cleanly.
          </p>
        </div>

        {/* <!-- Section 3: Second industry mapping gap --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> A Second Gap — Incoming vs. Outgoing Industry Mapping</h2>
          <div className="callout red">
            ⚠️ Creating one more customer (number <strong>900103</strong>)
            with an <strong>Industry</strong> value maintained on the
            Marketing tab, then running the migration cockpit, produces an
            <strong>Industry-related error</strong> again — even though
            Industry mapping was already configured last class.
          </div>
          <div className="callout gold">
            🔑 <strong>Root cause:</strong> "Assign Customer Industry to BP
            Industry" actually has <strong>two</strong> sub-activities —
            <strong>Define Outgoing Industry Mapping</strong> (done last
            class) and <strong>Define Incoming Industry Mapping</strong>
            (missed). Both directions must be mapped for the migration to
            work cleanly going forward.
          </div>
          <div className="stepper">
            <div className="step">Path: <strong>SPRO → Cross-Application Components → Master Data Synchronization → Customer/Vendor Integration → Business Partner Settings → Settings for Customer Integration → Field Assignment for Customer Integration → Assign Attributes → Assign Industries</strong>.</div>
            <div className="step">Double-click <strong>Define Incoming Industry Mapping</strong> → New Entries → map the same three codes in reverse: <code>001 → 001</code>, <code>002 → 002</code>, <code>003 → 003</code> → Save.</div>
            <div className="step">Re-run <span className="tcode">MDS_LOAD_COCKPIT</span> for Y005 → Execute → Monitor — now successful. Verify via <span className="tcode">SE16N</span> on <strong>BUT000</strong> (BP Grouping Y005) that customer 900103 is now present too.</div>
          </div>
        </div>

        {/* <!-- Section 4: Partner Function scenario overview --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Partner Function Scenario — Sold-to, Ship-to, Payer, Bill-to</h2>
          <div className="callout red">
            💡 All four partner functions can share one number range, or
            each can have its own <strong>separate</strong> number range —
            both are valid, and the choice is a client decision. This
            round, the class deliberately builds <strong>separate number
              ranges</strong> for each partner function to see the full
            pattern.
          </div>
        </div>

        {/* <!-- Section 5: Customer number ranges for partner functions --> */}
        <div className="card green">
          <h2><span className="badge">5</span> Step 1 — Define Customer Number Ranges (Four Partner Functions)</h2>
          <p>T-code <span className="tcode">XDN1</span> → Change Intervals → check Free Intervals first.</p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Partner Function</th>
                <th>Number Range</th>
                <th>Interval</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Sold-to Party</td><td>Y6</td><td>300600–300699</td></tr>
              <tr><td>Ship-to Party</td><td>Y7</td><td>300700–300799</td></tr>
              <tr><td>Payer</td><td>Y8</td><td>300800–300899</td></tr>
              <tr><td>Bill-to Party</td><td>Y9</td><td>300900–300999</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 6: BP number ranges matching --> */}
        <div className="card gold">
          <h2><span className="badge">6</span> Step 2 — Define Matching BP Number Ranges</h2>
          <p>T-code <span className="tcode">BUCF</span> → the same four series were available, so this round uses the <strong>same numbers</strong>, checking <strong>External</strong> on each (Same Number scenario).</p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Partner Function</th>
                <th>BP Number Range</th>
                <th>External</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Sold-to Party</td><td>Y6, 300600–300699</td><td>Checked</td></tr>
              <tr><td>Ship-to Party</td><td>Y7, 300700–300799</td><td>Checked</td></tr>
              <tr><td>Payer</td><td>Y8, 300800–300899</td><td>Checked</td></tr>
              <tr><td>Bill-to Party</td><td>Y9, 300900–300999</td><td>Checked</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔑 <strong>Rule of thumb, restated:</strong> if Customer Number
            = BP Number is wanted, the BP range must use the identical
            interval and be checked <strong>External</strong>; if the
            numbers are meant to differ, use a different interval and
            leave <strong>External unchecked</strong> (demonstrated later
            this class for the Vendor scenario).
          </div>
        </div>

        {/* <!-- Section 7: Account groups --> */}
        <div className="card indigo">
          <h2><span className="badge">7</span> Step 3 — Define Customer Account Groups per Partner Function</h2>
          <p>T-code <span className="tcode">OVT0</span>.</p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Partner Function</th>
                <th>Copied From</th>
                <th>New Account Group</th>
                <th>Number Range</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Sold-to Party</td><td>0001</td><td>Y006</td><td>Y6</td></tr>
              <tr><td>Ship-to Party</td><td>0002</td><td>Y007</td><td>Y7</td></tr>
              <tr><td>Payer</td><td>0003</td><td>Y008</td><td>Y8</td></tr>
              <tr><td>Bill-to Party</td><td>0004</td><td>Y009</td><td>Y9</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 8: Partner Determination --> */}
        <div className="card brown">
          <h2><span className="badge">8</span> Step 4 — Partner Determination (Account Group Function Assignment)</h2>
          <p>T-code <span className="tcode">VOPAN</span> → Customer Master → Change → Account Group Function Assignment.</p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Account Group</th>
                <th>Partner Functions Assigned</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Y006 (Sold-to)</td><td>SP, SH, PY, BP (all four — a sold-to can default to every role)</td></tr>
              <tr><td>Y007 (Ship-to)</td><td>SH only</td></tr>
              <tr><td>Y008 (Payer)</td><td>PY only</td></tr>
              <tr><td>Y009 (Bill-to)</td><td>BP only</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 9: Create customers --> */}
        <div className="card cyan">
          <h2><span className="badge">9</span> Step 5 — Create the Four Partner-Function Customers</h2>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">XD01</span>, Account Group <strong>Y006</strong> (Sold-to) → Sales Area and Shipping details (Shipping Condition 01, Delivering Plant Y100) maintained → Save. Number generated: <strong>300600</strong>.</div>
            <div className="step">Account Group <strong>Y007</strong> (Ship-to) → similar data (Transportation Zone left at an available default) → Save. Number: <strong>300700</strong>.</div>
            <div className="step">Account Group <strong>Y008</strong> (Payer) → Company Code Data (Reconciliation Account), Sales Area Data (Billing — Terms of Payment, Account Assignment) → Save. Number: <strong>300800</strong>.</div>
            <div className="step">Account Group <strong>Y009</strong> (Bill-to) → similar minimal data → Save. Number: <strong>300900</strong>.</div>
            <div className="step">Go back into <strong>change mode</strong> of the Sold-to customer (300600) → <strong>Partner Functions</strong> tab → add <strong>SH = 300700</strong>, <strong>PY = 300800</strong>, <strong>BP = 300900</strong> → Save. This links all four customers together under one sold-to relationship.</div>
          </div>
        </div>

        {/* <!-- Section 10: BP Config for partner functions --> */}
        <div className="card teal">
          <h2><span className="badge">10</span> Step 6 — BP Configuration for the Four New Account Groups</h2>
          <div className="callout teal">
            💡 BP Number Ranges are already defined (Step 2); BP Roles
            (ZLCU00/ZLCU01) are reused as-is. Only the group-specific steps
            below are repeated for each of Y006–Y009.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Entries</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Define Groupings and Assign Number Ranges</td><td>Y006→Y6, Y007→Y7, Y008→Y8, Y009→Y9</td></tr>
              <tr><td>Define BP Role for Direction Customer to BP</td><td>Each grouping (Y006–Y009) → both ZLCU00 and ZLCU01</td></tr>
              <tr><td>Define Number Assignment for Direction Customer to BP</td><td>Account Group / BP Grouping pairs Y006/Y006, Y007/Y007, Y008/Y008, Y009/Y009 — <strong>Same Number checked</strong> on all four (numbers match, per Step 2)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 11: Migrate & verify --> */}
        <div className="card orange">
          <h2><span className="badge">11</span> Step 7 — Migrate and Verify the Partner Function Scenario</h2>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">MDS_LOAD_COCKPIT</span> → Customer → Business Partner → Account Group, Include/Specified Values — either four single values (Y006, Y007, Y008, Y009) one at a time, or one combined range/multiple-value selection covering Y006 to Y009 → Execute → Monitor.</div>
            <div className="step">T-code <span className="tcode">BP</span> → <strong>300600</strong> → BP Role <strong>ZLCU01</strong> → <strong>Sales and Distribution</strong> → <strong>Partner Functions</strong> tab — shows SH = 300700, PY = 300800, BP = 300900, confirming the full relationship migrated correctly.</div>
            <div className="step">Spot-check the individual records too: BP <strong>300700</strong> (Ship-to), <strong>300800</strong> (Payer), and <strong>300900</strong> (Bill-to) each display correctly under their own BP number, matching their original customer number.</div>
          </div>
        </div>

        {/* <!-- Section 12: Vendor migration intro --> */}
        <div className="card purple">
          <h2><span className="badge">12</span> Vendor Migration Process — Real-Time Responsibility</h2>
          <div className="callout purple">
            💡 In a real project, the <strong>MM (Materials Management)
              consultant</strong> is responsible for the Vendor side —
            collecting the same four information items for vendors that
            the SD consultant collects for customers: total number of
            vendors, account groups in use (and their vendors), account
            groups with number ranges, and number range From/To/External
            for each. Only after this data is collected do the BP
            configurations for Vendor begin.
          </div>
          <div className="callout red">
            ⚠️ <strong>Important client-decision rule:</strong> while
            nearly all clients want <strong>Customer Number = BP
              Number</strong>, the same is <strong>not</strong> usually true
            for Vendor — clients typically want <strong>Vendor Number
              different from BP Number</strong>. The reason: BP is a
            <strong>single, shared number range pool</strong> across both
            Customers and Vendors, so if Customer = BP already occupies
            part of that pool, Vendor cannot also equal BP without a
            series clash. It is technically possible if the customer and
            vendor number series genuinely never overlap, but this
            scenario is uncommon in practice — better practice is to keep
            Vendor and BP numbers in separate series.
          </div>
        </div>

        {/* <!-- Section 13: Vendor number range --> */}
        <div className="card green">
          <h2><span className="badge">13</span> Vendor Master — Step 1: Define Vendor Number Range</h2>
          <p>
            Path: <strong>SPRO → Logistics - General → Business Partner →
              Vendors → Control → Define Number Ranges for Vendor Master
              Records</strong>.
          </p>
          <div className="stepper">
            <div className="step">Check Free Intervals → Insert a new vendor number range <strong>V1</strong> (interval read quickly in class, roughly in the 250000s — confirm the exact From/To in your own system) → Save.</div>
          </div>
        </div>

        {/* <!-- Section 14: Vendor account group --> */}
        <div className="card gold">
          <h2><span className="badge">14</span> Vendor Master — Step 2: Define Vendor Account Group</h2>
          <div className="stepper">
            <div className="step">Copy standard account group <strong>0001</strong> → own account group <strong>V001</strong>, Number Range <strong>V1</strong> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 15: Purchasing org prerequisites --> */}
        <div className="card indigo">
          <h2><span className="badge">15</span> Vendor Master — Step 3: Purchasing Organization Prerequisites</h2>
          <div className="callout indigo">
            💡 T-code <span className="tcode">XK01</span> (Create Vendor
            Master) requires a <strong>Purchasing Organization</strong> —
            not yet defined in this practice enterprise structure.
          </div>
          <div className="stepper">
            <div className="step"><strong>Maintain Purchasing Organization</strong>: SPRO → Enterprise Structure → Definition → Materials Management → Maintain Purchasing Organization → New Entries <strong>Y100</strong> → Save.</div>
            <div className="step"><strong>Assign Purchasing Organization to Company Code</strong>: SPRO → Enterprise Structure → Assignment → Materials Management → Assign Purchasing Organization to Company Code → Y100 / Y100 → Save.</div>
            <div className="step"><strong>Assign Purchasing Organization to Plant</strong>: SPRO → Enterprise Structure → Assignment → Materials Management → Assign Purchasing Organization to Plant → Y100/Y100 and Y100/Y200 → Save.</div>
          </div>
        </div>

        {/* <!-- Section 16: Create vendor + partner determination error --> */}
        <div className="card brown">
          <h2><span className="badge">16</span> Vendor Master — Step 4: Create Vendor (T-Code XK01) &amp; Fix Partner Determination</h2>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">XK01</span> → internal number assignment, Company Code <strong>Y100</strong>, Purchasing Organization <strong>Y100</strong>, Account Group <strong>V001</strong>.</div>
            <div className="step">First save attempt fails with a <strong>Partner Determination</strong> error — expected for a brand-new vendor account group, since no permissible partner roles have been defined for it yet.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Fix:</strong> SPRO → Materials Management →
            Purchasing → Partner Determination → Partner Roles → Define
            Permissible Partner Roles per Account Group → New Entries →
            mention your Account Group (<code>V001</code>) → confirm the
            warning message(s) with Enter → Save.
          </div>
          <div className="stepper">
            <div className="step">Return to <span className="tcode">XK01</span> and complete the vendor creation (Reconciliation Account, etc.) → Save. Repeat to create a <strong>second test vendor</strong> under the same account group.</div>
          </div>
        </div>

        {/* <!-- Section 17: BP config for vendor --> */}
        <div className="card cyan">
          <h2><span className="badge">17</span> BP Configuration for Vendor Master — BP Roles</h2>
          <p>
            Path: <strong>SPRO → Cross-Application Components → SAP
              Business Partner → Business Partner → Basic Settings →
              Business Partner Roles → Define BP Roles</strong>.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Standard Role</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>FLVN00</td><td>Vendor FI (Accounting)</td></tr>
              <tr><td>FLVN01</td><td>Vendor Purchasing</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            💬 <strong>Clarified once more:</strong> using the standard BP
            roles directly is perfectly valid and optional custom roles
            are purely a practice-server convenience. It's also fine to
            create a custom BP Role (Z-prefixed) while still pointing its
            <strong>BP Role Category</strong> to a standard category — the
            one setting that must always reference the standard is the
            <strong>BPV (BP View) Standard</strong> field.
          </div>
          <div className="stepper">
            <div className="step">BP Role Categories → New Entries: <strong>ZLVN00</strong> (Vendor FI), Differentiation Type 0, Organization/Person Group checked → Save. Repeat for <strong>ZLVN01</strong> (Vendor Purchasing).</div>
            <div className="step">BP Roles → New Entries: <strong>ZLVN00</strong>, BP Role Category ZLVN00, BPV Standard <strong>FLVN00</strong> → Save. Repeat: <strong>ZLVN01</strong>, BP Role Category ZLVN01, BPV Standard <strong>FLVN01</strong> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 18: BP number range vendor - different number --> */}
        <div className="card red">
          <h2><span className="badge">18</span> BP Number Range for Vendor — The "Different Number" Scenario</h2>
          <div className="callout red">
            💡 Deliberately demonstrating the earlier-discussed rule: since
            clients normally want Vendor Number ≠ BP Number, this BP range
            uses a <strong>completely different interval</strong> from the
            vendor number range, with <strong>External left
              unchecked</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Vendor Number Range (V1)</td><td>~250000-series (from Step 13)</td></tr>
              <tr><td>BP Number Range (V1)</td><td>900200–900299</td></tr>
              <tr><td>External</td><td><strong>Unchecked</strong> — numbers are intentionally different</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 19: Groupings, Field Groupings, Direction, Number assignment --> */}
        <div className="card gold">
          <h2><span className="badge">19</span> BP Groupings, Field Groupings, Direction &amp; Number Assignment — Vendor</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Entries</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Define Groupings and Assign Number Ranges</td><td>V001 → Number Range V1 (the 900200–900299 BP range)</td></tr>
              <tr><td>Field Groupings (Configure Field Attributes per BP Role)</td><td><strong>Required this time</strong> — new BP Roles (ZLVN00/ZLVN01) were created → New Entries: ZLVN00, ZLVN01</td></tr>
              <tr><td>Define BP Role for Direction Vendor to BP</td><td>Vendor Account Group V001 → ZLVN00; V001 → ZLVN01</td></tr>
              <tr><td>Define Number Assignment for Direction Vendor to BP</td><td>Vendor Account Group V001, BP Grouping V001 — <strong>do NOT check Same Number</strong> (numbers differ; checking it here would cause an error)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 20: Migrate vendor --> */}
        <div className="card indigo">
          <h2><span className="badge">20</span> Migrate Vendor Master to BP</h2>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">MDS_LOAD_COCKPIT</span> → double-click <strong>Vendor → Business Partner</strong> (a different conversion object from the Customer one used earlier).</div>
            <div className="step">Account Group, Include/Specified Values/Single Value <strong>V001</strong> → Execute → Monitor.</div>
            <div className="step">Click <strong>Q</strong> (Queue) → <strong>Register and Activate Queue</strong> (first time only) → select the line → Execute to completion.</div>
            <div className="step">Verify via <span className="tcode">SE16N</span> on table <strong>BUT000</strong>, BP Grouping <strong>V001</strong> — the two test vendors now appear with new BP numbers <strong>900200</strong> and <strong>900201</strong>.</div>
            <div className="step">Verify via T-code <span className="tcode">BP</span> → <strong>900200</strong> → double-click BP Role <strong>ZLVN00</strong> → <strong>Vendor General Data</strong> — shows the <strong>original Vendor Number</strong> (from the ~250000 series), confirming it is genuinely different from the BP number (900200), exactly as configured.</div>
          </div>
        </div>

        {/* <!-- Section 21: Coming up / plan --> */}
        <div className="card green">
          <h2><span className="badge">🔜</span> Coming Up &amp; Practice Plan</h2>
          <div className="callout green">
            💡 Next class: remaining <strong>field mappings</strong>,
            <strong>Contact Person</strong> configuration, and common
            real-time errors. Everyone should use the coming week to
            <strong>complete their own migration practice</strong> — after
            next week's class, a dedicated <strong>2–3 day window
              (including a Sunday)</strong> will be given specifically to
            finish all migrations, since the practice system will then be
            handed over for <strong>technical migration</strong> (discussed
            further next week).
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
              <tr><td>"Assign Customer Industry to BP Industry" has two sub-activities — what are they, and why are both needed?</td><td>Define Outgoing Industry Mapping and Define Incoming Industry Mapping — both directions must be mapped, or migrations involving that field will continue to error even after one direction is configured</td></tr>
              <tr><td>Do all four partner functions (Sold-to, Ship-to, Payer, Bill-to) need to share one number range?</td><td>No — each can have its own separate number range, or they can share one; it's a design/client choice, demonstrated both ways across this course</td></tr>
              <tr><td>Which partner functions are typically assigned to the Sold-to account group in Partner Determination?</td><td>All four — SP, SH, PY, BP — since a sold-to party can default to every role unless overridden by its own ship-to/payer/bill-to record</td></tr>
              <tr><td>Who is responsible for collecting Vendor data in a real migration project?</td><td>The MM (Materials Management) consultant — the same four data items (total vendors, account groups and their vendors, account groups with number ranges, From/To/External) collected the same way as for Customers</td></tr>
              <tr><td>Why do most clients want Vendor Number different from BP Number, unlike Customer Number?</td><td>BP uses one shared number range pool across both Customers and Vendors; since Customer = BP is nearly universal, Vendor = BP would risk a number series clash unless the customer and vendor series happen to never overlap — uncommon in practice</td></tr>
              <tr><td>What must be configured before a Vendor Master (XK01) can be created?</td><td>A Purchasing Organization, assigned to the Company Code and to the relevant Plant(s)</td></tr>
              <tr><td>What causes a Partner Determination error the first time a vendor is saved under a new account group, and how is it fixed?</td><td>No permissible partner roles have been defined yet for that account group; fixed via SPRO → Materials Management → Purchasing → Partner Determination → Partner Roles → Define Permissible Partner Roles per Account Group</td></tr>
              <tr><td>Must a custom BP Role's BP Role Category also be custom?</td><td>No — a custom BP Role can reference a standard BP Role Category; the field that must always point to standard is BPV (BP View) Standard</td></tr>
              <tr><td>When is Field Groupings (Configure Field Attributes per BP Role) required again?</td><td>Whenever a brand-new BP Role is created — as with ZLVN00/ZLVN01 here — unlike reusing an existing role, which can skip this step</td></tr>
              <tr><td>What setting in "Define Number Assignment for Direction Vendor to BP" reflects a deliberately different Vendor/BP number scenario?</td><td>Leaving "Same Number" unchecked — checking it when the ranges genuinely differ causes an error</td></tr>
              <tr><td>Which conversion object in MDS_LOAD_COCKPIT is used for vendors, versus customers?</td><td>"Vendor → Business Partner" versus "Customer → Business Partner" — two separate objects in the same cockpit</td></tr>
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
              <tr><td><span className="tcode">XDN1</span></td><td>Define/change Customer number range intervals</td></tr>
              <tr><td><span className="tcode">BUCF</span></td><td>Define/change BP number range intervals</td></tr>
              <tr><td><span className="tcode">OVT0</span></td><td>Define Customer Account Group</td></tr>
              <tr><td><span className="tcode">VOPAN</span></td><td>Partner Determination — Account Group Function Assignment</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>Create a Customer (Sold-to/Ship-to/Payer/Bill-to)</td></tr>
              <tr><td><span className="tcode">XK01</span></td><td>Create a Vendor Master</td></tr>
              <tr><td><span className="tcode">MDS_LOAD_COCKPIT</span></td><td>Run the Customer→BP or Vendor→BP migration cockpit</td></tr>
              <tr><td><span className="tcode">BP</span></td><td>Display/maintain a Business Partner and verify migrated roles/data</td></tr>
              <tr><td><span className="tcode">SE16N</span></td><td>Display table contents — used here on BUT000 to cross-check migration counts</td></tr>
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
              <tr><td>Incoming Industry Mapping</td><td>001→001, 002→002, 003→003 (completes the outgoing mapping done previously)</td></tr>
              <tr><td>Partner Function customer number ranges</td><td>Sold-to Y6 (300600–699), Ship-to Y7 (300700–799), Payer Y8 (300800–899), Bill-to Y9 (300900–999)</td></tr>
              <tr><td>Partner Function BP number ranges</td><td>Same intervals as customer, External checked on all four</td></tr>
              <tr><td>Partner Function account groups</td><td>Y006 (Sold-to, from 0001), Y007 (Ship-to, from 0002), Y008 (Payer, from 0003), Y009 (Bill-to, from 0004)</td></tr>
              <tr><td>Partner Determination per account group</td><td>Y006: SP/SH/PY/BP; Y007: SH; Y008: PY; Y009: BP</td></tr>
              <tr><td>Customer numbers created</td><td>Sold-to 300600, Ship-to 300700, Payer 300800, Bill-to 300900 — linked via Partner Functions on 300600</td></tr>
              <tr><td>Vendor account group</td><td>V001 (from standard 0001), Number Range V1</td></tr>
              <tr><td>Purchasing Organization</td><td>Y100, assigned to Company Code Y100 and Plants Y100/Y200</td></tr>
              <tr><td>Vendor BP roles</td><td>ZLVN00 (FI, BPV Standard FLVN00), ZLVN01 (Purchasing, BPV Standard FLVN01)</td></tr>
              <tr><td>Vendor BP number range</td><td>V1, 900200–900299, External unchecked (deliberately different from vendor number)</td></tr>
              <tr><td>Vendor Number Assignment</td><td>Vendor Account Group V001 / BP Grouping V001, Same Number unchecked</td></tr>
              <tr><td>Migrated vendor BP numbers</td><td>900200, 900201 (distinct from their ~250000-series vendor numbers)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture closed out two loose ends from the field-mapping
            topic — confirming the rebate error remains open and only
            testable in the designated system, and fixing a second
            Industry-mapping gap by adding <strong>Define Incoming
              Industry Mapping</strong> alongside the earlier outgoing
            mapping. It then built the complete
            <strong>Partner Function scenario</strong> — Sold-to,
            Ship-to, Payer, and Bill-to — each with its own number range,
            account group, and partner-determination assignment, linked
            together via the Sold-to customer's Partner Functions tab and
            migrated/verified together. The second half began the
            <strong>Vendor Master-to-BP</strong> side of BP Configuration:
            the real-time rule that Customer=BP is standard but Vendor=BP
            is usually avoided (since BP is one shared number pool), the
            Purchasing Organization prerequisites for XK01, a first-time
            Partner Determination fix for the new vendor account group,
            custom Vendor BP Roles (ZLVN00/ZLVN01), a deliberately
            different BP number range to demonstrate the Vendor≠BP
            scenario, and a successful migration verified in both BUT000
            and T-code BP.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li>
              <strong>Every mapped field has two directions</strong> —
              Outgoing and Incoming — configure both, or migrations will
              intermittently fail depending on direction
            </li>
            <li>
              <strong>Partner Functions can use shared or separate number
                ranges</strong> — know both patterns, since real clients
              choose differently
            </li>
            <li>
              <strong>Vendor ≠ BP is the real-world default</strong>,
              opposite of Customer = BP — don't assume the same number
              rule applies to both sides
            </li>
            <li>
              <strong>XK01 needs a Purchasing Organization first</strong> —
              a first-time Vendor Master creation always surfaces this and
              the Partner Determination gap together
            </li>
            <li>
              <strong>Field Groupings is required whenever a new BP Role
                is created</strong> — remember this contrast with reusing an
              existing role
            </li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> remaining field mappings,
            Contact Person configuration, and common real-time migration
            errors — then a dedicated window to finish all practice
            migrations before technical migration begins.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 11 Notes — Partner Functions &amp; Vendor-to-BP
        Migration 🎓
      </p>
    </div>
  );
};

export default Hana11;
