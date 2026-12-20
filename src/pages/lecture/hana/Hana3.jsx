const Hana3 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-gold">
        <h1>🏗️ Lecture HANA 3 — Landscape Transformation &amp; SD Delta Changes</h1>
        <p>
          SAP SD on S/4HANA | How a migration moves through the development,
          quality and production servers (with timelines and downtime), the
          detailed SD delta changes for interviews, and how the practice
          migration will run in this course
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture HANA 2 covered pre-migration configurations and
            activities, technical migration and post-migration
            configurations. The post-migration list was discussed in full —
            BP activation (BP → customer), BP configuration, credit
            management, credit master and condition master migration, and
            the optional items (settlement management, BRF output, advanced
            ATP, advanced returns). Today: <strong>how those stages are
              spread across the client's landscape</strong>, then the SD delta
            changes in detail.
          </div>
          <p className="note-text">
            📌 A student asked whether <strong>variant configuration</strong>
            is covered in this S/4HANA course — it is not.
          </p>
        </div>

        {/* <!-- Section 1: Concept --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> What Is Landscape Transformation?</h2>
          <div className="callout teal">
            💡 <strong>Landscape</strong> = the arrangement of servers
            (development, quality, production). In a migration the client
            <strong>purchases a new landscape for S/4HANA</strong>, and the
            existing ECC landscape is transformed server by server —
            pre-migration → technical migration → post-migration on each.
          </div>
          <div className="callout gold">
            📖 If the client also has a <strong>sandbox</strong>, the same
            process is done there first, then development, and so on.
          </div>
          <div className="callout blue">
            📌 The ECC application runs on the client's existing database
            (Sybase in the lecture's example); after technical migration
            each server has the S/4HANA application on the HANA database.
          </div>
        </div>

        {/* <!-- Section 2: Development server --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Server 1 — Development Server (Longest: ~2 Months)</h2>
          <div className="flow">
            <div className="flow-step flow-teal">1. Production backup restored</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">2. Pre-migration configurations (one TR)</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">3. Migrate customers &amp; vendors to BP</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-gold">4. Technical migration</div>
          </div>
          <div className="flow">
            <div className="flow-step flow-teal">5. Post-migration configurations (one TR)</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">6. Post-migration activities</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">7. User training</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-gold">8. UAT sign-off</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Activity</th>
                <th>Who / Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Take the <strong>production server backup</strong> into the development server</td><td>Basis. Production is the live ECC system, so development starts as a copy of it</td></tr>
              <tr><td>2</td><td><strong>Pre-migration configurations</strong> (BP-related) saved in <strong>one transport request</strong> (named "PREM1" in class for understanding; in reality a number like DEVK9xxxxx)</td><td>Functional. The upgradation (CVI) and simplification item check reports from the previous lecture are run here as described there</td></tr>
              <tr><td>3</td><td>Migrate <strong>customers to BP</strong> (and vendors to BP)</td><td>SD (customers) and MM (vendors)</td></tr>
              <tr><td>4</td><td><strong>Technical migration</strong> — the development server becomes S/4HANA (S/4HANA application, HANA database)</td><td>ABAP and Basis</td></tr>
              <tr><td>5</td><td><strong>Post-migration configurations</strong> — BP activation, BP configuration, credit management etc. — saved in <strong>one transport request</strong> (named "POST1" in class)</td><td>Functional, on the S/4HANA server</td></tr>
              <tr><td>6</td><td><strong>Post-migration activities</strong> — migrate credit master, condition master</td><td>Functional</td></tr>
              <tr><td>7</td><td><strong>User training</strong> on the changes</td><td>Given once, only in development</td></tr>
              <tr><td>8</td><td><strong>UAT sign-off</strong> — User Acceptance Test: users test all scenarios and give sign-off if everything is fine</td><td>Core/end users</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>This first landscape takes the most time</strong> —
            maximum errors appear here. Once solved and captured in
            transport requests, the other servers simply receive the
            requests.
          </div>
          <h3>What the User Training Covers (changes only)</h3>
          <table className="table-reponsive">
            <thead>
              <tr><th>Topic</th><th>Training Content</th></tr>
            </thead>
            <tbody>
              <tr><td>Business Partner</td><td>How to create a BP; credit limit maintenance in BP</td></tr>
              <tr><td>Order → delivery → billing</td><td>Normal process — little change</td></tr>
              <tr><td>Settlement management</td><td>If the client has it</td></tr>
              <tr><td>Advanced ATP</td><td>New back-order processing, product allocation, alternative-based confirmation — if the client uses it</td></tr>
              <tr><td>Fiori apps</td><td>How to use them</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Training is given on <strong>both Fiori and the SAP GUI</strong>,
            although the business is increasingly asking for Fiori.
          </p>
        </div>

        {/* <!-- Section 3: Quality --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Server 2 — Quality Server (~20 Days)</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Phase</th>
                <th>Activities on the Quality Server</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Pre-migration (ECC)</td>
                <td>(1) Take the <strong>production server backup</strong> into quality; (2) <strong>move the pre-migration TR (PREM1) from development to quality</strong> — no configuration is done again; (3) <strong>migrate customers and vendors to BP</strong> again</td>
              </tr>
              <tr>
                <td>Technical migration</td>
                <td>ABAP and Basis migrate the quality server to S/4HANA</td>
              </tr>
              <tr>
                <td>Post-migration (S/4HANA)</td>
                <td>(1) <strong>Move the post-migration TR (POST1) from development to quality</strong>; (2) post-migration activities (credit master etc.); (3) <strong>UAT sign-off</strong> — no user training here</td>
              </tr>
            </tbody>
          </table>
          <div className="callout purple">
            💡 <strong>Transport direction:</strong> requests created in
            ECC move <strong>ECC → ECC</strong> (development to quality);
            requests created in S/4HANA move <strong>S/4HANA →
              S/4HANA</strong>.
          </div>
        </div>

        {/* <!-- Section 4: Production --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Server 3 — Production Server (~10 Days, with Downtime)</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Phase</th>
                <th>Activities on the Production Server</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Pre-migration (ECC)</td>
                <td>No backup (this <em>is</em> the live server). <strong>Move PREM1 from quality to production</strong>, then migrate customers and vendors to BP — the client can <strong>keep running the business</strong> while this is done</td>
              </tr>
              <tr>
                <td>Technical migration</td>
                <td>Requires <strong>downtime</strong> — the client stops the business for about <strong>2–3 days</strong></td>
              </tr>
              <tr>
                <td>Post-migration (S/4HANA)</td>
                <td>Move POST1 from quality to production; post-migration activities; sign-off</td>
              </tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Only technical migration needs downtime.</strong>
            Moving requests and migrating customers/vendors to BP do not
            disturb the live business.
          </div>
        </div>

        {/* <!-- Section 5: Summary table --> */}
        <div className="card gold">
          <h2><span className="badge">5</span> The Complete Picture — Timeline and Differences</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Server</th>
                <th>Source of Configuration</th>
                <th>Customers/Vendors to BP</th>
                <th>User Training</th>
                <th>Approx. Time</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Development</td><td>Configured here (PREM1, POST1)</td><td>Yes</td><td>Yes (once)</td><td><strong>~2 months</strong></td></tr>
              <tr><td>Quality</td><td>TRs moved from development</td><td>Yes — again</td><td>No</td><td><strong>~20 days</strong></td></tr>
              <tr><td>Production</td><td>TRs moved from quality</td><td>Yes — again</td><td>No</td><td><strong>~10 days</strong> (plus 2–3 days downtime)</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>Whole project: about 3 months</strong> — of which the
            development server alone takes about 2 months.
          </div>
          <h3>Questions Answered in Class</h3>
          <table className="table-reponsive">
            <thead>
              <tr><th>Question</th><th>Answer</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Why take a production backup on development and quality — and why none on production?</td>
                <td>Production is the client's live ECC server. Development and quality are first given a copy of it by Basis; production itself is the real system, so it is worked on directly with no backup</td>
              </tr>
              <tr>
                <td>Why migrate customers/vendors to BP again on quality and production?</td>
                <td>Customer/vendor migration is an <strong>activity, not configuration — it cannot be transported</strong>. Also, during the two months on development the live server may have received new customer data that could cause errors. Only configuration moves by transport</td>
              </tr>
              <tr>
                <td>What happens to open transactions and other data in technical migration?</td>
                <td>Technical migration moves <strong>everything</strong>: master data, transaction data, configuration data and Z data</td>
              </tr>
              <tr>
                <td>Who does the customer/vendor-to-BP mapping?</td>
                <td>The <strong>functional consultant</strong>, in the pre-migration configurations — this is the CVI (Customer Vendor Integration) mapping</td>
              </tr>
              <tr>
                <td>Is user training given on every server?</td>
                <td>No — only once, in development, so users understand the changes before testing</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 6: Delta changes --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> SD Delta Changes — Status Tables, Lengths and Fields</h2>
          <div className="callout indigo">
            💡 These are the <strong>interview-oriented</strong> SD changes
            from ECC to S/4HANA. Minor ones (like field lengths) are asked
            to test whether you know the differences.
          </div>

          <h3>1. Status Tables Eliminated</h3>
          <table className="table-reponsive">
            <thead>
              <tr><th>Document</th><th>ECC Status Tables</th><th>S/4HANA — Status Updated In</th></tr>
            </thead>
            <tbody>
              <tr><td>Sales order</td><td>VBUK (header status), VBUP (item status)</td><td>Header: <code>VBAK</code>; Item: <code>VBAP</code></td></tr>
              <tr><td>Delivery</td><td>VBUK, VBUP</td><td>Header: <code>LIKP</code>; Item: <code>LIPS</code></td></tr>
              <tr><td>Billing document</td><td>VBUK (header status only — there is no item status)</td><td>Header: <code>VBRK</code> (VBRP exists, without status)</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            📖 <strong>VBUK and VBUP are eliminated</strong> — status now
            lives in the same tables as the document data. Consultants must
            still know the T-codes; end users on Fiori don't need to
            remember them (they click apps).
          </div>

          <h3>2. Length and Field Changes</h3>
          <table className="table-reponsive">
            <thead>
              <tr><th>Item</th><th>ECC</th><th>S/4HANA</th></tr>
            </thead>
            <tbody>
              <tr><td>Access number in access sequence</td><td>2 digits</td><td><strong>3 digits</strong> (e.g., 100, 200, 300)</td></tr>
              <tr><td>Pricing formula (routine) number length</td><td>—</td><td><strong>7 digits</strong> (audio unclear — verify)</td></tr>
              <tr><td>Fields in pricing procedure</td><td>16</td><td><strong>18</strong> (new fields)</td></tr>
              <tr><td>Document pricing procedure</td><td>1 digit</td><td><strong>2 digits</strong></td></tr>
              <tr><td>Customer pricing procedure</td><td>1 digit</td><td><strong>2 digits</strong> (e.g., 01, 02)</td></tr>
              <tr><td>SD document category</td><td>1 digit</td><td><strong>4 digits</strong></td></tr>
              <tr><td>Material master number</td><td>18 characters</td><td><strong>40 characters</strong></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 7: Pricing tables --> */}
        <div className="card pink">
          <h2><span className="badge">7</span> Pricing Table and Condition Table Numbers</h2>
          <div className="callout pink">
            💡 The pricing condition table <code>KONV</code> is
            <strong>replaced by <code>PRCD_ELEMENTS</code></strong>.
          </div>
          <p className="note-text">
            📌 The audio garbles the old table name; it is
            <strong>KONV</strong> (pricing conditions), now
            PRCD_ELEMENTS.
          </p>
          <h3>User-Defined Condition Table Numbers — Almost Doubled</h3>
          <table className="table-reponsive">
            <thead>
              <tr><th>System</th><th>Allowed User-Defined Pricing Condition Table Numbers</th></tr>
            </thead>
            <tbody>
              <tr><td>ECC</td><td><strong>501–999</strong> (limited)</td></tr>
              <tr><td>S/4HANA</td><td>501–999 <strong>plus an extra series starting with 9</strong>: <code>9AA</code>–<code>9AV</code>, <code>9BA</code>–<code>9BV</code> … <code>9VA</code>–<code>9VV</code></td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            🔢 <strong>How many extra?</strong> The second and third
            characters each run through 22 letters (A–V), so
            <strong>22 × 22 = 484 extra tables</strong>. Numbers such as
            <code>9AA</code> or <code>9EB</code> are accepted.
          </div>
          <div className="callout red">
            ⚠️ <strong>Use the alphanumeric 9-series only with manual
              numbering</strong> — you must type the table number; it is not
            assigned automatically.
          </div>
          <p className="note-text">
            📌 This extension is for <strong>pricing</strong> condition
            tables (where clients hit the limit); output condition tables
            have no such problem with 501–999.
          </p>
        </div>

        {/* <!-- Section 8: Accounting / MM tables --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> Material Document and Accounting Document Tables</h2>
          <table className="table-reponsive">
            <thead>
              <tr><th>ECC Tables</th><th>Data Is Also Stored In (S/4HANA)</th><th>Note</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>MKPF, MSEG (material documents)</td>
                <td><code>MATDOC</code></td>
                <td>A column-store table; for reports use MATDOC. MKPF/MSEG still exist</td>
              </tr>
              <tr>
                <td>BKPF, BSEG (accounting documents)</td>
                <td><code>ACDOCA</code></td>
                <td>BKPF/BSEG data is also stored here</td>
              </tr>
            </tbody>
          </table>
          <div className="callout cyan">
            💡 Previously a material-document report had to read both MKPF
            and MSEG; now the same data is available in one place (MATDOC).
            The audio renders these as "Mad Dog" and "AC, D, O, C, A" —
            they are MATDOC and ACDOCA.
          </div>
        </div>

        {/* <!-- Section 9: T-codes eliminated + BP tables --> */}
        <div className="card brown">
          <h2><span className="badge">9</span> Eliminated T-Codes and Business Partner Tables</h2>
          <table className="table-reponsive">
            <thead>
              <tr><th>Eliminated in S/4HANA</th><th>Replacement</th></tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">FD32</span> (credit limit change)</td><td>Maintain credit limits in the <strong>BP</strong>; <span className="tcode">FD33</span> (display) is still available</td></tr>
              <tr><td>Customer master T-codes: XD01–XD04, VD01–VD03, FD01–FD03 … and vendor T-codes like XK01</td><td>A <strong>single T-code: <span className="tcode">BP</span></strong> — changes are made in one place</td></tr>
              <tr><td><span className="tcode">MB1C</span> (stock posting)</td><td>Use <span className="tcode">MIGO</span></td></tr>
              <tr><td>Conventional MRP (MD01)</td><td><strong>MRP Live</strong> — live data when MRP is run</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The audio says "FB32/FB33" for the credit T-codes; context
            (credit limits maintained "in the BP") shows these are
            <strong>FD32 / FD33</strong>. "MB1 say" is MB1C.
          </p>
          <h3>New Tables for Business Partner</h3>
          <table className="table-reponsive">
            <thead>
              <tr><th>Table</th><th>Purpose</th></tr>
            </thead>
            <tbody>
              <tr><td><code>BUT000</code></td><td>New BP table (heard as "BUT triple zero")</td></tr>
              <tr><td>Customer tables (KNA1, KNB1, KNVV … as heard)</td><td>Remain as they were — BP adds extra tables on top</td></tr>
              <tr><td><code>CVI_CUST_LINK</code></td><td>Link between <strong>customer number and BP number</strong></td></tr>
              <tr><td><code>CVI_VEND_LINK</code></td><td>Link between <strong>vendor number and BP number</strong> (not SD's responsibility, but BP configuration covers vendors too)</td></tr>
            </tbody>
          </table>
          <div className="callout">
            📌 <strong>Transcription correction:</strong> the audio says
            "CVA" for the link tables; it is <strong>CVI</strong> —
            Customer Vendor Integration, as in the pre-migration CVI link.
          </div>
        </div>

        {/* <!-- Section 10: Concept changes --> */}
        <div className="card green">
          <h2><span className="badge">10</span> Concept-Level Delta Changes</h2>
          <table className="table-reponsive">
            <thead>
              <tr><th>ECC</th><th>S/4HANA</th><th>Detail</th></tr>
            </thead>
            <tbody>
              <tr><td>Customer master, vendor master</td><td>Business Partner (BP)</td><td>One T-code, one object</td></tr>
              <tr><td>Credit management</td><td>FSCM (Finance Supply Chain Management)</td><td>Moved with additional functionality</td></tr>
              <tr><td>Rebate process</td><td>Settlement management</td><td>Replaced</td></tr>
              <tr><td>Output determination</td><td>BRF output</td><td><strong>Only for sales documents and billing documents</strong>; deliveries still use the old method (to be included in future)</td></tr>
              <tr><td>Back-order processing / ATP</td><td>Advanced ATP</td><td>Simplifies back-order processing; product allocation and alternative-based confirmation</td></tr>
              <tr><td>Returns</td><td>Advanced returns management</td><td>New</td></tr>
              <tr><td>Third-party / intercompany</td><td>Advanced intercompany (and third party)</td><td>Mentioned as part of the deltas</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 11: Practice plan --> */}
        <div className="card orange">
          <h2><span className="badge">11</span> How the Practice Migration Will Run in This Course</h2>
          <div className="callout orange">
            💡 The practice mirrors real time, step by step: students work
            in an <strong>ECC system</strong> (SAP ERP 6.0, Enhancement
            Package 8, Sybase database) provided for the course — pre-
            migration configurations, creating sample customers (and some
            vendors) and migrating them to BP, solving any errors.
          </div>
          <div className="stepper">
            <div className="step"><strong>Get the ECC server access</strong> provided for the migration (contact the coordinator); your own or offline ECC will not work, because the Basis team migrates only this server.</div>
            <div className="step">Do all <strong>pre-migration configurations</strong> yourself and create your own sample customers and vendors; migrate customers (and vendors) to BP.</div>
            <div className="step">When <strong>every batch member</strong> has finished, the system is handed to the technical team — with <strong>one week's notice</strong> — so complete your customer migration before then.</div>
            <div className="step"><strong>Technical migration</strong> takes about <strong>3–4 days</strong>, weekend to weekend.</div>
            <div className="step">A <strong>session with the Basis consultant</strong> follows, for doubts on how technical migration works.</div>
            <div className="step">Access the new <strong>S/4HANA system</strong> to cross-check everything and do the <strong>post-migration configurations and activities</strong>.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Keep an Excel replica of everything you configure in
              ECC</strong> — customer numbers, account groups, number ranges
            — so you can verify it in S/4HANA after technical migration.
          </div>
          <div className="callout blue">
            📌 <strong>Scope in this practice:</strong> there is no
            development/quality/production landscape here — the single
            server goes through pre-migration, technical migration and
            post-migration once. Any changes after migration are made in
            S/4HANA only. <strong>Brownfield (migration) comes first</strong>;
            greenfield follows afterwards.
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
              <tr><td>What is landscape transformation in a migration project?</td><td>Converting the client's ECC landscape (development, quality, production) into a new S/4HANA landscape, server by server, through pre-migration, technical migration and post-migration on each</td></tr>
              <tr><td>Explain the development server process.</td><td>Production backup restored; pre-migration configurations in one TR; migrate customers/vendors to BP; technical migration; post-migration configurations in one TR; post-migration activities; user training; UAT sign-off</td></tr>
              <tr><td>What happens on the quality server?</td><td>Production backup, move the pre-migration TR from development, migrate customers/vendors again, technical migration, move the post-migration TR, post-migration activities, UAT sign-off (no training)</td></tr>
              <tr><td>What happens on production?</td><td>No backup (it is the live server); move the pre-migration TR, migrate customers/vendors, technical migration with 2–3 days' downtime, move the post-migration TR, post-migration activities, sign-off</td></tr>
              <tr><td>Why is customer-to-BP migration repeated on every server?</td><td>It is an activity and can't be transported; also new customer data may have appeared in the live system since the earlier server</td></tr>
              <tr><td>How long does a migration project take, and how is it split?</td><td>About 3 months — ~2 months on development, ~20 days on quality, ~10 days on production</td></tr>
              <tr><td>When is downtime needed?</td><td>Only during technical migration of the production server — about 2–3 days</td></tr>
              <tr><td>In which direction are transports moved?</td><td>ECC-created TRs: ECC → ECC; S/4HANA-created TRs: S/4HANA → S/4HANA</td></tr>
              <tr><td>When is user training given?</td><td>Once, on the development server, before UAT — on BP, credit limits, settlement management, advanced ATP and Fiori apps (changes only)</td></tr>
              <tr><td>What is UAT?</td><td>User Acceptance Test — users test all scenarios and give sign-off if everything is fine</td></tr>
              <tr><td>What happened to the status tables VBUK and VBUP?</td><td>Eliminated — status is updated in VBAK/VBAP (orders), LIKP/LIPS (deliveries) and VBRK (billing)</td></tr>
              <tr><td>Which pricing table replaced KONV?</td><td>PRCD_ELEMENTS</td></tr>
              <tr><td>What changed in the access sequence and pricing procedure fields?</td><td>Access number 2 → 3 digits; pricing procedure fields 16 → 18; document and customer pricing procedure 1 → 2 digits</td></tr>
              <tr><td>What are the new lengths of SD document category and material number?</td><td>SD document category 4 digits; material number 40 characters (from 18)</td></tr>
              <tr><td>How many user-defined condition tables are possible in S/4HANA?</td><td>501–999 plus an alphanumeric 9-series (9AA–9VV, 22 × 22 = 484 extra); the 9-series needs manual numbering</td></tr>
              <tr><td>Which tables store material and accounting document data in S/4HANA?</td><td>MATDOC (material documents) and ACDOCA (accounting documents), alongside MKPF/MSEG and BKPF/BSEG</td></tr>
              <tr><td>Which T-codes are eliminated?</td><td>FD32 (use BP; FD33 remains), all customer/vendor master T-codes (XD01…, XK01…) → BP, MB1C → MIGO; MRP Live replaces classic MRP</td></tr>
              <tr><td>Which tables link customer/vendor and BP?</td><td>CVI_CUST_LINK and CVI_VEND_LINK; BUT000 is the BP table</td></tr>
              <tr><td>Where can BRF output be used?</td><td>Only for sales and billing documents; deliveries still use the old output method</td></tr>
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
              <tr><td><span className="tcode">BP</span></td><td>Business Partner — the single T-code replacing all customer and vendor master T-codes; credit limits are maintained here</td></tr>
              <tr><td><span className="tcode">FD33</span></td><td>Display credit limits — still available (FD32 is eliminated)</td></tr>
              <tr><td><span className="tcode">MIGO</span></td><td>Goods movements/stock posting — replaces MB1C</td></tr>
              <tr><td><span className="tcode">MD01</span> (MRP Live)</td><td>Running MRP, now with live data</td></tr>
              <tr><td><span className="tcode">SE38</span></td><td>Run the upgradation (CVI) and simplification item check reports</td></tr>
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
              <tr><td>Migration timeline</td><td>~3 months: development ~2 months, quality ~20 days, production ~10 days</td></tr>
              <tr><td>Production downtime</td><td>2–3 days, only for technical migration</td></tr>
              <tr><td>Transport requests (examples)</td><td>PREM1 (pre-migration, ECC→ECC), POST1 (post-migration, S/4→S/4)</td></tr>
              <tr><td>Status tables</td><td>VBUK/VBUP eliminated → VBAK/VBAP, LIKP/LIPS, VBRK</td></tr>
              <tr><td>Lengths</td><td>Access number 3; document/customer pricing procedure 2; SD document category 4; material number 40</td></tr>
              <tr><td>Pricing</td><td>KONV → PRCD_ELEMENTS; pricing procedure 18 fields; extra condition tables 9AA–9VV (484)</td></tr>
              <tr><td>Documents</td><td>MATDOC, ACDOCA</td></tr>
              <tr><td>BP tables</td><td>BUT000; CVI_CUST_LINK; CVI_VEND_LINK</td></tr>
              <tr><td>Practice system</td><td>SAP ERP 6.0 EhP 8 (ECC) → S/4HANA after 3–4 days of technical migration</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture mapped the migration stages onto the client's
            landscape. On the <strong>development server</strong> a copy of
            production is restored, pre-migration configurations are saved
            in one transport, customers and vendors are migrated to BP,
            technical migration converts the server to S/4HANA,
            post-migration configurations are saved in a second transport,
            post-migration activities are done, users are trained and give
            UAT sign-off — about two months. The <strong>quality
              server</strong> (~20 days) receives the two transports instead
            of repeating configuration, but repeats the customer/vendor
            migration, which can't be transported; the <strong>production
              server</strong> (~10 days) does the same without a backup and
            needs 2–3 days' downtime only for technical migration. The
            whole project takes about three months. The lecture then listed
            the <strong>SD delta changes</strong> for interviews: status
            tables VBUK/VBUP eliminated, longer fields (access number,
            pricing procedures, SD document category, 40-character material
            number), KONV replaced by PRCD_ELEMENTS, many more user-defined
            condition tables, MATDOC and ACDOCA, eliminated T-codes
            (FD32, customer/vendor T-codes, MB1C) in favour of BP and MIGO,
            the BP/CVI tables, MRP Live, and the concept changes (FSCM,
            settlement management, BRF for sales and billing only, advanced
            ATP and returns). It closed with the practice plan: an ECC
            server provided for pre-migration work, a technical-migration
            handover and an S/4HANA system for post-migration work.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Configure once, transport twice</strong> — pre-migration TR goes ECC→ECC, post-migration TR goes S/4→S/4; data migration is repeated, not transported</li>
            <li><strong>Development takes ~2 of the 3 months</strong> — most errors surface there</li>
            <li><strong>Downtime is only for technical migration of production</strong> (2–3 days)</li>
            <li><strong>Status now lives in the document tables</strong> — no more VBUK/VBUP</li>
            <li><strong>One T-code (BP) replaces all customer/vendor master T-codes</strong>; FD32 and MB1C are gone</li>
            <li><strong>Keep an Excel replica</strong> of all ECC configuration and data to verify in S/4HANA</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the hands-on migration begins —
            access to the ECC practice server, then pre-migration
            configurations and migrating customers to BP.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 3 Notes — Landscape Transformation &amp; SD Delta
        Changes 🎓
      </p>
    </div>
  );
};

export default Hana3;
