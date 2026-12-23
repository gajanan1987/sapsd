const Extraclass2 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-gold">
        <h1>🚫 Listing &amp; Exclusion, Cross-Selling and Incompletion Procedure</h1>
        <p>
          SAP SD | Listing (allow only some materials) versus exclusion
          (restrict some materials) through the condition technique — condition
          table, access sequence, condition type, procedure, activation by sales
          document type, optimize accesses and VB01 records; cross-selling
          (additional product along with the main product) — table, access
          sequence, condition type, procedure, customer / document procedure,
          cross-selling profile, VB41, customer master and item category check;
          and the incompletion procedure with fields, status groups and
          assignments, tested for header, delivery and billing blocks
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 1: Concept --> */}
        <div className="card gold">
          <h2><span className="badge">1</span> What Is Listing and Exclusion</h2>
          <div className="callout gold">
            💡 <strong>Listing</strong> means <strong>allowing some materials to
              customers for sales</strong>. <strong>Exclusion</strong> means
            <strong>restricting some materials to customers for sales</strong>.
            Both are based on the <strong>condition technique</strong>.
          </div>
          <div className="compare-grid">
            <div className="compare-col cc-calc">
              <h4>Listing</h4>
              <ul>
                <li><strong>Allow only</strong> the listed materials to the customer</li>
                <li>Any other material is <strong>not accepted</strong> in the order</li>
                <li>Example: out of 100 materials, the customer may buy only 5 → use <strong>listing</strong></li>
              </ul>
            </div>
            <div className="compare-col cc-base">
              <h4>Exclusion</h4>
              <ul>
                <li><strong>Block only</strong> the excluded materials for the customer</li>
                <li>All other materials are allowed <strong>by default</strong></li>
                <li>Example: out of 100 materials, 2 sensitive materials must not be sold to the customer → use <strong>exclusion</strong></li>
              </ul>
            </div>
          </div>
          <div className="callout orange">
            📖 <strong>In practice:</strong> clients generally use
            <strong>exclusion</strong> — they want to restrict some sensitive
            materials from some customers — and usually do not use the listing
            concept. If a client asks that only some materials be sold to a
            customer, the solution can be given through <strong>listing</strong>.
            Exclusion is only for what you want to exclude; nothing else is
            touched.
          </div>
          <div className="callout red">
            ⚠️ <strong>Instructor's note:</strong> these topics (listing /
            exclusion, cross-selling, incompletion) are <strong>not for
              interview purpose</strong> — take the notes, practice once and leave
            it. The interview section below is still given for completeness.
          </div>
        </div>

        {/* <!-- Section 2: Listing exclusion configuration overview --> */}
        <div className="card teal">
          <h2><span className="badge">2</span> Listing / Exclusion — Configuration Flow</h2>
          <div className="callout teal">
            💡 Path:
            <span className="tcode">SPRO</span> → <strong>Sales and Distribution</strong>
            → <strong>Basic Functions</strong> → <strong>Listing / Exclusion</strong>.
          </div>
          <div className="flow">
            <div className="flow-step">Condition table (502)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">Access sequences (J001 / J002)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">Condition types (J001 / J002)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">Procedures (J401 / J402)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">Activate by sales document type + VB01 records</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Step</th>
                <th>Standard object</th>
                <th>Our own object</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Condition table — sales organization, customer, material</td><td>—</td><td>Table <code>502</code></td></tr>
              <tr><td>2</td><td>Access sequence</td><td>Listing <code>A001</code> / <code>A002</code>; exclusion <code>B001</code> / <code>B002</code></td><td>Listing <code>J001</code>; exclusion <code>J002</code></td></tr>
              <tr><td>3</td><td>Condition (listing / exclusion) type</td><td>Listing <code>A001</code>; exclusion <code>B001</code></td><td>Listing <code>J001</code>; exclusion <code>J002</code></td></tr>
              <tr><td>4</td><td>Procedure</td><td>Listing <code>A401</code>; exclusion <code>B401</code> (as heard)</td><td>Listing <code>J401</code>; exclusion <code>J402</code></td></tr>
              <tr><td>5</td><td>Activate listing / exclusion by sales document type</td><td>—</td><td>Order type <code>JJOR</code> → <code>J401</code> and <code>J402</code></td></tr>
              <tr><td>6</td><td>Optimize accesses</td><td>—</td><td><code>J001</code>, access <code>10</code> (only one table)</td></tr>
              <tr><td>7</td><td>Condition records</td><td>—</td><td><span className="tcode">VB01</span>, types <code>J001</code> / <code>J002</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Step 1 condition table --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> Step 1 — Condition Table for Listing / Exclusion</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">SPRO</span> → Sales and Distribution → Basic Functions → Listing / Exclusion → <strong>Maintain Condition Tables for Listing / Exclusion</strong> → double-click. You are in change mode.</div>
            <div className="step">Go to <strong>Condition → Create</strong>.</div>
            <div className="step">Create the condition table with the <strong>combination of sales organization, customer and material</strong> (select all three fields) → <strong>Generate</strong> → "Do you want to generate?" → <strong>Yes</strong>.</div>
            <div className="step">Mention the package → Save. The table number is <strong><code>502</code></strong> — remember it for the access sequences.</div>
          </div>
          <div className="callout orange">
            💡 <strong>Why customer + material:</strong> exclusion (and listing)
            is always for <strong>some customers</strong> — for some customers we
            exclude some materials, and for some customers we list out only some
            materials. So the table always combines customer and material.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio gives the table as "Pie zero
            two" — condition tables are named <code>A</code> + number, so it is
            most likely <code>A502</code>; the number <code>502</code> is what
            is used in the access sequences.
          </p>
        </div>

        {/* <!-- Step 2 access sequence --> */}
        <div className="card indigo">
          <h2><span className="badge">4</span> Step 2 — Access Sequences (Listing and Exclusion)</h2>
          <div className="callout indigo">
            💡 <strong>Maintain Access Sequence for Listing / Exclusion</strong> →
            double-click → message "table is cross-client" → Continue. Standard
            access sequences: <strong>listing <code>A001</code> /
              <code>A002</code></strong>; <strong>exclusion <code>B001</code> /
              <code>B002</code></strong>. We define our own.
          </div>
          <div className="stepper">
            <div className="step"><strong>Listing:</strong> New Entries → access sequence <code>J001</code>, description "listing" → select it → double-click <strong>Accesses</strong> → New Entries → <strong>sequence <code>10</code>, table <code>502</code></strong> → Enter.</div>
            <div className="step">Select the table → double-click <strong>Fields</strong> → Save. This is the access sequence for listing.</div>
            <div className="step"><strong>Exclusion:</strong> New Entries → access sequence <code>J002</code>, description "exclusion" → select it → double-click <strong>Accesses</strong> → New Entries → <strong>sequence <code>10</code>, table <code>502</code></strong> → Enter → select the table → <strong>Fields</strong> → Save.</div>
            <div className="step">Go back — <strong>two access sequences</strong> were created: <code>J001</code> for listing and <code>J002</code> for exclusion.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio gives the access-sequence names
            as "J double-zero-one / J double-zero-two"; they are written as
            <code>J001</code> and <code>J002</code>. For the exclusion access
            the table is heard as "7502" — it is the same table
            <code>502</code> created above.
          </p>
        </div>

        {/* <!-- Step 3 condition types --> */}
        <div className="card pink">
          <h2><span className="badge">5</span> Step 3 — Listing / Exclusion Types (Condition Types)</h2>
          <div className="callout pink">
            💡 <strong>Maintain Listing / Exclusion Types</strong> → double-click.
            Standard condition type for <strong>listing is <code>A001</code></strong>
            and for <strong>exclusion <code>B001</code></strong>. We define our own.
          </div>
          <div className="stepper">
            <div className="step">New Entries → <strong>listing condition type <code>J001</code></strong>, with <strong>access sequence <code>J001</code></strong>.</div>
            <div className="step"><strong>Exclusion condition type <code>J002</code></strong>, with <strong>access sequence <code>J002</code></strong> → Save.</div>
          </div>
          <p>
            Result: condition types <code>J001</code> (listing) and
            <code>J002</code> (exclusion) were created.
          </p>
        </div>

        {/* <!-- Step 4 procedures --> */}
        <div className="card brown">
          <h2><span className="badge">6</span> Step 4 — Procedures for Listing / Exclusion</h2>
          <div className="callout brown">
            💡 <strong>Maintain Procedures for Listing / Exclusion</strong> →
            double-click. Standard procedure for <strong>listing
              <code>A401</code></strong> and <strong>exclusion <code>B401</code></strong>
            (as heard). We define our own: <strong><code>J401</code> listing</strong>
            and <strong><code>J402</code> exclusion</strong>.
          </div>
          <div className="stepper">
            <div className="step"><strong>Listing procedure:</strong> New Entries → <code>J401</code> → select it → double-click <strong>Control Data</strong> → New Entries → <strong>step <code>10</code>, condition type <code>J001</code></strong> → Save.</div>
            <div className="step"><strong>Exclusion procedure:</strong> go back → New Entries → <code>J402</code> → select it → double-click <strong>Control Data</strong> → New Entries → <strong>step <code>10</code>, condition type <code>J002</code></strong> → Save.</div>
            <div className="step">Go back — <strong>two procedures</strong> are defined.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "A-401" and "B-401" for the
            standard procedures (the system standard names are usually
            <code>A00001</code> / <code>B00001</code>); they are kept as heard
            — verify in your system. Our own procedures are heard as "J4-0-1"
            and "J4 zeros to", written as <code>J401</code> and
            <code>J402</code>.
          </p>
        </div>

        {/* <!-- Step 5 activation --> */}
        <div className="card red">
          <h2><span className="badge">7</span> Step 5 — Activate Listing / Exclusion by Sales Document Type</h2>
          <div className="stepper">
            <div className="step"><strong>Activate Listing / Exclusion by Sales Document Type</strong> → double-click.</div>
            <div className="step">Go to your <strong>document type</strong> (our order type <code>JJOR</code>) → mention the <strong>listing procedure <code>J401</code></strong> and the <strong>exclusion procedure <code>J402</code></strong> → Save.</div>
            <div className="step">Go back.</div>
          </div>
          <div className="callout red">
            ⚠️ Without this assignment the listing / exclusion check is never
            triggered in the order — the procedures only work for the sales
            document types they are assigned to.
          </div>
        </div>

        {/* <!-- Step 6 optimize accesses --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> Step 6 — Optimize Accesses (Most Specific First)</h2>
          <div className="callout cyan">
            💡 In an access sequence there is <strong>no "Exclusive" checkbox</strong>
            for listing / exclusion. When the access sequence has
            <strong>multiple tables</strong>, <strong>Optimize Accesses</strong>
            takes the role of that checkbox: here you decide which access is
            <strong>most specific</strong> and which is <strong>most general</strong>,
            so the more specific one is read first.
          </div>
          <div className="stepper">
            <div className="step">Double-click <strong>Optimize Accesses</strong> → New Entries → condition type <code>J001</code> → access number <code>10</code> → Save. We have <strong>only one table</strong>, so this is enough.</div>
            <div className="step"><strong>If you have several tables:</strong> place the tables in the access sequence in any order, then in Optimize Accesses list the <strong>most specific access number first</strong>.</div>
          </div>
          <h3>Example Given</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Access</th>
                <th>Table combination</th>
                <th>Order in Optimize Accesses</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>10</code></td><td>Sales organization, customer group, material (first table, as heard)</td><td>Second</td></tr>
              <tr><td><code>20</code></td><td>Sales organization, customer, material (more specific — a single customer with a material)</td><td>First — mention access <code>20</code> first, then <code>10</code></td></tr>
            </tbody>
          </table>
          <p>
            Because the <strong>valid condition record found first is
              used</strong>, the most specific table is placed first.
          </p>
        </div>

        {/* <!-- Step 7 VB01 --> */}
        <div className="card green">
          <h2><span className="badge">9</span> Step 7 — Maintain Condition Records (VB01)</h2>
          <div className="callout green">
            💡 Path: Easy Access → <strong>Logistics → Sales and Distribution →
              Master Data → Products → Listing / Exclusion → Create</strong>. T-code
            <span className="tcode">VB01</span>.
          </div>
          <div className="callout red">
            ⚠️ <strong>Correction made in class:</strong> the instructor first
            started with <span className="tcode">VK11</span> (price condition
            record) and corrected it — <strong>listing / exclusion records are
              maintained with <span className="tcode">VB01</span></strong>.
          </div>
          <h3>Listing Record (Condition Type J001)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VB01</span> → condition type <strong><code>J001</code></strong> (listing) → Enter.</div>
            <div className="step">Mention the <strong>sales organization</strong> (<code>K100</code>-style own org), the <strong>customer</strong> (demo: <code>100669</code>) and the <strong>material</strong> — the only one allowed (demo: <code>J-MAT 1234</code>) → Save.</div>
            <div className="step"><strong>Result:</strong> create an order (<code>JJOR</code>) for this customer with <strong>any other material</strong> → error <strong>"Material is not listed and therefore not allowed"</strong>. Only the listed material is accepted.</div>
          </div>
          <h3>Exclusion Record (Condition Type J002)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VB01</span> → condition type <strong><code>J002</code></strong> (exclusion) → Enter. This time a <strong>different customer</strong> (demo: <code>100667</code>).</div>
            <div className="step">Mention the materials to exclude — <strong><code>JX</code>, <code>JY</code>, <code>JZ</code></strong> → Save.</div>
            <div className="step"><strong>Result:</strong> create an order for this customer — <strong>other materials are allowed</strong>; for <code>JX</code> an error message appears that the material <strong>has been excluded for this customer</strong>.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> customer numbers and the listed material
            are garbled in the audio ("100673", "1005 9", "100 double six nine";
            "J-mat 1234" and later "J mat 123"). The notes keep the clearest
            readings — <code>100669</code> for listing, <code>100667</code> for
            exclusion, listed material "J-MAT" (1234 / 123 as heard). Use your
            own valid customers and materials.
          </p>
        </div>

        {/* <!-- Section: Cross-selling concept --> */}
        <div className="card purple">
          <h2><span className="badge">10</span> What Is Cross-Selling</h2>
          <div className="callout purple">
            💡 <strong>Cross-selling = selling additional products along with the
              main product.</strong> Example: along with material <code>JX</code> I
            want to sell the additional product material <code>JY</code>.
            Cross-selling is also based on the <strong>condition technique</strong>.
          </div>
          <div className="flow">
            <div className="flow-step">Condition table (508)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">Access sequence (J001)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">Condition type (J001)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">Procedure (J401)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">Doc procedure + profile + VB41 + customer master</div>
          </div>
          <p>
            Path: <span className="tcode">SPRO</span> → Sales and Distribution →
            Basic Functions → <strong>Cross-Selling</strong> → <strong>Define
              Determination Procedure for Cross-Selling</strong>. A standard
            cross-selling procedure exists; we create our own.
          </p>
        </div>

        {/* <!-- Cross-selling config --> */}
        <div className="card teal">
          <h2><span className="badge">11</span> Cross-Selling Configuration, Step by Step</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Step</th>
                <th>Standard object</th>
                <th>Our own object / action</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Create condition table — sales organization + material</td><td>—</td><td>Table <code>508</code> → Generate → Yes → package → Save</td></tr>
              <tr><td>2</td><td>Maintain access sequence</td><td><code>C001</code> (as heard)</td><td><code>J001</code> "cross-selling access sequence" → Accesses → sequence <code>10</code>, table <code>508</code> → select table → Fields → Save</td></tr>
              <tr><td>3</td><td>Define condition types</td><td><code>CS01</code></td><td><code>J001</code> with access sequence <code>J001</code> → Save</td></tr>
              <tr><td>4</td><td>Maintain procedure</td><td><code>CS0001</code> (heard "CS-001")</td><td><code>J401</code> "cross-selling procedure" → Control Data → step <code>10</code>, condition type <code>J001</code> → Save</td></tr>
              <tr><td>5</td><td>Maintain customer / document procedures for cross-selling</td><td>Values <code>A</code> and <code>B</code></td><td>Nothing to do — <strong><code>B</code> is for cross-selling</strong></td></tr>
              <tr><td>6</td><td>Assign document procedure to sales document type</td><td>—</td><td>Order type <code>JJOR</code> → document procedure <code>B</code> → Save</td></tr>
              <tr><td>7</td><td>Define cross-selling profile</td><td>—</td><td>Profile <code>J401</code>, cross-selling procedure <code>J401</code> (same name for both) → Save</td></tr>
              <tr><td>8</td><td>Assign cross-selling profile</td><td>—</td><td>Sales area + customer procedure <code>B</code> + document procedure <code>B</code> → profile <code>J401</code> → Save</td></tr>
            </tbody>
          </table>
          <div className="callout teal">
            💡 <strong>Why "B" in both:</strong> in the customer master the
            cross-selling customer procedure is <code>B</code>, and in the
            sales document type the cross-selling document procedure is
            <code>B</code>; the profile is found using the sales area plus these
            two procedures. If the customer procedure is not maintained in the
            customer master, the cross-selling pop-up will not appear.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio gives the standard cross-selling
            access sequence as "C001" and the condition type as "CS01" (the
            instructor says "it should be CS01"); the standard procedure is
            heard "CS triple zero one". The names are noted as heard — verify
            the standards in your system. The cross-selling condition type
            <code>J001</code> is a different object from the listing condition
            type <code>J001</code> (separate configuration area).
          </p>
        </div>

        {/* <!-- Cross-selling VB41 and customer master --> */}
        <div className="card orange">
          <h2><span className="badge">12</span> Condition Records (VB41), Customer Master and Testing</h2>
          <div className="stepper">
            <div className="step"><strong>VB41 — condition record for cross-selling:</strong> Easy Access → Logistics → Sales and Distribution → Master Data → Products → Cross-Selling → Create (<span className="tcode">VB41</span>). The first pop-up asks for the cross-selling condition type (the screen heading says "cross-selling" — a heading mistake in the screen); mention <code>J001</code>.</div>
            <div className="step">Mention the <strong>sales organization</strong>. For the <strong>main material <code>JX</code></strong> enter the <strong>additional material <code>JY</code></strong> (the second column is the additional item) → Save.</div>
            <div className="step"><strong>Customer master:</strong> open the customer (demo: <code>100053</code>) → <strong>Sales area data → cross-selling customer procedure <code>B</code></strong> → Save. Maintain this for every customer for which you want cross-selling.</div>
            <div className="step"><strong>Test:</strong> create an order (<code>JJOR</code>) for that customer with <code>JX</code>, quantity <code>100</code>. A cross-selling pop-up proposes the additional material.</div>
            <div className="step">Enter the <strong>quantity</strong> (e.g. <code>20</code>) for the additional material and click <strong>Copy</strong> — <strong>if the quantity is not entered it will not be copied</strong>. The order now has <strong>both materials</strong>.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>If the second item does not appear — check the item
              category determination:</strong> for order type <code>JJOR</code>,
            item category group <code>NORM</code>, usage <code>CSCL</code> (as
            heard) and <strong>higher-level item category = the main item
              category</strong> (e.g. standard item category <code>TAN</code>
            in a standard system), the <strong>default item category should be
              the same</strong> as the main one. In our system this entry was
            missing for the custom order type and had to be maintained.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the item-category line is garbled in the
            audio ("norm, usage, CSC, L, higher level … I want same J"; "JAN"
            for the item category). It is recorded as heard — maintain usage
            and higher-level item category as per your own item category. The
            customer number in the test is heard "10053" / "double five three"
            and is written <code>100053</code>.
          </p>
        </div>

        {/* <!-- Incompletion concept --> */}
        <div className="card red">
          <h2><span className="badge">13</span> What Is the Incompletion Procedure</h2>
          <div className="callout red">
            💡 <strong>An incompletion procedure is a procedure that consists of
              a list of mandatory fields which the user has to enter while creating
              a sales document.</strong>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Situation</th>
                <th>System behaviour</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>A mandatory field is missing</td><td>Either the system <strong>does not allow saving</strong> the sales document, or it allows saving but the <strong>status of the document is "incomplete"</strong></td></tr>
              <tr><td>Document is incomplete</td><td><strong>An incomplete document cannot be processed</strong> (as controlled through the status group)</td></tr>
            </tbody>
          </table>
          <h3>Fields Used in the Demo</h3>
          <p>
            For every field the <strong>table name, field name and screen</strong>
            must be mentioned. To find the table and field name, go to the field
            in the document and press <strong>F1 → Technical Information</strong>.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>Table</th>
                <th>Field name</th>
                <th>Screen / tab</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>PO number</td><td><code>VBKD</code></td><td><code>BSTKD</code></td><td>Header data → order data screen (PO data)</td></tr>
              <tr><td>Incoterms</td><td><code>VBKD</code></td><td><code>INCO1</code></td><td>Billing tab (header)</td></tr>
              <tr><td>Payment terms</td><td><code>VBKD</code></td><td><code>ZTERM</code></td><td>Billing tab (header)</td></tr>
            </tbody>
          </table>
          <p>
            The <strong>screen</strong> must be the one in which the field
            physically sits — the PO number is in the order-data screen of the
            header, while incoterms and payment terms are in the billing tab.
            Only <strong>three fields</strong> are placed in this incompletion
            procedure.
          </p>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio gives the field names as
            "DSTKD" for the PO number, and the payment-terms table as "VBSD";
            the standard names <code>BSTKD</code>, <code>INCO1</code>,
            <code>ZTERM</code> in <code>VBKD</code> are used here. Technical
            screen numbers are garbled in the audio and are not written out —
            take them from F1 → Technical Information in your system.
          </p>
        </div>

        {/* <!-- Incompletion configuration --> */}
        <div className="card indigo">
          <h2><span className="badge">14</span> Incompletion Configuration — Procedure, Status Groups, Assignments</h2>
          <div className="callout indigo">
            💡 Path: <span className="tcode">SPRO</span> → Sales and Distribution →
            Basic Functions → <strong>Log of Incomplete Items</strong> →
            <strong>Define Incompleteness Procedures</strong>.
          </div>
          <h3>A. Define the Incompleteness Procedure</h3>
          <div className="stepper">
            <div className="step">Select the <strong>incompleteness group</strong>: <strong>Sales Header</strong> (group A) for header fields. For item fields select the item group instead.</div>
            <div className="step">Select group A → double-click <strong>Procedures</strong> → change mode → New Entries → procedure <code>J1</code>, description "header incompletion procedure".</div>
            <div className="step">Select the procedure → double-click <strong>Fields</strong> → New Entries → enter the three fields (table, field name, screen) as in the table above. Press Enter after each.</div>
            <div className="step">Maintain the <strong>status group</strong> for each field (Section C below), then Save.</div>
          </div>
          <h3>B. Assign the Procedure</h3>
          <div className="stepper">
            <div className="step"><strong>Assign Incompleteness Procedures</strong> → <strong>Assign Incompleteness Procedures to Sales Document Types</strong> → order type <code>JJOR</code> → procedure <code>J1</code> → Save.</div>
            <div className="step"><strong>Item categories:</strong> only for practice, go to your item category and <strong>remove the incompletion procedure</strong>.</div>
            <div className="step"><strong>Schedule line categories:</strong> go to the schedule line category (ours <code>JP</code>) and <strong>remove the incompletion procedure</strong> → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Practice only:</strong> the standard incompletion
            procedures of the item category and schedule line category are
            removed <strong>only so that the result of our header procedure can
              be seen</strong> — otherwise the standard procedures interfere. Do
            not do this in a real project.
          </div>
          <h3>C. Define Status Groups</h3>
          <p>
            <strong>Define Status Groups</strong> controls <strong>which
              document is blocked</strong> if the field is missing. Create:
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Status group</th>
                <th>Meaning</th>
                <th>Used for field</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>J1</code></td><td><strong>Overall</strong> — check all; the whole document is blocked (you cannot do anything)</td><td>PO number</td></tr>
              <tr><td><code>J2</code></td><td><strong>Only delivery</strong> — blocks delivery creation</td><td>Incoterms</td></tr>
              <tr><td><code>J3</code></td><td><strong>Only billing</strong> — blocks invoice (billing document) creation</td><td>Payment terms</td></tr>
            </tbody>
          </table>
          <p>
            Then go back to <strong>Define Incompleteness Procedures</strong> →
            Sales Header → Procedures → <code>J1</code> → Fields → change mode →
            assign status group <code>J1</code> to the PO number,
            <code>J2</code> to incoterms and <code>J3</code> to payment terms →
            Save.
          </p>
          <div className="callout indigo">
            💡 <strong>Logic:</strong> "General" means check all. If the PO
            number is missing → block overall. If incoterms is missing → block
            delivery. If payment terms is missing → block billing. The status
            group is how you control <strong>which document you want to
              block</strong>.
          </div>
        </div>

        {/* <!-- Incompletion testing --> */}
        <div className="card green">
          <h2><span className="badge">15</span> Testing the Incompletion Procedure</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Test</th>
                <th>What is done</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Test 1 — incoterms missing</td><td>Create an order (<code>JJOR</code>), leave <strong>incoterms</strong> blank → Save</td><td>The system shows <strong>"document is incomplete"</strong> and the incompletion log before saving. To save anyway, <strong>uncheck "incomplete messages in your document"</strong>. Order saved; status shows <strong>incomplete — header data, delivery</strong> (only delivery is checked for <code>J2</code>). <strong>Delivery cannot be created</strong> — "order is incomplete".</td></tr>
              <tr><td>Test 2 — payment terms missing</td><td>Create another order, remove <strong>payment terms</strong> → Save → change mode → check the status</td><td>Status shows <strong>only billing incomplete</strong>. <strong>Delivery is allowed</strong>; PGI can be posted; <strong>invoice is not allowed</strong>.</td></tr>
              <tr><td>Test 3 — invoice for Test 2 order</td><td>Post PGI (plant <code>K100</code>, period opened with <span className="tcode">MMPV</span>) → try to create the invoice</td><td>Message <strong>"not processed"</strong>; the billing log says the <strong>sales order is incomplete, so billing cannot be carried out</strong>.</td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Result:</strong> the status group decides which
            subsequent document is blocked — <code>J2</code> stops the delivery,
            <code>J3</code> stops the invoice, <code>J1</code> blocks overall.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the end of the audio is rough ("MMPV,
            J100 / 2 PGA", "D10 log"); read here as opening the posting period
            for plant <code>K100</code>, posting goods issue and checking the
            billing log for the "incomplete" message. The test details are kept
            as heard. The status-group names are heard as "Jaywan / J2L / J3L"
            and written <code>J1</code>, <code>J2</code>, <code>J3</code>
            (header, delivery, billing).
          </p>
          <p>
            <strong>Next class:</strong> status profile and product proposal
            (as announced by the instructor).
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
              <tr><td>What is listing?</td><td>Allowing only some materials to customers for sales; any other material is not accepted in the order ("Material is not listed and therefore not allowed")</td></tr>
              <tr><td>What is exclusion?</td><td>Restricting some materials to customers for sales; all other materials remain allowed by default</td></tr>
              <tr><td>When do you use listing and when exclusion?</td><td>Listing when out of 100 materials the customer may buy only a few (e.g. 5); exclusion when only a few (e.g. 2) sensitive materials must be blocked for the customer</td></tr>
              <tr><td>Which technique do listing / exclusion and cross-selling use?</td><td>The condition technique — table → access sequence → condition type → procedure</td></tr>
              <tr><td>Which fields does the listing / exclusion condition table use?</td><td>Sales organization, customer and material (table 502 in the demo)</td></tr>
              <tr><td>Standard access sequence, condition type and procedure for listing and exclusion?</td><td>Access sequence A001 / A002 (listing) and B001 / B002 (exclusion); condition type A001 (listing) and B001 (exclusion); procedure A401 and B401 as heard in the demo</td></tr>
              <tr><td>Where do you activate listing / exclusion?</td><td>Activate Listing / Exclusion by Sales Document Type — assign the listing and exclusion procedures to the order type</td></tr>
              <tr><td>Which T-code maintains listing / exclusion records?</td><td>VB01</td></tr>
              <tr><td>What does Optimize Accesses do?</td><td>It replaces the missing "Exclusive" checkbox: with multiple tables in the access sequence you list the most specific access first</td></tr>
              <tr><td>What is cross-selling?</td><td>Selling additional products along with the main product (e.g. material Y along with material X)</td></tr>
              <tr><td>What are the configuration steps for cross-selling?</td><td>Condition table (sales organization + material) → access sequence → condition type → procedure → document procedure assigned to the sales document type → cross-selling profile → assign the profile (sales area + customer procedure + document procedure) → VB41 records → customer procedure in the customer master</td></tr>
              <tr><td>Which T-code maintains cross-selling records?</td><td>VB41 — main material and additional material</td></tr>
              <tr><td>The additional item does not come in the order — what to check?</td><td>The customer master (cross-selling customer procedure), the quantity entered before Copy, and the item category determination (item category group NORM with the higher-level item category and its default)</td></tr>
              <tr><td>What is an incompletion procedure?</td><td>A procedure with a list of mandatory fields to be entered while creating a sales document; if one is missing the document cannot be saved or is saved as incomplete and cannot be processed further</td></tr>
              <tr><td>How do you find the table and field name for an incompletion field?</td><td>Go to the field in the document and press F1 → Technical Information</td></tr>
              <tr><td>What is the use of a status group in incompletion?</td><td>It decides which document is blocked when the field is missing — all (overall), only delivery, or only billing</td></tr>
              <tr><td>How is the incompletion procedure assigned?</td><td>To sales document types (header), and to item categories / schedule line categories for item and schedule line procedures</td></tr>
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
              <tr><td><span className="tcode">SPRO</span></td><td>All configuration: Basic Functions → Listing / Exclusion, Cross-Selling, Log of Incomplete Items</td></tr>
              <tr><td><span className="tcode">VB01</span></td><td>Create listing (<code>J001</code>) and exclusion (<code>J002</code>) condition records</td></tr>
              <tr><td><span className="tcode">VB41</span></td><td>Create cross-selling condition records (main material → additional material)</td></tr>
              <tr><td><span className="tcode">XD02</span></td><td>Customer master change — sales area data, cross-selling customer procedure <code>B</code> (standard code, not spoken in the audio)</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the sales order to test listing, exclusion, cross-selling and incompletion (standard code; the audio only says "create order")</td></tr>
              <tr><td><span className="tcode">VL01N</span> / <span className="tcode">VF01</span></td><td>Create delivery / invoice in the incompletion tests (standard codes, not spoken)</td></tr>
              <tr><td><span className="tcode">MMPV</span></td><td>Open the posting period before goods issue (as heard in the test)</td></tr>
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
              <tr><td>Listing / exclusion path</td><td>SPRO → Sales and Distribution → Basic Functions → Listing / Exclusion</td></tr>
              <tr><td>Condition table</td><td>Sales organization + customer + material; table <code>502</code> (name as heard "Pie zero two", likely <code>A502</code>)</td></tr>
              <tr><td>Access sequences</td><td>Standard <code>A001</code> / <code>A002</code> (listing), <code>B001</code> / <code>B002</code> (exclusion); ours <code>J001</code> (listing) and <code>J002</code> (exclusion) — sequence <code>10</code>, table <code>502</code></td></tr>
              <tr><td>Condition types</td><td>Standard <code>A001</code> (listing), <code>B001</code> (exclusion); ours <code>J001</code> / <code>J002</code> with the respective access sequence</td></tr>
              <tr><td>Procedures</td><td>Standard <code>A401</code> / <code>B401</code> (as heard); ours <code>J401</code> (step <code>10</code>, <code>J001</code>) and <code>J402</code> (step <code>10</code>, <code>J002</code>)</td></tr>
              <tr><td>Activation</td><td>Order type <code>JJOR</code> → listing procedure <code>J401</code>, exclusion procedure <code>J402</code></td></tr>
              <tr><td>Optimize accesses</td><td><code>J001</code>, access <code>10</code> (one table); with many tables the most specific access first</td></tr>
              <tr><td>Listing demo</td><td>Customer <code>100669</code>, one material allowed; any other → "Material is not listed and therefore not allowed"</td></tr>
              <tr><td>Exclusion demo</td><td>Customer <code>100667</code>; materials <code>JX</code>, <code>JY</code>, <code>JZ</code> excluded; other materials allowed</td></tr>
              <tr><td>Cross-selling table / sequence / type / procedure</td><td>Table <code>508</code> (sales org + material); access sequence <code>J001</code> (standard heard as <code>C001</code>); condition type <code>J001</code> (standard <code>CS01</code>); procedure <code>J401</code> (standard heard as <code>CS0001</code>) — step <code>10</code>, type <code>J001</code></td></tr>
              <tr><td>Cross-selling procedures and profile</td><td>Customer procedure <code>B</code> and document procedure <code>B</code> (<code>A</code> / <code>B</code> exist, <code>B</code> = cross-selling); <code>JJOR</code> document procedure <code>B</code>; profile <code>J401</code> with cross-selling procedure <code>J401</code>; assigned to sales area + <code>B</code> + <code>B</code></td></tr>
              <tr><td>Cross-selling record / customer / test</td><td><span className="tcode">VB41</span> <code>JX</code> → <code>JY</code>; customer <code>100053</code> with customer procedure <code>B</code>; order <code>JX</code> qty <code>100</code>, additional <code>JY</code> qty <code>20</code> → Copy</td></tr>
              <tr><td>Incompletion procedure</td><td>Header group A (sales header); procedure <code>J1</code> with fields PO number (<code>VBKD-BSTKD</code>), incoterms (<code>VBKD-INCO1</code>), payment terms (<code>VBKD-ZTERM</code>)</td></tr>
              <tr><td>Status groups</td><td><code>J1</code> overall (PO number); <code>J2</code> only delivery (incoterms); <code>J3</code> only billing (payment terms)</td></tr>
              <tr><td>Assignments</td><td>Procedure <code>J1</code> to order type <code>JJOR</code>; standard incompletion procedures removed from item category and schedule line category <code>JP</code> for practice only</td></tr>
              <tr><td>Test results</td><td>Incoterms missing → delivery blocked; payment terms missing → delivery and PGI allowed, invoice blocked ("sales order is incomplete, so billing cannot be carried out")</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            <strong>Listing</strong> allows only some materials to a customer,
            while <strong>exclusion</strong> restricts some materials to a
            customer and allows everything else; both use the condition
            technique. The configuration (SPRO → Sales and Distribution → Basic
            Functions → Listing / Exclusion) starts with the condition table for
            sales organization, customer and material (table <code>502</code>),
            then access sequences <code>J001</code> (listing) and
            <code>J002</code> (exclusion) against the standards
            <code>A001</code> / <code>A002</code> and <code>B001</code> /
            <code>B002</code>, condition types <code>J001</code> and
            <code>J002</code>, and procedures <code>J401</code> and
            <code>J402</code> (step 10 pointing to the condition type). The
            procedures are activated for order type <code>JJOR</code>, and
            Optimize Accesses decides the most-specific-first order when several
            tables exist. Condition records are created with
            <span className="tcode">VB01</span>: for listing only the listed
            material is accepted (otherwise "Material is not listed and
            therefore not allowed"), for exclusion the excluded materials
            <code>JX</code>, <code>JY</code>, <code>JZ</code> are rejected and
            other materials are allowed. <strong>Cross-selling</strong> sells an
            additional product along with the main product: table
            <code>508</code> (sales organization + material), access sequence,
            condition type and procedure <code>J001</code> / <code>J401</code>,
            customer and document procedure <code>B</code> (assigned to
            <code>JJOR</code> and to the customer master), the cross-selling
            profile <code>J401</code> assigned to sales area + procedures,
            records in <span className="tcode">VB41</span>, and a test order where
            the additional material must be given a quantity and copied; the
            item category determination must be checked if the second item does
            not come. The <strong>incompletion procedure</strong> is a list of
            mandatory fields (PO number, incoterms, payment terms from table
            <code>VBKD</code>, found through F1 → Technical Information) defined
            in procedure <code>J1</code> for the sales header, assigned to the
            sales document type, with status groups <code>J1</code> (overall),
            <code>J2</code> (delivery) and <code>J3</code> (billing)
            controlling which follow-on document is blocked; the tests showed
            incomplete documents being blocked for delivery or billing as
            configured.
          </p>
        </div>

        {/* <!-- Best Practice --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways</h2>
          <ul>
            <li><strong>Listing = allow only these materials; exclusion = block only these materials</strong> — clients mostly use exclusion</li>
            <li><strong>Records are created in VB01</strong> (listing / exclusion) and <strong>VB41</strong> (cross-selling), not VK11</li>
            <li><strong>Assign the procedures to the sales document type</strong> or listing / exclusion is never checked</li>
            <li><strong>Cross-selling needs three things to line up:</strong> document procedure <code>B</code> in the order type, customer procedure <code>B</code> in the customer master, and the profile assigned to that combination — then enter a quantity before Copy</li>
            <li><strong>Incompletion status groups decide what is blocked</strong> — overall, delivery or billing; use F1 → Technical Information to get table, field and screen</li>
            <li><strong>Removing standard incompletion procedures was for practice only</strong></li>
          </ul>
        </div>
      </div>
      <p className="footer-note">
        Listing / Exclusion, Cross-Selling &amp; Incompletion Notes 🎓
      </p>
    </div>
  );
};

export default Extraclass2;
