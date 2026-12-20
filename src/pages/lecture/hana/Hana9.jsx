const Hana9 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-indigo">
        <h1>
          🧍 Lecture HANA 9 — BP Configuration Begins
        </h1>
        <p>
          SAP SD on S/4HANA | The five BP activation steps, defining
          custom BP Roles and Role Categories, BP number ranges and
          groupings, field groupings, the Customer-to-BP direction
          settings, and finally migrating the practice Customer Master
          data into Business Partner via MDS_LOAD_COCKPIT
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 With the practice data complete (enterprise structure,
            customers, material, CMIR, pricing, credit management, output
            determination, and rebate configuration), this class finally
            begins the <strong>actual BP (Business Partner)
              Configurations</strong> — the real-time, migration-relevant
            topic all the earlier practice data was built to support.
          </div>
          <div className="callout red">
            ⚠️ <strong>Known open issue continues:</strong> the system
            error blocking condition-record maintenance (hit earlier in
            both pricing and the rebate agreement) is still unresolved.
            It is now understood to be specifically a
            <strong>Material field search-help (F4) problem</strong> in
            condition records — other fields are unaffected. Until fixed,
            practice pricing and rebate work by using
            <strong>customer-only condition types</strong> (no Material
            field) — e.g., Customer Rebate, condition type
            <strong>BO03</strong> — or by entering values manually instead
            of via F4 on Material.
          </div>
        </div>

        {/* <!-- Section 1: BP meaning --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> What Is BP, and When Do Configurations Start?</h2>
          <div className="callout teal">
            💡 <strong>BP stands for Business Partner.</strong> In a real
            project, after collecting the four data items discussed
            earlier (total customers, account groups in use, account
            groups with number ranges, number range From/To/External),
            the <strong>BP Configurations</strong> begin.
          </div>
        </div>

        {/* <!-- Section 2: BP Activation Steps --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> BP Activation Steps — Overview</h2>
          <div className="callout orange">
            💡 Five activation steps must be completed before BP roles,
            number ranges, and the customer-to-BP migration can work.
            There is usually no single T-code for these IMG activities —
            use <strong>Additional Information → Display IMG Activity</strong>
            if you need one.
          </div>
        </div>

        {/* <!-- Section 3: Activation Step 1 --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Activation Step 1 — Activate Creation of Post-Processing Orders</h2>
          <p>
            Path: <strong>SPRO → Cross-Application Components → General
              Application Functions → Post Processing Office (Business
              Object) → Activate Creation of Post-Processing Orders</strong>.
          </p>
          <div className="callout blue">
            📌 <strong>Transcription correction:</strong> the four entries
            referenced in the audio as "CVA_01" through "CVA_04" are the
            standard <strong>CVI</strong> (Customer Vendor Integration)
            synchronization objects — <strong>CVI_01</strong> through
            <strong>CVI_04</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Entry</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>CVI_01</td><td>Customer → BP (migrating existing customers to Business Partner)</td></tr>
              <tr><td>CVI_02</td><td>Vendor → BP (migrating existing vendors to Business Partner)</td></tr>
              <tr><td>CVI_03</td><td>BP created in foreground → Customer created automatically in the background</td></tr>
              <tr><td>CVI_04</td><td>BP created in foreground → Vendor created automatically in the background</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 In a brownfield migration, <strong>CVI_01 and CVI_02</strong>
            are the two directions actually used (existing customers and
            vendors becoming BPs); <strong>CVI_03 and CVI_04</strong> apply
            once the system is live on S/4HANA and new master records are
            created BP-first. All four are still maintained and checked
            <strong>Active</strong> here, copying the standard settings.
          </p>
        </div>

        {/* <!-- Section 4: Activation Step 2 --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Activation Step 2 — Synchronization Objects</h2>
          <p>
            Path: <strong>SPRO → Cross-Application Components → Master
              Data Synchronization → Synchronization Control →
              Synchronization Objects</strong>.
          </p>
          <div className="callout red">
            ⚠️ Confirm that <strong>BP</strong>, <strong>Customer</strong>,
            and <strong>Vendor</strong> all appear as active synchronization
            objects here — all three are required for the customer/vendor
            ↔ BP integration to function.
          </div>
        </div>

        {/* <!-- Section 5: Activation Step 3 --> */}
        <div className="card green">
          <h2><span className="badge">5</span> Activation Step 3 — Activate PPO Requests for Platform Objects in Dialog</h2>
          <p>
            Same path as Step 1: <strong>SPRO → Cross-Application
              Components → General Application Functions → Post Processing
              Office → Activate PPO Requests for Platform Objects in
              Dialog</strong>.
          </p>
          <p>Check <strong>BP</strong> as active here as well.</p>
        </div>

        {/* <!-- Section 6: Activation Step 4 --> */}
        <div className="card gold">
          <h2><span className="badge">6</span> Activation Step 4 — Activate Synchronization Options</h2>
          <div className="callout gold">
            💡 In the ECC source system, <strong>Customer → BP</strong> and
            <strong>Vendor → BP</strong> synchronization must be mandatory
            (since existing customers/vendors are migrating to BP). Once
            on S/4HANA, the reverse directions —
            <strong>BP → Customer</strong> and <strong>BP →
              Vendor</strong> — also matter, since BP becomes the leading
            master record there. All <strong>four combinations</strong>
            are configured here, regardless of which system you're
            currently on.
          </div>
        </div>

        {/* <!-- Section 7: Activation Step 5 --> */}
        <div className="card indigo">
          <h2><span className="badge">7</span> Activation Step 5 — Activate Contact Person</h2>
          <p>
            Path: <strong>SPRO → Cross-Application Components → Master
              Data Synchronization → Customer/Vendor Integration → Business
              Partner Settings → Settings for Customer Integration → Field
              Assignment for Customer Integration → Assign Attributes →
              Activate Assignment of Contact Person</strong>.
          </p>
          <p>Check <strong>Contact Person Active</strong> → Save.</p>
        </div>

        {/* <!-- Section 8: Define BP Roles - Standard list --> */}
        <div className="card brown">
          <h2><span className="badge">8</span> Define BP Roles — Standard SD/FI/MM Roles</h2>
          <div className="callout brown">
            📌 <strong>Transcription correction:</strong> the standard
            Vendor roles referenced in the audio ("LVN00/LVN01") are
            <strong>FLVN00</strong> and <strong>FLVN01</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Standard BP Role</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>FLCU00</td><td>Customer — FI (Accounting) role</td></tr>
              <tr><td>FLCU01</td><td>Customer — SD (Sales) role</td></tr>
              <tr><td>FLVN00</td><td>Vendor — FI (Accounting) role</td></tr>
              <tr><td>FLVN01</td><td>Vendor — Purchasing (MM) role</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            💬 <strong>Real-time note:</strong> most real projects use
            these <strong>standard</strong> BP roles directly — it is not
            mandatory to create custom ones. This practice batch creates
            its own copies (<code>ZLCU00</code>, <code>ZLCU01</code>) only
            because everyone shares the same practice server and needs
            isolated role categories to test independently.
          </div>
        </div>

        {/* <!-- Section 9: Define BP Roles - Custom --> */}
        <div className="card cyan">
          <h2><span className="badge">9</span> Define BP Roles — Creating Your Own (ZLCU00 / ZLCU01)</h2>
          <p>
            Path: <strong>SPRO → Cross-Application Components → SAP
              Business Partner → Business Partner → Basic Settings →
              Business Partner Roles → Define BP Roles</strong>.
          </p>
          <h3>9a. BP Role Categories</h3>
          <div className="stepper">
            <div className="step">Double-click <strong>BP Role Categories</strong> → New Entries → <strong>ZLCU00</strong>, description "Customer FI," Differentiation Type <strong>0</strong> (General), check <strong>Organization/Person Group</strong> → Save.</div>
            <div className="step">New Entries again → <strong>ZLCU01</strong>, description "Customer SD," Differentiation Type <strong>0</strong>, check <strong>Organization/Person Group</strong> → Save.</div>
          </div>
          <h3>9b. BP Roles</h3>
          <div className="stepper">
            <div className="step">Double-click <strong>BP Roles</strong> → New Entries → BP Role <strong>ZLCU00</strong> ("Customer FI"), BP Role Category <strong>ZLCU00</strong> (just created), BPV (BP View) Standard <strong>FLCU00</strong> → Save.</div>
            <div className="step">New Entries again → BP Role <strong>ZLCU01</strong> ("Customer SD"), BP Role Category <strong>ZLCU01</strong>, BPV Standard <strong>FLCU01</strong> → Save.</div>
          </div>
          <p className="note-text">
            📌 <strong>BPV (BP View) Standard</strong> is the field-layout
            reference — it tells the system which standard role's screen
            layout/fields your custom role should mirror.
          </p>
        </div>

        {/* <!-- Section 10: BP Number Ranges --> */}
        <div className="card teal">
          <h2><span className="badge">10</span> Define BP Number Ranges</h2>
          <p>
            Path: <strong>SPRO → Cross-Application Components → SAP
              Business Partner → Business Partner → Basic Settings → Number
              Ranges and Groupings → Define Number Ranges</strong>.
          </p>
          <div className="stepper">
            <div className="step">Go to <strong>Change Intervals</strong> — the range <strong>Y3</strong> was already defined and reserved in an earlier practice session (when customer number ranges were created), so no new range is needed here.</div>
            <div className="step">Because the practice setup keeps <strong>Customer Number = BP Number</strong>, confirm the <strong>External</strong> checkbox is set on this BP range.</div>
          </div>
        </div>

        {/* <!-- Section 11: Groupings --> */}
        <div className="card orange">
          <h2><span className="badge">11</span> Define Groupings and Assign Number Ranges</h2>
          <p>Same path as Step 10, sibling activity.</p>
          <div className="stepper">
            <div className="step">New Entries → BP Grouping <strong>Y003</strong>, Number Range <strong>Y3</strong> → Save.</div>
          </div>
          <p className="note-text">
            📌 <strong>BP Grouping</strong> is simply its own new entry —
            it is not copied from an existing standard grouping.
          </p>
        </div>

        {/* <!-- Section 12: Field Groupings --> */}
        <div className="card purple">
          <h2><span className="badge">12</span> Field Groupings</h2>
          <p>
            Path: <strong>SPRO → Cross-Application Components → SAP
              Business Partner → Business Partner → Basic Settings → Field
              Groupings → Configure Field Attributes per BP Role
              Category</strong>.
          </p>
          <div className="stepper">
            <div className="step">New Entries → mention your BP Roles <strong>ZLCU00</strong> and <strong>ZLCU01</strong> → Save.</div>
          </div>
          <div className="callout blue">
            🔗 <strong>What Field Groupings control:</strong> selecting a
            role and drilling into its field groupings (e.g., Customer
            Sales Data) lets you control individual fields seen in BP —
            Delivery Priority, Delivering Plant, Tax Classification Group,
            Sales District, Sales Group, Sales Office, Currency, Price
            Group, Price List, and others. Each field can be set to
            <strong>Suppress</strong> (hidden), <strong>Required</strong>,
            <strong>Optional</strong>, or <strong>Display Only</strong>.
          </div>
          <p className="note-text">
            📌 For this practice setup, only the BP roles are placed here —
            no field attributes are actually changed; the point of this
            step is simply to know that Field Groupings is where such
            control happens.
          </p>
        </div>

        {/* <!-- Section 13: BP Role for Direction Customer to BP --> */}
        <div className="card red">
          <h2><span className="badge">13</span> Define BP Role for Direction: Customer to BP</h2>
          <p>
            Path: <strong>SPRO → Cross-Application Components → Master
              Data Synchronization → Customer/Vendor Integration → Business
              Partner Settings → Settings for Customer Integration → Define
              BP Role for Direction Customer to BP</strong>.
          </p>
          <div className="stepper">
            <div className="step">New Entries → BP Grouping <strong>Y003</strong>, BP Role <strong>ZLCU00</strong> → Save.</div>
            <div className="step">New Entries → BP Grouping <strong>Y003</strong>, BP Role <strong>ZLCU01</strong> → Save.</div>
          </div>
          <p className="note-text">
            📌 This tells the system: whenever a customer under BP
            Grouping Y003 is converted to a Business Partner, assign it
            both the ZLCU00 (FI) and ZLCU01 (SD) roles.
          </p>
        </div>

        {/* <!-- Section 14: Number Assignment --> */}
        <div className="card green">
          <h2><span className="badge">14</span> Define Number Assignment for Direction: Customer to BP</h2>
          <p>
            Path: <strong>SPRO → Cross-Application Components → Master
              Data Synchronization → Customer/Vendor Integration → Business
              Partner Settings → Settings for Customer Integration → Field
              Assignment for Customer Integration → Assign Keys → Define
              Number Assignment for Direction Customer to BP</strong>.
          </p>
          <div className="stepper">
            <div className="step">New Entries → <strong>Customer Account Group</strong> <code>Y003</code>, <strong>BP Grouping</strong> <code>Y003</code>, check <strong>Same Number</strong> (since the practice customer number and BP number are identical) → Enter → Save.</div>
          </div>
        </div>

        {/* <!-- Section 15: Migrate Customer Master to BP --> */}
        <div className="card gold">
          <h2><span className="badge">15</span> Migrate Customer Master to BP — T-Code MDS_LOAD_COCKPIT</h2>
          <div className="callout blue">
            📌 <strong>Transcription correction:</strong> the T-code
            referenced as "MDS_LOAD_COPIC" in the audio is
            <strong>MDS_LOAD_COCKPIT</strong>.
          </div>
          <div className="stepper">
            <div className="step">Before migrating, cross-check the starting counts: table <strong>KNA1</strong> (via SE16N) filtered on Account Group <code>Y003</code> shows the existing customer count (6 entries in class); table <strong>BUT000</strong> (the BP master table) filtered on BP Grouping <code>Y003</code> shows <strong>0 entries</strong>, since nothing has migrated yet.</div>
            <div className="step">Go to <span className="tcode">MDS_LOAD_COCKPIT</span> → double-click <strong>Customer → Business Partner</strong> (the third conversion object in the list).</div>
            <div className="step">Mention Field Name <strong>Account Group</strong>, selection <strong>Include / Specified Values / Single Value</strong>, value <code>Y003</code> (so only customers under this account group are migrated).</div>
            <div className="step">Execute. Go to <strong>Monitor</strong>, click <strong>Q</strong> (Queue) → <strong>Register and Activate Queue</strong> (required only the first time) → select the queue line → Execute.</div>
            <div className="step">All customers under account group Y003 are migrated to BP. Re-checking table <strong>BUT000</strong> for BP Grouping Y003 now shows the same 6 entries, confirming the migration.</div>
          </div>
        </div>

        {/* <!-- Section 16: Verify via BP --> */}
        <div className="card pink">
          <h2><span className="badge">16</span> Verify the Migrated Business Partner — T-Code BP</h2>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">BP</span> → enter the customer/BP number (same number, e.g., <code>300300</code>).</div>
            <div className="step">Double-click BP Role <strong>ZLCU00</strong> → see <strong>General Data</strong> and <strong>Company Code Data</strong> — the Customer Number field confirms it is the same number as before migration.</div>
            <div className="step">Select BP Role <strong>ZLCU01</strong> → see <strong>Sales Area Data</strong>. Click <strong>Sales Areas</strong> — both sales areas created for the customer appear (e.g., Y100/Y1/Y1 and Y100/Y1/Y2); select one and <strong>Transfer</strong> to view its Sales, Shipping, Billing and Partner Functions details.</div>
          </div>
          <p className="note-text">
            📌 Repeat this check for each migrated customer (e.g.,
            <code>300301</code> and onward) to confirm every customer
            carried over both its FI (ZLCU00) and SD (ZLCU01) role data
            correctly, including each customer's partner functions and
            all assigned sales areas.
          </p>
        </div>

        {/* <!-- Section 17: Coming up --> */}
        <div className="card indigo">
          <h2><span className="badge">🔜</span> Coming Up Next Week</h2>
          <div className="callout indigo">
            💡 Next week continues BP practice with additional
            scenarios: <strong>Ship-to Party</strong> and
            <strong>Bill-to Party</strong> conversions, the
            <strong>Vendor-side</strong> BP scenario, and a look at the
            <strong>common errors encountered in real-time</strong> BP
            migration projects.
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
              <tr><td>What does BP stand for, and when do BP configurations start in a real project?</td><td>Business Partner; configurations start after the four data-collection items (customer count, account groups, account groups with number ranges, number range From/To/External) are collected</td></tr>
              <tr><td>What are the five BP activation steps, in order?</td><td>Activate Creation of Post-Processing Orders, Synchronization Objects, Activate PPO Requests for Platform Objects in Dialog, Activate Synchronization Options, Activate Contact Person</td></tr>
              <tr><td>What do CVI_01 through CVI_04 represent?</td><td>CVI_01 Customer→BP, CVI_02 Vendor→BP, CVI_03 BP (foreground)→Customer (background), CVI_04 BP (foreground)→Vendor (background)</td></tr>
              <tr><td>Which synchronization objects must be active for Customer/Vendor Integration to work?</td><td>BP, Customer, and Vendor</td></tr>
              <tr><td>Why are all four synchronization-option directions (Customer↔BP, Vendor↔BP) configured even on an ECC source system?</td><td>Customer→BP and Vendor→BP are mandatory in ECC for migration; BP→Customer and BP→Vendor become relevant once live on S/4HANA, where BP is the leading object, so all four are set up together</td></tr>
              <tr><td>What are the four standard BP roles for Customer and Vendor (FI and Sales/Purchasing)?</td><td>FLCU00 (Customer FI), FLCU01 (Customer SD), FLVN00 (Vendor FI), FLVN01 (Vendor Purchasing)</td></tr>
              <tr><td>Do real projects normally use standard or custom BP roles?</td><td>Standard roles are normally used directly; custom roles are not mandatory — this practice batch creates its own only because of the shared server</td></tr>
              <tr><td>What is BPV (BP View) Standard used for when defining a custom BP Role?</td><td>It points the custom role to a standard role's field/screen layout, so the custom role behaves consistently with its standard counterpart</td></tr>
              <tr><td>What does Field Groupings (Configure Field Attributes per BP Role Category) control?</td><td>Per-field visibility and behavior in the BP transaction — Suppress, Required, Optional, or Display Only — for fields like Delivery Priority, Sales District, Price Group, etc.</td></tr>
              <tr><td>What is the purpose of "Define BP Role for Direction Customer to BP"?</td><td>It specifies which BP role(s) get assigned automatically to a Business Partner when a customer under a given BP Grouping is migrated/converted to BP</td></tr>
              <tr><td>What does the "Same Number" checkbox do in "Define Number Assignment for Direction Customer to BP"?</td><td>Ensures the migrated Business Partner keeps the identical number as the original customer, rather than being assigned a new number from the BP number range</td></tr>
              <tr><td>What T-code runs the actual customer-to-BP migration, and what are its key steps?</td><td>MDS_LOAD_COCKPIT — select the Customer→Business Partner conversion object, filter by Account Group, execute, then register/activate the Queue (Q) in Monitor (first time only) and execute</td></tr>
              <tr><td>Which tables confirm the migration before and after it runs?</td><td>KNA1 (customer master, filtered by account group) before migration, and BUT000 (BP master table, filtered by BP Grouping) — 0 entries before, matching entries after</td></tr>
              <tr><td>How do you verify a specific customer's migrated BP data?</td><td>T-code BP → enter the number → check BP Role ZLCU00 for General/Company Code Data and BP Role ZLCU01 for Sales Area Data, Sales Areas, and Partner Functions</td></tr>
              <tr><td>What is the current workaround for the unresolved condition-record system error?</td><td>It is isolated to the Material field's F4 search help in condition records; practice with customer-only condition types (e.g., Customer Rebate, BO03) or enter values manually instead of via F4 until it is fixed</td></tr>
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
              <tr><td><span className="tcode">MDS_LOAD_COCKPIT</span></td><td>Migration Cockpit — converts existing Customer (or Vendor) master records into Business Partners</td></tr>
              <tr><td><span className="tcode">BP</span></td><td>Display/maintain a Business Partner and its roles (General Data, Company Code Data, Sales Area Data, Partner Functions)</td></tr>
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
              <tr><td>CVI synchronization objects</td><td>CVI_01 (Customer→BP), CVI_02 (Vendor→BP), CVI_03 (BP→Customer), CVI_04 (BP→Vendor) — all checked Active</td></tr>
              <tr><td>Synchronization objects to confirm active</td><td>BP, Customer, Vendor</td></tr>
              <tr><td>Standard BP roles</td><td>FLCU00, FLCU01, FLVN00, FLVN01</td></tr>
              <tr><td>Custom BP role categories</td><td>ZLCU00 (Customer FI), ZLCU01 (Customer SD) — Differentiation Type 0, Organization/Person Group checked</td></tr>
              <tr><td>Custom BP roles</td><td>ZLCU00 (BPV Standard FLCU00), ZLCU01 (BPV Standard FLCU01)</td></tr>
              <tr><td>BP number range</td><td>Y3 (reused from the earlier customer number range), External checked</td></tr>
              <tr><td>BP grouping</td><td>Y003 → Number Range Y3</td></tr>
              <tr><td>Direction Customer→BP role assignment</td><td>BP Grouping Y003 → BP Roles ZLCU00 and ZLCU01</td></tr>
              <tr><td>Number assignment Customer→BP</td><td>Customer Account Group Y003, BP Grouping Y003, Same Number checked</td></tr>
              <tr><td>Migration filter</td><td>Account Group = Y003 (Include, Specified Values, Single Value)</td></tr>
              <tr><td>Verification tables</td><td>KNA1 (6 entries, account group Y003 before migration), BUT000 (0 before, 6 after, BP Grouping Y003)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture finally began the real-time
            <strong>BP (Business Partner) Configurations</strong>,
            starting with the <strong>five activation steps</strong>
            (Post-Processing Orders creation, Synchronization Objects,
            PPO Requests for Platform Objects, Synchronization Options
            across all four Customer/Vendor↔BP directions, and Contact
            Person activation). It then defined custom
            <strong>BP Role Categories and BP Roles</strong>
            (ZLCU00/ZLCU01, mirroring standard FLCU00/FLCU01) — while
            noting real projects normally use the standard roles directly
            — followed by <strong>BP Number Ranges</strong> (reusing the
            earlier Y3 range), <strong>Groupings</strong> (Y003 → Y3), and
            <strong>Field Groupings</strong> (the mechanism for
            controlling individual BP field visibility/requirement per
            role). The Customer-to-BP direction was then wired up via
            <strong>Define BP Role for Direction Customer to BP</strong>
            and <strong>Define Number Assignment for Direction Customer to
              BP</strong> (with Same Number checked, since customer and BP
            numbers match). Finally, the practice customer master data was
            actually <strong>migrated to Business Partner</strong> via
            <strong>MDS_LOAD_COCKPIT</strong>, filtered by account group,
            verified against tables KNA1 and BUT000 before and after, and
            checked customer-by-customer in T-code <strong>BP</strong>
            across both the FI (ZLCU00) and SD (ZLCU01) roles. The
            long-running material-search condition-record error remains
            open, with customer-only condition types or manual entry as
            the current workaround.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li>
              <strong>Five activation steps come first</strong> — skipping
              any of them (especially Synchronization Objects or
              Synchronization Options) will cause the later BP roles,
              number ranges or migration to behave unpredictably
            </li>
            <li>
              <strong>Standard BP roles are the real-world default</strong>
              — treat custom roles as a practice-server workaround, not
              the norm
            </li>
            <li>
              <strong>"Same Number" is the single most important checkbox</strong>
              in this entire topic when a client wants Customer Number =
              BP Number — get it wrong and every migrated record gets a
              new, mismatched number
            </li>
            <li>
              <strong>Always cross-check KNA1 vs. BUT000</strong> before and
              after running MDS_LOAD_COCKPIT — it's the simplest proof the
              migration actually worked
            </li>
            <li>
              Verify migrated data <strong>role by role in T-code
                BP</strong> — General/Company Code Data under the FI role,
              Sales Area Data and Partner Functions under the SD role
            </li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> Ship-to/Bill-to party
            scenarios, the Vendor-side BP conversion, and common real-time
            BP migration errors.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 9 Notes — BP Configuration Begins 🎓
      </p>
    </div>
  );
};

export default Hana9;
