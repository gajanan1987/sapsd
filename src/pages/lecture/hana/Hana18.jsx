const Hana18 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-orange">
        <h1>🚀 Lecture HANA 18 — Post-Migration Activities: BP-to-Customer Configuration</h1>
        <p>
          SAP SD on S/4HANA | Credit limit and risk class seen in BP, the four
          activation steps for direction BP to customer, number range changes
          when the customer number equals the BP number (backup, remove NR
          status, external / internal, current number), BP role category,
          number assignment, and creating the first customer through BP — with
          the credit-management migration options for next class
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Context --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Are</h2>
          <div className="callout blue">
            💡 The data has been checked in S/4HANA (Lecture HANA 17) and the
            <strong>FI activity is now over</strong>, so access to the system is
            given again. Today's session first recaps the migration errors,
            checks the migrated <strong>credit data</strong>, and then starts the
            real <strong>post-migration activities</strong> — all done in the
            S/4HANA system. This lecture covers <strong>BP-to-customer
              direction</strong>.
          </div>
          <div className="callout gold">
            📌 <strong>Terminology note:</strong> the audio renders CVI as
            "CVA", table <code>BUT000</code> as "BU 250 / BU triple zero" and
            several table / transaction names are garbled; items not heard
            clearly are marked "as heard". Buzzer noises are recording noise.
          </div>
        </div>

        {/* <!-- Section 1: Recap --> */}
        <div className="card blue-card">
          <h2><span className="badge">1</span> Quick Recap of Last Class</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Recap</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Technical migration</td><td>Done — the data is in S/4HANA on the HANA database (HDB); last class was only a data cross-check (enterprise structure, BP customers, materials)</td></tr>
              <tr><td>BP in BUT000 but not in the CVI link table</td><td>Run the Z link <strong>create</strong> program (customer; a second one for vendor)</td></tr>
              <tr><td>Link table entry but BP missing in BUT000</td><td>Run the link <strong>check</strong> report (customer / vendor / contact person)</td></tr>
              <tr><td>"Tax number category IN3 does not exist"</td><td>IN = country (customer's country; other countries give DE0, DE1, DE2 …). <span className="tcode">SM30</span> → the tax number type table → Edit → New Entries → <code>IN3</code> with the function module <code>BUPA_TAX_NUMBER_CHECK</code>; then the second table (the one ending with the extra letter) → <code>IN3</code></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "SM38" for the table
            maintenance — it is <span className="tcode">SM30</span> (as in Lecture
            HANA 17). Table names are heard as "TFK tax num typ" and "type C" —
            see Lecture HANA 17 for the details.
          </p>
        </div>

        {/* <!-- Section 2: Credit data --> */}
        <div className="card teal">
          <h2><span className="badge">2</span> Checking the Migrated Credit Data — FD33 and BP</h2>
          <div className="callout teal">
            💡 In S/4HANA <strong><span className="tcode">FD32</span> will not work —
              do not use it</strong>; <strong><span className="tcode">FD33</span> works
                for display</strong>. The credit data now also lives in the
            <strong>business partner</strong>.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">FD33</span> → customer → <strong>Status</strong> → credit limit and credit exposure.</div>
            <div className="step"><span className="tcode">BP</span> → the customer → choose the <strong>credit master BP role <code>UKM000</code></strong> (heard "UKM triple zero").</div>
            <div className="step"><strong>Credit Profile</strong> tab → <strong>risk class</strong> (e.g. <code>Y01</code>); in ECC the same appeared as the risk category in FD33.</div>
            <div className="step"><strong>Credit Segment Data</strong> → <strong>credit limit</strong> and <strong>credit exposure</strong> (used credit).</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Credit limit</th>
                <th>Credit exposure</th>
                <th>Risk class</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>300300</code> (as heard "3,00,300")</td><td>10 lakhs</td><td>about 3 lakhs (heard "3 lakh 3000")</td><td><code>Y01</code></td></tr>
              <tr><td><code>300301</code></td><td>15 lakhs</td><td>2 lakhs</td><td><code>Y01</code></td></tr>
              <tr><td><code>300302</code></td><td>20 lakhs</td><td>3 lakhs</td><td><code>Y02</code> — medium risk class</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the customer numbers (heard "3,00,300",
            "300301", "3 double zero three zero two") and the first exposure
            figure are rough in the audio. The material master
            (<span className="tcode">MM02</span>, material "vaccine") was also
            checked — the material ledger data was pending the FI activity at
            that time.
          </p>
        </div>

        {/* <!-- Section 3: Post migration heading --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> Post-Migration Activities — Direction BP to Customer</h2>
          <div className="callout orange">
            💡 <strong>The post-migration activities are done in the S/4HANA
              system.</strong> The first block is the <strong>BP activation
                steps for direction BP to customer</strong>. All four directions
            (customer to BP, vendor to BP, BP to customer, BP to vendor) were
            already activated earlier — here we only <strong>cross-check</strong>
            them.
          </div>
          <h3>Step 1 — Activate Creation of Post-Processing Orders</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">General Application Functions</span><span className="sep">→</span>
            <span className="node">Post-Processing Office</span><span className="sep">→</span>
            <span className="node">Business Processes</span><span className="sep">→</span>
            <span className="node">Activate Creation of Post-Processing Orders</span>
          </div>
          <p>
            Make sure the two entries — <strong><code>CVI_03</code> (BP to
              customer)</strong> and <strong><code>CVI_04</code> (BP to
                vendor)</strong> — are <strong>activated</strong>. The vendor part
            is maintained by MM, but both are important to check.
          </p>
          <h3>Steps 2–4 — Synchronization Objects, PPO Requests and Options</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">Master Data Synchronization</span><span className="sep">→</span>
            <span className="node">Synchronization Control</span>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Activity (under Synchronization Control)</th>
                <th>What to check</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Synchronization Objects</strong></td><td>The synchronization of the objects BP, customer and vendor should be maintained / active</td></tr>
              <tr><td><strong>Activate PPO Request for Platform Objects in the Dialog</strong></td><td>Go inside — <strong>BP</strong> should be active</td></tr>
              <tr><td><strong>Activate Synchronization Options</strong></td><td>Go inside — <strong>BP to customer</strong> and <strong>BP to vendor</strong> should be active in the S/4HANA system</td></tr>
            </tbody>
          </table>
          <h3>Step 5 — Activate Contact Person Assignment</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">Master Data Synchronization</span><span className="sep">→</span>
            <span className="node">Customer/Vendor Integration</span><span className="sep">→</span>
            <span className="node">Business Partner Settings</span><span className="sep">→</span>
            <span className="node">Settings for Customer Integration</span><span className="sep">→</span>
            <span className="node">Field Assignment for Customer Integration → Assign Attributes</span><span className="sep">→</span>
            <span className="node">Activate Assignment of Contact Person</span>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "CV_03 / CV_04"; the
            post-processing business processes are <code>CVI_03</code> and
            <code>CVI_04</code>. The sentence about synchronization objects is
            garbled ("should be maintained in the air"); it is read as
            "maintained / active".
          </p>
        </div>

        {/* <!-- Section 4: BP configurations — number ranges --> */}
        <div className="card red">
          <h2><span className="badge">4</span> BP Configurations for Direction BP to Customer — Number Ranges</h2>
          <div className="callout red">
            ⚠️ <strong>Do this only if the customer number and the BP number
              are the same.</strong> That is the case in about <strong>99% of real
                projects</strong>. <strong>If the customer number and BP number are
                  different, nothing needs to be done.</strong>
          </div>
          <div className="callout blue">
            💡 <strong>Why:</strong> in ECC the BP grouping carried "Same
            Number" with an <strong>external</strong> BP number range. After
            conversion the BP is the leading object, so the
            <strong>customer number range becomes external</strong> (numbers come
            from BP) and the <strong>BP number range becomes internal</strong>
            — continuing from the customer's current number so the two numbers
            stay the same.
          </div>
          <h3>Demo Set-up</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Account group</th>
                <th>BP grouping</th>
                <th>Number range</th>
                <th>Interval</th>
                <th>Current number</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>Y003</code></td><td><code>Y003</code> (same number, external in ECC)</td><td><code>Y3</code></td><td>300300 – 300399</td><td><code>300331</code> (as heard "3,0,0 double 3,1")</td></tr>
              <tr><td><code>Y005</code></td><td><code>Y005</code> (same number)</td><td><code>Y2</code></td><td>900100 – 900199</td><td><code>900109</code></td></tr>
            </tbody>
          </table>
          <h3>The Six Steps (per number range)</h3>
          <div className="stepper">
            <div className="step"><strong>Back up the customer number range.</strong> <span className="tcode">XDN1</span> → Overview → export to a <strong>spreadsheet</strong> (Export → Spreadsheet → file name, save to desktop; an HTML / list save is also possible). Backup is important — if you clear the current number without it, you must dig through tables to find it again, and with 5–6 number ranges that takes time. Take a backup <strong>whenever you change number ranges</strong>.</div>
            <div className="step"><strong>Remove the NR status.</strong> Customer number range → <strong>NR Status</strong> → select the range (<code>Y3</code>) → <strong>delete the current number (make it blank)</strong> → Save. The system will not allow "External" while a current number exists.</div>
            <div className="step"><strong>Check External.</strong> Customer number range → Change Intervals → <code>Y3</code> → check <strong>External</strong> → Save.</div>
            <div className="step"><strong>Back up the BP number range.</strong> <span className="tcode">BUCF</span> → Overview → List → Export → Spreadsheet (file "BPNR") → save to desktop. Keep both backup files in one folder.</div>
            <div className="step"><strong>Uncheck External in the BP number range.</strong> <span className="tcode">BUCF</span> → <code>Y3</code> → uncheck <strong>External</strong> first (the current number cannot be changed otherwise).</div>
            <div className="step"><strong>Set the current number in the BP number range.</strong> NR Status → <code>Y3</code> → enter the <strong>current number of the customer range</strong> (<code>300331</code>) → Save.</div>
          </div>
          <div className="callout orange">
            💡 <strong>Don't depend only on the backup:</strong> number ranges
            are <strong>buffered</strong>, so the number shown can differ from
            the real current number. Cross-check in the tables. In the demo
            <span className="tcode">SE16</span> on <code>BUT000</code> (grouping
            <code>Y003</code>) gave six entries but was not exact, because the
            number range <code>Y3</code> is <strong>used by several BP
              groupings</strong>. Check which groupings share the range under
            SPRO → Logistics General → Business Partner → Customers → Control →
            <strong>Define and Assign Number Ranges</strong> → Assign Number
            Ranges (the demo showed grouping <code>E001</code> and another
            sharing <code>Y3</code>).
          </div>
          <h3>Same Process for the Second Account Group (Y005)</h3>
          <p>
            Backup already taken → <span className="tcode">XDN1</span> → NR Status →
            <code>Y2</code> → remove <code>900109</code> (note it) → Save → Change
            Intervals → check <strong>External</strong> for <code>Y2</code> →
            <span className="tcode">BUCF</span> → <code>Y2</code> → uncheck
            <strong>External</strong> (it was already unchecked / handled) →
            NR Status → <code>Y2</code> → current number <code>900109</code> →
            Save. <strong>Do the same for every account group that has the same
              number.</strong>
          </p>
          <div className="callout green">
            ✅ <strong>How to find out which groups need this:</strong> go to
            SPRO → Master Data Synchronization → Customer/Vendor Integration →
            Business Partner Settings → Settings for Customer Integration →
            <strong>Field Assignment for Customer Integration → Assign Keys →
              Define Number Assignment for Direction Customer to BP</strong> and
            check whether <strong>Same Number</strong> is ticked for your account
            group (or check the numbers manually). Same number → do the steps;
            different number → nothing.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the transaction for the customer number
            range is heard "XD one / HDN1" — it is <span className="tcode">XDN1</span>;
            "SS69" is <span className="tcode">SE16</span>, "BU-T200" is
            <code>BUT000</code>. The current number <code>300331</code> is
            heard "3,0,0 double 3,1" and "300000031" in different passages;
            <code>300331</code> fits the interval and the next BP number
            <code>300332</code> created in the demo.
          </p>
        </div>

        {/* <!-- Section 5: BP role category --> */}
        <div className="card purple">
          <h2><span className="badge">5</span> Set BP Role Category for Direction BP to Customer</h2>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">Master Data Synchronization</span><span className="sep">→</span>
            <span className="node">Customer/Vendor Integration</span><span className="sep">→</span>
            <span className="node">Business Partner Settings</span><span className="sep">→</span>
            <span className="node">Settings for Customer Integration</span><span className="sep">→</span>
            <span className="node">Set BP Role Category for Direction BP to Customer</span>
          </div>
          <p>
            Remember the direction is <strong>BP to customer</strong>. Mention
            your <strong>BP roles</strong>: <code>FLCU00</code> and
            <code>FLCU01</code> (heard "Jdel CU00 / Jdel CU01") → Save.
          </p>
        </div>

        {/* <!-- Section 6: Number assignment --> */}
        <div className="card gold">
          <h2><span className="badge">6</span> Define Number Assignment for Direction BP to Customer</h2>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">Master Data Synchronization</span><span className="sep">→</span>
            <span className="node">Customer/Vendor Integration</span><span className="sep">→</span>
            <span className="node">Business Partner Settings</span><span className="sep">→</span>
            <span className="node">Settings for Customer Integration</span><span className="sep">→</span>
            <span className="node">Field Assignment for Customer Integration → Assign Keys</span><span className="sep">→</span>
            <span className="node">Define Number Assignment for Direction BP to Customer</span>
          </div>
          <div className="stepper">
            <div className="step">New Entries → <strong>first column: BP grouping</strong> (<code>Y003</code>), <strong>second column: customer account group</strong> (<code>Y003</code> in our case) → check <strong>Same Number</strong>.</div>
            <div className="step">Second entry: BP grouping <code>Y005</code> → account group <code>Y005</code> → <strong>Same Number</strong> → Save.</div>
          </div>
          <div className="callout gold">
            💡 <strong>Best practice for real projects:</strong> give the
            <strong>same code</strong> to the account group, the BP grouping and
            the number range (here <code>Y003</code> / <code>Y003</code> and
            the number range <code>Y3</code> for both customer and BP).
            Otherwise you have to cross-check every time — all the codes and
            number ranges are listed in the BP configuration anyway.
          </div>
        </div>

        {/* <!-- Section 7: Create BP --> */}
        <div className="card green">
          <h2><span className="badge">7</span> Test — Creating the First Customer Through BP</h2>
          <h3>Problem Met — Standard Grouping SC01</h3>
          <div className="callout red">
            ⚠️ <strong>Error:</strong> creating a BP with the default grouping
            gave a number error ("please enter a valid number") because the
            system proposed the standard grouping <code>SC01</code>, which needs
            an <strong>external</strong> number. The standard BP roles could not
            simply be deleted ("do not delete standard").
          </div>
          <div className="callout green">
            ✅ <strong>Fix:</strong> go to the BP grouping configuration
            (SPRO → SAP Business Partner → Business Partner → Basic Settings →
            Number Ranges and Groupings → <strong>Define Groupings</strong>) and
            <strong>un-set the default on <code>SC01</code> and set the default
              on <code>Y003</code></strong> (our standard grouping). Otherwise you
            get errors every time.
          </div>
          <h3>Creating the BP</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">BP</span> → <strong>Organization</strong> → BP role <code>FLCU00</code> → Create. <strong>Grouping</strong> comes as <code>Y003</code> by default (change manually if needed). Enter name; <strong>language is important</strong> — maintain it.</div>
            <div className="step"><strong>Company code data:</strong> company code <code>Y100</code>, <strong>reconciliation account <code>140000</code></strong> (heard "one lakh 40,000") → Save. The system gives the BP / customer number automatically — <code>300332</code>.</div>
            <div className="step">Extend to sales: change mode → BP role <code>FLCU01</code> → <strong>Sales</strong> tab → sales area <code>Y100</code> / <code>Y1</code> / <code>Y1</code>.</div>
            <div className="step"><strong>Shipping:</strong> plant <code>Y100</code>, shipping condition <code>01</code>. <strong>Billing:</strong> incoterms, payment terms, <strong>account assignment group <code>0</code></strong> (as heard), <strong>tax classification <code>1</code></strong>. Check the partner functions → Save.</div>
            <div className="step">Extend to another sales area: <strong>Sales Area → Create with Reference</strong> → new sales area <code>Y100</code> / <code>Y1</code> / <code>Y2</code> with reference <code>Y100</code> / <code>Y1</code> / <code>Y1</code> → Continue → Save.</div>
            <div className="step">Check in <strong>Customer General Data</strong>: the customer number is the same — <code>300332</code> — and the account group is <code>Y003</code>.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> the customer is created through BP with
            the <strong>same customer and BP number</strong> and the right
            account group — the configuration is working.
          </div>
        </div>

        {/* <!-- Section 8: Credit options and next class --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> Credit Management After Migration — Two Options</h2>
          <div className="callout cyan">
            💡 After migration the credit management configuration still has to
            be done (next class). In S/4HANA there is <strong>no credit control
              area — only a credit segment</strong>. There are <strong>two ways to
                sequence it</strong> with the FI team:
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Option</th>
                <th>How</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tag tag-teal">Option 1</span></td><td>First <strong>configure credit management</strong>, then ask FI to <strong>migrate the credit master</strong></td><td>The migration takes <strong>your configuration</strong> and your credit segment</td></tr>
              <tr><td><span className="tag tag-orange">Option 2</span></td><td>FI <strong>migrates first</strong> with the <strong>standard credit segment</strong>, then you configure credit management</td><td>From then on live transactions pick <strong>your credit segment</strong>; no real difference in the end</td></tr>
            </tbody>
          </table>
          <p>
            In real projects option 1 is the normal sequence. In this practice
            system FI has already migrated the credit data (used above). A
            student asked whether the credit data arrives by itself or through
            configuration — answer: after migration you still have to
            <strong>configure</strong> credit management; it is discussed next
            class.
          </p>
        </div>

        <div className="card brown">
          <h2><span className="badge">9</span> What Comes Next</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Order</th>
                <th>Topic</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Remaining post-migration configuration — <strong>credit management configuration</strong> (and the rest of the BP / customer direction)</td></tr>
              <tr><td>2</td><td>Question and answer session on the <strong>migration project</strong></td></tr>
              <tr><td>3</td><td>New S/4HANA topics: BRF+ (heard "VRF"), output management, settlement management, advanced ATP, advanced returns management</td></tr>
            </tbody>
          </table>
          <div className="callout brown">
            💡 The migration project is completed in the next class (next week
            Saturday is mentioned for the migration limit). <strong>Access to
              the system is given from today.</strong>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "VRF, output settlement
            management, advance ATP, advance returns" — most likely BRF+,
            output management, settlement management, advanced ATP and advanced
            returns management.
          </p>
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
              <tr><td>Where are post-migration activities done?</td><td>In the S/4HANA system after the technical migration (and after the FI activities)</td></tr>
              <tr><td>Which T-code shows customer credit data in S/4HANA, and what no longer works?</td><td>FD33 (display) works; FD32 does not. The credit data is also in BP under the credit master role UKM000 (credit profile and credit segment data)</td></tr>
              <tr><td>Where do you see the risk class and credit limit in BP?</td><td>BP role UKM000 → Credit Profile (risk class) and Credit Segment Data (credit limit and exposure)</td></tr>
              <tr><td>What are the BP activation steps for direction BP to customer?</td><td>Activate creation of post-processing orders (CVI_03 / CVI_04), synchronization objects, PPO request for platform objects, synchronization options (BP to customer and BP to vendor), and activate assignment of contact person</td></tr>
              <tr><td>When do you change number ranges after migration?</td><td>Only when the customer number and BP number are the same (about 99% of real cases); otherwise nothing is needed</td></tr>
              <tr><td>What are the steps for the number range change?</td><td>Backup the customer number range → remove the NR status → check External → backup the BP number range → uncheck External in the BP number range → set the current number in the BP range</td></tr>
              <tr><td>Why remove the NR status before making the customer range external?</td><td>The system will not allow External to be checked while a current number exists</td></tr>
              <tr><td>Why take a backup of number ranges?</td><td>Number ranges are sensitive; once the current number is cleared you would otherwise have to search the tables, and buffering can make displayed numbers differ from real ones</td></tr>
              <tr><td>Why is the current number in the BP range cross-checked in tables?</td><td>Number ranges are buffered, and one number range (e.g. Y3) may be shared by several BP groupings</td></tr>
              <tr><td>What does "Set BP Role Category for Direction BP to Customer" contain?</td><td>The BP roles FLCU00 and FLCU01</td></tr>
              <tr><td>What does "Define Number Assignment for Direction BP to Customer" contain?</td><td>BP grouping, customer account group and the Same Number checkbox</td></tr>
              <tr><td>Why use the same code for account group, BP grouping and number range?</td><td>To avoid confusion and repeated cross-checks in real projects</td></tr>
              <tr><td>Why does creating a BP give a number error?</td><td>The default grouping SC01 needs an external number; set the default on your own grouping (Y003)</td></tr>
              <tr><td>Which credit objects replace the credit control area in S/4HANA?</td><td>The credit segment</td></tr>
              <tr><td>What are the options for credit master migration timing?</td><td>Configure credit management first and then ask FI to migrate, or let FI migrate with the standard credit segment and configure afterwards</td></tr>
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
              <tr><td><span className="tcode">SM30</span></td><td>Maintain tax number category tables (IN3 and others) — heard "SM38"</td></tr>
              <tr><td><span className="tcode">MM02</span></td><td>Check the material master after migration</td></tr>
              <tr><td><span className="tcode">FD33</span></td><td>Display credit data (FD32 does not work in S/4HANA)</td></tr>
              <tr><td><span className="tcode">BP</span></td><td>Business partner — credit master role UKM000; create customers with roles FLCU00 / FLCU01</td></tr>
              <tr><td><span className="tcode">XDN1</span></td><td>Customer number ranges — overview, backup, NR status, change intervals / external</td></tr>
              <tr><td><span className="tcode">BUCF</span></td><td>BP number ranges and groupings — overview export, external / internal, NR status</td></tr>
              <tr><td><span className="tcode">SE16</span></td><td>Table check (BUT000) of number range usage</td></tr>
              <tr><td><span className="tcode">SPRO</span></td><td>Post-processing office, synchronization control, customer integration settings and BP groupings</td></tr>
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
              <tr><td>Credit data check</td><td>FD33 (not FD32); BP role UKM000 → credit profile (risk class Y01 / Y02) and credit segment data (limit and exposure): 10 lakhs, 15 lakhs, 20 lakhs</td></tr>
              <tr><td>Post-processing orders</td><td>CVI_03 (BP to customer), CVI_04 (BP to vendor) — activate</td></tr>
              <tr><td>Synchronization control</td><td>Synchronization objects (BP, customer, vendor), PPO request for platform objects (BP active), synchronization options (BP to customer, BP to vendor active)</td></tr>
              <tr><td>Contact person</td><td>Field Assignment for Customer Integration → Assign Attributes → Activate Assignment of Contact Person</td></tr>
              <tr><td>Number range logic (same number)</td><td>Customer range: backup, blank NR status, External checked; BP range: backup, External unchecked, current number set to the customer's current number</td></tr>
              <tr><td>Demo number ranges</td><td><code>Y3</code> (300300–300399, current 300331) for account group / grouping <code>Y003</code>; <code>Y2</code> (900100–900199, current 900109) for <code>Y005</code></td></tr>
              <tr><td>BP role category (BP to customer)</td><td>FLCU00, FLCU01</td></tr>
              <tr><td>Number assignment (BP to customer)</td><td>BP grouping Y003 → account group Y003, Same Number; Y005 → Y005, Same Number</td></tr>
              <tr><td>Default BP grouping</td><td>Un-set default on SC01, set default on Y003</td></tr>
              <tr><td>Test BP</td><td>Organization, role FLCU00, grouping Y003; company code Y100, reconciliation account 140000; number 300332; sales area Y100/Y1/Y1, shipping condition 01, tax classification 1; copy sales area Y100/Y1/Y2 with reference</td></tr>
              <tr><td>Credit migration options</td><td>Configure credit management first then FI migrates, or FI migrates with standard credit segment first; no credit control area in S/4HANA</td></tr>
              <tr><td>Next</td><td>Credit management configuration → migration Q&amp;A → BRF+, output, settlement, advanced ATP and returns</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            After a quick recap of the migration errors (link create / check
            programs and the tax number category IN3 error through
            <span className="tcode">SM30</span>), the migrated credit data was
            checked: <span className="tcode">FD33</span> works while FD32 does not,
            and the same data appears in the BP under the credit master role
            <code>UKM000</code> (risk class and credit segment limit and
            exposure). The post-migration activities for <strong>direction BP
              to customer</strong> were then started. First the activations were
            verified — post-processing orders (<code>CVI_03</code>,
            <code>CVI_04</code>), synchronization objects, PPO request for
            platform objects, synchronization options and the contact person
            assignment. Where the <strong>customer number equals the BP
              number</strong>, the number ranges were switched: the customer range
            is backed up (<span className="tcode">XDN1</span>), its NR status
            blanked and External checked, and the BP range
            (<span className="tcode">BUCF</span>) is backed up, set to internal and
            given the customer's current number (cross-checked in tables
            because of buffering and shared ranges), done for each account group
            (<code>Y003</code> with <code>Y3</code>, <code>Y005</code> with
            <code>Y2</code>). The BP role category (<code>FLCU00</code>,
            <code>FLCU01</code>) and the number assignment (BP grouping →
            account group with Same Number) were then configured, ideally with
            identical codes for account group, grouping and number range. The
            test BP creation exposed the default grouping <code>SC01</code>
            problem, solved by setting the default grouping to
            <code>Y003</code>, after which customer <code>300332</code> was
            created with the same BP number and extended to a second sales area.
            Credit management configuration (credit segment only, with two
            options for the credit master migration timing), the migration Q&amp;A
            and the new S/4HANA topics come next.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Cross-check the BP-to-customer activations</strong> (CVI_03 / CVI_04, synchronization objects, options, contact person) even if done before</li>
            <li><strong>Number range change only when customer number = BP number</strong> — backup both ranges first</li>
            <li><strong>Remove the NR status before checking External</strong>; <strong>uncheck External before setting the BP current number</strong></li>
            <li><strong>Cross-check current numbers in tables</strong> — buffering and shared ranges can mislead</li>
            <li><strong>Use the same codes for account group, BP grouping and number range</strong></li>
            <li><strong>Set your own grouping as default</strong> or BP creation fails with the standard SC01 grouping</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next:</strong> credit management configuration (credit
            segment), then the migration question-and-answer session, then new
            S/4HANA topics. System access is given from today.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 18 Notes — Post-Migration: BP-to-Customer Configuration 🎓
      </p>
    </div>
  );
};

export default Hana18;
