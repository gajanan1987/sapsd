const Hana14 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-cyan">
        <h1>🩺 Lecture HANA 14 — CVI Pre-Upgrade Checks &amp; Migration Troubleshooting</h1>
        <p>
          SAP SD on S/4HANA | Running the CVI check report, fixing missing
          BP roles and BP groupings, the "Same Number" rule, migrating
          customers and vendors with the cockpit, tracing "BP number not in
          interval" errors, and getting the system ready for technical
          migration
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Context --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Are</h2>
          <div className="callout blue">
            💡 This is a <strong>hands-on troubleshooting session</strong>
            on the shared ECC practice server, working through students'
            real errors. It uses the pre-check reports from Lecture HANA 12
            and the customer-to-BP migration from Lecture HANA 13, and the
            goal is simple: <strong>get every pending issue cleared and
              every customer and vendor migrated to BP</strong> so the system
            can go for technical migration.
          </div>
          <div className="callout gold">
            📌 <strong>Terminology note:</strong> the audio renders CVI
            (Customer Vendor Integration) as "CVA"/"CBA", change mode as
            "chain model", the table browser (SE16) as "AC16/AC69", and the
            standard account groups 0002/0003/0004 as "O double zero two…".
            The notes use the correct names.
          </div>
        </div>

        {/* <!-- Section 1: Running the check --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Running the CVI Pre-Upgrade Check Report</h2>
          <div className="callout teal">
            💡 The CVI report (the "upgradation report" of the earlier
            lectures) lists <strong>pending issues and pending
              configuration</strong> for the customer/vendor-to-BP
            conversion. If any error remains, <strong>technical migration
              cannot go ahead</strong> — every issue has to be solved.
          </div>
          <div className="stepper">
            <div className="step">Open the CVI report/cockpit (T-code heard as "CVA_…" in the audio; the report is the CVI pre-check — confirm the exact T-code in your system).</div>
            <div className="step">Switch to <strong>Change mode</strong> (click the edit button) — in display mode the execute options are greyed out.</div>
            <div className="step">Go to <strong>Upgrade Preparation → Post-processing</strong> → Execute → Continue → choose <strong>Check Customer</strong> (customer checks) → Continue.</div>
            <div className="step">Click <strong>Execute Pre-Upgrade Customizing Checks</strong>, then open <strong>General Checks</strong> and <strong>Customer to BP Checks</strong> — pending issues are listed there.</div>
            <div className="step">To see <strong>errors</strong>, use the <em>last option</em> in the cockpit (the first options are not where errors show).</div>
          </div>
        </div>

        {/* <!-- Section 2: What the checks cover --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> What the Checks Cover</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Check</th>
                <th>Typical Issue</th>
                <th>Fix Covered</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Settings for BP roles</td><td>A customer account group has <strong>no BP role assigned</strong></td><td>Section 3</td></tr>
              <tr><td>Settings for BP groupings</td><td>A customer account group has <strong>no BP grouping assigned</strong></td><td>Section 4</td></tr>
              <tr><td>Customer account group → BP role</td><td>Same as above, from the account-group side</td><td>Section 3</td></tr>
              <tr><td>Customer account group → BP grouping</td><td>Same as above, from the account-group side</td><td>Section 4</td></tr>
              <tr><td>Legal status → legal form, payment cards, industries, contact person fields (department, function, authority, VIP indicator, marital status)</td><td>Field mappings from the earlier lectures</td><td>None pending here</td></tr>
              <tr><td>General checks — address number range, industry system, tax classification, direction, BP activation steps (customer → BP)</td><td>—</td><td>No issue</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            📖 In this session only the <strong>account group-related
              issues</strong> were open — everything else (all the field
            mappings done in earlier classes) showed no error.
          </div>
        </div>

        {/* <!-- Section 3: BP roles --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Fix 1 — Account Groups Without a BP Role</h2>
          <div className="callout purple">
            ⚠️ <strong>Error:</strong> "For customer account group(s)
            0002, 0003, 0004 (and others) no BP role has been assigned."
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">Master Data Synchronization</span><span className="sep">→</span>
            <span className="node">Customer/Vendor Integration</span><span className="sep">→</span>
            <span className="node">Business Partner Settings</span><span className="sep">→</span>
            <span className="node">Settings for Customer Integration</span><span className="sep">→</span>
            <span className="node">Define BP Role for Direction Customer to BP</span>
          </div>
          <div className="stepper">
            <div className="step">New Entries → for each unassigned account group enter the standard roles <code>FLCU00</code> and <code>FLCU01</code> (two entries per account group).</div>
            <div className="step">Example: standard account groups <code>0002</code>, <code>0003</code>, <code>0004</code> → <code>FLCU00</code> and <code>FLCU01</code> each → Save.</div>
            <div className="step">Back to the report → run the BP roles check again → no error.</div>
          </div>
          <div className="callout gold">
            📌 <strong>Shared-server etiquette:</strong> unused standard
            account groups were assigned by the instructor; account groups
            belonging to students who wanted to practise the step
            themselves (for example <code>K001</code>, <code>N001</code>,
            <code>T001</code>, <code>F001</code> — as heard) were left
            alone or the entries removed on request, so the check
            temporarily shows them as pending.
          </div>
        </div>

        {/* <!-- Section 4: BP groupings --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> Fix 2 — Account Groups Without a BP Grouping, and the "Same Number" Rule</h2>
          <div className="callout gold">
            ⚠️ <strong>Error:</strong> "Customer account groups … are not
            assigned to a BP grouping."
          </div>
          <div className="path">
            <span className="node">…Settings for Customer Integration</span><span className="sep">→</span>
            <span className="node">Define Number Assignment for Direction Customer to BP</span>
          </div>
          <div className="stepper">
            <div className="step">New Entries → Customer Account Group (e.g., <code>C004</code>) → the <strong>BP Grouping</strong> to use → decide the <strong>Same Number</strong> checkbox → Save.</div>
            <div className="step">Repeat for each account group (e.g., sold-to <code>C004</code>, ship-to <code>C005</code>, payer <code>C006</code>, bill-to <code>C007</code>; also <code>M003</code>, <code>R003</code> etc.).</div>
            <div className="step">Re-run the check → "account group to BP grouping" shows no error.</div>
          </div>
          <h3>The "Same Number" Rule</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Situation</th>
                <th>Same Number</th>
                <th>BP Number Range (BUCF)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Customer and BP should carry the <strong>same number</strong> (the normal real-time requirement — ~99% of clients)</td>
                <td><strong>Checked</strong></td>
                <td>BP grouping's number range must be <strong>External</strong> and cover <strong>the same numbers</strong> as the customer account group's number range (e.g., customer 901200–901299 → BP interval 901200–901299, External)</td>
              </tr>
              <tr>
                <td>BP number range is <strong>different</strong> from the customer range</td>
                <td><strong>Unchecked</strong></td>
                <td>An <strong>internal</strong> interval — the BP gets a new number</td>
              </tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>"Not permitted" error?</strong> If you check
            <strong>Same Number</strong> but the BP grouping's range isn't
            external/identical to the customer range, the entry is rejected.
            Either fix the BP number range, or <strong>uncheck Same
              Number</strong>. One student's <code>C004</code> grouping
            pointed at a grouping (C003) whose range didn't match range
            <code>C2</code> (901200–901299) — corrected by pointing it at
            the matching grouping.
          </div>
          <h3>The Instructor's Shortcut for the Shared Server</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">BUCF</span> → a fresh <strong>internal</strong> BP number range (an interval in the 2007xx–2009xx area, as heard) — <em>External not checked</em>, since the numbers differ from the customer numbers.</div>
            <div className="step">Create a common BP grouping on it (heard as "J009"/"Z009" — the audio varies; check the name in your own system) and assign it to the pending account groups with <strong>Same Number unchecked</strong>.</div>
          </div>
          <div className="callout blue">
            🧾 <strong>Lesson:</strong> whenever you configure something,
            <strong>maintain an Excel</strong> — the BP grouping you defined,
            its number range, the account groups it serves. Nobody (not
            even the instructor) can tell what you configured otherwise.
          </div>
        </div>

        {/* <!-- Section 5: Migration --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> Migrating Customers with the Cockpit</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">MDS_LOAD_COCKPIT</span> → double-click <strong>Customer → Business Partner</strong>.</div>
            <div className="step">Field Name <strong>Account Group</strong> → choose <strong>Exclude</strong> and list the account groups that must <em>not</em> migrate (here the groups students wanted to practise with) → all other groups migrate.</div>
            <div className="step">Execute → open the <strong>Monitor</strong> → green = success.</div>
          </div>
          <div className="callout indigo">
            📖 In newer versions the migration cockpit
            (<span className="tcode">MDS_LOAD_COCKPIT</span>) is used for
            everything — the older separate "CVI load" activity is
            obsolete.
          </div>
        </div>

        {/* <!-- Section 6: BP number not in interval --> */}
        <div className="card red">
          <h2><span className="badge">6</span> Troubleshooting — "Business Partner Number Not in Interval"</h2>
          <div className="callout red">
            ⚠️ <strong>Case:</strong> a student created 6 customers; the
            monitor showed a mix of success and error, and only 3 migrated.
            The failing customers (e.g., <code>300312</code>,
            <code>300319</code>, <code>300320</code>) gave <em>"BP number
              not in interval."</em>
          </div>
          <div className="callout blue">
            🔍 <strong>Analysis method — check these five things in
              order:</strong>
          </div>
          <div className="stepper">
            <div className="step">The customer's <strong>account group</strong> (via <span className="tcode">XD03</span> → Extras → Administrative Data, or by expanding the monitor entry).</div>
            <div className="step">The <strong>customer number range</strong> of that account group (<span className="tcode">XDN1</span>) — e.g., range <code>E1</code>.</div>
            <div className="step">The <strong>BP grouping</strong> assigned to that account group.</div>
            <div className="step">The <strong>BP number range</strong> of that grouping (<span className="tcode">BUCF</span>) — from/to numbers, and whether it is External.</div>
            <div className="step">Whether <strong>Same Number</strong> is checked in the number assignment.</div>
          </div>
          <div className="callout gold">
            💡 <strong>Root cause here:</strong> the BP number range had been
            changed to numbers that didn't match the customer range, yet
            Same Number was still checked. Customers created in the old
            range (300312, 300319, 300320) no longer fell inside the BP
            interval. <strong>It was a configuration mistake, not a system
              fault</strong> (a student asked whether such customers can be
            deleted — in real time they would only be flagged for deletion).
          </div>
          <h3>Fix</h3>
          <div className="stepper">
            <div className="step">Temporarily assign the account group to the common BP grouping (different internal range) and <strong>uncheck Same Number</strong>.</div>
            <div className="step">Re-run <span className="tcode">MDS_LOAD_COCKPIT</span> for that account group → the failing customers now migrate successfully.</div>
            <div className="step">Already-migrated customers are <strong>not affected</strong> — they keep their numbers.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Consequence:</strong> the customers migrated this
            way get a <strong>different BP number</strong> from their
            customer number (e.g., customer <code>300319</code> → BP
            <code>200784</code>). In real projects ~99% of clients want the
            same number, so this situation is mostly a practice-system
            artefact.
          </div>
        </div>

        {/* <!-- Section 7: Verify link --> */}
        <div className="card cyan">
          <h2><span className="badge">7</span> Finding the BP Number of a Customer (CVI Link Table)</h2>
          <div className="callout cyan">
            💡 If a customer and its BP might have different numbers,
            <strong>trace the link</strong> — the customer-to-BP link is
            stored in <code>CVI_CUST_LINK</code> (heard as
            "CVA_custom_link"; vendors use <code>CVI_VEND_LINK</code>).
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">SE16</span> (table browser) → table <code>CVI_CUST_LINK</code> → enter the <strong>customer number</strong> → Execute → copy the <strong>BP GUID</strong> (Partner GUID).</div>
            <div className="step">SE16 → table <code>BUT000</code> → paste the GUID into the Partner GUID field → Execute → the <strong>BP number</strong> is shown (e.g., <code>200784</code>) along with its BP grouping.</div>
            <div className="step">Optionally open the <span className="tcode">BP</span> transaction → that BP number → role <code>ZLCU00</code> → check the customer's general data.</div>
          </div>
          <div className="callout blue">
            📌 <strong>Second case:</strong> a student found KNA1 numbers
            for account group <code>M003</code> but a different BP number
            in BUT000 — because those customers had been migrated with the
            instructor's different-number BP grouping. The link-table trace
            shows this immediately. In real projects a <strong>report
              joining CVI_CUST_LINK and BUT000</strong> (customer number ↔ BP
            number) can be developed if numbers differ.
          </div>
        </div>

        {/* <!-- Section 8: Vendors --> */}
        <div className="card green">
          <h2><span className="badge">8</span> Vendors — Same Checks, Same Fix</h2>
          <div className="callout green">
            ⚠️ <strong>Error:</strong> vendor account group
            <code>AB01</code> has <strong>no BP grouping</strong> assigned.
          </div>
          <div className="stepper">
            <div className="step">Open <strong>Define Number Assignment for Direction Vendor to BP</strong> → New Entries → vendor account group <code>AB01</code> → BP grouping (the example used <code>A3</code>; the standard grouping was <code>A1</code>) → Save.</div>
            <div className="step">If <strong>Same Number</strong> is checked, the BP grouping's number range must be <strong>External</strong> with the same interval as the vendor number range — otherwise uncheck it.</div>
          </div>
          <div className="callout blue">
            📖 The student's vendor number range (e.g., 400300…) and the BP
            range (e.g., 300400…) differed, so Same Number was refused until
            the BP grouping with the matching, external range (<code>A3</code>)
            was assigned.
          </div>
        </div>

        {/* <!-- Section 9: Completeness --> */}
        <div className="card pink">
          <h2><span className="badge">9</span> The Goal: Green Completeness Status</h2>
          <div className="callout pink">
            💡 After the configuration is clean, the check also shows the
            <strong>completeness</strong>: how many customers and vendors
            are still <strong>unsynchronized</strong> (not yet migrated to
            BP).
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Indicator</th>
                <th>Required Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Unsynchronized customers</td><td><strong>0</strong></td></tr>
              <tr><td>Unsynchronized vendors</td><td><strong>0</strong></td></tr>
              <tr><td>Overall status</td><td><strong>Green</strong> — only then can technical migration start</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Status at this point:</strong> about <strong>22
              customers</strong> and about <strong>6 vendors</strong> were
            still unsynchronized (earlier about 114–120 customers; most
            were migrated during the session). Account groups left
            unmigrated at students' request keep the status red until they
            are migrated. Configuration alone is not enough —
            <strong>you must also migrate</strong>.
          </div>
          <p className="note-text">
            📌 Only the <strong>customer → BP</strong> and <strong>vendor →
              BP</strong> directions matter here; entries in the other
            directions of the report need no action.
          </p>
        </div>

        {/* <!-- Section 10: Timeline --> */}
        <div className="card brown">
          <h2><span className="badge">10</span> What Cannot Be Practised After Technical Migration — and the Revised Timeline</h2>
          <div className="callout brown">
            ⚠️ <strong>Once technical migration is done, the pre-migration
              activities (customer → BP migration) cannot be practised
              again.</strong> After it you get the S/4HANA system and do the
            <em>post-migration</em> configurations and activities. Complete
            every pre-migration practice item before the handover.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Point</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Original plan</td><td>Hand over for technical migration on Monday morning</td></tr>
              <tr><td>Constraint</td><td>The Basis consultant performs technical migration only on <strong>Sundays</strong>, and could not guarantee the earlier slot</td></tr>
              <tr><td>Final decision</td><td>Technical migration moved to <strong>next Sunday</strong> (one week later) — students get the week to finish pending errors</td></tr>
              <tr><td>Next class</td><td>Continue solving pending errors at the start of class; new errors in the cockpit can be raised; the last chance to practise pre-migration steps before the handover</td></tr>
              <tr><td>Advice</td><td>Use the evenings (even late at night) to practise; don't leave errors until the last day, because after handover you wait until the next weekend</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            📌 The audio is inconsistent about the exact day count and user
            locking, so treat "next Sunday" as the final statement and
            confirm the dates with the coordinator.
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
              <tr><td>How do you check the BP/CVI configuration before technical migration?</td><td>Run the CVI pre-check report (upgrade preparation → pre-upgrade customizing checks → customer BP checks) in change mode and clear every listed issue</td></tr>
              <tr><td>Can technical migration start with pending CVI errors?</td><td>No — all errors must be solved and the completeness status must be green</td></tr>
              <tr><td>What does "no BP role assigned to account group" mean and how is it fixed?</td><td>The account group has no BP role mapping; add FLCU00 and FLCU01 for it in Define BP Role for Direction Customer to BP</td></tr>
              <tr><td>What does "account group not assigned to BP grouping" mean and how is it fixed?</td><td>No grouping is mapped; assign one in Define Number Assignment for Direction Customer to BP</td></tr>
              <tr><td>When can Same Number be checked?</td><td>Only when the BP grouping's number range is external and identical to the customer account group's number range</td></tr>
              <tr><td>What happens if Same Number is checked but the ranges differ?</td><td>The entry is refused ("not permitted") or customers fail with "BP number not in interval"</td></tr>
              <tr><td>How do you analyse a customer-to-BP migration error?</td><td>Check account group → customer number range → BP grouping → BP number range (BUCF) → Same Number setting</td></tr>
              <tr><td>How do you find the BP number for a given customer?</td><td>CVI_CUST_LINK (customer number → BP GUID), then BUT000 (GUID → BP number)</td></tr>
              <tr><td>Which link table is used for vendors?</td><td>CVI_VEND_LINK</td></tr>
              <tr><td>Why do most real projects not face number mismatches?</td><td>About 99% of clients want the customer and BP numbers to be the same, so Same Number with an external identical range is used</td></tr>
              <tr><td>Which cockpit migrates customers and vendors to BP, and how do you skip some account groups?</td><td>MDS_LOAD_COCKPIT (customer → BP); use the Account Group field with Exclude</td></tr>
              <tr><td>What must the unsynchronized customers/vendors counts be?</td><td>Zero for both before technical migration</td></tr>
              <tr><td>Can customer → BP migration be practised after technical migration?</td><td>No — only post-migration activities remain in S/4HANA</td></tr>
              <tr><td>Why should you maintain an Excel of configurations?</td><td>So you can later recall BP groupings, number ranges and account groups you defined — essential when analysing errors</td></tr>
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
                <th>T-Code / Table</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>CVI pre-check report / cockpit (T-code heard as "CVA_…")</td><td>Run upgrade preparation checks and see pending customer/vendor-to-BP issues and completeness</td></tr>
              <tr><td><span className="tcode">MDS_LOAD_COCKPIT</span></td><td>Migrate customers/vendors to BP; use Exclude on account groups to skip some</td></tr>
              <tr><td><span className="tcode">BUCF</span></td><td>BP number ranges (internal/external)</td></tr>
              <tr><td><span className="tcode">XDN1</span></td><td>Customer number ranges</td></tr>
              <tr><td><span className="tcode">XD03</span></td><td>Display customer (account group via Extras → Administrative Data)</td></tr>
              <tr><td><span className="tcode">SE16</span></td><td>Table browser for CVI_CUST_LINK and BUT000</td></tr>
              <tr><td><code>CVI_CUST_LINK</code> / <code>CVI_VEND_LINK</code></td><td>Customer/vendor ↔ BP link tables (BP GUID)</td></tr>
              <tr><td><code>BUT000</code></td><td>BP master table — resolve the BP GUID to the BP number</td></tr>
              <tr><td><span className="tcode">BP</span></td><td>Display the BP, its roles (e.g., ZLCU00) and general data</td></tr>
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
              <tr><td>Standard BP roles per account group</td><td>FLCU00 and FLCU01 (e.g., for 0002, 0003, 0004)</td></tr>
              <tr><td>Same Number rule</td><td>Checked only with an external BP range identical to the customer range; otherwise unchecked with an internal range</td></tr>
              <tr><td>Student account groups (examples)</td><td>C004 sold-to, C005 ship-to, C006 payer, C007 bill-to; M003, R003; vendor AB01</td></tr>
              <tr><td>Example ranges</td><td>Customer range C2 = 901200–901299; BP interval ~2007xx–2009xx (internal); BP 200784 for customer 300319</td></tr>
              <tr><td>Common BP grouping</td><td>Instructor-created, heard as "J009/Z009" (Same Number unchecked)</td></tr>
              <tr><td>Cockpit selection</td><td>Account Group with Exclude for groups under practice</td></tr>
              <tr><td>Go/no-go indicator</td><td>Unsynchronized customers = 0, unsynchronized vendors = 0, status green</td></tr>
              <tr><td>Pending at the end of session</td><td>~22 customers, ~6 vendors</td></tr>
              <tr><td>Technical migration</td><td>Moved to next Sunday (Basis works Sundays only)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This session worked through the real errors blocking technical
            migration. The <strong>CVI pre-check report</strong>, run in
            change mode under upgrade preparation, listed pending issues:
            account groups with no <strong>BP role</strong> (fixed by
            assigning <code>FLCU00</code>/<code>FLCU01</code> in Define BP
            Role for Direction Customer to BP) and account groups with no
            <strong>BP grouping</strong> (fixed in Define Number Assignment
            for Direction Customer to BP). The key rule is
            <strong>Same Number</strong>: check it only when the BP
            grouping's number range is external and identical to the
            customer range; otherwise use an internal range and uncheck it.
            Customers were then migrated with
            <strong>MDS_LOAD_COCKPIT</strong>, excluding account groups
            students wanted to practise with. A "BP number not in interval"
            case was traced through account group, number ranges, BP
            grouping and Same Number, and fixed by temporarily using a
            different-number grouping — after which the customer-to-BP
            numbers were verified through <strong>CVI_CUST_LINK</strong> and
            <strong>BUT000</strong>. Vendors followed the same logic
            (account group AB01). The target is a green completeness status
            with <strong>zero unsynchronized customers and vendors</strong>;
            about 22 customers and 6 vendors still remained. Because
            pre-migration steps can't be practised after technical
            migration, the handover was moved to the following Sunday
            (Basis works Sundays only) to give everyone time to finish.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Configure and migrate</strong> — a clean configuration check is not enough; unsynchronized customers and vendors must reach zero</li>
            <li><strong>Same Number needs an external, identical BP range</strong> — the most common source of "not permitted" and "not in interval" errors</li>
            <li><strong>Analyse errors in a fixed order</strong>: account group → customer range → BP grouping → BP range → Same Number</li>
            <li><strong>CVI_CUST_LINK + BUT000</strong> answer "which BP is this customer?" in two steps</li>
            <li><strong>Keep an Excel of every configuration</strong> you create</li>
            <li><strong>Finish pre-migration practice before handover</strong> — it cannot be repeated after technical migration</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> resolve the remaining errors
            (customers and vendors still unsynchronized) before the system
            is handed to the technical team next Sunday.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 14 Notes — CVI Pre-Upgrade Checks &amp; Migration
        Troubleshooting 🎓
      </p>
    </div>
  );
};

export default Hana14;
