const Hana2 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-green">
        <h1>🔄 Lecture HANA 2 — Migration Project Overview</h1>
        <p>
          SAP SD on S/4HANA | The big picture of an ECC → S/4HANA migration:
          the server set-up, who does what, the BP/CVI pre-migration
          configurations and check reports, migrating customers to BP, and
          the post-migration configurations
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 The previous session covered S/4HANA and HANA, the
            advantages and disadvantages of third-party databases, S/4HANA
            versions, project types and the SD delta changes. Today starts
            the <strong>migration project (brownfield)</strong>: the
            overall picture of what is done before, during and after the
            conversion.
          </div>
        </div>

        {/* <!-- Section 1: Server setup --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> S/4HANA Server Set-Up in a Migration Project</h2>
          <div className="flow">
            <div className="flow-step flow-teal">Pre-Migration Server (ECC server)</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">Pre-migration configurations &amp; activities</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">Technical Migration</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-gold">Post-Migration Server (S/4HANA server)</div>
            <div className="arrow">➜</div>
            <div className="flow-step done">Post-migration configurations &amp; activities</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Stage</th>
                <th>Server</th>
                <th>Responsible</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Pre-migration configurations and activities</td>
                <td>ECC server — ECC application with its existing database (Sybase, as stated in class); the client's present system</td>
                <td><strong>Functional consultants</strong></td>
              </tr>
              <tr>
                <td>Technical migration</td>
                <td>ECC → S/4HANA</td>
                <td><strong>ABAP and Basis</strong> (technical team)</td>
              </tr>
              <tr>
                <td>Post-migration configurations and activities</td>
                <td>S/4HANA server — S/4HANA application with the HANA database</td>
                <td><strong>Functional consultants</strong></td>
              </tr>
            </tbody>
          </table>
          <div className="callout teal">
            💡 The <strong>pre-migration server</strong> is simply the
            existing ECC server the client uses today. Once the functional
            consultants finish their work, that system is handed over for
            technical migration.
          </div>
          <div className="callout red">
            ⚠️ <strong>A separate server is mandatory.</strong> The
            existing ECC landscape will not work for S/4HANA — it needs far
            higher configuration (RAM and more). The client has to purchase
            a <strong>new box, i.e. a new landscape</strong>, for
            S/4HANA.
          </div>
        </div>

        {/* <!-- Section 2: Technical migration --> */}
        <div className="card purple">
          <h2><span className="badge">2</span> What Technical Migration Does</h2>
          <div className="callout purple">
            💡 In technical migration the technical team (<strong>ABAP and
              Basis</strong>) <strong>moves the data from the ECC server to
                the S/4HANA server</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Data Moved</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Master data</td><td>Customer, material, etc.</td></tr>
              <tr><td>Transaction data</td><td>Documents already created</td></tr>
              <tr><td>Configuration data</td><td>All existing customizing</td></tr>
              <tr><td>Z data</td><td>Custom objects and enhancements, if any</td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>The complete data moves from ECC to S/4HANA</strong>
            — which is exactly why the pre-migration configurations must be
            finished first.
          </div>
        </div>

        {/* <!-- Section 3: Pre-migration configurations --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> Pre-Migration Configurations (Done in the ECC Server)</h2>
          <div className="callout orange">
            💡 Pre-migration configurations are <strong>mainly BP
              (Business Partner) related</strong>. The terminology will make
            sense once it is done in the system; today is the overall list.
          </div>
          <div className="callout blue">
            ❓ <strong>Student question: BP is an S/4HANA concept, so how
              can we configure it in ECC?</strong> BP-related configuration
            is available in ECC from <strong>Enhancement Package 6
              (EhP 6)</strong> onwards. That is why the prerequisite for
            starting a migration project is <strong>EhP 6 minimum (EhP 6
              or EhP 7)</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Pre-Migration Configuration Step</th>
                <th>Purpose / Note</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>BP activation steps</td><td>First step; some 4–5 checkboxes must be checked — direction <strong>customer → BP</strong> in pre-migration</td></tr>
              <tr><td>2</td><td>Define BP roles</td><td>BP = Business Partner</td></tr>
              <tr><td>3</td><td>Define BP number ranges</td><td>—</td></tr>
              <tr><td>4</td><td>Define BP groupings</td><td>—</td></tr>
              <tr><td>5</td><td>Define field groupings</td><td>—</td></tr>
              <tr><td>6</td><td>Assign customer account groups to BP roles</td><td>Linking ECC customer account groups to the BP set-up</td></tr>
              <tr><td>7</td><td>Assign customer account groups to BP groupings</td><td>Same</td></tr>
              <tr><td>8</td><td>Run the upgradation check report</td><td>Checks the BP / CVI configuration</td></tr>
              <tr><td>9</td><td>Run the simplification item check report</td><td>Errors from <strong>all modules</strong> that block technical migration</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The audio for steps 6–7 is unclear on exact names and order
            (the instructor corrects himself mid-sentence); the list above
            follows the count he gives — nine configuration steps, with the
            pre-migration <em>activity</em> as step 10.
          </p>
        </div>

        {/* <!-- Section 4: The two check reports --> */}
        <div className="card red">
          <h2><span className="badge">4</span> The Two Check Reports</h2>
          <div className="compare-grid">
            <div className="compare-col cc-calc">
              <h4>Upgradation Check Report (step 8)</h4>
              <ul>
                <li>Program <code>PRECHECK_UPGRADATION_REPORT</code></li>
                <li>Gives the result of the <strong>BP configuration, i.e. the CVI link</strong></li>
                <li>CVI = <strong>Customer Vendor Integration</strong></li>
                <li>Tells you if anything in the BP configuration is wrong or still pending</li>
                <li>Errors relate to <strong>BP configuration only</strong></li>
              </ul>
            </div>
            <div className="compare-col cc-base">
              <h4>Simplification Item Check Report (step 9)</h4>
              <ul>
                <li>Program <code>/SDF/RC_START_CHECK</code></li>
                <li>Gives errors related to <strong>all modules</strong> that stand in the way of technical migration</li>
                <li>Must be <strong>error-free</strong> before the system is handed over</li>
                <li>Each error has a <strong>return code</strong></li>
              </ul>
            </div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Return-code rule (as taught):</strong> an error
            with a return code <strong>less than 7</strong> can be skipped;
            an error with a return code <strong>greater than 7 must be
              solved</strong> — otherwise <strong>technical migration cannot
                start</strong>.
          </div>
          <div className="callout">
            📌 <strong>Accuracy note:</strong> the instructor says "less
            than seven / greater than seven" and does not mention exactly
            7. In practice, return code 7 is itself an error level, so
            treat <strong>7 and above as must-fix</strong> — verify against
            the report's own output when you run it.
          </div>
          <p className="note-text">
            📌 Both programs are run through <span className="tcode">SE38</span>.
          </p>
        </div>

        {/* <!-- Section 5: Pre-migration activity --> */}
        <div className="card gold">
          <h2><span className="badge">5</span> Pre-Migration Activity — Migrate Customers (and Vendors) to BP</h2>
          <div className="callout gold">
            💡 Step 10, the <strong>main pre-migration activity</strong>:
            <strong>migrate all customers and all vendors to BP</strong>.
            Once that is done, the ECC system is given for technical
            migration.
          </div>
          <div className="stepper">
            <div className="step">Run the <strong>migration cockpit</strong> with T-code <span className="tcode">MDS_LOAD_COCKPIT</span> — in the <strong>ECC system</strong> (this is a pre-migration activity).</div>
            <div className="step">Double-click <strong>Customer (source) → BP (target)</strong>.</div>
            <div className="step">Maintain the <strong>account group</strong> as a single value (e.g., <code>0001</code>) → Execute. (The finer selection options are shown later in the system.)</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Master Data</th>
                <th>Who Migrates It</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Customer master</td><td><strong>SD consultants</strong></td></tr>
              <tr><td>Vendor master</td><td><strong>MM consultants</strong> (SD does not migrate vendors)</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            📖 <strong>Not similar to LSMW:</strong> the migration cockpit
            is SAP's ready-made tool — no recording or custom upload is
            built; you simply specify the account group and run it.
          </div>
          <p className="note-text">
            📌 Which of the client's systems (development, quality,
            production) these steps are done in first is the subject of the
            next class, <strong>landscape transformation</strong>.
          </p>
        </div>

        {/* <!-- Section 6: Post-migration --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> Post-Migration Configurations and Activities (S/4HANA Server)</h2>
          <div className="callout indigo">
            💡 After technical migration the S/4HANA server is ready with
            all the data. The functional consultants now do the
            post-migration work, <strong>in the S/4HANA server</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Post-Migration Step</th>
                <th>Mandatory?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>BP activation steps for direction <strong>BP → customer</strong></td><td>Yes — prerequisite</td></tr>
              <tr><td>2</td><td>BP configurations for direction BP → customer</td><td>Yes</td></tr>
              <tr><td>3</td><td>Credit management configurations</td><td>Yes</td></tr>
              <tr><td>4</td><td>Migrate credit master (FD32 → BP)</td><td>Yes</td></tr>
              <tr><td>5</td><td>Migrate condition master</td><td>Yes (as listed in class)</td></tr>
              <tr><td>6</td><td>Configure settlement management</td><td>Optional — if the client has rebates in ECC</td></tr>
              <tr><td>7</td><td>Configure BRF output (Business Rule Framework)</td><td>Optional — if the client asks for it</td></tr>
              <tr><td>8</td><td>Configure advanced ATP</td><td>Optional</td></tr>
              <tr><td>9</td><td>Configure advanced returns management</td><td>Optional</td></tr>
            </tbody>
          </table>
          <div className="compare-grid">
            <div className="compare-col cc-calc">
              <h4>BP activation — pre-migration (ECC)</h4>
              <ul>
                <li>Direction: <strong>customer → BP</strong></li>
                <li>Lets all customers be migrated to BP</li>
              </ul>
            </div>
            <div className="compare-col cc-base">
              <h4>BP activation — post-migration (S/4HANA)</h4>
              <ul>
                <li>Direction: <strong>BP → customer</strong> (the reverse)</li>
                <li>Needed because in S/4HANA the BP is the master record</li>
              </ul>
            </div>
          </div>
          <div className="callout blue">
            ❓ <strong>BP activation vs. BP configuration:</strong> BP
            activation is the <strong>prerequisite</strong> — a handful of
            checkboxes that must be checked before BP configuration can
            start. If they are not checked, customers cannot be migrated to
            BP and the process stops.
          </div>
          <div className="callout gold">
            🔁 <strong>Credit master:</strong> in ECC the credit limit is
            maintained in <span className="tcode">FD32</span>, which <strong>does
              not work in S/4HANA</strong> — credit master data is migrated
            to BP instead.
          </div>
          <div className="callout green">
            ✅ <strong>"Optional" means client to client.</strong> If the
            client doesn't activate them, the old behaviour continues:
            previous output determination keeps working instead of BRF,
            normal ATP works without advanced ATP, and normal returns work
            without advanced returns management.
          </div>
        </div>

        {/* <!-- Section 7: Housekeeping --> */}
        <div className="card brown">
          <h2><span className="badge">📌</span> Housekeeping</h2>
          <ul>
            <li><strong>Next class:</strong> landscape transformation in a migration project — which landscape/server is processed first (development, quality, production).</li>
            <li><strong>Notes:</strong> running notes are given in class (students should take notes themselves); the coordinator also posts notes in the group.</li>
          </ul>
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
              <tr><td>Explain the S/4HANA server set-up in a migration project.</td><td>A pre-migration (ECC) server where functional consultants do pre-migration configurations and activities; technical migration by ABAP and Basis; then a new S/4HANA server (S/4HANA application + HANA database) where functional consultants do post-migration configurations and activities</td></tr>
              <tr><td>Who is responsible for each stage?</td><td>Pre-migration: functional; technical migration: ABAP and Basis; post-migration: functional</td></tr>
              <tr><td>Why does the client need a new server?</td><td>The existing ECC landscape can't run S/4HANA — S/4HANA needs much higher configuration (RAM etc.), so a new landscape is purchased</td></tr>
              <tr><td>What does technical migration move?</td><td>All data — master data, transaction data, configuration data and Z data/enhancements — from the ECC server to the S/4HANA server</td></tr>
              <tr><td>What are the main pre-migration configurations?</td><td>BP-related: BP activation steps, BP roles, number ranges, groupings, field groupings, assigning customer account groups, then the upgradation (CVI) check report and the simplification item check report</td></tr>
              <tr><td>How can BP be configured in ECC?</td><td>BP configuration is available in ECC from EhP 6 onwards; the minimum for a migration project is EhP 6 (or 7)</td></tr>
              <tr><td>What is CVI?</td><td>Customer Vendor Integration — the link between customer/vendor masters and the Business Partner</td></tr>
              <tr><td>What does the upgradation check report tell you?</td><td>The result of the BP/CVI configuration — mistakes and pending configuration</td></tr>
              <tr><td>What does the simplification item check report do, and what must be solved?</td><td>Lists errors from all modules; it must be error-free — errors with a return code above 7 must be solved or technical migration can't start (7 and above in practice)</td></tr>
              <tr><td>Which programs run the two reports, and in which T-code?</td><td>PRECHECK_UPGRADATION_REPORT and /SDF/RC_START_CHECK, via SE38</td></tr>
              <tr><td>What is the main pre-migration activity, and which tool is used?</td><td>Migrating all customers and vendors to BP, using the migration cockpit (MDS_LOAD_COCKPIT) in the ECC system</td></tr>
              <tr><td>Who migrates customers and who migrates vendors?</td><td>SD consultants migrate customer master; MM consultants migrate vendor master</td></tr>
              <tr><td>Is the migration cockpit similar to LSMW?</td><td>No — it is SAP's ready-made cockpit; you only specify the account group and run it</td></tr>
              <tr><td>What is the difference between BP activation and BP configuration?</td><td>Activation is the prerequisite checkboxes (customer → BP before migration, BP → customer after); configuration follows once activation is done</td></tr>
              <tr><td>What happens to the credit master in S/4HANA?</td><td>FD32 no longer works; the credit master is migrated to BP and credit management is configured in FSCM</td></tr>
              <tr><td>Which post-migration configurations are optional?</td><td>Settlement management (if rebates), BRF output, advanced ATP and advanced returns management — client dependent; old functionality continues if they are not activated</td></tr>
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
              <tr><td><span className="tcode">MDS_LOAD_COCKPIT</span></td><td>Migration cockpit — migrates customers and vendors to BP (run in the ECC system)</td></tr>
              <tr><td><span className="tcode">SE38</span></td><td>Run the check-report programs</td></tr>
              <tr><td><code>PRECHECK_UPGRADATION_REPORT</code></td><td>Upgradation check report — BP/CVI configuration result</td></tr>
              <tr><td><code>/SDF/RC_START_CHECK</code></td><td>Simplification item check report — errors from all modules</td></tr>
              <tr><td><span className="tcode">FD32</span></td><td>ECC credit master — not usable in S/4HANA; migrated to BP</td></tr>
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
              <tr><td>Migration prerequisite</td><td>ECC at EhP 6 minimum (EhP 6 or 7)</td></tr>
              <tr><td>Pre-migration configurations</td><td>9 steps (BP activation → BP roles → number ranges → groupings → field groupings → assign account groups ×2 → upgradation check → simplification item check)</td></tr>
              <tr><td>Pre-migration activity</td><td>Step 10 — migrate customers (SD) and vendors (MM) to BP</td></tr>
              <tr><td>Return codes</td><td>Below 7 can be skipped; above 7 must be solved (treat 7+ as must-fix)</td></tr>
              <tr><td>BP activation direction</td><td>Pre-migration: customer → BP; post-migration: BP → customer</td></tr>
              <tr><td>Post-migration mandatory steps</td><td>BP activation and configuration, credit management, migrate credit master and condition master</td></tr>
              <tr><td>Post-migration optional steps</td><td>Settlement management, BRF output, advanced ATP, advanced returns management</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture gave the overall picture of a
            <strong>migration (brownfield) project</strong>. The client's
            existing <strong>ECC server</strong> is the pre-migration
            server, where functional consultants do the
            <strong>pre-migration configurations and activities</strong>;
            the system is then handed to <strong>ABAP and Basis</strong>
            for technical migration, which moves all master, transaction,
            configuration and Z data to a <strong>new S/4HANA
              server</strong> (a new landscape the client must buy), where
            functional consultants do the post-migration work. The
            pre-migration configurations are BP-centred — available in ECC
            from EhP 6 — and consist of the BP activation steps, roles,
            number ranges, groupings, field groupings and account-group
            assignments, followed by two check reports run through SE38:
            the <strong>upgradation (CVI) check</strong> for BP
            configuration and the <strong>simplification item check</strong>
            for all modules, whose high return-code errors must be fixed
            before technical migration. The main pre-migration activity is
            migrating all customers (SD) and vendors (MM) to BP with the
            <strong>migration cockpit</strong>. After technical migration,
            the BP activation is reversed (BP → customer), credit
            management is configured and the credit master (formerly FD32)
            and condition master are migrated, with settlement management,
            BRF output, advanced ATP and advanced returns management as
            optional, client-dependent extras.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Functional → Technical → Functional</strong> — the three-stage ownership of a migration project</li>
            <li><strong>A new S/4HANA landscape is always required</strong> — the ECC landscape cannot be reused</li>
            <li><strong>Everything moves in technical migration</strong>, so BP readiness has to be proven first</li>
            <li><strong>The simplification item check must be error-free</strong> (high return codes fixed) before hand-over</li>
            <li><strong>Customers to BP is the key pre-migration activity</strong>; SD handles customers, MM handles vendors</li>
            <li><strong>BP activation flips direction</strong> after migration — customer → BP before, BP → customer after</li>
            <li><strong>Optional post-migration items don't block go-live</strong> — the old functionality keeps working</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> landscape transformation in the
            migration project — how the ECC landscape maps to the new
            S/4HANA landscape and which server is processed first.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 2 Notes — Migration Project Overview 🎓
      </p>
    </div>
  );
};

export default Hana2;
