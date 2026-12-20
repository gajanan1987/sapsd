const Hana15 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-blue">
        <h1>🧯 Lecture HANA 15 — Contact Person Errors, BP GUID Report &amp; Final CVI Fixes</h1>
        <p>
          SAP SD on S/4HANA | The last practice session before technical
          migration: why customers with contact persons fail to migrate,
          fixing "BP GUID does not exist / already exists", finishing the
          BP role and grouping assignments, and the handover plan
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Context --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Are</h2>
          <div className="callout blue">
            💡 This is the <strong>last scheduled troubleshooting session</strong>
            on the shared ECC practice server. In Lecture HANA 14 the CVI
            check was run and the account group fixes started; the overall
            status was still <strong>red</strong> because of pending
            account groups and unsynchronized customers and vendors. Today
            closes out the remaining issues, working through students'
            errors one by one.
          </div>
          <div className="callout gold">
            📌 <strong>Terminology note:</strong> the audio renders CVI as
            "CVA", table names and program names are partly garbled, and
            the many "buzzer" interjections are recording noise. Items that
            could not be heard clearly are marked "as heard".
          </div>
        </div>

        {/* <!-- Section 1: Contact person errors --> */}
        <div className="card red">
          <h2><span className="badge">1</span> Customers With Contact Persons Fail to Migrate</h2>
          <div className="callout red">
            ⚠️ <strong>Symptom:</strong> when <span className="tcode">MDS_LOAD_COCKPIT</span>
            is run for customers that were created <strong>with a contact
              person</strong> (the Lecture HANA 13 scenario), the cockpit
            shows an error (or even a short dump), and the customer does
            not appear in BP.
          </div>
          <div className="callout blue">
            🧭 <strong>Instructor's guidance:</strong> in this practice
            system the contact person scenario was done earlier and
            configurations may since have been changed by others. With no
            time left to debug it, the practical rule is:
            <strong>delete the contact person and migrate only the
              customer</strong>.
          </div>
          <div className="stepper">
            <div className="step">Open the customer that fails to migrate and <strong>delete its contact person(s)</strong>.</div>
            <div className="step">Save, then re-run <span className="tcode">MDS_LOAD_COCKPIT</span> (Customer → Business Partner) for that account group.</div>
            <div className="step">The customer migrates successfully — only the contact person is lost, and it can be re-created later if needed.</div>
          </div>
          <h3>Worked Cases</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Case</th>
                <th>Observation</th>
                <th>Outcome</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Student with account group <code>Q002</code> (customer and BP number range both set to the same interval)</td>
                <td>The BP grouping had been changed to external and then changed back; "Same Number" could no longer be selected. Further customers with contact persons were then created and failed</td>
                <td>Contact persons deleted, customers migrated again</td>
              </tr>
              <tr>
                <td>Customer <code>301203</code> (contact person created via <span className="tcode">VAP1</span>)</td>
                <td>Checked in the <span className="tcode">BP</span> transaction → Relationships shows the contact person; migrating it failed in the cockpit</td>
                <td>Contact person deleted, then the customer migrated</td>
              </tr>
              <tr>
                <td>Customer <code>320804</code></td>
                <td>Failed with the contact person; after deleting it and retrying, it migrated</td>
                <td>Verified in the CVI link table (see section 3)</td>
              </tr>
            </tbody>
          </table>
          <div className="callout">
            📌 <strong>One unresolved item:</strong> a student could not
            delete a contact person from another customer; the audio does
            not give a fix. The ABAP dump seen in the cockpit for contact
            person customers was also not resolved in class — which is why
            the rule above is simply to remove the contact person.
          </div>
        </div>

        {/* <!-- Section 2: Contact person number --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Where the Contact Person's Number Comes From</h2>
          <div className="callout orange">
            ❓ <strong>Student question:</strong> should the contact person
            number also lie in the same BP grouping number range as the
            customer? <strong>No.</strong>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Number Source</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Customer (sold-to, ship-to, …)</td>
                <td>The customer account group's number range, mapped to a BP grouping with its own BP number range (BUCF)</td>
              </tr>
              <tr>
                <td>Contact person (becomes a BP, linked under <strong>Relationships</strong>)</td>
                <td>The <strong>standard BP number range 01</strong> — an <strong>internal</strong> range (External <em>un</em>checked). It is independent of the customer's BP grouping</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The current number in that interval can be looked at through
            the number range object for business partners (SNRO →
            BU_PARTNER → interval editing); the specific figure quoted in
            the audio was unclear.
          </p>
        </div>

        {/* <!-- Section 3: BP GUID --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Error "BP GUID Does Not Exist" / "BP GUID Already Exists"</h2>
          <div className="callout purple">
            ⚠️ <strong>Cause: an inconsistency between tables.</strong>
            Sometimes a customer is updated in the <strong>CVI link
              table</strong> but not in the <strong>BP tables</strong> (for
            example after a half-completed earlier migration attempt). The
            next migration then fails because the link table's BP GUID is
            either missing or already present.
          </div>
          <div className="callout blue">
            🔎 <strong>How to see it:</strong> in the cockpit
            <strong>Monitor</strong>, select the failed entry and open its
            <strong>log / long text</strong>. If the message says
            <em>"BP GUID does not exist"</em> or <em>"BP GUID already
              exists"</em> (or "BP already exists" for a given number such as
            300805), run the repair program below.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">SE38</span> → program <code>CVI_CUSTOMER_LINK_CHECK_REPORT</code> (heard as "CVI … customer link check report" — confirm the exact name in your system) → Execute.</div>
            <div className="step">First run it with <strong>Test Mode</strong> on to see which entries are inconsistent.</div>
            <div className="step"><strong>Uncheck Test Mode</strong> → Execute — the inconsistent link entries are removed (the first run in class found and cleaned several entries).</div>
            <div className="step">Go back to <span className="tcode">MDS_LOAD_COCKPIT</span> and migrate the customer again — it is now written <strong>fresh in both the link table and the BP table</strong>.</div>
          </div>
          <h3>Verifying the Result</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">SE16N</span> → the CVI customer link table (<code>CVI_CUST_LINK</code>) → enter the customer number → Execute → copy the <strong>BP GUID</strong>.</div>
            <div className="step">SE16N → <code>BUT000</code> → paste the GUID → the <strong>BP number</strong> is displayed. With Same Number checked, it equals the customer number (e.g., customer <code>320810</code> → BP <code>320810</code>).</div>
          </div>
          <div className="callout green">
            ✅ <strong>Rule of thumb:</strong> whenever the monitor shows a
            GUID-related error, run the link check report (test mode off)
            and migrate again — don't try to patch the tables by hand.
          </div>
        </div>

        {/* <!-- Section 4: Final CVI fixes --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> Final CVI Check Fixes — New Account Groups</h2>
          <div className="callout gold">
            💡 Re-running the CVI check (<strong>customer → BP</strong>)
            showed more <strong>account groups with no BP grouping and no
              BP role</strong> — all groups created by students during
            practice. The same two fixes from Lecture HANA 14 were applied.
          </div>
          <h3>Fix A — Assign the Common BP Grouping</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">Master Data Synchronization</span><span className="sep">→</span>
            <span className="node">Customer/Vendor Integration</span><span className="sep">→</span>
            <span className="node">Business Partner Settings</span><span className="sep">→</span>
            <span className="node">Settings for Customer Integration</span><span className="sep">→</span>
            <span className="node">Field Assignment for Customer Integration → Assign Keys</span><span className="sep">→</span>
            <span className="node">Define Number Assignment for Direction Customer to BP</span>
          </div>
          <div className="stepper">
            <div className="step">New Entries → account group <code>AB01</code> → the common BP grouping created last class (heard as "J009") → <strong>Same Number unchecked</strong> (its numbers are different) → Save.</div>
            <div className="step">Repeat for the other pending account groups: <code>AD01</code>, <code>DCB1</code>, <code>H100</code>, <code>R004</code> (as heard) — all mapped to the same common grouping.</div>
          </div>
          <h3>Fix B — Assign Standard BP Roles</h3>
          <div className="stepper">
            <div className="step"><strong>Define BP Role for Direction Customer to BP</strong> → for each pending account group (<code>AD01</code>, <code>DCB1</code>, <code>H100</code>, <code>R004</code>, <code>R010</code>, <code>YY01</code> — as heard) add <code>FLCU00</code> and <code>FLCU01</code>.</div>
            <div className="step"><strong>Vendors:</strong> for vendor account groups the standard roles are <code>FLVN00</code> and <code>FLVN01</code> (as heard); each vendor account group also needs a BP grouping, using a different number if the vendor and BP ranges differ.</div>
          </div>
          <div className="callout blue">
            📖 <strong>Result:</strong> after saving, the CVI check shows no
            issue for BP roles, BP groupings, account group to role and
            account group to grouping; legal status, payment cards and
            industries also show no pending item. <strong>Now all
              customers can be migrated to BP.</strong>
          </div>
          <p className="note-text">
            📌 An account group only appears in these checks if customers
            were actually created with it — a group such as <code>YY02</code>
            that nobody used is not asked for.
          </p>
          <div className="callout red">
            ⚠️ <strong>Courtesy rule on the shared server:</strong> before
            assigning standard roles or groupings to someone's account
            group, the instructor asks the owner — students who wanted to
            practise the step themselves had their entries deleted or
            skipped on request.
          </div>
        </div>

        {/* <!-- Section 5: Handover --> */}
        <div className="card brown">
          <h2><span className="badge">5</span> Handover Plan and the Extension Request</h2>
          <div className="callout brown">
            💡 <strong>Final decision:</strong> practice over the next
            <strong>three days</strong> (Saturday, Sunday, Monday). Sunday
            is a festival, and the system goes for
            <strong>technical migration on Tuesday</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Decision / Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>A student who had recently had spinal surgery asked for one more week</td>
                <td>Basis would then have to give a <strong>fresh system</strong>, so <em>everyone</em> would restart from scratch (enterprise structure onwards). That would also clear the lingering issues (rebate, contact person) but is very time-consuming for the rest of the batch, most of whom need only a day or two. The batch continues on the same system; the request is not granted as a batch-wide reset, and the instructor will check what support is possible individually</td>
              </tr>
              <tr>
                <td>Errors found during technical migration</td>
                <td>The instructor will <strong>contact the affected student personally</strong> (by user ID) and try to fix customers that failed to migrate</td>
              </tr>
              <tr>
                <td>Any charge for such help?</td>
                <td>To be checked; not confirmed in class</td>
              </tr>
              <tr>
                <td>Advice</td>
                <td>Focus on practice — customer → BP migration, the CVI check and the BP groupings — and use the cockpit error messages (not guesswork) to find root causes</td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔁 <strong>Reminder:</strong> after technical migration the
            pre-migration activities (customer → BP) cannot be practised
            again; the S/4HANA system is used for post-migration work.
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
              <tr><td>What can you do when a customer with a contact person fails to migrate to BP?</td><td>Delete the contact person and migrate the customer alone; recreate the contact person afterwards if required</td></tr>
              <tr><td>Where does the contact person get its number from?</td><td>The standard BP number range 01 (internal, External unchecked), independent of the customer's BP grouping</td></tr>
              <tr><td>How do you verify a contact person after migration?</td><td>Open the BP (BP transaction), choose the role, and look under Relationships</td></tr>
              <tr><td>What do "BP GUID does not exist" and "BP GUID already exists" indicate?</td><td>An inconsistency between the CVI link table and the BP tables for that customer</td></tr>
              <tr><td>How do you fix the BP GUID error?</td><td>Run the CVI customer link check report via SE38 (test mode first, then test mode off) and migrate the customer again</td></tr>
              <tr><td>How do you see the detail behind a failed record in the cockpit?</td><td>Select it in the Monitor and open its log / message text</td></tr>
              <tr><td>How do you confirm which BP a customer became?</td><td>CVI_CUST_LINK (customer → BP GUID), then BUT000 (GUID → BP number)</td></tr>
              <tr><td>Which standard BP roles are assigned to customer account groups, and to vendor account groups?</td><td>FLCU00 and FLCU01 for customers; FLVN00 and FLVN01 for vendors</td></tr>
              <tr><td>When can an account group be left without a BP grouping?</td><td>Only if no customers/vendors exist with it — the check only reports groups in use</td></tr>
              <tr><td>Why use a common BP grouping with Same Number unchecked?</td><td>When many account groups don't have an external BP range identical to their customer range, a shared internal grouping lets them migrate with new BP numbers</td></tr>
              <tr><td>What happens to pre-migration practice once technical migration is done?</td><td>It cannot be repeated — only post-migration activities remain in S/4HANA</td></tr>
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
                <th>T-Code / Program / Table</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">MDS_LOAD_COCKPIT</span></td><td>Migrate customers/vendors to BP; Monitor → log for error details</td></tr>
              <tr><td><span className="tcode">SE38</span> + CVI customer link check report</td><td>Repair link-table inconsistencies behind GUID errors (test mode first)</td></tr>
              <tr><td><span className="tcode">SE16N</span></td><td>Browse CVI_CUST_LINK and BUT000</td></tr>
              <tr><td><code>CVI_CUST_LINK</code> / <code>BUT000</code></td><td>Customer ↔ BP GUID link; BP master table</td></tr>
              <tr><td><span className="tcode">BP</span></td><td>Display BP, roles, and Relationships (contact persons)</td></tr>
              <tr><td><span className="tcode">VAP1</span></td><td>Create a contact person for a customer (used in the earlier contact person scenario)</td></tr>
              <tr><td><span className="tcode">BUCF</span></td><td>BP number ranges (contact person uses the standard internal range 01)</td></tr>
              <tr><td><span className="tcode">SNRO</span></td><td>Number range object for business partners (interval view)</td></tr>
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
              <tr><td>Customer BP roles</td><td>FLCU00, FLCU01</td></tr>
              <tr><td>Vendor BP roles</td><td>FLVN00, FLVN01 (as heard)</td></tr>
              <tr><td>Common BP grouping</td><td>Heard as "J009"; Same Number unchecked; assigned to AB01, AD01, DCB1, H100, R004 (as heard)</td></tr>
              <tr><td>Contact person number range</td><td>Standard BP range 01, internal (External unchecked)</td></tr>
              <tr><td>Contact person migration rule</td><td>Delete the contact person, migrate the customer</td></tr>
              <tr><td>BP GUID errors</td><td>CVI customer link check report in SE38 — test mode off — then re-migrate</td></tr>
              <tr><td>Verification</td><td>CVI_CUST_LINK → BP GUID → BUT000 → BP number</td></tr>
              <tr><td>Handover</td><td>Practice Saturday–Monday; technical migration on Tuesday (Sunday is a festival)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This session closed out the pre-migration practice. Customers
            created with <strong>contact persons</strong> were failing in
            the migration cockpit (sometimes with a dump), so the working
            rule was to <strong>delete the contact person and migrate the
              customer alone</strong>; contact persons draw their numbers from
            the standard internal BP range 01, not from the customer's BP
            grouping. The error <strong>"BP GUID does not exist / already
              exists"</strong> was traced to inconsistencies between the CVI
            link table and the BP tables and fixed by running the CVI
            customer link check report in SE38 (test mode first, then off)
            and migrating again, with the result verified through
            <strong>CVI_CUST_LINK</strong> and <strong>BUT000</strong>. The
            CVI check was re-run and the last pending account groups were
            fixed by assigning the common <strong>BP grouping</strong> (Same
            Number unchecked) and the standard <strong>BP roles</strong>
            (FLCU00/FLCU01 for customers, FLVN00/FLVN01 for vendors), after
            which all customers could be migrated. A request for another
            week was declined because a fresh system would force the whole
            batch to restart; instead the batch practises through Monday and
            the system goes for <strong>technical migration on
              Tuesday</strong>, with personal follow-up for any customer that
            fails.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Strip contact persons before migrating</strong> when they cause cockpit errors — migrate the customer first</li>
            <li><strong>GUID errors are table inconsistencies</strong> — the CVI customer link check report (test mode off) repairs them; then migrate again</li>
            <li><strong>Read the monitor log</strong> before changing anything</li>
            <li><strong>Every account group in use needs a BP role and a BP grouping</strong> — the CVI check lists exactly which are missing</li>
            <li><strong>Finish all pre-migration practice before Tuesday</strong> — it can't be repeated after technical migration</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next:</strong> tomorrow is a festival holiday; the
            system is handed to the technical team on Tuesday. After
            technical migration, the S/4HANA system is used for the
            post-migration configurations and activities.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 15 Notes — Contact Person Errors, BP GUID Report &amp;
        Final CVI Fixes 🎓
      </p>
    </div>
  );
};

export default Hana15;
