const Hana17 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-blue">
        <h1>🔁 Lecture HANA 17 — CVI Link Programs, Tax Number Error &amp; First Look at S/4HANA</h1>
        <p>
          SAP SD on S/4HANA | The five Z link programs and when to use each,
          the migration error "Tax number category IN3 does not exist" and its
          SM30 fix, confirming the system is now S/4HANA 2025 on HANA (HDB),
          checking enterprise structure, business partners, materials, customer
          material info records, pricing, credit limits and documents — and why
          nothing may be changed until the FI team finishes
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Context --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Are</h2>
          <div className="callout blue">
            💡 <strong>Technical migration is done</strong> — the practice
            system has been converted to <strong>S/4HANA</strong>. This session
            first revises the remaining customer migration problems (and the
            programs that fix them), covers one more migration error, and then
            starts <strong>checking the migrated data</strong> in the new
            system. It is the bridge between the pre-migration work (customer →
            BP, CVI) and the post-migration activities that start next.
          </div>
          <div className="callout gold">
            📌 <strong>Terminology note:</strong> the audio renders CVI as
            "CVA", <code>BUT000</code> as "BUT triple zero" and table names are
            partly garbled. Items that could not be heard clearly are marked
            "as heard". Buzzer noises and background chatter are recording noise.
          </div>
        </div>

        {/* <!-- Section 1: Four customers and link programs --> */}
        <div className="card blue-card">
          <h2><span className="badge">1</span> Recap — The Four Customers and the Link Programs</h2>
          <div className="callout blue">
            🔎 <strong>The problem with the last four customers:</strong> the BP
            was <strong>updated in <code>BUT000</code></strong> but the
            <strong>link was not generated in the CVI link table</strong>. (This
            is the inconsistency discussed in Lecture HANA 16 — BP present,
            link entry missing.) For this the instructor ran a Z program that
            <strong>creates the link</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Situation</th>
                <th>Program (as heard)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Customer: updated in <code>BUT000</code> but <strong>not in the CVI customer link</strong></td><td><code>ZCVI_CUSTOMER_LINK_CREATE</code> — heard "ZCVA … link create"</td></tr>
              <tr><td>Vendor: updated in <code>BUT000</code> but <strong>not in the CVI vendor link</strong></td><td><code>ZCVI_VENDOR_LINK_CREATE</code> — heard "ZCVA VEND link create"</td></tr>
              <tr><td>Error <strong>"BP GUID does not exist"</strong> — customer-related</td><td><code>ZCVI_CUSTOMER_LINK_CHECK_REPORT</code></td></tr>
              <tr><td>Error "BP GUID does not exist" — vendor-related</td><td><code>ZCVI_VENDOR_LINK_CHECK_REPORT</code></td></tr>
              <tr><td>Error "BP GUID does not exist" — contact-person related</td><td><code>ZCVI_CONTACT_LINK_CHECK_REPORT</code></td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Rule:</strong> there are <strong>five programs</strong>.
            The first two (link create) fix "updated in BUT000 but not in the CVI
            link". The other three (link check report) fix <strong>"BP GUID does
              not exist"</strong> — run the customer one if the error is for a
            customer, the vendor one for a vendor, the contact-person one for a
            contact person. The GUID check report was already covered in
            Lecture HANA 15.
          </div>
          <h3>How to Run the Link Create Program</h3>
          <div className="stepper">
            <div className="step">Run the program from <span className="tcode">SE38</span> (execute).</div>
            <div className="step">Mention the <strong>account group</strong> and execute with <strong>Test Mode checked</strong> first. The result list (blue icon) shows <strong>which customers have this issue</strong>.</div>
            <div className="step">Find the account group of a problem customer: <span className="tcode">XD03</span> → the customer → <strong>Extras → Administrative Data</strong> in the customer master.</div>
            <div className="step">Mention that account group in the program, <strong>uncheck Test Mode</strong> and execute — the link is created and the issue is resolved.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Test mode first, always.</strong> The test run tells you
            exactly which customers are affected; only then run it for real.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the four customers are heard as
            "340901 … 302305 … 302306 … 301604". The first is most likely
            <code>300901</code> (the same BP-with-general-data case in Lecture
            HANA 16); the others match 302305, 302306 and 301604. The program
            names are written with "CVI" where the audio says "CVA"; confirm
            the exact names in <span className="tcode">SE38</span>. The audio says
            "BP GUID does not exist" as "BPGUID does not exist".
          </p>
          <div className="callout">
            📖 <strong>Why it matters:</strong> "this will help you in real
            time" — in a real project these programs are the standard repair for
            CVI link inconsistencies found during migration.
          </div>
        </div>

        {/* <!-- Section 2: Tax number category --> */}
        <div className="card red">
          <h2><span className="badge">2</span> Error — "Tax Number Category IN3 Does Not Exist"</h2>
          <div className="callout red">
            ⚠️ <strong>The last error</strong> you may get during migration:
            <strong>"Tax number category IN3 does not exist"</strong>.
          </div>
          <div className="callout blue">
            💡 <strong>What IN3 means:</strong> <code>IN</code> = India,
            <code>3</code> = <strong>tax number 3</strong> — the field in the
            customer master <strong>control data</strong> where the GST
            registration number is maintained (heard "DST restriction number").
            This is the case for <strong>Indian clients</strong>. For other
            countries the error appears with their own category, e.g.
            <code>DE0 does not exist</code>, <code>DE1 does not exist</code> for
            Germany.
          </div>
          <h3>Fix — Maintain the Category in Two Tables (SM30)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">SM30</span> → the <strong>first table</strong> (heard <code>V_TFK_TAX_NUM_TYP…</code> — "TFK tax num typ") → <strong>Edit</strong> → check whether <code>IN3</code> is there (the demo system also had <code>DE0</code>, <code>DE1</code> and others). If not, <strong>New Entries → <code>IN3</code></strong> → Save.</div>
            <div className="step"><span className="tcode">SM30</span> → the <strong>second table</strong> (heard "TFK tax num typ <strong>A</strong>") → Edit → New Entries → category <code>IN3</code> and the check <strong><code>BUPA_TAX_NUMBER_CHECK</code></strong> → Save.</div>
            <div className="step">The <strong>second table can also be reached by path</strong>: SPRO → Cross-Application Components → SAP Business Partner → Business Partner → Basic Settings → <strong>Tax Numbers → Maintain Tax Number Categories</strong> → <code>IN3</code>.</div>
          </div>
          <div className="callout orange">
            📌 <strong>Order matters:</strong> if the second table does not accept
            the entry directly, <strong>maintain the first table first, then the
              second</strong>. The instructor was not sure why the sequence
            matters, but the first entry has to exist before the second.
          </div>
          <div className="callout green">
            ✅ <strong>General rule:</strong> whichever tax number category the
            error names (IN3, DE0, DE1 …), maintain <strong>that category in both
              tables</strong>.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the SM30 table names are garbled in the
            audio ("TFK tax num typ", "TFK tax num typ A/C"); the instructor
            corrects himself that the last letter is not "C" for the second
            table. Use the table / view names as they appear in your system —
            they begin <code>V_TFK_TAX_NUM_TYP</code> / <code>…TYPA</code> as
            heard — or the SPRO path above.
          </p>
        </div>

        {/* <!-- Section 3: System check --> */}
        <div className="card teal">
          <h2><span className="badge">3</span> Confirming the System Is Now S/4HANA</h2>
          <div className="stepper">
            <div className="step"><strong>System → Status</strong> → click on the details icon next to the product version → <strong>Installed Product Version</strong>.</div>
            <div className="step">It shows <strong>SAP S/4HANA on-premise, 2025 release</strong> (heard "S/4HANA on-premise 2025").</div>
            <div className="step">The status screen also shows the <strong>database: <code>HDB</code></strong> — the <strong>SAP HANA database</strong>.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Before technical migration</th>
                <th>After technical migration</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>SAP ERP 6.0 (ECC, previous version)</td><td>SAP S/4HANA on-premise 2025</td></tr>
              <tr><td>Database: Sybase (SAP ASE, as heard)</td><td>Database: HDB — SAP HANA</td></tr>
            </tbody>
          </table>
          <div className="callout teal">
            💡 <strong>Server access:</strong> the server details will be shared
            separately; the <strong>same server</strong> can be used to connect
            to the HANA system.
          </div>
        </div>

        {/* <!-- Section 4: Data checks --> */}
        <div className="card orange">
          <h2><span className="badge">4</span> Post-Conversion Data Checks — Look but Don't Touch</h2>
          <div className="callout orange">
            💡 The instructor walked through what to <strong>check</strong> in
            the converted system. All of it is <strong>read-only</strong> for
            now (see the next section).
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Area</th>
                <th>How to check</th>
                <th>What to look for</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Enterprise structure</td><td><span className="tcode">EC01</span> → structure navigation → your structure</td><td>Company code <code>Y100</code> (as heard), two plants, the sales organization, purchasing organization, <strong>one distribution channel and two divisions</strong> — verify your own structure came over</td></tr>
              <tr><td>Customers → business partners</td><td><strong><span className="tcode">BP</span> transaction</strong> (customer numbers like 300…)</td><td>The classic customer transactions (<code>XD01</code> / <code>XD02</code> / <code>XD03</code>) <strong>no longer work</strong> in S/4HANA — use <span className="tcode">BP</span> instead. Check the BP roles <code>FLCU00</code> / <code>FLCU01</code>, then <strong>company code data</strong> and <strong>sales and distribution data</strong> (sales areas, shipping, billing, partner functions)</td></tr>
              <tr><td>Material master</td><td><span className="tcode">MM02</span> → material (demo "VACCINE1500")</td><td>In S/4HANA the <strong>material number length is 40 characters</strong> (it was 18 in ECC)</td></tr>
              <tr><td>Customer-material info record (CMIR)</td><td><span className="tcode">VD52</span> (as heard "VD 50") → customer, sales area, material</td><td>The customer material number migrated correctly</td></tr>
              <tr><td>Pricing</td><td>Check the pricing procedure assigned to the sales area</td><td>Condition records were <strong>not present</strong> after migration — an error related to credit management was being resolved</td></tr>
              <tr><td>Credit limit</td><td><span className="tcode">FD33</span> → customer</td><td>The credit limits (e.g. 10 lakhs, 15 lakhs for another) are visible; the <strong>credit master is migrated later</strong> and then shows in the <strong>BP</strong> (credit data lives in BP after migration)</td></tr>
              <tr><td>Inquiries</td><td><span className="tcode">VA15</span> → sales organization, distribution channel, division → Execute</td><td>Three inquiries listed (the instructor first said "VF15" and corrected it to the new inquiry list transaction)</td></tr>
              <tr><td>Quotations</td><td><span className="tcode">VA25</span> (heard "V8 on V5") → Execute</td><td>Three quotations; also check sales orders, deliveries, invoices and <strong>output</strong></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> "HD01 / HD02 / HD03" in the audio are
            <code>XD01</code> / <code>XD02</code> / <code>XD03</code>; "ZLCU00 /
            ZLCU01" is <code>FLCU00</code> / <code>FLCU01</code>; "Wags in 1500"
            is the demo material "VACCINE1500". The enterprise structure line
            ("Y1 and red … Y100 … two plants") is garbled — verify the exact
            objects in your system. "Shipping point determination, stop
            posting" is also unclear and not captured.
          </p>
        </div>

        {/* <!-- Section 5: Don't do anything --> */}
        <div className="card purple">
          <h2><span className="badge">5</span> Why Nothing Can Be Changed Yet — FI Activities Come First</h2>
          <div className="callout red">
            ⚠️ <strong>Today: just check your data — do not create or change
              anything.</strong> The FI team has to complete its post-migration
            activities first — mostly <strong>material ledger</strong> and
            <strong>credit management</strong> related. If SD people do something
            now, the <strong>FI activities will produce errors</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Point</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Who goes first</td><td>The FI consultants (material ledger, credit management related activities); SD post-migration activities start only after that</td></tr>
              <tr><td>Access for students</td><td>Mostly access is only available <strong>after the FI activity</strong>; some students could not log in — "you have to wait" until FI completes; you cannot check access before then</td></tr>
              <tr><td>Credit master</td><td>After the FI activity, the credit master will be <strong>migrated to the BP</strong> — the instructor will show how</td></tr>
              <tr><td>Tomorrow</td><td>The main <strong>post-migration activities</strong> in the S/4HANA system</td></tr>
              <tr><td>Question and answer session</td><td>Planned <strong>after the post-migration activities</strong> — pre-migration plus post-migration together are the <strong>migration project</strong>; student asked when Q&amp;A will happen and whether credit management would also be covered — yes (heard "second management", likely credit management)</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔁 <strong>Reminder:</strong> the pre-migration activities cannot be
            practised again on this system; the S/4HANA system is used for the
            post-migration work.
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
              <tr><td>What problem did the last four customers have?</td><td>The BP was updated in BUT000 but the link was not created in the CVI customer link table</td></tr>
              <tr><td>Which programs fix CVI link problems?</td><td>Five Z programs: customer link create, vendor link create, and the link check reports for customer, vendor and contact person</td></tr>
              <tr><td>When do you use the link create program, and when the link check report?</td><td>Link create — BP in BUT000 but no link entry; link check report — "BP GUID does not exist" (customer, vendor or contact person according to the error)</td></tr>
              <tr><td>How do you run the link create program safely?</td><td>Enter the account group, run with test mode on to see which customers are affected, then uncheck test mode and execute</td></tr>
              <tr><td>How do you find a customer's account group?</td><td>XD03 → Extras → Administrative Data</td></tr>
              <tr><td>What does the error "Tax number category IN3 does not exist" mean?</td><td>IN = India, 3 = tax number 3 (the GST number field in customer control data); the category is missing in the tax number configuration</td></tr>
              <tr><td>How do you fix the tax number category error?</td><td>SM30 — maintain the category (IN3, or DE0 / DE1 for Germany) in both tax number category tables (the second with check BUPA_TAX_NUMBER_CHECK), or use SPRO → SAP Business Partner → Basic Settings → Tax Numbers → Maintain Tax Number Categories</td></tr>
              <tr><td>How do you confirm the system is S/4HANA?</td><td>System → Status → installed product version (S/4HANA on-premise 2025); database shows HDB (SAP HANA)</td></tr>
              <tr><td>Which transaction replaces XD01 / XD02 / XD03 in S/4HANA?</td><td>BP — customers exist as business partners with the customer roles FLCU00 / FLCU01</td></tr>
              <tr><td>What changed for the material number?</td><td>The material number length is 40 characters in S/4HANA (18 in ECC)</td></tr>
              <tr><td>Why can't SD users change data right after technical migration?</td><td>The FI post-migration activities (material ledger, credit management) must complete first; changes by SD would cause errors in them</td></tr>
              <tr><td>What happens to the credit master after migration?</td><td>It is migrated to the business partner after the FI activity, and the credit limit data is then seen in BP</td></tr>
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
              <tr><td><span className="tcode">SE38</span> — Z CVI link programs</td><td>Run the customer / vendor link create programs and the customer / vendor / contact-person link check reports (test mode first)</td></tr>
              <tr><td><span className="tcode">XD03</span></td><td>Display a customer in ECC — Extras → Administrative Data to see the account group</td></tr>
              <tr><td><span className="tcode">SM30</span></td><td>Maintain the tax number category tables (IN3, DE0, DE1)</td></tr>
              <tr><td><span className="tcode">SPRO</span></td><td>Cross-Application Components → SAP Business Partner → Basic Settings → Tax Numbers</td></tr>
              <tr><td>System → Status</td><td>Installed product version and database (HDB) check</td></tr>
              <tr><td><span className="tcode">EC01</span></td><td>Enterprise structure navigation — verify company code, plants, sales organization, divisions</td></tr>
              <tr><td><span className="tcode">BP</span></td><td>Display business partners (customers) — roles, company code data, sales area data, partner functions</td></tr>
              <tr><td><span className="tcode">MM02</span></td><td>Check the material master (40-character material number)</td></tr>
              <tr><td><span className="tcode">VD52</span></td><td>Customer-material info record (CMIR) check (heard "VD 50")</td></tr>
              <tr><td><span className="tcode">FD33</span></td><td>Display the customer credit limit (before credit master migration)</td></tr>
              <tr><td><span className="tcode">VA15</span> / <span className="tcode">VA25</span></td><td>List inquiries / quotations to check migrated documents</td></tr>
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
              <tr><td>Link create programs</td><td>Customer link create; vendor link create — account group, test mode first</td></tr>
              <tr><td>Link check reports</td><td>Customer, vendor, contact person — for "BP GUID does not exist"</td></tr>
              <tr><td>Tax number category error</td><td>IN3 (India, tax number 3 / GST number); DE0, DE1 (Germany) — maintain in both tables via SM30; check <code>BUPA_TAX_NUMBER_CHECK</code>; or SPRO → Tax Numbers → Maintain Tax Number Categories</td></tr>
              <tr><td>System version</td><td>S/4HANA on-premise 2025; database HDB (SAP HANA); earlier ECC 6.0 on Sybase</td></tr>
              <tr><td>Enterprise structure (demo)</td><td>Company code Y100, two plants, one sales organization, one purchasing organization, one distribution channel, two divisions (as heard)</td></tr>
              <tr><td>BP roles to verify</td><td>FLCU00, FLCU01</td></tr>
              <tr><td>Material number length</td><td>40 characters</td></tr>
              <tr><td>Credit limits (demo)</td><td>10 lakhs (customer 300…), 15 lakhs (another); credit master migrated to BP after the FI activity</td></tr>
              <tr><td>Documents to check</td><td>Three inquiries (VA15), three quotations (VA25), then orders, deliveries, invoices and output</td></tr>
              <tr><td>Rule for today</td><td>Check data only — no creation or changes until the FI activities (material ledger, credit management) are done</td></tr>
              <tr><td>Next</td><td>Post-migration activities, then the question and answer session</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This session began by revising the last four customers that were
            present in <strong>BUT000</strong> but missing from the
            <strong>CVI link table</strong>, fixed with a Z <strong>link create</strong>
            program run by account group (test mode first, then live), and
            listed all five CVI repair programs: link create for customer and
            vendor, and link check reports for customer, vendor and contact
            person (used for "BP GUID does not exist"). A final migration error,
            <strong>"Tax number category IN3 does not exist"</strong>
            (IN = India, 3 = tax number 3, the GST number; DE0 / DE1 for
            Germany), is solved by maintaining that category in two tax number
            tables through <span className="tcode">SM30</span> (or via the SPRO tax
            number path), first table first. With technical migration complete,
            the system status shows <strong>S/4HANA on-premise 2025 on the HANA
              database (HDB)</strong>, replacing ECC 6.0 on Sybase. The data
            checks covered the enterprise structure
            (<span className="tcode">EC01</span>), business partners in
            <span className="tcode">BP</span> (since <code>XD0x</code> no longer
            work), the 40-character material number, customer-material info
            records, pricing, credit limits (<span className="tcode">FD33</span>) and
            the migrated inquiries and quotations. No changes may be made until
            the <strong>FI team completes the material ledger and credit
              management activities</strong>; access follows only after that.
            Post-migration activities, the credit master migration to BP and
            the question and answer session follow.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>BP in BUT000 but no link → link create program</strong>; <strong>"BP GUID does not exist" → link check report</strong> for the right object (customer, vendor, contact person)</li>
            <li><strong>Always run repair programs in test mode first</strong>, then uncheck test mode</li>
            <li><strong>Tax number category errors (IN3, DE0, DE1)</strong> are fixed by maintaining the category in both tax number tables via SM30, first table first</li>
            <li><strong>After conversion use BP, not XD01 / XD02 / XD03</strong>; material numbers are now 40 characters</li>
            <li><strong>Check, don't change</strong> — the FI post-migration activities must finish first</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next:</strong> post-migration activities in the S/4HANA
            system, once the FI team has completed its work and server access is
            given. The question and answer session follows the post-migration
            activities.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 17 Notes — CVI Link Programs, Tax Number Error &amp; First Look at S/4HANA 🎓
      </p>
    </div>
  );
};

export default Hana17;
