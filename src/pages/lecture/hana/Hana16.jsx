const Hana16 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-teal">
        <h1>🧹 Lecture HANA 16 — Final Pre-Migration Clean-Up</h1>
        <p>
          SAP SD on S/4HANA | Clearing the last customer and vendor errors
          before technical migration: number ranges changed after customer
          creation, "BP already exists" cases, BUT000 vs. CVI link table
          inconsistencies, the completeness check, and the handover decision
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Context --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Are</h2>
          <div className="callout blue">
            💡 This is the <strong>last pre-migration session</strong>. At
            the start about <strong>9 customers and 10 vendors</strong>
            were still not migrated. The session is the instructor working
            through individual students' systems on screen, diagnosing why
            each customer will not migrate, and clearing every error so the
            system can be handed to the Basis team.
          </div>
          <div className="callout red">
            ⚠️ <strong>The ground rule:</strong> Basis will <strong>not
              take the system for technical migration if even one customer
              is still pending</strong>. Everything must be error-free first.
            Students were therefore asked to <strong>stop practising and
              not create anything new</strong> — user IDs were about to be
            locked, and every new customer or configuration change adds
            work (and a risk of new errors) for the instructor.
          </div>
          <div className="callout gold">
            📌 <strong>Terminology note:</strong> the audio renders CVI as
            "CVA", the table browser as "SC16/SC69" (it is
            <span className="tcode">SE16</span>/<span className="tcode">SE16N</span>)
            and <code>BUT000</code> as "BUT triple zero". The "buzzer" and
            muffled passages are recording noise and have been dropped.
          </div>
        </div>

        {/* <!-- Section 1: Number range changed --> */}
        <div className="card red">
          <h2><span className="badge">1</span> Root Cause #1 — Number Range Changed After Customers Were Created</h2>
          <div className="callout red">
            ⚠️ <strong>Error:</strong> <em>"Business partner number not in
              interval."</em> The most common failure in this session — one
            student alone had <strong>16 customers</strong> failing with it.
          </div>
          <div className="callout blue">
            🔍 <strong>What happened:</strong> the customers were created
            while the account group's number range was one thing (for
            example numbers like 3000016, 3000017 …). Later the number
            range (or the BP grouping's range) was <strong>changed</strong>
            — now it starts at a different number (for example
            3001800 …) — but <strong>Same Number</strong> is still checked.
            The old customer numbers no longer fall inside the BP interval,
            so they cannot be created as BPs with the same number.
          </div>
          <h3>How the Instructor Analysed Each Case</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">XD02</span>/<span className="tcode">XD03</span> → the customer → <strong>Extras → Administrative Data</strong> → note the <strong>account group</strong> (e.g., <code>QP01</code>).</div>
            <div className="step">Check that account group's <strong>customer number range</strong> (<span className="tcode">XDN1</span>) — from / to numbers.</div>
            <div className="step">Compare with the <strong>customer's actual number</strong> — it lies <em>outside</em> the present range.</div>
            <div className="step">Open the <strong>BP grouping</strong> assigned to the account group (Define Number Assignment for Direction Customer to BP) and its range in <span className="tcode">BUCF</span>.</div>
          </div>
          <h3>The Fix</h3>
          <div className="stepper">
            <div className="step">Change the account group's BP grouping to the <strong>common grouping</strong> (heard as "J009"/"Z009") and <strong>uncheck Same Number</strong> — the common grouping has its own internal number range.</div>
            <div className="step"><span className="tcode">MDS_LOAD_COCKPIT</span> → Customer → Business Partner → select the failing customers (Include / Single Value) → Execute → Monitor shows success.</div>
            <div className="step">Later set the grouping back as the student wants it — already-migrated customers keep their BP numbers.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Consequence:</strong> these customers get a
            <strong>different BP number</strong> from their customer number
            (e.g., customer <code>3000016</code>-type number → BP
            <code>2000907</code>; another → <code>2009908</code>).
            Acceptable in the practice system; in real projects about 99%
            of clients require identical numbers, so number ranges are
            fixed <em>before</em> creating data.
          </div>
          <div className="callout">
            📌 <strong>Lesson:</strong> never change a number range after
            creating customers with it. One student had simply forgotten to
            change the initial number range when setting up the new
            account group, so customers were created from the old
            standard range and then conflicted later.
          </div>
        </div>

        {/* <!-- Section 2: Worked cases --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Worked Cases by Account Group</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Account Group (as heard)</th>
                <th>Finding</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>QP01</code></td>
                <td>16 customers outside the current number range → "BP number not in interval"</td>
                <td>BP grouping → common grouping, Same Number unchecked, re-migrate; the customers received BP numbers such as 2000907</td>
              </tr>
              <tr>
                <td><code>ST01</code></td>
                <td>Customer <code>350017</code> is inside the range; BP grouping <code>ST01</code> with Same Number is consistent; the BP already existed with the same number</td>
                <td>No change needed — fine</td>
              </tr>
              <tr>
                <td><code>J</code>-series (e.g., <code>J013</code>) — "maximum errors"</td>
                <td>Customer created while the number range was different, then range changed; customer <code>5</code> (the instructor's example)</td>
                <td>Number range reset and the grouping re-pointed to the common grouping; customer then migrated (BP number around 2009908)</td>
              </tr>
              <tr>
                <td>Student with five customers (3001501–3001504, as heard)</td>
                <td>Cockpit showed <strong>green</strong>, KNA1 had the customers, but BUT000 didn't show them under the expected numbers</td>
                <td>They had migrated earlier with a different grouping/number — found through the CVI link (section 3)</td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            📖 An account-group check message <em>"Legal form assignment is
              inconsistent"</em> was also seen at the start of the session
            (the legal status → legal form mapping from the earlier field
            mapping lectures); the audio doesn't capture how it was
            resolved, so re-check that mapping if it appears in your
            system.
          </div>
        </div>

        {/* <!-- Section 3: Verifying a BP number --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> "Success in the Cockpit but I Can't Find My BP"</h2>
          <div className="callout purple">
            💡 A green monitor entry does not mean the BP carries the
            customer's number. If the customer exists in <code>KNA1</code>
            but is not found in <code>BUT000</code> under the same number,
            <strong>trace the link</strong>.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">SE16N</span> → <code>CVI_CUST_LINK</code> (the customer–BP link table) → enter the <strong>customer number</strong> → Execute → copy the <strong>BP GUID</strong>.</div>
            <div className="step"><span className="tcode">SE16N</span> → <code>BUT000</code> → paste the GUID into the Partner GUID field → the <strong>BP number</strong> and BP grouping are shown.</div>
            <div className="step">Open the <span className="tcode">BP</span> transaction on that number → the customer role → the customer number appears in the general data.</div>
          </div>
          <div className="callout green">
            ✅ In the example the customer migrated earlier under a
            different BP grouping, so the BP number differed (e.g.,
            2007908) — the customer was fine, just under another BP
            number. A student checking with the GUID found their customer
            already present in BP (<em>"already there, sir"</em>), explaining
            the "already exists" message.
          </div>
        </div>

        {/* <!-- Section 4: Inconsistency rules --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> BUT000 vs. CVI Link Table — Which Inconsistency Matters?</h2>
          <div className="callout gold">
            💡 Errors like <em>"BP already exists"</em> or <em>"BP GUID …"</em>
            come from a mismatch between the <strong>BP master
              (<code>BUT000</code>)</strong> and the <strong>CVI link table
                (<code>CVI_CUST_LINK</code>)</strong>. Two directions are
            possible, and they are treated differently.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Situation</th>
                <th>Severity</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>BP <strong>exists in BUT000</strong> but the customer is <strong>missing in the CVI link table</strong> (e.g., customers 302305, 302306, 316xx)</td>
                <td><strong>Tolerated</strong> — "no issue"</td>
                <td>No repair needed now; it is adjusted during technical migration. Typical for customers that had contact persons</td>
              </tr>
              <tr>
                <td><strong>Link table entry exists</strong> but the BP is <strong>not in BUT000</strong></td>
                <td><strong>A real problem</strong></td>
                <td>Run the CVI customer link check report (SE38; test mode first, then off — Lecture HANA 15) and migrate the customer again</td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔁 The same report was named in class as the "customer link
            check report" (heard as "Z/CVI customer link check report");
            confirm the exact program name in <span className="tcode">SE38</span>.
          </div>
          <p className="note-text">
            📌 Inspecting a customer's inconsistency: look in
            <code>CVI_CUST_LINK</code> by customer number, copy the GUID
            and search it in <code>BUT000</code>; if the GUID isn't found
            there, the BP is missing.
          </p>
        </div>

        {/* <!-- Section 5: General-data-only BP and contact persons --> */}
        <div className="card pink">
          <h2><span className="badge">5</span> BPs With Only General Data, and Customers With Contact Persons</h2>
          <div className="callout pink">
            ⚠️ <strong>BP with general data only:</strong> for customers
            such as <code>300901</code> and <code>301604</code> the BP
            existed but showed only <strong>general data</strong> — no
            customer role, no sales data, no link. The reason: BP roles
            hadn't been assigned to the account group at the time of
            migration, so only a stub was created.
          </div>
          <div className="stepper">
            <div className="step">Make sure the account group has its BP roles (<code>FLCU00</code>, <code>FLCU01</code>) in <em>Define BP Role for Direction Customer to BP</em>.</div>
            <div className="step">Re-migrate those customers with the cockpit.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Contact persons:</strong> nine customers with contact
            persons were problem cases (their link entries were missing, and
            the contact-person issue from Lecture HANA 15 is still
            unresolved). The standing instruction: <strong>remove the
              contact person, then migrate the customer</strong>.
          </div>
        </div>

        {/* <!-- Section 6: Completeness --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> The Completeness Check and Migrating a Single Customer</h2>
          <div className="callout indigo">
            💡 <strong>See what is still pending:</strong> open the CVI
            cockpit (heard as "CVA load"), switch to <strong>Change
              mode</strong>, choose <strong>Completeness Check</strong> and
            <strong>Execute</strong> — it shows <strong>how many customers
              and vendors are not yet migrated</strong>, i.e. the unsynchronized
            count (the target remains zero).
          </div>
          <div className="stepper">
            <div className="step">In the completeness check, note the pending customers (here a list of 17, mostly customers with contact persons and no CVI link).</div>
            <div className="step"><span className="tcode">MDS_LOAD_COCKPIT</span> → Customer → Business Partner → in the selection use the <strong>Customer</strong> field with <strong>Include / Single Value</strong> (e.g., customer 17) → Execute — migrates just that customer.</div>
            <div className="step">Open the <strong>Monitor</strong>; for any failure select the entry and read its log message before deciding on a fix.</div>
          </div>
          <div className="callout blue">
            📌 <strong>Vendors:</strong> vendors (about 10 at the start) are
            handled the same way; the vendor range check was noted
            (vendor numbers around 400300) and a student was asked to
            confirm theirs. Vendor migration is the MM consultants' area —
            the SD role is customer → BP.
          </div>
        </div>

        {/* <!-- Section 7: Handover --> */}
        <div className="card brown">
          <h2><span className="badge">7</span> Handover Decision and What Comes Next</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Point</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Condition for handover</td><td>All errors resolved — then the system is given to Basis for technical migration <strong>that day</strong>, and there is no class the next day</td></tr>
              <tr><td>If errors remain</td><td>A cross-check class the next day, using the details students provide</td></tr>
              <tr><td>Next phase</td><td>By <strong>next week</strong> the S/4HANA system will be ready; <strong>post-migration activities start next Saturday</strong></td></tr>
              <tr><td>Role summary</td><td>In pre-migration the SD job is to <strong>migrate all customers to BP</strong> — which needs BP-related configuration, field mappings and analysis of any migration error. Vendors are MM's section</td></tr>
              <tr><td>Request to students</td><td>Don't do anything new on the system and don't postpone the handover — anything pending makes Basis wait a full week</td></tr>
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
              <tr><td>What causes "BP number not in interval" during customer-to-BP migration?</td><td>The customer was created under an earlier number range; the range (or BP grouping range) was later changed, so the number no longer falls inside the BP interval while Same Number is checked</td></tr>
              <tr><td>How do you analyse it?</td><td>Account group → customer number range → customer's actual number → BP grouping → BP number range (BUCF) → Same Number setting</td></tr>
              <tr><td>How do you migrate such customers anyway?</td><td>Assign a BP grouping with a different internal range, uncheck Same Number, and migrate; the BP gets a different number</td></tr>
              <tr><td>Why is it best not to change number ranges after creating customers?</td><td>It creates exactly this mismatch; real clients want identical customer and BP numbers</td></tr>
              <tr><td>The cockpit shows success but the BP isn't under the customer number — why?</td><td>It was migrated under another BP grouping/number; trace via CVI_CUST_LINK (GUID) and BUT000</td></tr>
              <tr><td>What does it mean if a BP exists in BUT000 but the customer isn't in the CVI link table?</td><td>A tolerated inconsistency — no immediate repair; it is adjusted in technical migration</td></tr>
              <tr><td>What does it mean if the link table has an entry but BUT000 has no BP?</td><td>A real inconsistency — run the CVI customer link check report (test mode off) and migrate again</td></tr>
              <tr><td>Why might a BP show only general data?</td><td>The account group had no BP roles assigned at migration time; assign FLCU00/FLCU01 and migrate again</td></tr>
              <tr><td>How do you see how many customers/vendors remain unmigrated?</td><td>CVI cockpit (change mode) → Completeness Check → Execute</td></tr>
              <tr><td>How do you migrate one specific customer?</td><td>MDS_LOAD_COCKPIT → selection on the Customer field (Include, Single Value) → Execute</td></tr>
              <tr><td>When does Basis accept a system for technical migration?</td><td>Only when all CVI/migration errors are cleared — a single pending customer is enough for rejection</td></tr>
              <tr><td>What is the SD consultant's role in pre-migration?</td><td>Migrate all customers to BP — BP configuration, field mappings, and error analysis; vendor migration belongs to MM</td></tr>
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
              <tr><td><span className="tcode">MDS_LOAD_COCKPIT</span></td><td>Migrate customers to BP (select by account group or single customer); Monitor → log</td></tr>
              <tr><td><span className="tcode">XD02</span> / <span className="tcode">XD03</span></td><td>Open a customer; Extras → Administrative Data shows the account group</td></tr>
              <tr><td><span className="tcode">XDN1</span> / <span className="tcode">BUCF</span></td><td>Customer and BP number ranges</td></tr>
              <tr><td><span className="tcode">SE16N</span></td><td>Browse CVI_CUST_LINK and BUT000</td></tr>
              <tr><td><code>CVI_CUST_LINK</code></td><td>Customer ↔ BP GUID link</td></tr>
              <tr><td><code>BUT000</code></td><td>BP master — resolve a GUID to a BP number</td></tr>
              <tr><td><span className="tcode">BP</span></td><td>Display BP, roles and customer data</td></tr>
              <tr><td><span className="tcode">SE38</span> — CVI customer link check report</td><td>Repair link-table inconsistencies (test mode first)</td></tr>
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
              <tr><td>Pending at start</td><td>~9 customers, ~10 vendors; later a list of 17 customers in the completeness check</td></tr>
              <tr><td>"Not in interval" fix</td><td>Common BP grouping (heard "J009"/"Z009"), Same Number unchecked</td></tr>
              <tr><td>Resulting BP numbers (examples)</td><td>2000907, 2007908, 2009908</td></tr>
              <tr><td>Tolerated inconsistency</td><td>BP in BUT000, customer missing from CVI link table</td></tr>
              <tr><td>Problem inconsistency</td><td>Link entry present, BP missing in BUT000 → link check report</td></tr>
              <tr><td>BP roles needed</td><td>FLCU00, FLCU01 per customer account group</td></tr>
              <tr><td>Contact person customers</td><td>Remove contact person, then migrate</td></tr>
              <tr><td>Next phase</td><td>S/4HANA system next week; post-migration activities from next Saturday</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This final pre-migration session cleared the last customers
            and vendors so that Basis could take the system for technical
            migration. The dominant error, <strong>"BP number not in
              interval"</strong>, came from customers created before an
            account group's number range was changed; the fix was to move
            the account group to a common BP grouping with <strong>Same
              Number unchecked</strong>, accepting different BP numbers, and
            verify through <strong>CVI_CUST_LINK</strong> and
            <strong>BUT000</strong>. "BP already exists" cases were sorted
            by the direction of the inconsistency — a BP present in BUT000
            without a link entry is tolerated and fixed during technical
            migration, while a link entry without a BP needs the CVI link
            check report and a fresh migration. BPs holding only general
            data pointed to missing BP roles, and customers with contact
            persons were handled by removing the contact person first. The
            <strong>completeness check</strong> showed what remained, single
            customers could be migrated through the cockpit selection, and
            students were told to stop practising so the instructor could
            reach zero errors. If everything was clean the system would go
            to Basis that day, with the S/4HANA system and post-migration
            activities following next week.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Fix number ranges before creating data</strong> — changing them later is the root of most "not in interval" errors</li>
            <li><strong>Green is not the same as correct</strong> — verify the BP number with the link table and BUT000</li>
            <li><strong>Know which inconsistency is harmless</strong> — BP without link entry is tolerated; link without BP must be repaired</li>
            <li><strong>Assign BP roles before migrating</strong> — otherwise only general data is created</li>
            <li><strong>One pending customer blocks the whole batch</strong> — Basis won't proceed</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next:</strong> if errors are resolved, the system
            goes for technical migration immediately and there is no class
            the next day; otherwise a cross-check class follows. The
            <strong>S/4HANA system</strong> should be ready by next week,
            with <strong>post-migration activities starting next
              Saturday</strong>.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 16 Notes — Final Pre-Migration Clean-Up 🎓
      </p>
    </div>
  );
};

export default Hana16;
