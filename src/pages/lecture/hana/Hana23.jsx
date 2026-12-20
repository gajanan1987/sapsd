const Hana23 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-gold">
        <h1>🏗️ Lecture HANA 23 — Greenfield Implementation: Enterprise Structure &amp; BP Configuration</h1>
        <p>
          SAP SD on S/4HANA | The new Greenfield server — hosts file recap,
          creating company code Y100 and plants Y100 / Y200 by copying standard,
          sales organization, distribution channel, divisions, storage
          locations, shipping points and all assignments, the material ledger
          check, the five BP activation steps, and BP-to-customer configuration
          from scratch ending with a test BP
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Context --> */}
        <div className="card gold">
          <h2><span className="badge">↩️</span> Where We Are</h2>
          <div className="callout blue">
            💡 The <strong>migration project</strong> part of the course is
            over. From today the class works on a <strong>new
              server</strong> — the <strong>Greenfield implementation</strong>
            (a fresh S/4HANA implementation, not a conversion from ECC).
            Everything is configured <strong>from scratch</strong>: enterprise
            structure first, then business partner configuration, then (next
            class) credit management.
          </div>
          <div className="callout gold">
            📌 <strong>Terminology note:</strong> "S-Farena / Esperana" is
            S/4HANA, "a mix one / a mix three" is <code>OMX1</code> /
            <code>OMX3</code>, "VOPAN" is the partner determination T-code
            <code>VOPA</code>, "OBT0" is the customer account group transaction
            (<code>OBD2</code> in standard SAP), "BPRL / BPRO" is the BP role.
            The recording is noisy; unclear items are marked "as heard".
          </div>
        </div>

        {/* <!-- Section 1: Hosts file --> */}
        <div className="card red">
          <h2><span className="badge">1</span> Hosts File — Recap for the New Server</h2>
          <div className="callout red">
            ⚠️ A student could not open the Fiori / BRF+ link and had missed the
            note, so the steps were repeated. <strong>Without the hosts-file
              line, the link will not open.</strong>
          </div>
          <div className="stepper">
            <div className="step"><strong>Windows + R</strong> → type <code>drivers</code> → open the <strong>etc</strong> folder.</div>
            <div className="step">Right-click the <strong>hosts</strong> file → <strong>Send to → Desktop</strong> (the file cannot be changed directly in the folder).</div>
            <div className="step">Open the Desktop copy with <strong>Notepad</strong> → go to the last line → press <strong>Enter</strong> for a new line → type the IP address <code>144.48.75.51</code>, press <strong>Tab</strong>, then the system host name given by the trainer → <strong>Save</strong>. No further line is required.</div>
            <div className="step">Move the edited file back into the <strong>etc</strong> folder, then <strong>open it again from etc and check that the change is there</strong>. After that the Desktop copy can be deleted and the link will open.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the host name after the Tab is garbled in
            the audio ("…system… .test.com"). Use the exact name from the
            trainer's note.
          </p>
        </div>

        {/* <!-- Section 2: Enterprise structure --> */}
        <div className="card teal">
          <h2><span className="badge">2</span> Enterprise Structure on the Greenfield Server</h2>
          <div className="callout teal">
            💡 <strong>Student Q&amp;A:</strong> "We already migrated company
            code Y100 — how does the system allow it again?" Answer: this is a
            <strong>new Greenfield server</strong>; the migration concept is
            done and we now configure afresh.
          </div>
          <div className="callout red">
            ⚠️ <strong>Rule:</strong> a <strong>company code and a plant cannot
              be created with New Entries</strong> — you must <strong>copy them
                from the standard</strong> ones (company code <code>0001</code>,
            plant <code>1010</code>); otherwise you will get errors in later
            configuration. Everything else can be defined as new entries.
          </div>
          <h3>Step 1 — Company Code (Copy)</h3>
          <div className="stepper">
            <div className="step"><code>SPRO → Enterprise Structure → Definition → Financial Accounting → Edit, Copy, Delete, Check Company Code</code> → <strong>Copy Org. Object</strong> → from company code <code>0001</code> to <code>Y100</code>.</div>
            <div className="step">Answer the prompts: copy G/L accounts → <strong>Yes</strong>; copy assignment of controlling area → <strong>Yes</strong>; customizing settings inconsistent … → Continue; "Do you really want to transport number ranges?" → <strong>No</strong>. Create the transport request → Save → Continue. Maintain the company code name.</div>
          </div>
          <h3>Step 2 — Plants (Copy)</h3>
          <div className="stepper">
            <div className="step"><code>Enterprise Structure → Definition → Logistics – General → Define, Copy, Delete, Check Plant</code> → Copy Org. Object → from plant <code>1010</code> to <code>Y100</code> → Continue (number ranges: <strong>No</strong>).</div>
            <div className="step">Repeat for the second plant: from <code>1010</code> to <code>Y200</code>.</div>
            <div className="step"><strong>Assign Plant to Company Code</strong> (Enterprise Structure → Assignment → Logistics – General): because the plants were copied, the new plants are still assigned to the standard company code. <strong>Delete those entries</strong> (plants <code>Y100</code>, <code>Y200</code> assigned to the standard company code), then create new entries: company code <code>Y100</code> with plants <code>Y100</code> and <code>Y200</code> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 3: Material ledger check --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> Material Ledger / Valuation Check — OMX1 &amp; OMX3</h2>
          <div className="callout orange">
            💡 This is an <strong>MM activity</strong>, but in the practice
            system if the status is bad you <strong>cannot proceed</strong>, so
            check it every time after creating plants.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">OMX1</span> → check plants <code>Y100</code> and <code>Y200</code>: <strong>Material Ledger Active</strong> and <strong>Price Determination = 2</strong>.</div>
            <div className="step">If the status is not green, go to <span className="tcode">OMX3</span> → assign the material ledger type <code>9000</code> to <code>Y100</code> and <code>Y200</code> (as heard) → Save → return to <span className="tcode">OMX1</span> and confirm: material ledger active, price determination 2 → Save.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the setting entered in OMX3 is heard as
            "material … type 9000" (material ledger type). Confirm the value in
            your system.
          </p>
        </div>

        {/* <!-- Section 4: SD org structure --> */}
        <div className="card purple">
          <h2><span className="badge">4</span> Sales &amp; Logistics Organization — Define and Assign</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Element</th>
                <th>How</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Sales Organization</td><td>Define (no copy needed); defaults arrive from the standard</td><td><code>Y100</code> — statistics currency, country, currency and calendar as copied (heard: DE, EUR, calendar 01); name maintained</td></tr>
              <tr><td>Distribution Channel</td><td>Enterprise Structure → Definition → Sales and Distribution → Define Distribution Channel → New Entries</td><td><code>Y1</code> (in real projects you see only one or two entries)</td></tr>
              <tr><td>Division</td><td>Define Division → New Entries</td><td><code>Y1</code>, <code>Y2</code> (two divisions)</td></tr>
              <tr><td>Sales Office / Sales Group</td><td>Not required</td><td>—</td></tr>
              <tr><td>Storage Location</td><td>Materials Management → Maintain Storage Location. The copied plants bring all the standard storage locations — <strong>select all and delete</strong>, then New Entries</td><td>Plant <code>Y100</code> → FG storage location; plant <code>Y200</code> → FG storage location</td></tr>
              <tr><td>Shipping Point</td><td>Logistics Execution → Define Shipping Point (<strong>do not copy</strong>) → New Entries</td><td><code>Y100</code> and <code>Y200</code>; the load-time / pick-pack determination fields are kept as they come (as heard)</td></tr>
            </tbody>
          </table>
          <h3>Assignments</h3>
          <div className="stepper">
            <div className="step"><strong>Assign Sales Organization to Company Code:</strong> <code>Y100 → Y100</code>.</div>
            <div className="step"><strong>Assign Distribution Channel to Sales Organization:</strong> <code>Y100 / Y1</code>.</div>
            <div className="step"><strong>Assign Division to Sales Organization:</strong> <code>Y100 / Y1</code> and <code>Y100 / Y2</code>.</div>
            <div className="step"><strong>Set Up Sales Area:</strong> <code>Y100 / Y1 / Y1</code> and <code>Y100 / Y1 / Y2</code>.</div>
            <div className="step"><strong>Assign Sales Organization – Distribution Channel to Plant:</strong> <code>Y100 / Y1</code> to plants <code>Y100</code> and <code>Y200</code> (as heard: <code>Y100 / Y1 / Y200</code>).</div>
            <div className="step"><strong>Assign Shipping Point to Plant</strong> (Logistics Execution → Shipping → Basic Shipping Functions → Shipping Point and Goods Receiving Point Determination): select plant <code>Y100</code> → shipping point <code>Y100</code>; plant <code>Y200</code> → shipping point <code>Y200</code> → Save.</div>
          </div>
          <div className="callout gold">
            🔧 <strong>Always remember</strong> to cross-check <span className="tcode">OMX1</span>
            / <span className="tcode">OMX3</span> after defining plants, as in Section 3.
          </div>
        </div>

        {/* <!-- Section 5: BP activation steps --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> BP Activation Steps (Greenfield)</h2>
          <div className="callout indigo">
            💡 Five activation steps. In Greenfield only the directions
            <strong>BP to customer and BP to vendor</strong> are needed.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Step</th>
                <th>Path / Setting</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><strong>Activate Creation of Post-Processing Orders</strong></td><td><code>SPRO → Cross-Application Components → General Application Functions → Post-Processing Office → Business Processes</code>. Check <code>CVI_03</code> (BP to customer) and <code>CVI_04</code> (BP to vendor) are <strong>active</strong></td></tr>
              <tr><td>2</td><td><strong>Synchronization Objects</strong></td><td><code>Cross-Application Components → Master Data Synchronization → Synchronization Control → Synchronization Objects</code>. BP, customer and vendor should be there</td></tr>
              <tr><td>3</td><td><strong>Activate PPO Request for Platform Objects in the Dialog</strong></td><td>Same path — <strong>BP</strong> must be active</td></tr>
              <tr><td>4</td><td><strong>Activate Synchronization Options</strong></td><td>BP to Customer and BP to Vendor <strong>active</strong></td></tr>
              <tr><td>5</td><td><strong>Activate Contact Person</strong></td><td><code>Master Data Synchronization → Customer/Vendor Integration → Business Partner Settings → Settings for Customer Integration → Field Assignment for Customer Integration → Assign Attributes → Contact Person → Activate Assignment of Contact Person</code></td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔗 <strong>Why not CVI_01 and CVI_02?</strong> They are for
            <strong>customer to BP</strong> and <strong>vendor to BP</strong>
            conversion — needed in a <strong>migration project</strong>, where
            ECC customers and vendors are converted to BPs. In a Greenfield
            implementation there is no ECC data, so only
            <code>CVI_03</code> and <code>CVI_04</code> matter.
          </div>
        </div>

        {/* <!-- Section 6: BP configuration --> */}
        <div className="card cyan">
          <h2><span className="badge">6</span> BP Configuration — BP to Customer, from Scratch</h2>
          <h3>A. BP Roles, Role Categories and Role Groupings</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">SAP Business Partner</span><span className="sep">→</span>
            <span className="node">Business Partner</span><span className="sep">→</span>
            <span className="node">Basic Settings</span><span className="sep">→</span>
            <span className="node">Business Partner Roles</span><span className="sep">→</span>
            <span className="node">Define BP Roles</span>
          </div>
          <div className="stepper">
            <div className="step"><strong>BP Role Categories</strong> → New Entries → <code>YLCU00</code> (customer FI) and <code>YLCU01</code> (customer SD), differentiation type <code>0</code>, check <strong>Organization, Person, Group</strong> → Save.</div>
            <div className="step"><strong>BP Roles</strong> → New Entries → role <code>YLCU00</code> "Customer FI": BP role category <code>YLCU00</code>, BP view <strong><code>FLCU00</code></strong> (standard). Role <code>YLCU01</code> "Customer SD": category <code>YLCU01</code>, BP view <strong><code>FLCU01</code></strong> → Save.</div>
            <div className="step"><strong>Define BP Role Groupings</strong> → New Entries → a grouping such as <code>YCOMPL</code> ("complete BP", as heard) containing <code>YLCU00</code> and <code>YLCU01</code>.</div>
          </div>
          <div className="callout cyan">
            📖 <strong>Purpose of the role grouping:</strong> until now a customer
            was created <strong>twice</strong> — once with FLCU00 and once with
            FLCU01. With the grouping selected, <strong>one BP shows the sales
              data, company code data and everything together</strong>.
          </div>
          <h3>B. Number Ranges and Groupings</h3>
          <div className="stepper">
            <div className="step"><strong>Find a free interval</strong> first: open the customer number ranges (<span className="tcode">XDN1</span> → Change Intervals) and the BP number ranges and look at the free intervals (the class used the <code>46xxxx</code> series — heard 460000 to 469999; the exact interval is garbled, choose a free one in your system).</div>
            <div className="step"><strong>Customer number range</strong> (<span className="tcode">XDN1</span>): key <code>Y1</code>, the chosen interval, <strong>External checked</strong>.</div>
            <div className="step"><strong>BP number range:</strong> key <code>Y1</code>, <strong>the same interval</strong>, <strong>External unchecked</strong> (internal) → Save. The same interval is used because we want the <strong>same number</strong> for BP and customer.</div>
            <div className="step"><strong>Define Groupings and Assign Number Ranges</strong> (Business Partner → Basic Settings → Number Ranges and Groupings): New Entries → grouping <code>Y001</code>, number range <code>Y1</code> → Save.</div>
          </div>
          <h3>C. Customer Account Group</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">OBD2</span> (heard "OBT0") → <strong>Customer Account Groups</strong> → copy standard <code>0001</code> to <code>Y001</code> → assign number range <code>Y1</code>.</div>
            <div className="step"><strong>Field status:</strong> make <strong>everything optional</strong> — if a field is required, change it to optional (e.g., Accounting: reconciliation account; Shipping: shipping condition; Billing: tax classification) → Save.</div>
          </div>
          <h3>D. Partner Determination and Field Attributes</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VOPA</span> (heard "VOPAN") → <strong>Customer Master</strong> → <strong>Account Groups – Function Assignment</strong> → New Entries → account group <code>Y001</code> with the partner function(s) (heard: <code>SP</code>) → Save. This is the partner determination assignment checked in the previous class.</div>
            <div className="step"><strong>Configure Field Attributes per BP Role</strong> (Business Partner → Basic Settings → Field Groupings): New Entries → BP roles <code>YLCU00</code> and <code>YLCU01</code> → Save.</div>
          </div>
          <h3>E. Direction BP to Customer</h3>
          <div className="stepper">
            <div className="step"><code>SPRO → Cross-Application Components → Master Data Synchronization → Customer/Vendor Integration → Business Partner Settings → Settings for Customer Integration</code> → <strong>Set BP Role Category for Direction BP to Customer</strong> → New Entries → your BP roles <code>YLCU00</code> and <code>YLCU01</code>.</div>
            <div className="step"><strong>Field Assignment for Customer Integration → Assign Keys → Define Number Assignment for Direction BP to Customer</strong> → New Entries → BP grouping <code>Y001</code>, account group <code>Y001</code> → check <strong>Same Number</strong> → Save. This is the last step.</div>
          </div>
        </div>

        {/* <!-- Section 7: Test BP --> */}
        <div className="card green">
          <h2><span className="badge">7</span> Creating a Test BP</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">BP</span> → <strong>Organization</strong> → in the BP role, select the grouping role (<code>YCOMPL</code>) so both views are created together → grouping <code>Y001</code> → name, country and language (the class used D / E-type defaults, as heard).</div>
            <div className="step"><strong>Identification</strong> tab: maintain the <strong>tax category</strong> and a <strong>tax number in the matching format</strong> (the class used tax category <code>DE0</code> with tax number <code>012345678</code>). You cannot enter any number: the length and format must match the tax category, or you get a tax-category error.</div>
            <div className="step"><strong>Company code data:</strong> <code>Y100</code>, reconciliation account.</div>
            <div className="step"><strong>Sales and Distribution:</strong> sales area <code>Y100 / Y1 / Y1</code>; <strong>Shipping:</strong> delivering plant <code>Y100</code>, shipping condition; <strong>Billing:</strong> incoterms <code>CIF</code> with location, payment terms, tax classification <code>1</code> (payment-terms value garbled, as heard) → Save.</div>
          </div>
          <div className="callout green">
            ✅ The BP number is generated from the <code>Y1</code> range, the
            customer is created with the <strong>same number</strong>, and the
            test confirms the BP configuration. "Create customer and see the
            result" — practice until here; credit management follows.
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
              <tr><td>What is the difference between a migration project and a Greenfield implementation?</td><td>Migration converts existing ECC data and configuration to S/4HANA; Greenfield is a new implementation configured from scratch on a new system</td></tr>
              <tr><td>Can you create a company code or plant with New Entries?</td><td>No — copy them from the standard (company code 0001, plant 1010), otherwise later configuration gives errors. Other organization elements can be defined as new entries</td></tr>
              <tr><td>What do you answer to "transport number ranges?" when copying a company code or plant?</td><td>No</td></tr>
              <tr><td>Why must you delete entries in Assign Plant to Company Code after copying a plant?</td><td>The copy keeps the assignment to the standard company code; delete it and assign the plant to your own company code</td></tr>
              <tr><td>What do you do with the storage locations that arrive with a copied plant?</td><td>Select all and delete, then create your own (e.g., FG storage location)</td></tr>
              <tr><td>Which T-codes check the material ledger status of a plant?</td><td>OMX1 (material ledger active, price determination 2) and OMX3 for the assignment if the status is not green</td></tr>
              <tr><td>Which CVI post-processing order objects are needed in Greenfield, and why not the others?</td><td>CVI_03 (BP to customer) and CVI_04 (BP to vendor). CVI_01/02 (customer/vendor to BP) are only for converting existing ECC masters in a migration project</td></tr>
              <tr><td>What are the five BP activation steps?</td><td>Post-processing orders, synchronization objects, PPO request for platform objects, synchronization options, contact person assignment</td></tr>
              <tr><td>What is the purpose of a BP role grouping?</td><td>To create the BP once with all the views (e.g., FI customer and SD customer) instead of creating it twice with separate roles</td></tr>
              <tr><td>Which BP views do the customer roles use?</td><td>FLCU00 (customer FI/company code) and FLCU01 (customer SD/sales)</td></tr>
              <tr><td>How do you get the same BP and customer number?</td><td>Same interval in both number ranges (customer: External checked; BP: External unchecked) and Same Number checked in Define Number Assignment for Direction BP to Customer</td></tr>
              <tr><td>What do you do to the field status of the new customer account group?</td><td>Make required fields optional (e.g., reconciliation account, shipping condition, tax classification)</td></tr>
              <tr><td>Which two direction-BP-to-customer steps are the last in the BP configuration?</td><td>Set BP Role Category for Direction BP to Customer, then Define Number Assignment for Direction BP to Customer</td></tr>
              <tr><td>Why does the BP tax number have to be in a specific form?</td><td>The tax number must match the length/format of the tax category selected; otherwise a tax-category error appears</td></tr>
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
              <tr><td><span className="tcode">OMX1</span></td><td>Check material ledger active and price determination for the plants</td></tr>
              <tr><td><span className="tcode">OMX3</span></td><td>Assign the material ledger type (9000) to the plants if OMX1 is not green</td></tr>
              <tr><td><span className="tcode">XDN1</span></td><td>Customer number ranges (key Y1, External checked)</td></tr>
              <tr><td><span className="tcode">OBD2</span></td><td>Customer account groups (heard "OBT0") — copy 0001 to Y001, field status optional</td></tr>
              <tr><td><span className="tcode">VOPA</span></td><td>Partner determination — customer master account group function assignment (heard "VOPAN")</td></tr>
              <tr><td><span className="tcode">BP</span></td><td>Create the test BP using the role grouping</td></tr>
              <tr><td>SPRO → Enterprise Structure</td><td>Define/copy company code and plants; define sales org, channel, division, storage locations, shipping points; all assignments</td></tr>
              <tr><td>SPRO → Cross-Application Components → Master Data Synchronization / SAP Business Partner</td><td>BP activation steps and BP configuration</td></tr>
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
              <tr><td>Company code</td><td>Y100 — copy of 0001 (copy G/L accounts, controlling area assignment: Yes; number ranges: No)</td></tr>
              <tr><td>Plants</td><td>Y100 and Y200 — copies of 1010; assign to company code Y100 (delete old assignment first)</td></tr>
              <tr><td>Sales organization / channel / divisions</td><td>Y100 / Y1 / Y1 and Y2</td></tr>
              <tr><td>Sales areas</td><td>Y100 / Y1 / Y1 and Y100 / Y1 / Y2</td></tr>
              <tr><td>Storage locations</td><td>One FG storage location per plant (copied ones deleted)</td></tr>
              <tr><td>Shipping points</td><td>Y100 and Y200, assigned to plants Y100 and Y200</td></tr>
              <tr><td>Material ledger</td><td>OMX1: material ledger active, price determination 2; OMX3 type 9000 if needed</td></tr>
              <tr><td>BP activation</td><td>CVI_03 and CVI_04 active; sync objects BP/customer/vendor; PPO request for BP; sync options BP to customer/vendor; contact person assignment</td></tr>
              <tr><td>BP roles</td><td>YLCU00 (view FLCU00), YLCU01 (view FLCU01); role grouping YCOMPL (as heard)</td></tr>
              <tr><td>Number ranges</td><td>Key Y1, same free interval for customer (External) and BP (internal)</td></tr>
              <tr><td>Account group / BP grouping</td><td>Y001 (copy of 0001, all fields optional); BP grouping Y001 → number range Y1</td></tr>
              <tr><td>BP to customer direction</td><td>BP role category YLCU00 / YLCU01; number assignment Y001 ↔ Y001 with Same Number</td></tr>
              <tr><td>Test BP</td><td>Tax category DE0, tax number 012345678 (format must match)</td></tr>
              <tr><td>Next</td><td>Credit management configuration in the Greenfield system</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The lecture opened with a recap of the hosts-file line needed for
            the practice link, and then started the <strong>Greenfield
              implementation</strong> on a new server. The enterprise structure
            was built: company code <code>Y100</code> and plants
            <code>Y100</code> / <code>Y200</code> <strong>copied from the
              standard</strong> (never created with New Entries), plant-to-company-code
            assignment corrected, the material ledger status checked in OMX1 /
            OMX3, and the sales organization <code>Y100</code>, distribution
            channel <code>Y1</code>, divisions <code>Y1</code> / <code>Y2</code>,
            sales areas, storage locations, shipping points and every
            assignment defined. Next came the five <strong>BP activation
              steps</strong> (CVI_03 and CVI_04 only, since there is nothing to
            convert from ECC), and the BP-to-customer configuration from
            scratch: BP role categories, roles with the FLCU00 / FLCU01 views, a
            role grouping to create a complete BP in one go, matching customer
            and BP number ranges, the customer account group <code>Y001</code>
            with all fields optional, partner determination, field attributes,
            the role category for the direction BP to customer and the number
            assignment with Same Number. A test BP — with a tax category and a
            tax number in the right format — completed the exercise. Credit
            management configuration in Greenfield follows next class.
          </p>
        </div>

        {/* <!-- Best Practice --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Copy, don't create, company codes and plants</strong> — and answer No to transporting number ranges</li>
            <li><strong>Delete the copied plant's old assignment</strong> and the copied storage locations</li>
            <li><strong>Check OMX1 after creating plants</strong> — a bad status blocks later steps</li>
            <li><strong>Greenfield needs only CVI_03 and CVI_04</strong>; CVI_01/02 belong to migration</li>
            <li><strong>Role grouping = one BP, all views</strong></li>
            <li><strong>Same number needs three things</strong>: same interval, External set oppositely in customer and BP ranges, and Same Number in the assignment</li>
            <li><strong>Tax number must match the tax category format</strong></li>
          </ul>
          <div className="callout green">
            📅 <strong>Next:</strong> credit management configuration in the Greenfield system.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 23 Notes — Greenfield Implementation: Enterprise Structure &amp; BP Configuration 🎓
      </p>
    </div>
  );
};

export default Hana23;
