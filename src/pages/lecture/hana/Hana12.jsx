const Hana12 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-brown">
        <h1>🔍 Lecture HANA 12 — Pre-Migration Reports &amp; Contact Person Field Mappings</h1>
        <p>
          SAP SD on S/4HANA | The Pre-Check Upgradation (CVI) report and the
          Simplification Item Check with its return codes, then the
          three-step field mappings for contact person data — departments,
          functions, authority, VIP indicator, marital status and legal form
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 By now the BP configuration and customer migration have been
            practised. Today adds the two <strong>reports that must be run
              before technical migration</strong> and continues the
            <strong>field mappings</strong>, this time for the
            <strong>contact person</strong> scenario.
          </div>
          <h3>Optional Practice Loop (to Repeat the Regular Process)</h3>
          <p>
            To practise the whole sequence again with fresh data, repeat the
            regular steps (details in the earlier lectures):
          </p>
          <div className="stepper">
            <div className="step">Define the <strong>customer number range</strong> (<span className="tcode">XDN1</span>): check Free Intervals, take a gap of 99 (e.g., 301200–301299, range <code>Y4</code>), and check the same series is free in <span className="tcode">BUCF</span>; create the <strong>BP number range</strong> with External checked for the same numbers.</div>
            <div className="step">Create the <strong>account group</strong> (<span className="tcode">OVT0</span>, copy <code>0001</code> to your own, e.g., <code>Y010</code>) with that number range.</div>
            <div className="step"><strong>Partner determination</strong> (<span className="tcode">VOPAN</span>): map SP, SH, PY and BP to the new account group.</div>
            <div className="step">Create customers with the new account group (e.g., <code>301200</code>, <code>301201</code>).</div>
          </div>
        </div>

        {/* <!-- Section 1: Pre-check upgradation report --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Report 1 — Pre-Check Upgradation Report (BP / CVI Errors)</h2>
          <div className="callout teal">
            💡 This report displays the <strong>errors related to BP
              configurations or CVI</strong> (Customer Vendor Integration). In a
            real project you generate it and check whether there are any
            errors or any <strong>account groups missing</strong> from the BP
            configuration.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Program</td><td><code>PRECHECK_UPGRADATION_REPORT</code></td></tr>
              <tr><td>How to run</td><td><span className="tcode">SA38</span> — enter the program name and execute</td></tr>
              <tr><td>Direct T-codes</td><td>An older T-code (heard as <code>CVA_PRECHECK_UPGRADE</code>) and a newer one that works only on the latest version (the audio is unclear — verify the exact name in your system); both give the same result, so use whichever your version supports</td></tr>
              <tr><td>Practice-system status</td><td>The report was not available — the related <strong>SAP Note</strong> has to be downloaded and applied first; this is done later</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔑 <strong>SA38 vs. SE38:</strong> in real time you can use either
            depending on authorizations, but the <strong>functional team does
              not have authorization for SE38</strong> — always use
            <span className="tcode">SA38</span> to execute programs.
          </div>
        </div>

        {/* <!-- Section 2: Simplification item check --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Report 2 — Simplification Item Check Report</h2>
          <div className="callout orange">
            💡 This report displays the <strong>errors related to all
              modules</strong>. Errors carry a <strong>return code</strong>, and
            errors with a high return code must be resolved — otherwise the
            system will <strong>not be allowed to go for technical
              migration</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Program</td><td><code>/SDF/RC_START_CHECK</code></td></tr>
              <tr><td>How to run</td><td><span className="tcode">SA38</span> → enter the program name → execute, and execute again inside; it takes some time</td></tr>
              <tr><td>View the result</td><td>Click <strong>Check Consistency for All</strong> — the errors are listed by area, each with a return code</td></tr>
            </tbody>
          </table>
          <h3>Return Codes — What to Resolve</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Return Code</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>8 and above</strong></td><td>Must be resolved immediately — technical migration is not allowed otherwise</td></tr>
              <tr><td><strong>7</strong></td><td>Also to be resolved (as concluded in class)</td></tr>
              <tr><td><strong>4</strong></td><td>Only a warning message — can be skipped</td></tr>
              <tr><td><strong>Below 7</strong></td><td>Can be skipped</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 During class the rule was first stated as "above 7 must be
            resolved, 7 or below can be skipped" and then corrected to
            <strong>"7 and above must be resolved; below 7 can be skipped"</strong>
            — the corrected rule is the one recorded here.
          </p>
          <h3>The Practice System's Result</h3>
          <p>
            Five items were found, grouped under areas such as master data /
            BP, general checks, Plant Maintenance (PM), Logistics General and
            FI. All of them carried return code 8 except the last, which
            carried 7 — so every one needed resolving before technical
            migration.
          </p>
          <div className="callout red">
            ⚠️ <strong>Master data / BP error:</strong> the message says
            customers or suppliers (suppliers = vendors) are <strong>not
              synchronized with Business Partners</strong>. Even <strong>one
                customer or vendor</strong> not migrated to BP raises this error —
            migrate that customer/vendor to BP and the error clears.
          </div>
          <div className="callout green">
            ✅ <strong>Who resolves what in real time:</strong> every module
            consultant runs the program and resolves the errors of their own
            module. Technical migration can start <strong>only after all
              modules' errors are cleared</strong>. In practice you mostly see
            <strong>SD/MM</strong> errors (customers and vendors not migrated
            to BP — "master data / BP") and <strong>FI</strong> errors (handled
            by the FI consultants). Migration projects therefore mainly
            involve <strong>SD, MM and FI</strong> consultants.
          </div>
        </div>

        {/* <!-- Section 3: Field mapping pattern --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Field Mappings — Contact Person Scenario</h2>
          <div className="callout purple">
            💡 When customers are migrated, their <strong>contact persons are
              migrated along with them</strong>. The contact person's coded
            fields (department, function, authority, VIP indicator, marital
            status, legal form) must be <strong>mapped</strong> from the
            customer side to the BP side. The contact-person scenario itself
            is shown tomorrow; today covers the mappings.
          </div>
          <h3>The Same Three Steps for Every Field</h3>
          <div className="stepper">
            <div className="step"><strong>Step 1 — Customer side:</strong> see the existing values (standard ones plus any extra in the ECC system) and copy them to Excel.</div>
            <div className="step"><strong>Step 2 — BP side:</strong> check the matching BP values; <strong>create any value that exists in ECC but not in BP</strong> (new entries).</div>
            <div className="step"><strong>Step 3 — Assignment:</strong> assign each customer value to its BP value.</div>
          </div>
          <div className="callout blue">
            🧭 <strong>The Step 3 path is the same for every contact person
              field</strong>, only the last node changes:
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">Master Data Synchronization</span><span className="sep">→</span>
            <span className="node">Customer/Vendor Integration</span><span className="sep">→</span>
            <span className="node">Business Partner Settings</span><span className="sep">→</span>
            <span className="node">Settings for Customer Integration</span><span className="sep">→</span>
            <span className="node">Field Assignment for Customer Integration</span><span className="sep">→</span>
            <span className="node">Assign Attributes</span><span className="sep">→</span>
            <span className="node">Contact Person</span>
          </div>
          <p className="note-text">
            📌 In the assignment screens, the customer-side column is the
            <strong>customer (CVI)</strong> value and the other column is the
            <strong>BP</strong> value; the two codes can differ in length or
            value, as long as each customer value is assigned a BP value.
          </p>
        </div>

        {/* <!-- Section 4: Departments --> */}
        <div className="card indigo">
          <h2><span className="badge">3.1</span> Field 1 — Department Numbers</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Path</th>
                <th>What to Do</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1 — Customer</td>
                <td>SPRO → Sales and Distribution → Master Data → Business Partners → Contact Person → <strong>Define Standard Departments</strong></td>
                <td>Standard departments 1–10 exist; copy them to Excel and add any extra departments found in the client's ECC system</td>
              </tr>
              <tr>
                <td>2 — BP</td>
                <td>SPRO → Cross-Application Components → SAP Business Partner → Business Partner Relationships → Contact Person → <strong>Define Departments</strong></td>
                <td>The same standard 1–10 exist. If ECC has extra departments (e.g., a new <em>Pre-Sales</em> department, code <code>0011</code>), <strong>create the same one here</strong> (New Entries)</td>
              </tr>
              <tr>
                <td>3 — Assign</td>
                <td>…Field Assignment for Customer Integration → Assign Attributes → Contact Person → <strong>Assign Department Numbers for Contact Person</strong></td>
                <td>New Entries — customer department → BP department (the BP code can differ). Save</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 5: Functions --> */}
        <div className="card green">
          <h2><span className="badge">3.2</span> Field 2 — Functions of Contact Person</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Path</th>
                <th>What to Do</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1 — Customer</td>
                <td>SPRO → Sales and Distribution → Master Data → Business Partners → Contact Person → <strong>Define Contact Person Functions</strong></td>
                <td>Copy the existing functions to Excel</td>
              </tr>
              <tr>
                <td>2 — BP</td>
                <td>SPRO → Cross-Application Components → SAP Business Partner → Business Partner Relationships → Contact Person → <strong>Define Functions</strong></td>
                <td>Review the BP functions — the <strong>codes differ</strong> (customer side is two digits, BP side is four digits); create any missing ones</td>
              </tr>
              <tr>
                <td>3 — Assign</td>
                <td>…Assign Attributes → Contact Person → <strong>Assign Functions of Contact Person</strong></td>
                <td>Assign each customer function to the matching BP function. Save</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 6: Authority --> */}
        <div className="card gold">
          <h2><span className="badge">3.3</span> Field 3 — Authority of Contact Person (Power of Attorney)</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Path</th>
                <th>What to Do</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1 — Customer</td>
                <td>SPRO → Sales and Distribution → Master Data → Business Partners → Contact Person → <strong>Define Authority</strong></td>
                <td>Copy the authority values to Excel</td>
              </tr>
              <tr>
                <td>2 — BP</td>
                <td>Business Partner Relationships → Contact Person → <strong>Authority</strong> (the BP name for it is <strong>Power of Attorney</strong>)</td>
                <td>Values include general authority, decision maker, joint decision maker and no authority; a <strong>blank</strong> entry can be created on the BP side so an unmaintained customer value has something to map to</td>
              </tr>
              <tr>
                <td>3 — Assign</td>
                <td>…Assign Attributes → Contact Person → <strong>Assign Authority of Contact Person</strong></td>
                <td>New Entries — assign each customer authority to a Power of Attorney value (several customer values can be mapped to the same BP value). Save</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The audio for this field is heavily garbled; the exact list of
            Power of Attorney values should be read from your own system's
            Step 2 screen.
          </p>
        </div>

        {/* <!-- Section 7: VIP --> */}
        <div className="card red">
          <h2><span className="badge">3.4</span> Field 4 — VIP Indicator</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Path</th>
                <th>What to Do</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1 — Customer</td>
                <td>SPRO → Sales and Distribution → Master Data → Business Partners → Contact Person → <strong>Define VIP Indicator</strong></td>
                <td>Values <code>1</code> and <code>2</code> exist</td>
              </tr>
              <tr>
                <td>2 — BP</td>
                <td>Business Partner Relationships → Contact Person → <strong>Define VIP Entries</strong></td>
                <td>Only one entry exists — <strong>create a second one</strong> (e.g., a test "VIP customer" entry) so both customer values have a target</td>
              </tr>
              <tr>
                <td>3 — Assign</td>
                <td>…Assign Attributes → Contact Person → <strong>Assign VIP Indicator for Contact Person</strong></td>
                <td>New Entries — customer VIP indicator → BP VIP indicator. Save</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 8: Marital status --> */}
        <div className="card cyan">
          <h2><span className="badge">3.5</span> Field 5 — Marital Status</h2>
          <div className="callout cyan">
            💡 Normally the Customer Master does <strong>not</strong> maintain
            marital status, date of birth or gender — these fields are
            <strong>suppressed</strong> by default in the account group's
            field status. Some businesses need them, so they make the fields
            <strong>optional or mandatory</strong>; contact persons also carry
            marital status, gender and date of birth. If the field is used,
            it must be mapped.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Path</th>
                <th>What to Do</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1 — Customer</td>
                <td>SPRO → Personnel Management → Personnel Administration → Personal Data → (marital status) — <strong>a different path from the others</strong></td>
                <td>Copy the existing marital statuses to Excel</td>
              </tr>
              <tr>
                <td>2 — BP</td>
                <td>SPRO → Cross-Application Components → SAP Business Partner → Business Partner → Persons → <strong>Maintain Marital Status</strong></td>
                <td>BP offers statuses such as single, married, widowed, divorced, separated, not mentioned and unknown; create any that ECC has and BP lacks</td>
              </tr>
              <tr>
                <td>3 — Assign</td>
                <td>…Assign Attributes → <strong>Assign Marital Status</strong> (same family of paths)</td>
                <td>No copy option here — <strong>enter the assignments one by one</strong>, customer code → matching BP code. Save</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The code-by-code mapping read out in class is unclear in the
            audio; map each customer status to the BP status with the same
            meaning.
          </p>
        </div>

        {/* <!-- Section 9: Legal status --> */}
        <div className="card pink">
          <h2><span className="badge">3.6</span> Field 6 — Legal Form to Legal Status</h2>
          <p className="note-text">
            📌 This was already mapped in Lecture HANA 10; it is repeated here
            for completeness.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Path</th>
                <th>What to Do</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1 — Customer</td>
                <td>SPRO → Sales and Distribution → Master Data → Business Partners → Customers → Marketing → <strong>Define Legal Status</strong></td>
                <td>Only <code>01</code> (Corporation) exists in the practice system</td>
              </tr>
              <tr>
                <td>2 — BP</td>
                <td>SPRO → Cross-Application Components → SAP Business Partner → Business Partner → Organizations → <strong>Maintain Legal Forms</strong></td>
                <td>BP has many legal forms — extras on the BP side are fine. If the <em>customer</em> side has a value BP lacks, create it in BP</td>
              </tr>
              <tr>
                <td>3 — Assign</td>
                <td>…Assign Attributes → <strong>Assign Legal Form to Legal Status</strong></td>
                <td>Assign only the values the customer side actually has (customer <code>01</code> → its BP legal form). Save</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 10: Remaining --> */}
        <div className="card">
          <h2><span className="badge">📅</span> Still To Come — Remaining Mappings and Scenarios</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Topic</th>
                <th>When</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Payment cards, industries, form of address (titles) and geo-coding mappings</td><td>Next class</td></tr>
              <tr><td>Contact person migration scenario (migrating customers together with contact persons)</td><td>Next class, after the mappings</td></tr>
              <tr><td>Real-time errors during migration — what you get when a field mapping is missing</td><td>Next class</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>If a field mapping is not done, the migration gives an
              error</strong> — so the field mappings must be checked before
            migrating.
          </div>
        </div>

        {/* <!-- Section 11: Student troubleshooting --> */}
        <div className="card brown">
          <h2><span className="badge">💬</span> Class Troubleshooting — Customers or Vendors Not Appearing in BP</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Symptom</th>
                <th>Cause and Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>The migration monitor shows an error (not green) when migrating an account group</td>
                <td>Success shows as <strong>green</strong>; anything else is a failure. Use the monitor's diagnosis and analyse from the start — first confirm the account group, its number range and that customers actually exist</td>
              </tr>
              <tr>
                <td>Customer migration to BP fails for account group P003; a check of KNA1 for that account group returns no entries</td>
                <td>There are <strong>no customers created with that account group</strong> — nothing to migrate. Create customers with it. Once BP configuration is done, a newly created customer is converted to BP automatically</td>
              </tr>
              <tr>
                <td>Vendors were created but do not appear in BP (checked in BUT000 for the BP grouping)</td>
                <td>Check that the vendor <strong>partner determination</strong> is done and the vendor was actually saved. In <span className="tcode">MDS_LOAD_COCKPIT</span>, enter the <strong>customer or vendor account group</strong> in the selection — not the BP grouping. Then check BUT000 for the BP grouping again</td>
              </tr>
              <tr>
                <td>How to verify what migrated</td>
                <td><span className="tcode">SE16N</span> on <code>BUT000</code> with the BP grouping; <span className="tcode">SE16N</span> on <code>KNA1</code> for customers by account group, and the vendor table for vendors</td>
              </tr>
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
              <tr><td>What does the Pre-Check Upgradation Report show?</td><td>Errors related to BP configurations or CVI (Customer Vendor Integration), including missing account groups</td></tr>
              <tr><td>Which program runs it, and how?</td><td>PRECHECK_UPGRADATION_REPORT via SA38 (or a dedicated T-code on newer versions)</td></tr>
              <tr><td>Why do functional consultants use SA38 rather than SE38?</td><td>They typically do not have authorization for SE38; SA38 is enough to execute a program</td></tr>
              <tr><td>What does the Simplification Item Check Report show?</td><td>Errors related to all modules, each with a return code</td></tr>
              <tr><td>Which program runs it?</td><td>/SDF/RC_START_CHECK via SA38</td></tr>
              <tr><td>Which return codes must be resolved before technical migration?</td><td>7 and above (8 and higher are blocking); return code 4 is only a warning and codes below 7 can be skipped</td></tr>
              <tr><td>What does "customers/suppliers are not synchronized with Business Partners" mean?</td><td>At least one customer or vendor has not been migrated to BP — migrate it to clear the error</td></tr>
              <tr><td>Which modules are mainly involved in migration projects?</td><td>SD, MM and FI</td></tr>
              <tr><td>When can the system go for technical migration?</td><td>Only after the errors of all modules are cleared</td></tr>
              <tr><td>What are the three steps of every field mapping?</td><td>Customer-side values, BP-side values (create any missing), then assign customer value to BP value</td></tr>
              <tr><td>Which contact-person fields were mapped?</td><td>Department numbers, functions, authority (power of attorney), VIP indicator, marital status and legal form</td></tr>
              <tr><td>If ECC has an extra contact-person department (e.g., Pre-Sales), what must be done?</td><td>Create the same department on the BP side, then assign it</td></tr>
              <tr><td>Why is marital status normally not mapped?</td><td>It is suppressed by default in the account group's field status; map it only if the field is made optional/mandatory</td></tr>
              <tr><td>What is the BP-side name for contact person authority?</td><td>Power of Attorney</td></tr>
              <tr><td>Why does a customer migration for an account group fail with nothing to migrate?</td><td>No customers exist with that account group (confirm in KNA1)</td></tr>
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
                <th>T-Code / Program</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">SA38</span></td><td>Execute a program — used for both reports (functional consultants lack SE38 authorization)</td></tr>
              <tr><td><code>PRECHECK_UPGRADATION_REPORT</code></td><td>Pre-Check Upgradation Report — BP / CVI errors</td></tr>
              <tr><td><code>/SDF/RC_START_CHECK</code></td><td>Simplification Item Check — errors of all modules with return codes</td></tr>
              <tr><td><span className="tcode">MDS_LOAD_COCKPIT</span></td><td>Migrate customers / vendors to BP (select the customer or vendor account group)</td></tr>
              <tr><td><span className="tcode">SE16N</span></td><td>Check BUT000 (BP) and KNA1 (customers) after migration</td></tr>
              <tr><td><span className="tcode">XDN1</span> / <span className="tcode">BUCF</span> / <span className="tcode">OVT0</span> / <span className="tcode">VOPAN</span></td><td>Customer and BP number ranges, account group and partner determination for the practice loop</td></tr>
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
              <tr><td>Practice loop values</td><td>Number range Y4 (301200–301299, External checked on BP side); account group Y010; customers 301200, 301201</td></tr>
              <tr><td>Return code rule</td><td>7 and above must be resolved; 4 is a warning; below 7 can be skipped</td></tr>
              <tr><td>Practice Simplification Item Check result</td><td>5 items (master data/BP, general checks, FI, PM, logistics general) — return codes 8 and one 7</td></tr>
              <tr><td>Standard contact person departments</td><td>1–10 on both sides; extras (e.g., 0011 Pre-Sales) created on the BP side</td></tr>
              <tr><td>Function codes</td><td>Two digits on the customer side, four on the BP side</td></tr>
              <tr><td>VIP indicator</td><td>Customer values 1 and 2; BP has one — create a second</td></tr>
              <tr><td>Authority on BP side</td><td>Power of Attorney (general authority, decision maker, joint decision maker, no authority, plus a blank entry)</td></tr>
              <tr><td>Marital status</td><td>Mapped only if the field is activated; entered one by one (no copy option)</td></tr>
              <tr><td>Legal status</td><td>Customer 01 (Corporation) → BP legal form</td></tr>
              <tr><td>Step 3 path family</td><td>…Settings for Customer Integration → Field Assignment for Customer Integration → Assign Attributes → Contact Person → Assign …</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture introduced the two reports that gate technical
            migration. The <strong>Pre-Check Upgradation Report</strong>
            (program PRECHECK_UPGRADATION_REPORT, run via SA38, available once
            its SAP Note is applied) lists BP and CVI configuration errors such
            as missing account groups. The <strong>Simplification Item Check
              Report</strong> (/SDF/RC_START_CHECK) lists errors for every
            module with return codes — 7 and above must be resolved, 4 is a
            warning — and in the practice system flagged five items, including
            customers and vendors not yet synchronized with BP; every module's
            consultants clear their own errors, with SD, MM and FI carrying
            most of the work. The lecture then continued <strong>field
              mappings</strong> for the contact person scenario using the usual
            three steps (customer values, BP values with any missing ones
            created, then the assignment): department numbers, functions,
            authority (power of attorney), VIP indicator, marital status and
            legal form. Payment cards, industries, form of address and
            geo-coding, the contact person migration scenario and real-time
            errors follow next class. A closing Q&amp;A showed why a
            migration finds nothing when no customers exist for an account
            group, and why the cockpit selection needs the customer or vendor
            account group.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Two reports before technical migration:</strong> Pre-Check Upgradation (BP/CVI) and Simplification Item Check (all modules)</li>
            <li><strong>Return code 7 and above must be resolved</strong>; technical migration waits until every module is clean</li>
            <li><strong>One unmigrated customer or vendor</strong> is enough to raise the BP synchronization error</li>
            <li><strong>Every field mapping follows three steps</strong> — customer values, BP values (create missing), assign</li>
            <li><strong>A missing field mapping causes a migration error</strong> — check mappings before migrating</li>
            <li>In <strong>MDS_LOAD_COCKPIT</strong> enter the customer/vendor account group, and confirm customers exist (KNA1) before migrating</li>
            <li>Use <strong>SA38</strong>, not SE38, to run programs as a functional consultant</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> remaining field mappings (payment cards, industries, form of address, geo-coding), the contact person migration scenario, and real-time migration errors.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 12 Notes — Pre-Migration Reports &amp; Contact Person Field Mappings 🎓
      </p>
    </div>
  );
};

export default Hana12;
