const Hana10 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-red">
        <h1>
          🔁 Lecture HANA 10 — Repeating BP Configuration &amp; Field
          Mapping (Industry, Legal Status)
        </h1>
        <p>
          SAP SD on S/4HANA | Fixing a student's migration and rebate
          troubleshooting questions, the classroom-wide number-range
          discipline rule, a full repeat of BP configuration end-to-end
          with a brand-new account group, and the field-mapping steps
          (Industry, Legal Status) required before a migration with those
          fields can succeed
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Last class completed the first full pass of BP Configuration
            and migrated the original practice customers (account group
            Y003) to Business Partner. Today opens with troubleshooting two
            students' issues, then — because several students had damaged
            shared number ranges — repeats the entire BP configuration and
            migration process end-to-end using a <strong>brand-new
              account group</strong>, this time also covering
            <strong>field mapping</strong> for Industry and Legal Status,
            which the first pass didn't need.
          </div>
        </div>

        {/* <!-- Section 1: Troubleshooting - Migration showing no data --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Troubleshooting — "Migrated Customer Data Not Showing in BP"</h2>
          <div className="callout red">
            ⚠️ <strong>Root cause:</strong> the student's
            <strong>BP Grouping</strong> used in
            <span className="tcode">MDS_LOAD_COCKPIT</span> did not match the
            BP Grouping actually assigned to the account group during
            <strong>Define Number Assignment for Direction Customer to
              BP</strong>. Once the correct, matching grouping was used, the
            same six customers (confirmed via table <strong>BUT000</strong>
            with <span className="tcode">SE16N</span>) appeared correctly.
          </div>
          <div className="callout green">
            ✅ <strong>Important clarification:</strong> this entire
            Customer→BP migration (MDS_LOAD_COCKPIT) is a
            <strong>one-time activity for existing customers</strong>.
            Once BP Configuration is complete, any <strong>new</strong>
            customer created afterward is <strong>automatically</strong>
            converted to a Business Partner at creation — there is no need
            to re-run the migration cockpit for customers created after
            the configuration is live.
          </div>
        </div>

        {/* <!-- Section 2: Troubleshooting - Rebate error --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Troubleshooting — "New Bonus Procedure Not Active" Error</h2>
          <div className="callout blue">
            📌 <strong>Transcription note:</strong> "Bonus" is SAP's
            internal/German-origin term for <strong>Rebate</strong> — this
            error is a rebate-procedure activation issue, not a separate
            "bonus" concept.
          </div>
          <div className="callout red">
            ⚠️ A student got <em>"New bonus [rebate] procedure not
              active"</em> while running program <strong>SDBONT06</strong>
            for their rebate agreement. After confirming the agreement was
            built on a <strong>Customer Rebate</strong> condition type
            (no Material field involved, avoiding the known F4 issue),
            the troubleshooting steps given were:
          </div>
          <div className="stepper">
            <div className="step">Create Order → Delivery → Invoice for the rebate recipient customer.</div>
            <div className="step">Open the Rebate Agreement again and check whether <strong>Sales Volume</strong> and <strong>Rebate Payments</strong> have updated — if the invoice's value is reflected there, the rebate setup and procedure assignment are actually working, and the earlier "procedure not active" message was tied to a specific condition record, not the overall configuration.</div>
          </div>
        </div>

        {/* <!-- Section 3: Rebate agreement validity date --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Q&amp;A — Rebate Agreement Validity Period in Practice</h2>
          <div className="callout purple">
            💬 <strong>Question:</strong> When maintaining a rebate
            agreement in VBO1, does the <strong>Valid To</strong> date
            have to be set to the end of the calendar year?
          </div>
          <div className="callout blue">
            💡 <strong>Answer:</strong> No — in a real project the validity
            period is a business decision (commonly aligned to a fiscal or
            calendar year), but for <strong>practice purposes any
              reasonable period works</strong> — a one-month validity window
            is perfectly fine for testing the configuration.
          </div>
        </div>

        {/* <!-- Section 4: Number range discipline warning --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Classroom Rule — Number Range Discipline on a Shared Server</h2>
          <div className="callout red">
            ⚠️ Several students had created customer number ranges with
            <strong>huge gaps</strong> (far beyond what their practice
            customers would ever need) or had
            <strong>reused number-range keys already used by other
              students</strong> (examples named in class: A1, KA, MM, AA1,
            J1, D1, T1/T2, VD). This caused overlapping-interval errors for
            everyone else and forced the instructor to
            <strong>change colliding ranges</strong> mid-course — which in
            turn meant affected students had to realign their Customer
            and BP number ranges to match again.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Rule</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Always take a <strong>gap of only 99</strong> (e.g., 900100–900199)</td><td>Keeps the shared number-range pool from running out and avoids collisions</td></tr>
              <tr><td><strong>Check Free Intervals first</strong> (XDN1 / BUCF → Interval → Free Intervals) before inserting a new range</td><td>Prevents accidentally reusing a key another student is already using</td></tr>
              <tr><td><strong>Never reuse an existing range key</strong> just because it "seems free" without checking</td><td>Someone else may already be actively migrating customers on it</td></tr>
              <tr><td>If your number range gets changed due to a collision, <strong>update both XDN1 and BUCF</strong> (and your Excel record) to match again</td><td>Customer number and BP number must stay in sync wherever "Same Number" is used</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 5: Different Customer vs BP number series Q&A --> */}
        <div className="card green">
          <h2><span className="badge">5</span> Q&amp;A — Can Customer and BP Number Ranges Use Different Series?</h2>
          <div className="callout green">
            💬 <strong>Question:</strong> A student's Customer number range
            used prefix <strong>KA</strong> (e.g., 3203200–3203299) while
            their BP number range used a completely different prefix
            <strong>KB</strong> (e.g., 4000-series) — does this mismatch
            cause a problem, since it wasn't deliberately changed to match?
          </div>
          <div className="callout blue">
            💡 <strong>Answer: No issue at all.</strong> Customer and BP
            number ranges are only required to be identical when you want
            <strong>Customer Number = BP Number</strong> (the "Same
            Number" checkbox scenario, used by ~99% of real clients). If
            you deliberately practice with <strong>different series</strong>
            for Customer vs. BP, migration still works correctly — the BP
            simply receives its own number from its own range instead of
            inheriting the customer's number. Both approaches are valid
            configurations; the choice is a client requirement, not a
            technical constraint.
          </div>
        </div>

        {/* <!-- Section 6: Full Repeat - Customer Number Range --> */}
        <div className="card gold">
          <h2>
            <span className="badge">6</span> Full Repeat, Step 1 — Define
            Customer Number Range (New Account Group)
          </h2>
          <div className="callout gold">
            💡 To demonstrate the complete flow cleanly once more — and to
            set up a brand-new account group for the field-mapping topic —
            a fresh customer number range and account group are created
            from scratch.
          </div>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">XDN1</span> → Change Intervals → Interval → Free Intervals (always check this first, per the rule above).</div>
            <div className="step">Insert new range <strong>Y2</strong>, From <strong>900100</strong> To <strong>900199</strong> (gap of 99) → Save.</div>
          </div>
        </div>

        {/* <!-- Section 7: BP Number Range --> */}
        <div className="card indigo">
          <h2><span className="badge">7</span> Full Repeat, Step 2 — Define BP Number Range</h2>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">BUCF</span> → check Free Intervals first (don't disturb an existing range).</div>
            <div className="step">Insert the <strong>same</strong> range <strong>Y2</strong>, 900100–900199, with <strong>External checked</strong> (since Customer Number = BP Number is intended here) → Save.</div>
          </div>
        </div>

        {/* <!-- Section 8: New Account Group --> */}
        <div className="card brown">
          <h2><span className="badge">8</span> Full Repeat, Step 3 — Define Customer Account Group &amp; Partner Determination</h2>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">OVT0</span> → copy standard <strong>0001</strong> → mention your own account group <strong>Y005</strong> (Y003 and Y004 were already used in earlier sessions), Number Range <strong>Y2</strong> → Save.</div>
            <div className="step">T-code <span className="tcode">VOPAN</span> → Customer Master → Change → <strong>Account Group Function Assignment</strong> → map all four partner functions — <strong>SP, SH, PY, BP</strong> — to account group <strong>Y005</strong> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 9: Create Customers --> */}
        <div className="card cyan">
          <h2><span className="badge">9</span> Full Repeat, Step 4 — Create Test Customers Under Y005</h2>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">XD01</span> → Account Group <strong>Y005</strong>, Sales Area <strong>Y100/Y1/Y1</strong>.</div>
            <div className="step">On the <strong>Marketing</strong> tab (General Data), this time mention an <strong>Industry</strong> and a <strong>Legal Status</strong> — fields deliberately left blank on the earlier (Y003) customers, but needed now to demonstrate field mapping. Different customers can use the same or different industry codes.</div>
            <div className="step">Save — customer numbers <strong>900100</strong> and <strong>900101</strong> are generated. Create at least two customers this way.</div>
          </div>
        </div>

        {/* <!-- Section 10: BP Config steps that don't repeat --> */}
        <div className="card teal">
          <h2><span className="badge">10</span> BP Configuration — What's NOT Repeated</h2>
          <div className="callout teal">
            💡 The five <strong>BP Activation Steps</strong> and the
            existing <strong>BP Roles (ZLCU00/ZLCU01)</strong> are
            <strong>one-time, system-wide activations</strong> — they are
            not redone for every new account group. Only the
            group-specific steps below are repeated for account group
            Y005.
          </div>
        </div>

        {/* <!-- Section 11: BP Grouping for Y005 --> */}
        <div className="card orange">
          <h2><span className="badge">11</span> Full Repeat, Step 5 — Define Groupings and Assign Number Ranges</h2>
          <p>
            Path: <strong>SPRO → Cross-Application Components → SAP
              Business Partner → Business Partner → Basic Settings → Number
              Ranges and Groupings → Define Groupings and Assign Number
              Ranges</strong>.
          </p>
          <div className="stepper">
            <div className="step">New Entries → BP Grouping <strong>Y005</strong>, Number Range <strong>Y2</strong> → Save.</div>
          </div>
          <p className="note-text">
            📌 <strong>Field Groupings is skipped this time</strong> — it
            is only needed when a brand-new <strong>BP Role</strong> is
            created; since ZLCU00/ZLCU01 already exist and are reused,
            there is nothing new to place there.
          </p>
        </div>

        {/* <!-- Section 12: BP Role for direction --> */}
        <div className="card purple">
          <h2><span className="badge">12</span> Full Repeat, Step 6 — Define BP Role for Direction Customer to BP</h2>
          <div className="stepper">
            <div className="step">New Entries → BP Grouping <strong>Y005</strong>, BP Role <strong>ZLCU00</strong> → Save.</div>
            <div className="step">New Entries → BP Grouping <strong>Y005</strong>, BP Role <strong>ZLCU01</strong> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 13: Number assignment --> */}
        <div className="card red">
          <h2><span className="badge">13</span> Full Repeat, Step 7 — Define Number Assignment for Direction Customer to BP</h2>
          <div className="stepper">
            <div className="step">New Entries → Customer Account Group <strong>Y005</strong>, BP Grouping <strong>Y005</strong>, check <strong>Same Number</strong> → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Common classroom error here:</strong> a mismatch
            between the Account Group's Number Range and the BP Grouping's
            Number Range (seen with other students' groups, e.g., ST01
            pointing to range T1 on the customer side but a different
            range on the BP side) causes a save error. Fix: go back to
            <span className="tcode">OVT0</span> (customer account group) and
            the BP Grouping definition and confirm <strong>both point to
              the exact same number range</strong> before retrying.
          </div>
        </div>

        {/* <!-- Section 14: First migration attempt - error --> */}
        <div className="card green">
          <h2><span className="badge">14</span> Migration Attempt 1 — Error Due to Unmapped Fields</h2>
          <div className="stepper">
            <div className="step">Before migrating, confirm via <span className="tcode">SE16N</span> on table <strong>BUT000</strong>, filtered by BP Grouping <strong>Y005</strong> — 0 entries, as expected.</div>
            <div className="step">T-code <span className="tcode">MDS_LOAD_COCKPIT</span> → double-click <strong>Customer → Business Partner</strong> → Field Name <strong>Account Group</strong>, Include / Specified Values / Single Value <strong>Y005</strong> → Execute.</div>
            <div className="step">Go to <strong>Monitor</strong> — the run shows an <strong>error</strong>. Select the failed line and click the <strong>Log</strong> icon to see the detail.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Error cause:</strong> the customers created in Step
            9 had <strong>Industry</strong> and <strong>Legal
              Status</strong> maintained on the Customer Master, but these
            values have <strong>no corresponding mapping</strong> defined
            yet between the Customer Master's codes and the equivalent BP
            codes — so the migration cannot translate them and fails.
          </div>
        </div>

        {/* <!-- Section 15: Map Industry --> */}
        <div className="card gold">
          <h2><span className="badge">15</span> Field Mapping — Industry (3 Steps)</h2>
          <div className="stepper">
            <div className="step">
              <strong>Step 1 — Define Industry Sector for Customers</strong>
              (the Customer Master side): Path
              <strong>SPRO → Sales and Distribution → Master Data →
                Business Partners → Customers → Marketing → Define Industry
                Sector for Customers</strong>. Confirms the three industry
              codes already in use on the Customer Master: <strong>001,
                002, 003</strong>.
            </div>
            <div className="step">
              <strong>Step 2 — Maintain Industry (BP side)</strong>: Path
              <strong>SPRO → Cross-Application Components → SAP Business
                Partner → Business Partner → Organizations → Maintain
                Industry</strong>. Select the standard Industry Number
              System (<code>0001</code>) → double-click → create matching
              BP-side industry codes <strong>001, 002, 003</strong> →
              Save, Continue.
            </div>
            <div className="step">
              <strong>Step 3 — Assign Customer Industry to BP
                Industry</strong>: Path <strong>SPRO → Cross-Application
                  Components → Master Data Synchronization →
                  Customer/Vendor Integration → Business Partner Settings →
                  Settings for Customer Integration → Field Assignment for
                  Customer Integration → Assign Attributes → Assign
                  Industries → Define Outgoing Industry Mapping</strong>. New
              Entries: map Customer Industry <strong>001 → BP Industry
                001</strong>, <strong>002 → 002</strong>, <strong>003 →
                  003</strong> → Save.
            </div>
          </div>
        </div>

        {/* <!-- Section 16: Map Legal Status --> */}
        <div className="card indigo">
          <h2><span className="badge">16</span> Field Mapping — Legal Status (3 Steps)</h2>
          <div className="stepper">
            <div className="step">
              <strong>Step 1 — Customer Master Legal Status</strong>: same
              Marketing-area path as Industry. Only one code in use:
              <strong>01</strong>.
            </div>
            <div className="step">
              <strong>Step 2 — BP Legal Forms</strong>: same
              Cross-Application Components path as BP Industry. The
              standard legal form <strong>E01</strong> already exists and
              is reused rather than creating a new one.
            </div>
            <div className="step">
              <strong>Step 3 — Assign Customer Legal Status to BP Legal
                Forms</strong>: same "Assign Attributes" node as Industry →
              New Entries: map Customer Legal Status <strong>01</strong>
              to the corresponding BP Legal Form → Save.
            </div>
          </div>
          <p className="note-text">
            📌 This mapping pattern (Customer-side code → BP-side code,
            via a dedicated "Assign …" node under Field Assignment for
            Customer Integration) is the same for <strong>every</strong>
            customer-master field that needs cross-referencing into BP —
            not only Industry and Legal Status, but also fields like
            Department, Partner Function, and Marital Status, to be
            covered one by one in an upcoming class.
          </p>
        </div>

        {/* <!-- Section 17: Migration attempt 2 - success --> */}
        <div className="card brown">
          <h2><span className="badge">17</span> Migration Attempt 2 — Success</h2>
          <div className="stepper">
            <div className="step">Re-run <span className="tcode">MDS_LOAD_COCKPIT</span> → Customer → Business Partner → Account Group Include/Specified Values/Single Value <strong>Y005</strong> → Execute → Monitor.</div>
            <div className="step">With Industry and Legal Status now correctly mapped, the migration completes without error.</div>
            <div className="step">Verify via <span className="tcode">SE16N</span> on table <strong>BUT000</strong>, BP Grouping <strong>Y005</strong> — the migrated entries now appear.</div>
            <div className="step">Verify via T-code <span className="tcode">BP</span> → enter <strong>900100</strong> → BP Role <strong>ZLCU00</strong> → Customer General Data shows the same Customer/BP number → BP Role <strong>ZLCU01</strong> → Sales and Distribution Data confirms the sales area carried over correctly.</div>
          </div>
        </div>

        {/* <!-- Section 18: Coming up --> */}
        <div className="card pink">
          <h2><span className="badge">🔜</span> Coming Up Next</h2>
          <div className="callout pink">
            💡 Next class: <strong>Vendor-related BP configuration</strong>,
            <strong>Ship-to Party</strong> and <strong>Bill-to Party</strong>
            scenarios, and continuing through the remaining customer-master
            fields that need field mapping one by one — Department,
            Partner Function, Marital Status, and others.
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
              <tr><td>Once BP Configuration is complete, do newly created customers need to be migrated via MDS_LOAD_COCKPIT too?</td><td>No — MDS_LOAD_COCKPIT is only for existing customers; any customer created after BP configuration is live converts to BP automatically</td></tr>
              <tr><td>Why did a student's migrated customers not show up in BUT000 initially?</td><td>A mismatch between the BP Grouping used during migration and the BP Grouping actually configured for that account group in "Define Number Assignment for Direction Customer to BP"</td></tr>
              <tr><td>Must Customer Number and BP Number always be identical?</td><td>No — they only need to match when "Same Number"/External is explicitly configured for that purpose (the common real-world case); different number series for Customer vs. BP work fine too, with BP simply getting its own number</td></tr>
              <tr><td>What number-range gap is recommended for practice, and why?</td><td>A gap of 99 (e.g., 900100–900199) — large enough for practice needs without wasting shared number-range space or colliding with other students</td></tr>
              <tr><td>What must always be checked before creating a new number range on a shared server?</td><td>Free Intervals (XDN1 / BUCF → Interval → Free Intervals) — to avoid reusing a range another student is already using</td></tr>
              <tr><td>Which BP configuration steps are one-time activations, not repeated per account group?</td><td>The five BP Activation Steps and the BP Roles (e.g., ZLCU00/ZLCU01) — only BP Grouping, BP Role for Direction, and Number Assignment for Direction need to be repeated for each new account group</td></tr>
              <tr><td>When is Field Groupings (Configure Field Attributes per BP Role) needed again for a new account group?</td><td>Only if a brand-new BP Role is created — reusing existing roles means this step can be skipped</td></tr>
              <tr><td>Why did the Y005 migration fail the first time?</td><td>Because the test customers had Industry and Legal Status values maintained on the Customer Master with no mapping yet defined to the corresponding BP-side codes</td></tr>
              <tr><td>What are the three steps to map a customer-master field (like Industry) into BP?</td><td>(1) Confirm/define the codes on the Customer Master side, (2) create matching codes on the BP side, (3) explicitly map Customer code → BP code via the relevant "Assign …" node under Field Assignment for Customer Integration</td></tr>
              <tr><td>Where do you check the reason a MDS_LOAD_COCKPIT run failed?</td><td>Monitor → select the failed line → click the Log icon</td></tr>
              <tr><td>Does the Rebate Agreement's Valid To date need to be year-end for practice?</td><td>No — any reasonable validity period (even one month) is fine for practice; only real projects typically align it to a fiscal/calendar year</td></tr>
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
              <tr><td><span className="tcode">XD01</span></td><td>Create a Customer (including Marketing tab Industry/Legal Status)</td></tr>
              <tr><td><span className="tcode">MDS_LOAD_COCKPIT</span></td><td>Run the Customer→Business Partner migration cockpit</td></tr>
              <tr><td><span className="tcode">BP</span></td><td>Display/maintain a Business Partner and verify migrated roles/data</td></tr>
              <tr><td><span className="tcode">SE16N</span></td><td>Display table contents — used here on KNA1 and BUT000 to cross-check migration counts</td></tr>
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
              <tr><td>New customer number range</td><td>Y2, 900100–900199 (gap of 99)</td></tr>
              <tr><td>New BP number range</td><td>Y2, 900100–900199, External checked</td></tr>
              <tr><td>New customer account group</td><td>Y005 (copy of 0001), Number Range Y2</td></tr>
              <tr><td>Partner functions mapped to Y005</td><td>SP, SH, PY, BP</td></tr>
              <tr><td>Test customers created</td><td>900100, 900101 — with Industry and Legal Status maintained (new vs. earlier Y003 customers)</td></tr>
              <tr><td>BP Grouping for Y005</td><td>Y005 → Number Range Y2</td></tr>
              <tr><td>BP Role for Direction (Y005)</td><td>ZLCU00, ZLCU01 (reused, not recreated)</td></tr>
              <tr><td>Number Assignment (Y005)</td><td>Account Group Y005 / BP Grouping Y005, Same Number checked</td></tr>
              <tr><td>Industry codes mapped</td><td>Customer 001/002/003 → BP 001/002/003</td></tr>
              <tr><td>Legal Status mapped</td><td>Customer 01 → BP Legal Form E01 (standard, reused)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture opened by resolving two live issues — a migration
            that showed no BP data (a BP Grouping mismatch) and a rebate
            "procedure not active" error (resolved by checking Sales
            Volume/Rebate Payments after creating a test Order-Delivery-
            Invoice) — and confirmed two durable facts: new customers
            auto-convert to BP after configuration is live, and Customer
            and BP number ranges only need to match when "Same Number" is
            specifically wanted. It then delivered a firm classroom rule
            on <strong>number-range discipline</strong> after several
            students' huge or reused ranges caused collisions affecting
            everyone. The bulk of the class then <strong>repeated BP
              Configuration end-to-end</strong> with a brand-new account
            group (<strong>Y005</strong>, number range Y2) — Customer and
            BP number ranges, account group and partner determination, test
            customers (this time with Industry and Legal Status
            populated), BP Grouping, BP Role for Direction, and Number
            Assignment — while clarifying that Activation Steps and BP
            Roles are one-time, not per-group. The first migration attempt
            failed due to unmapped Industry/Legal Status fields, which was
            then fixed through the three-step <strong>field-mapping
              pattern</strong> (Customer-side codes → BP-side codes →
            explicit mapping) for both fields, after which the migration
            succeeded and was verified in BUT000 and T-code BP.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li>
              <strong>MDS_LOAD_COCKPIT is a one-time migration</strong> for
              legacy customers — not an ongoing step after BP
              configuration is live
            </li>
            <li>
              <strong>Always check Free Intervals before creating a
                number range</strong> on a shared practice server — this
              single habit prevents most of this class's disruptions
            </li>
            <li>
              <strong>"Same Number" is optional</strong>, not mandatory —
              match Customer and BP number ranges only when that specific
              outcome is required
            </li>
            <li>
              <strong>Activation Steps and BP Roles don't repeat</strong>
              per account group — only Grouping, Role-for-Direction, and
              Number Assignment do
            </li>
            <li>
              <strong>Any customer-master field with its own code list
                (Industry, Legal Status, …) needs explicit mapping</strong>
              to its BP-side equivalent before migration will succeed —
              check the Monitor's Log the moment a migration run errors
              out, to see exactly which field is unmapped
            </li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> Vendor-related BP configuration,
            Ship-to Party and Bill-to Party scenarios, and the remaining
            field-mapping topics (Department, Partner Function, Marital
            Status, and more).
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 10 Notes — Repeating BP Configuration &amp; Field
        Mapping (Industry, Legal Status) 🎓
      </p>
    </div>
  );
};

export default Hana10;
