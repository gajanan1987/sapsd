const Hana22 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-orange">
        <h1>🔁 Lecture HANA 22 — Post-Migration Revision: BP Configuration &amp; Credit Management Check</h1>
        <p>
          SAP SD on S/4HANA | Revising the migration activities — activating
          customer-vendor integration, configuring BP-to-customer settings for
          more account groups (Y006 – Y009) with number range backup, testing
          the BP and its partner functions, the FI credit management migration
          and what to check in credit management configuration — followed by
          student doubts (credit block, partner functions, order type) and the
          plan for the next week
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Context --> */}
        <div className="card orange">
          <h2><span className="badge">↩️</span> Where We Are</h2>
          <div className="callout blue">
            💡 This class is a <strong>revision of the post-migration
              activities</strong> (customer-vendor integration, BP configuration,
            credit management) and then a doubt-clearing session. The
            recording begins in the middle of the activation steps. The BRF+
            output topic was already covered in Lectures HANA 20 and 21; the
            instructor said "next we discuss BRF" but moved to doubts instead.
          </div>
          <div className="callout gold">
            📌 <strong>Terminology note:</strong> "S-Farena / Y double zero six"
            is S/4HANA and <code>Y006</code>, "BPRL / BPRO" is the BP role,
            "NRC status / NOS status" is the number range <strong>status
              (current number)</strong>, "PGA" is PGI. The recording is noisy
            (buzzing, audio drop-outs); unclear items are marked "as heard".
          </div>
        </div>

        {/* <!-- Section 1: Activations --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Customer-Vendor Integration — Activation Steps</h2>
          <div className="callout teal">
            💡 In a <strong>migration project</strong>, when the S/4HANA system
            is ready, <strong>these activations are done first</strong>; the BP
            configuration for the direction BP to customer follows.
          </div>
          <div className="stepper">
            <div className="step"><strong>Activate PPO Request for Platform Objects in the Dialog</strong> — activate it for object <strong>BP</strong>.</div>
            <div className="step"><strong>Activate Synchronization Options</strong> — <strong>BP to Customer</strong> and <strong>BP to Vendor</strong> must both be active. The screen opens in display mode: go to <strong>change mode</strong> and make these two active.</div>
            <div className="step"><strong>Activate Contact Person:</strong> <code>Customer-Vendor Integration → Business Partner Settings → Settings for Customer Integration → Field Assignment for Customer Integration → Assign Attributes → Contact Person → Activate Assignment of Contact Person</code>.</div>
          </div>
        </div>

        {/* <!-- Section 2: BP configuration --> */}
        <div className="card purple">
          <h2><span className="badge">2</span> BP Configuration for More Account Groups (BP to Customer)</h2>
          <div className="callout purple">
            💡 The class had done this for <code>Y003</code> and <code>Y005</code>.
            For practice the instructor added another set of account groups and
            BP groupings, one for each partner role.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Account Group = BP Grouping</th>
                <th>Role</th>
                <th>Number Range</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>Y006</code></td><td>Sold-to party</td><td><code>300600</code> – <code>300699</code></td></tr>
              <tr><td><code>Y007</code></td><td>Ship-to party</td><td>Next series (as heard, <code>3007xx</code>)</td></tr>
              <tr><td><code>Y008</code></td><td>Payer</td><td>Next series (as heard, <code>3008xx</code>)</td></tr>
              <tr><td><code>Y009</code></td><td>Bill-to party</td><td>Next series (as heard, <code>3009xx</code>)</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Deciding which steps to do:</strong> if the
            <strong>BP number and the customer number are the same</strong>, do
            <strong>all</strong> the steps below. If the
            <strong>numbers are different</strong>, you do not do steps 1–4 —
            but the <strong>last two steps (5 and 6) are mandatory in every
              case</strong>. (Migrated data arrives with the number ranges set as the
            migration needs them, so for same-number groupings the External
            settings are reversed in steps 1–4.)
          </div>
          <div className="stepper">
            <div className="step"><strong>Back up first.</strong> Open the number range overview → <strong>Export</strong> → spreadsheet / local file. Removing the status loses the current numbers, so take the backup before changing anything.</div>
            <div className="step"><strong>Customer number range:</strong> go to the interval → <strong>remove the number range status</strong> (current number) → <strong>check External</strong>.</div>
            <div className="step"><strong>BP number range:</strong> <strong>uncheck External</strong> → maintain the <strong>number range status (current number)</strong> — take the last number from your backup. Cross-check the number range table too. For example, if the last number of <code>Y006</code> in the backup is <code>300601</code>, enter that as the current number.</div>
            <div className="step"><strong>Step 5 — Set BP Role Category for Direction BP to Customer:</strong> <code>SPRO → Cross-Application Components → Master Data Synchronization → Customer/Vendor Integration → Business Partner Settings → Settings for Customer Integration → Set BP Role Category for Direction BP to Customer</code> → place your BP roles (FLCU00 / FLCU01).</div>
            <div className="step"><strong>Step 6 — Define Number Assignment for Direction BP to Customer:</strong> same area → <strong>Field Assignment for Customer Integration → Assign Keys → Define Number Assignment for Direction BP to Customer</strong> → New Entries → BP grouping <code>Y006</code>, <code>Y007</code>, <code>Y008</code>, <code>Y009</code> → check <strong>Same Number</strong> where the BP and customer numbers are the same → Save.</div>
          </div>
          <div className="callout gold">
            📖 <strong>Backup and buffering:</strong> after changing the status,
            the number range screen may show a different number from the table
            because of <strong>buffering</strong> (e.g., table shows
            <code>…601</code> while the screen shows a later number). This is not
            an issue.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the number series for Y007 – Y009 and the
            name of the number-range table are garbled in the audio. In a real
            project use the account groups and BP groupings that exist for all
            partner roles.
          </p>
        </div>

        {/* <!-- Section 3: Test --> */}
        <div className="card green">
          <h2><span className="badge">3</span> Testing the BP Configuration</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">BP</span> → <strong>Organization</strong> → role <code>FLCU00</code> → select your BP grouping (<code>Y006</code>) → name, country, language → company code data (<code>Y100</code>, reconciliation account) → Save.</div>
            <div className="step">Change mode → role <code>FLCU01</code> → <strong>Sales</strong>: sales area <code>Y100 / Y1 / Y1</code>; then <strong>Shipping</strong>, <strong>Billing</strong> (tax classification) and <strong>Partner Functions</strong> → Save. The customer number is taken from the range (e.g., <code>300609</code>, as heard).</div>
            <div className="step"><strong>Check the field visibility:</strong> a sold-to party <strong>does not show every field in the order tab</strong>, but the Shipping tab shows all its fields and the Billing tab all the tax classifications.</div>
            <div className="step"><strong>Always check Partner Functions</strong> after creating a ship-to party, payer or any other partner: a <strong>sold-to party gets all four partner functions</strong>, while a <strong>payer gets only the payer function</strong>. That is how you know what kind of customer you created.</div>
          </div>
          <div className="callout green">
            ✅ Creating one BP after the configuration is the test — if the
            configuration is wrong, the BP will not create or the partner
            functions will not appear.
          </div>
        </div>

        {/* <!-- Section 4: Credit management migration --> */}
        <div className="card indigo">
          <h2><span className="badge">4</span> Credit Management Migration — FI Activity (Revision)</h2>
          <div className="callout indigo">
            💡 This is an <strong>FI activity</strong> — SD only knows the
            steps. Path: <code>SPRO → Conversion of Accounting to SAP S/4HANA → Data Migration → Credit Management</code>.
          </div>
          <div className="stepper">
            <div className="step"><strong>Migrate Credit Management Master Data</strong> → <strong>Display Status</strong> of the migration (shows success or any other status).</div>
            <div className="step"><strong>Migrate Credit Management Exposure</strong> → display status.</div>
            <div className="step"><strong>Initialize Documented Credit Decisions</strong> → display status.</div>
            <div className="step">After these steps the credit master data moves from <span className="tcode">FD32</span> / <span className="tcode">FD33</span> to the <strong>BP</strong>: <span className="tcode">BP</span> → role <code>UKM000</code> → <strong>Credit Profile</strong> and <strong>Credit Segment Data</strong> are now filled.</div>
          </div>
        </div>

        {/* <!-- Section 5: What to check --> */}
        <div className="card cyan">
          <h2><span className="badge">5</span> What We Check or Change in Credit Management Configuration</h2>
          <div className="callout cyan">
            💡 In a migration project <strong>almost everything is already
              there</strong>; only the changes below are made. Path:
            <code>SPRO → Financial Supply Chain Management → Credit Management → Credit Risk Monitoring → Master Data</code>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>What to do</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Create Credit Segments</td><td>Credit segment <code>Y100</code> appears <strong>automatically</strong> (from the credit control area). <strong>Change</strong>: details → check <strong>credit check on segment level only</strong></td></tr>
              <tr><td>Rule for Scoring and Credit Limit Calculation</td><td>Use the <strong>standard B2B rule</strong> (exists) — no new rule</td></tr>
              <tr><td>Risk Classes</td><td>Classes <code>Y01</code>, <code>Y02</code>, <code>Y03</code> exist; <strong>change the scores</strong>: high risk 1–19, medium 20–49, low risk 50–100</td></tr>
              <tr><td>Define Checking Rules</td><td>Our own rule: <strong>Maximum Document Value</strong> (credit segment <code>Y100</code> + document value) and <strong>Dynamic Check</strong> (credit segment <code>Y100</code> + origin period in days)</td></tr>
              <tr><td>Integration with Sales and Distribution</td><td>Credit control area, credit segment <code>Y100</code>, assignment, credit groups, assignment to sales and delivery documents, risk categories <code>Y01</code>–<code>Y03</code> — all <strong>already there</strong>; just cross-check</td></tr>
              <tr><td>Define Automatic Credit Control</td><td>For each credit control area / risk category / credit group combination (e.g., <code>Y100 / Y01 / Y1</code>) make sure <strong>item check</strong> and <strong>SAP credit management</strong> are active, set the <strong>reaction</strong> as per requirement, and check <strong>Status Block</strong></td></tr>
            </tbody>
          </table>
          <div className="callout orange">
            🔗 <strong>Class Q&amp;A — migrated customers and checking rules:</strong>
            a migrated customer needs a checking rule. Normally in real time the
            FI migration is done <em>after</em> the credit configuration; you
            can also mention a <strong>default checking rule</strong> so that
            migrated customers pick it up.
          </div>
          <div className="callout red">
            ⚠️ <strong>MRP area error:</strong> if the order says "MRP area for
            the material not determined", go to <code>SPRO → Production → Material Requirements Planning → Master Data → MRP Areas → Define MRP Areas for Plants/Storage Locations</code> → New Entries → MRP area = plant (<code>Y100</code>), MRP area type <strong>plant</strong>, plant <code>Y100</code>, and do the same for the other plants.
          </div>
        </div>

        {/* <!-- Section 6: Student doubts --> */}
        <div className="card slate">
          <h2><span className="badge">❓</span> Student Doubts Clarified in Class</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Doubt</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Delivery gives "order blocked for delivery as a result of credit check"</td><td>The order is blocked for credit. Go to <span className="tcode">VKM1</span>, select the blocked order (the customer's credit control area was <code>KA00</code> in this example), and <strong>release the block</strong>. Any order blocked for credit is released in VKM1</td></tr>
              <tr><td>Error "error during copy of partner, partner role SP" while creating the delivery — only for one student, even for another BP grouping</td><td>The BP, account group and credit segment were fine. The problem was the student's <strong>own order type</strong> (a copy of OR): its partner determination related to <strong>insurance</strong> was wrong. <strong>Do not use that order type</strong> — create a new copy of the standard type or use the standard one. Check in <span className="tcode">VOV8</span></td></tr>
              <tr><td>New BP does not get partner functions at all</td><td>Check the <strong>partner determination</strong> setup: the account groups <code>Y006</code>/<code>Y007</code> must be assigned to a <strong>partner determination procedure</strong> that contains SP, SH and the other functions. A wrong procedure means partner functions do not appear. Fix it, then create a <strong>new BP</strong> and re-check</td></tr>
              <tr><td>A customer created before the fix still fails</td><td>Create a new customer after the correction — old records keep the earlier settings. Also create the test order with a customer, pricing condition (<span className="tcode">VK11</span>) and an order type that is not the faulty one</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the exact order type name (heard "KK OR /
            KQR") and some partner determination step names are garbled. The
            outcome stated by the instructor: the fault was in the order
            type's partner determination, not in the BP or account group.
          </p>
        </div>

        {/* <!-- Section 7: Announcements --> */}
        <div className="card pink">
          <h2><span className="badge">📅</span> Plan for the Next Week</h2>
          <div className="callout pink">
            💡 <strong>Greenfield implementation:</strong> next week a new
            system will be ready, and <strong>credit management will be
              configured from scratch</strong> (including the score and limit
            formulas).
          </div>
          <div className="callout blue">
            🔗 <strong>Class with the Basis consultant:</strong> one class,
            Saturday or Sunday of next week, where you can ask anything about
            the <strong>technical side of migration</strong> and how migration
            is actually done.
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
              <tr><td>Which activations are done first in a migration project for customer-vendor integration?</td><td>Activate PPO request for platform objects (BP), activate synchronization options (BP to customer and BP to vendor, in change mode), and activate the assignment of the contact person</td></tr>
              <tr><td>Which BP configuration steps are needed if the BP number and customer number are the same?</td><td>All steps: customer number range (remove status, check External), BP number range (uncheck External, maintain the status/current number), Set BP Role Category for Direction BP to Customer, and Define Number Assignment for Direction BP to Customer (Same Number)</td></tr>
              <tr><td>Which steps are needed if the numbers are different?</td><td>Only the last two — set the BP role category and define the number assignment; these two are mandatory in all cases</td></tr>
              <tr><td>Why back up the number ranges before changing them?</td><td>Removing the status deletes the current number; the exported spreadsheet gives you the last number to enter again</td></tr>
              <tr><td>How do you know what type of customer a BP is?</td><td>Check the partner functions: a sold-to party gets all four partner functions, a payer only the payer function</td></tr>
              <tr><td>Who does the credit management migration, and what are the steps?</td><td>FI — migrate master data, migrate exposure, initialize documented credit decisions, each followed by a status display</td></tr>
              <tr><td>Where do you see migrated credit data in S/4HANA?</td><td>BP, role UKM000 — credit profile and credit segment data (replacing FD32/FD33)</td></tr>
              <tr><td>What do you change in credit management configuration during migration?</td><td>Credit check on segment level only for the credit segment, the risk class scores (1–19, 20–49, 50–100), the checking rules, and the automatic credit control settings (item check, SAP credit management active, reaction, status block)</td></tr>
              <tr><td>An order is blocked for delivery due to credit check — where do you release it?</td><td>VKM1</td></tr>
              <tr><td>A new BP shows no partner functions — what do you check?</td><td>The account group's assignment to the partner determination procedure, and the order type's partner determination</td></tr>
              <tr><td>What fixes "MRP area for the material not determined"?</td><td>Define an MRP area for the plant (MRP area = plant, type plant) under Production → MRP → Master Data → MRP Areas</td></tr>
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
                <th>T-Code / Path</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">BP</span></td><td>Create and check business partners (roles FLCU00, FLCU01, UKM000); partner functions; credit profile and credit segment data</td></tr>
              <tr><td><span className="tcode">VKM1</span></td><td>Release orders blocked for credit</td></tr>
              <tr><td><span className="tcode">FD32</span> / <span className="tcode">FD33</span></td><td>Credit master before migration (reference)</td></tr>
              <tr><td><span className="tcode">VOV8</span></td><td>Check the document type's configuration (order type problem)</td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Price condition needed for the test order</td></tr>
              <tr><td>SPRO → Cross-Application Components → Master Data Synchronization → Customer/Vendor Integration</td><td>Synchronization options, BP role category, number assignment for direction BP to customer</td></tr>
              <tr><td>SPRO → Conversion of Accounting to SAP S/4HANA → Data Migration → Credit Management</td><td>FI credit management migration steps</td></tr>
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
              <tr><td>Activations</td><td>PPO request for platform objects: BP; synchronization options BP to customer and BP to vendor; contact person assignment</td></tr>
              <tr><td>Account groups / BP groupings</td><td>Y006 sold-to, Y007 ship-to, Y008 payer, Y009 bill-to; number range 300600–300699 for Y006</td></tr>
              <tr><td>Number range handling</td><td>Customer: remove status, External checked; BP: External unchecked, current number maintained; export backup first</td></tr>
              <tr><td>BP configuration steps</td><td>Steps 5 and 6 always; steps 1–4 only if BP and customer numbers are the same; Same Number checked in the number assignment</td></tr>
              <tr><td>Credit segment</td><td>Y100, credit check on segment level only</td></tr>
              <tr><td>Risk class scores</td><td>Y01 high 1–19; Y02 medium 20–49; Y03 low 50–100</td></tr>
              <tr><td>Checking rule</td><td>Maximum document value + dynamic check (origin period in days), segment Y100; default checking rule for migrated customers</td></tr>
              <tr><td>Automatic credit control</td><td>Y100 / Y01 / Y1 etc.: item check, SAP credit management active, reaction as required, status block checked</td></tr>
              <tr><td>MRP area fix</td><td>MRP area = plant Y100, type plant</td></tr>
              <tr><td>Next</td><td>Greenfield credit management on a new system; Basis consultant class (Saturday or Sunday)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture revised the post-migration activities. First, the
            customer-vendor integration activations: PPO request for platform
            objects (BP), synchronization options for BP to customer and BP to
            vendor in change mode, and activation of the contact person
            assignment. Then the BP configuration for additional account groups
            <code>Y006</code> (sold-to), <code>Y007</code> (ship-to),
            <code>Y008</code> (payer) and <code>Y009</code> (bill-to): after
            exporting a backup of the number ranges, the customer number range
            is made external, the BP number range internal with the correct
            current number, and the BP role category and number assignment
            (Same Number) are set — the last two steps being mandatory whether
            or not the BP and customer numbers are the same. A new BP was
            created to test it, and its partner functions checked (a sold-to
            party shows all four, a payer only one). The credit management part
            revised the FI migration steps (master data, exposure, documented
            credit decisions) and the few changes made in configuration:
            credit check at segment level only, risk class scores, checking
            rules and automatic credit control, plus the MRP area fix. Student
            doubts covered releasing credit-blocked orders in VKM1, missing
            partner functions caused by the partner determination assignment,
            and a faulty custom order type. Next week brings a new system for
            greenfield credit management and a class with the Basis consultant.
          </p>
        </div>

        {/* <!-- Best Practice --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Always back up number ranges</strong> before removing the status</li>
            <li><strong>Steps 5 and 6 are always required</strong>; steps 1–4 only when BP and customer numbers match</li>
            <li><strong>Create a test BP and check partner functions</strong> after any BP configuration</li>
            <li><strong>Credit data moves to BP role UKM000</strong> after the FI migration steps</li>
            <li><strong>Blocked for credit? Use VKM1</strong>; order blocked for delivery is not a configuration error</li>
            <li><strong>A faulty custom order type</strong> can cause partner copy errors even when the BP is right</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next:</strong> greenfield credit management from scratch on the new system, and a Basis consultant class on migration (Saturday or Sunday).
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 22 Notes — Post-Migration Revision: BP Configuration &amp; Credit Management Check 🎓
      </p>
    </div>
  );
};

export default Hana22;
