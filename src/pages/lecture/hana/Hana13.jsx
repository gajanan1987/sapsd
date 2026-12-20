const Hana13 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-indigo">
        <h1>🧷 Lecture HANA 13 — Remaining Field Mappings &amp; Contact Person Migration</h1>
        <p>
          SAP SD on S/4HANA | Payment cards, industries, form of address,
          address types, tax number categories (IN3 / GSTIN) and geocoding —
          the mappings that cause migration errors — then migrating customers
          together with their contact persons
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture HANA 12 mapped the contact person fields (departments,
            functions, authority, VIP indicator, marital status, legal form).
            Today finishes the <strong>remaining field mappings</strong> and
            then migrates customers <strong>together with their contact
              persons</strong>.
          </div>
          <p className="note-text">
            📌 In the practice system the CVI pre-check upgradation T-code from
            Lecture HANA 12 still returns <em>"does not exist"</em> — its
            SAP Note has not been applied yet, as noted last class.
          </p>
          <div className="callout gold">
            🔁 <strong>Reminder — every mapping has three steps:</strong>
            (1) customer-side values, (2) BP-side values (create any value that
            exists in ECC but not in BP), (3) assign. The Step 3 path family is
            always: <strong>SPRO → Cross-Application Components → Master Data
              Synchronization → Customer/Vendor Integration → Business Partner
              Settings → Settings for Customer Integration → Field Assignment for
              Customer Integration → Assign Attributes → …</strong> and then the
            specific "Assign …" node.
          </div>
        </div>

        {/* <!-- Section 1: Payment cards --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Mapping — Payment Cards</h2>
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
                <td>SPRO → Sales and Distribution → Billing → Payment Cards → <strong>Maintain Card Types</strong></td>
                <td>Note the card types in the system (three in the practice system, e.g., Visa, Master Card, American Express)</td>
              </tr>
              <tr>
                <td>2 — BP</td>
                <td>SPRO → Cross-Application Components → Payment Cards → Basic Settings → <strong>Maintain Payment Card Type</strong></td>
                <td>Create the same card types (American Express, Visa, Master Card) with their BP codes — create whichever the customer side has and BP lacks</td>
              </tr>
              <tr>
                <td>3 — Assign</td>
                <td>…Assign Attributes → <strong>Assign Payment Cards</strong></td>
                <td>New Entries: Visa → Visa, Master Card → Master Card, American Express → American Express. Save</td>
              </tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Column order is reversed here.</strong> In every mapping
            so far the left column was the customer value; in <strong>Assign
              Payment Cards the first column is BP and the second is CVI
              (customer)</strong>. Read the column headings before entering.
          </div>
          <p className="note-text">
            📌 If BP has <em>extra</em> card types, they need not be assigned.
            If the <em>customer</em> side has a type that BP lacks, create it in
            BP (Step 2) and then assign it. The BP card codes were read out
            indistinctly in the audio — copy them from your own system.
          </p>
        </div>

        {/* <!-- Section 2: Industries --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Mapping — Industries (Recap)</h2>
          <p className="note-text">
            📌 Already done in Lectures HANA 10 and 11; shown again with its
            paths.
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
                <td>SPRO → Sales and Distribution → Master Data → Business Partners → Customers → Marketing → <strong>Define Industry Sector for Customers</strong></td>
                <td>The three customer industries</td>
              </tr>
              <tr>
                <td>2 — BP</td>
                <td>SPRO → Cross-Application Components → SAP Business Partner → Business Partner → Organizations → <strong>Maintain Industry Systems and Industries</strong></td>
                <td>Select the standard industry system <code>0001</code> → double-click <strong>Industries</strong> → create <code>001</code>, <code>002</code>, <code>003</code> if they do not exist</td>
              </tr>
              <tr>
                <td>3 — Assign</td>
                <td>…Assign Attributes → <strong>Assign Industries</strong></td>
                <td>Select <code>0001</code> → <strong>Define Outgoing Industry Mapping</strong> (BP column on the left, customer industry on the right) → Save; then <strong>Define Incoming Industry Mapping</strong> the same way → Save</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 3: Form of address --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Form of Address (Titles)</h2>
          <div className="callout purple">
            💡 The Customer Master has <strong>titles</strong> such as
            Company, Mr., Mrs. and Mr. and Mrs. In BP these are
            <strong>Forms of Address</strong>; every title used on customers
            must exist in BP.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">SAP Business Partner</span><span className="sep">→</span>
            <span className="node">Business Partner</span><span className="sep">→</span>
            <span className="node">Basic Settings</span><span className="sep">→</span>
            <span className="node">Forms of Address</span><span className="sep">→</span>
            <span className="node">Maintain Forms of Address</span>
          </div>
          <div className="stepper">
            <div className="step">Check that all four titles exist — Company, Mr., Mrs., Mr. and Mrs. If BP has only some (e.g., just Company and Mr.), add the missing ones.</div>
            <div className="step">For <strong>every</strong> form of address, tick the <strong>Person</strong>, <strong>Organization</strong> and <strong>Group</strong> indicators (the standard entries do not have them checked).</div>
            <div className="step">Save.</div>
          </div>
        </div>

        {/* <!-- Section 4: Address types --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> Address Determination — Address Types</h2>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">SAP Business Partner</span><span className="sep">→</span>
            <span className="node">Business Partner</span><span className="sep">→</span>
            <span className="node">Basic Settings</span><span className="sep">→</span>
            <span className="node">Address Determination</span><span className="sep">→</span>
            <span className="node">Define Address Types</span>
          </div>
          <div className="callout gold">
            💡 The address type <strong>XXDEFAULT</strong> ("Standard
            Address") must be maintained. It normally exists already — just
            cross-check it, and create it if it is missing.
          </div>
        </div>

        {/* <!-- Section 5: Tax numbers --> */}
        <div className="card red">
          <h2><span className="badge">5</span> Tax Numbers — Tax Number Category IN3 (GSTIN)</h2>
          <div className="callout red">
            💡 When customers migrate to BP, their tax numbers
            (<em>Tax Number 1, 2, 3 …</em>) become <strong>tax number
              categories</strong> named by <strong>country + number</strong> —
            e.g., GST, held in Tax Number 3 for India, becomes
            <code>IN3</code>. If the category does not exist the migration
            fails with an error like <em>"Tax number category IN3 does not
              exist"</em>.
          </div>
          <div className="callout blue">
            🧾 <strong>Who maintains it?</strong> Tax numbers and tax
            jurisdiction are normally an <strong>FI</strong> responsibility in
            real projects; SD should still know the setup.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">SAP Business Partner</span><span className="sep">→</span>
            <span className="node">Business Partner</span><span className="sep">→</span>
            <span className="node">Basic Settings</span><span className="sep">→</span>
            <span className="node">Tax Numbers</span><span className="sep">→</span>
            <span className="node">Maintain Tax Number Categories</span>
          </div>
          <p>
            Checking this screen shows that <code>IN3</code> is not present, and
            it will <strong>not accept a direct new entry</strong> there. It takes
            two steps:
          </p>
          <div className="stepper">
            <div className="step">
              <strong>Step 1 — define the tax number type:</strong> go to
              <span className="tcode">SM30</span>, open the table/view for tax number
              types (the audio gives the name only as "…TFK…tax number type";
              verify it in your system), Maintain → Continue → New Entries:
              category <code>IN3</code>, name <code>GSTIN</code>, function name
              <code>BUPA_TAX_NUMBER_CHECK</code> (copy it from the existing
              <code>IN2</code> entry, which already has it) → Save.
            </div>
            <div className="step">
              <strong>Step 2 — maintain the category:</strong> use the path above
              (<em>Maintain Tax Number Categories</em>) — or
              <span className="tcode">SM30</span> on the same table name with a
              <strong>C</strong> added at the end — → New Entries →
              <code>IN3</code> → Save. It is now accepted.
            </div>
          </div>
          <p className="note-text">
            📌 The same method applies to any other country/number combination
            (e.g., a VAT category) that the client's customers use.
          </p>
        </div>

        {/* <!-- Section 6: Geocoding --> */}
        <div className="card green">
          <h2><span className="badge">6</span> Geocoding</h2>
          <div className="callout green">
            💡 If a <strong>country or region</strong> (state / province) has
            no geographical data in the system, migrating customers to BP can
            raise an error. This is another mapping-type setting to check in
            real projects.
          </div>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">SAP NetWeaver</span><span className="sep">→</span>
            <span className="node">General Settings</span><span className="sep">→</span>
            <span className="node">Geocoding</span><span className="sep">→</span>
            <span className="node">Process Geographical Data for Countries</span>
          </div>
          <div className="stepper">
            <div className="step">Check which <strong>countries</strong> are listed; any missing country the client uses must be added.</div>
            <div className="step">Maintain its <strong>latitude</strong> (degrees, minutes, seconds, direction) and <strong>longitude</strong> (degrees, minutes, seconds, direction). The values are public — search for them.</div>
            <div className="step">For <strong>regions</strong>, use <em>Process Geographical Data for Countries and Regions</em>, select the country (India) and maintain each region the client uses.</div>
          </div>
          <h3>Worked Example — Telangana (IN, region 36)</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Value</th>
                <th>Source Figure</th>
                <th>As Degrees / Minutes / Seconds</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Latitude</td><td>17.3850° N</td><td>≈ 17° 23′ 06″ North</td></tr>
              <tr><td>Longitude</td><td>78.487° E</td><td>≈ 78° 29′ 13″ East (entered approximately in class as 78° 28′ 0″ East)</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 For practice the exact figures do not matter — leaving a region
            unmaintained does not break anything. In a real project the data is
            readily available and must be maintained. Tax jurisdiction (the
            companion topic to tax numbers) is picked up next week.
          </p>
        </div>

        {/* <!-- Section 7: Create customers with contact person --> */}
        <div className="card cyan">
          <h2><span className="badge">7</span> Creating Customers with a Contact Person</h2>
          <p>
            With the departments, functions and other fields mapped, customers
            can be created with contact persons. This uses the account group
            from last class (<code>Y010</code>, number range <code>Y4</code>,
            customers from <code>301200</code>).
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Customer</th>
                <th>How the Contact Person Was Created</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>301200</code>, <code>301201</code></td>
                <td>Created last class <strong>without</strong> a contact person — one can still be added if wanted</td>
              </tr>
              <tr>
                <td><code>301202</code></td>
                <td><span className="tcode">XD01</span> — the contact person is created <strong>inside the Customer Master</strong> (contact person screen: name, department from the mapped list, function, home address), then the usual sales area data (shipping condition, delivering plant, billing) → Save</td>
              </tr>
              <tr>
                <td><code>301203</code></td>
                <td>Customer created normally, then the contact person created <strong>separately</strong> with <span className="tcode">VAP1</span></td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            👤 <strong>VAP1 — create a contact person:</strong> enter the
            customer number, then maintain the name, <strong>VIP
              indicator</strong>, <strong>department</strong> (e.g., Finance),
            <strong>function</strong> (e.g., Head of Finance / Accounts Manager),
            <strong>power of attorney (authority)</strong>, gender and other
            details. Departments and functions must come from the mapped
            values.
          </div>
        </div>

        {/* <!-- Section 8: BP configuration + migration --> */}
        <div className="card brown">
          <h2><span className="badge">8</span> BP Configuration for the Account Group and Migration</h2>
          <p>
            The BP-side configuration for account group <code>Y010</code> is the
            same sequence as before (paths under SAP Business Partner and
            Customer/Vendor Integration):
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Entry</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>BP number range (BUCF)</td><td><code>Y4</code>, same numbers as the customer range, <strong>External checked</strong> (same number)</td></tr>
              <tr><td>Define Groupings and Assign Number Ranges</td><td>BP grouping <code>Y010</code> → number range <code>Y4</code></td></tr>
              <tr><td>Define BP Role for Direction Customer to BP</td><td><code>Y010</code> → <code>ZLCU00</code> and <code>Y010</code> → <code>ZLCU01</code></td></tr>
              <tr><td>Define Number Assignment for Direction Customer to BP</td><td>Account group <code>Y010</code>, BP grouping <code>Y010</code>, <strong>Same Number</strong> checked</td></tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step"><span className="tcode">MDS_LOAD_COCKPIT</span> → Customer → Business Partner → Field Name <strong>Account Group</strong>, Include / Specified Values / Single Value <code>Y010</code> → Execute → Monitor.</div>
            <div className="step">Verify with <span className="tcode">SE16N</span> on <code>BUT000</code> for BP grouping <code>Y010</code> — all four customers (<code>301200</code> to <code>301203</code>) appear as BPs.</div>
            <div className="step">Open the BP with the <span className="tcode">BP</span> transaction → e.g., <code>301202</code> → choose the role (ZLCU00) → click <strong>Relationships</strong> — the contact person appears with department, function and address. <code>301203</code> shows its contact person the same way.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Typical reasons a migration fails or shows nothing:</strong>
            the <strong>BP grouping</strong> was entered in the cockpit instead of
            the <strong>account group</strong>; or there are <strong>no
              customers</strong> with that account group. Green in the monitor
            means success — otherwise recheck the selection and the data.
          </div>
        </div>

        {/* <!-- Section 9: Timeline --> */}
        <div className="card">
          <h2><span className="badge">📅</span> Where the Migration Phase Stands</h2>
          <div className="flow">
            <div className="flow-step done">Data collection ✅</div>
            <div className="arrow">➜</div>
            <div className="flow-step done">BP configuration &amp; field mappings ✅</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">Real-time errors (next week)</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">Technical migration (3–4 days)</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-teal">Post-migration activities in S/4HANA</div>
          </div>
          <div className="callout gold">
            ⏳ <strong>Next week is the last week for the migration part.</strong>
            Practise whatever you want until then — after that the practice
            system is handed over for <strong>technical migration</strong>
            (about <strong>three to four days</strong>), which converts the
            system to S/4HANA. Post-migration activities follow in the converted
            system. Next week also covers real-time errors other than field
            mappings, and tax jurisdiction.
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
              <tr><td>Where are card types maintained on the customer side and on the BP side?</td><td>Customer: SD Billing → Payment Cards → Maintain Card Types. BP: Cross-Application Components → Payment Cards → Basic Settings → Maintain Payment Card Type</td></tr>
              <tr><td>What is unusual about the Assign Payment Cards screen?</td><td>The first column is BP and the second is the customer (CVI) — the reverse of the other mappings</td></tr>
              <tr><td>Do extra BP card types have to be assigned?</td><td>No; but a customer card type missing in BP must be created in BP and then assigned</td></tr>
              <tr><td>What titles must exist in BP's Forms of Address?</td><td>Every title used on customers — e.g., Company, Mr., Mrs., Mr. and Mrs. — each with Person, Organization and Group indicators checked</td></tr>
              <tr><td>Which address type must be maintained?</td><td>XXDEFAULT (Standard Address)</td></tr>
              <tr><td>What is the BP tax number category for India's GST in Tax Number 3?</td><td>IN3 (country + number); named GSTIN with check function BUPA_TAX_NUMBER_CHECK</td></tr>
              <tr><td>What error appears if the tax number category is missing?</td><td>"Tax number category IN3 does not exist" during customer-to-BP migration</td></tr>
              <tr><td>How is a missing tax number category created?</td><td>SM30 on the tax number type view to define IN3 (name GSTIN, function BUPA_TAX_NUMBER_CHECK copied from IN2), then maintain it under Maintain Tax Number Categories (path or SM30 with a C suffix)</td></tr>
              <tr><td>Who normally maintains tax numbers and tax jurisdiction?</td><td>FI</td></tr>
              <tr><td>Why is geocoding relevant to migration?</td><td>If a country or region has no geographical data, migrating customers to BP can error out</td></tr>
              <tr><td>What does geocoding data consist of?</td><td>Latitude and longitude — each in degrees, minutes, seconds and direction</td></tr>
              <tr><td>What T-code creates a contact person separately from the customer?</td><td>VAP1</td></tr>
              <tr><td>Where do you see a migrated contact person in BP?</td><td>BP transaction → open the BP in a role → Relationships</td></tr>
              <tr><td>What are the usual reasons a customer-to-BP migration fails in the cockpit?</td><td>The BP grouping was entered instead of the account group, or no customers exist with that account group</td></tr>
              <tr><td>How long does technical migration take, and what follows?</td><td>About three to four days to convert the system to S/4HANA; post-migration activities follow in the converted system</td></tr>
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
              <tr><td><span className="tcode">SM30</span></td><td>Maintain the tax number type and tax number category tables (IN3 / GSTIN)</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>Create a customer with a contact person inside the Customer Master</td></tr>
              <tr><td><span className="tcode">VAP1</span></td><td>Create a contact person separately for a customer</td></tr>
              <tr><td><span className="tcode">BUCF</span></td><td>BP number range (External checked for the same number)</td></tr>
              <tr><td><span className="tcode">MDS_LOAD_COCKPIT</span></td><td>Migrate customers to BP by account group</td></tr>
              <tr><td><span className="tcode">SE16N</span></td><td>Verify migrated BPs in BUT000 by BP grouping</td></tr>
              <tr><td><span className="tcode">BP</span></td><td>Display the BP, its roles and Relationships (contact persons)</td></tr>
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
              <tr><td>Payment card mapping</td><td>Visa, Master Card, American Express — BP column first, customer second</td></tr>
              <tr><td>Industry mapping</td><td>Industry system 0001; industries 001, 002, 003; outgoing and incoming mappings</td></tr>
              <tr><td>Forms of address</td><td>Company, Mr., Mrs., Mr. and Mrs. — Person, Organization, Group checked</td></tr>
              <tr><td>Address type</td><td>XXDEFAULT (Standard Address)</td></tr>
              <tr><td>Tax number category</td><td>IN3, name GSTIN, function BUPA_TAX_NUMBER_CHECK</td></tr>
              <tr><td>Geocoding example</td><td>Telangana (IN, region 36): 17.3850° N, 78.487° E</td></tr>
              <tr><td>Account group / number range</td><td>Y010 / Y4 (301200–301299)</td></tr>
              <tr><td>BP roles for direction</td><td>Y010 → ZLCU00, ZLCU01; Same Number checked</td></tr>
              <tr><td>Customers with contact person</td><td>301202 (in Customer Master), 301203 (via VAP1); 301200, 301201 without</td></tr>
              <tr><td>Migration check</td><td>BUT000 BP grouping Y010 → 4 entries; BP → Relationships shows contact persons</td></tr>
              <tr><td>Technical migration</td><td>About 3–4 days; after the migration practice window ends next week</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture completed the <strong>field mappings</strong> that
            customers need before migrating to BP. <strong>Payment
              cards</strong> follow the three-step pattern but with the BP column
            first; <strong>industries</strong> were revisited (outgoing and
            incoming mappings); <strong>forms of address</strong> (titles) must
            all exist in BP with the Person, Organization and Group
            indicators checked; the <strong>XXDEFAULT</strong> address type
            must be present; the <strong>IN3 (GSTIN) tax number category</strong>
            must be created in two steps through SM30 and the category screen
            (a job normally owned by FI); and <strong>geocoding</strong> data
            for the countries and regions in use avoids migration errors. The
            lecture then created customers with contact persons — one inside the
            Customer Master and one through VAP1 — configured the BP grouping,
            roles and number assignment for account group Y010, migrated the
            four customers with MDS_LOAD_COCKPIT, and confirmed the contact
            persons under BP → Relationships. Next week is the last migration
            week (real-time errors and tax jurisdiction) before the system goes
            for technical migration.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Every unmapped value is a potential migration error</strong> — payment cards, titles, tax numbers and geocoding are the ones that surprise people</li>
            <li><strong>Read the column order</strong> on the Assign Payment Cards screen (BP first, customer second)</li>
            <li><strong>IN3 / GSTIN</strong> must exist as a BP tax number category before migrating customers with GST numbers</li>
            <li><strong>Check Person / Organization / Group</strong> on every form of address</li>
            <li>Contact persons migrate <strong>with</strong> the customer — verify under <strong>BP → Relationships</strong></li>
            <li>In the cockpit select the <strong>account group</strong>, not the BP grouping, and confirm customers exist first</li>
            <li>Next week is the <strong>last practice week</strong> before technical migration</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class (next week):</strong> real-time migration errors beyond field mappings, and tax jurisdiction.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 13 Notes — Remaining Field Mappings &amp; Contact Person Migration 🎓
      </p>
    </div>
  );
};

export default Hana13;
