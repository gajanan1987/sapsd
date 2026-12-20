const Hana5 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-cyan">
        <h1>🧪 Lecture HANA 5 — Data Collection Recap &amp; Building Practice Data</h1>
        <p>
          SAP SD on S/4HANA | The four data-collection steps once more, then
          creating your own practice data in the ECC system: enterprise
          structure, customer and BP number ranges, account group, customers,
          material, CMIR and pricing
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture HANA 4 introduced the data to collect from the existing
            ECC system before a migration (brownfield) project. Today repeats
            that collection on the live practice system, adds a
            <strong>system status check</strong>, and then explains how to
            <strong>build your own practice data</strong> — because the
            practice server starts empty.
          </div>
          <div className="callout red">
            ⚠️ <strong>Practice vs. real project:</strong> in a real project
            the data already exists — you only <strong>collect</strong> the
            information and then start the BP configurations. Creating
            enterprise structure, number ranges, account groups and customers
            is <strong>only for practice</strong>, so everyone has their own
            data to migrate.
          </div>
        </div>

        {/* <!-- Section 1: System status --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Checking the System — Release and Database</h2>
          <p>
            Before collecting data, confirm what system you are on:
            <strong>System → Status</strong>, then click the magnifier next to
            the product version.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>Practice System Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Installed product</td><td>SAP ERP 6.0 (ECC)</td></tr>
              <tr><td>Enhancement package</td><td>EHP 8</td></tr>
              <tr><td>Database</td><td>Sybase — a <strong>third-party database</strong> (not HANA)</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 This confirms the source is ECC 6.0 EHP 8 on a third-party
            database — the starting point that the migration converts to
            S/4HANA on the HANA database.
          </p>
        </div>

        {/* <!-- Section 2: The four collection steps --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> The Four Information Items to Collect — Recap</h2>
          <div className="callout orange">
            💡 Whenever you start a migration project, collect these four
            items from the existing system first. They are filled in the Excel
            template: <strong>yellow</strong> fields are collected
            <em>before the project starts</em>; <strong>green</strong> fields
            are updated <em>during the configurations</em>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Information</th>
                <th>How</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Total number of customers</td><td><span className="tcode">SE16N</span> → table <code>KNA1</code> → Number of Entries</td></tr>
              <tr><td>2</td><td>Account groups in use and their customers</td><td><span className="tcode">SE16H</span> → <code>KNA1</code> → on the Account Group field check <strong>Group</strong> → execute → select all → copy to Excel</td></tr>
              <tr><td>3</td><td>Account groups and their number ranges</td><td><span className="tcode">SE16H</span> → <code>T077D</code> → pass the in-use account groups → Edit → Selection Functions → Deselect All → select only Account Group and Number Range → execute</td></tr>
              <tr><td>4</td><td>Number range From, To and External</td><td><span className="tcode">SE16H</span> → <code>NRIV</code> → Object <code>DEBITOR</code> → pass the number ranges → select Number Range, From Number, To Number, External → execute</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            📊 <strong>Matching the data:</strong> paste the NRIV result on a
            separate area and match it to the account groups — with VLOOKUP,
            or manually when there are only a few. In real projects with 10–20
            number ranges you may see <strong>duplicate rows</strong> in the
            result, so check both sides and enter the From, To and External
            values for each account group carefully. External blank means
            <strong>Internal</strong>; an X means External.
          </div>
          <div className="callout gold">
            🔍 <strong>Finding a table name:</strong> to see which table backs
            a customizing screen (e.g., account groups), place the cursor in
            the field, press <strong>F1 → Technical Information</strong> — the
            table shown is <code>T077D</code>, a <strong>standard</strong>
            table (not user-defined) holding account group and number range
            information.
          </div>
        </div>

        {/* <!-- Section 3: Practice checklist --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Building Your Own Practice Data — The Checklist</h2>
          <p>
            The practice system is empty, so each student creates a simple data
            set of their own, in this order:
          </p>
          <div className="stepper">
            <div className="step"><strong>Enterprise structure</strong> (definition and assignment)</div>
            <div className="step"><strong>Customer and BP number ranges</strong> (XDN1, BUCF)</div>
            <div className="step"><strong>Account group</strong> and partner determination</div>
            <div className="step"><strong>Customers</strong>, extended to all divisions</div>
            <div className="step"><strong>Material</strong> and <strong>CMIR</strong></div>
            <div className="step"><strong>Pricing procedure</strong> and condition records</div>
            <div className="step"><strong>Credit management</strong>, stock posting and enquiry-to-invoice documents — continued next class</div>
          </div>
          <div className="callout green">
            ✅ <strong>Why build all this?</strong> After BP configuration and
            migrating customers to BP, the system is handed over for
            <strong>technical migration</strong>. The same data then arrives in
            the S/4HANA system, where you can cross-check <strong>master
              data</strong> (customers, materials, CMIR, condition records),
            <strong>transaction data</strong> and <strong>configuration
              data</strong>. The more data you create now, the more you can
            verify later.
          </div>
          <div className="callout red">
            📝 <strong>Keep an Excel record of everything</strong> — number
            ranges, account group, customer numbers, BP number range, orders.
            Later in the course, even a week on, you will not remember them
            otherwise, and you need them to compare after migration.
          </div>
        </div>

        {/* <!-- Section 4: Enterprise structure --> */}
        <div className="card indigo">
          <h2><span className="badge">4</span> Practice Step 1 — A Simple Enterprise Structure</h2>
          <p>
            One simple structure is enough (this batch uses the letter
            <code>Y</code>; use your own codes, since the codes must be
            unique on the shared server). Sales office and sales group are
            <strong>not required</strong>.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Unit</th>
                <th>Code(s)</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Company Code</td><td>Y100</td><td>Alchem Labs; define via SPRO → Edit, Copy, Delete, Check Company Code → Edit Company Code Data (address, language, currency); the first save generates a request number</td></tr>
              <tr><td>Sales Organization</td><td>Y100</td><td>One is enough</td></tr>
              <tr><td>Distribution Channel</td><td>Y1</td><td>One is enough</td></tr>
              <tr><td>Division</td><td>Y1, Y2</td><td><strong>Two divisions</strong> — so customers can be extended to both, and after migrating to BP you can check the BP was created for both divisions</td></tr>
              <tr><td>Plant</td><td>Y100 (Mumbai), Y200 (Vapi)</td><td>Factory calendar 01, with address</td></tr>
              <tr><td>Storage Location</td><td>Y100, Y200</td><td>One per plant</td></tr>
              <tr><td>Shipping Point</td><td>Y100 (Mumbai), Y200 (Vapi)</td><td>Factory calendar 01, Determine Load Time C, Determine Pick/Pack Time C, with address</td></tr>
            </tbody>
          </table>
          <h3>Assignments</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Assignment</th>
                <th>Entries</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Sales Organization → Company Code</td><td>Y100 → Y100</td></tr>
              <tr><td>Distribution Channel → Sales Organization</td><td>Y100 / Y1</td></tr>
              <tr><td>Division → Sales Organization</td><td>Y100 with each division (Y1, Y2)</td></tr>
              <tr><td>Set Up Sales Area</td><td>Y100 / Y1 / Y1 and Y100 / Y1 / Y2</td></tr>
              <tr><td>Plant → Company Code</td><td>Y100 → Y100, Y200 → Y100</td></tr>
              <tr><td>Sales Org / Distribution Channel → Plant</td><td>Y100 / Y1 → Y100 and Y100 / Y1 → Y200</td></tr>
              <tr><td>Shipping Point → Plant</td><td>Select the plant, click Assign, pick its shipping point (Y100 → Y100, Y200 → Y200)</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 These are the same steps learnt in the SD course (Lectures 9–11),
            applied to a deliberately small structure.
          </p>
        </div>

        {/* <!-- Section 5: Number ranges --> */}
        <div className="card green">
          <h2><span className="badge">5</span> Practice Step 2 — Customer and BP Number Ranges</h2>
          <div className="callout green">
            💡 Create the <strong>customer number range</strong> in
            <span className="tcode">XDN1</span> and the <strong>BP number
              range</strong> in <span className="tcode">BUCF</span> so that both use
            the <strong>same number series</strong>.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">XDN1</span> → Change Intervals → menu <strong>Interval → Free Intervals</strong> to see what is available (ranges <code>Y1</code> and <code>Z1</code> are already in use).</div>
            <div className="step">Open <span className="tcode">BUCF</span> → Change Intervals → Free Intervals and <strong>cross-check</strong> whether the same series is free for BP.</div>
            <div className="step">If the two systems' free series differ (e.g., one shows from 300200 and the other from 300300), take the <strong>higher</strong> starting number, because the lower one is already used on the other side.</div>
            <div className="step">Customer range: <code>Y3</code>, From <code>300300</code>, To <code>300399</code> (a gap of <strong>99</strong>), External <strong>blank</strong> (internal) → Insert → Save.</div>
            <div className="step">BP range in <span className="tcode">BUCF</span>: <code>Y3</code>, 300300–300399, External <strong>checked</strong> → Save. Creating the BP range now simply <strong>reserves</strong> the numbers so nobody else uses them before your BP configuration.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Case</th>
                <th>BP Number Range External Checkbox</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Customer number and BP number must be <strong>the same</strong> (what ~99% of clients want)</td><td>✅ <strong>Checked</strong> (External) — the customer number is carried over as the BP number</td></tr>
              <tr><td>Customer number and BP number are <strong>different</strong> (rare client requirement)</td><td>❌ Unchecked (Internal) — no need to match series</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            🌐 <strong>Real projects have no such matching problem:</strong>
            in a real project the BP number ranges are completely blank, so
            whatever customer numbers exist are available. The cross-checking
            is needed only on this shared practice system.
          </div>
        </div>

        {/* <!-- Section 6: Account group --> */}
        <div className="card gold">
          <h2><span className="badge">6</span> Practice Step 3 — Account Group and Partner Determination</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">OVT0</span> → copy standard <code>0001</code> (Sold-to Party) to <code>Y003</code>, description "Sold-to Party", number range <code>Y3</code> → Enter → Save.</div>
            <div className="step"><span className="tcode">VOPAN</span> → Customer Master → Change → <strong>Account Group Function Assignment</strong>: map each of the four partner functions <code>SP</code>, <code>SH</code>, <code>PY</code>, <code>BP</code> to account group <code>Y003</code> → Save.</div>
          </div>
          <p className="note-text">
            📌 This is a <strong>simplified practice setup</strong>: one
            account group is used to create all customers, so only the
            account-group function assignment is shown here. Only a customer
            account group is needed — contact-person account groups are not
            required.
          </p>
        </div>

        {/* <!-- Section 7: Customers --> */}
        <div className="card red">
          <h2><span className="badge">7</span> Practice Step 4 — Create Customers and Extend Them to All Divisions</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">XD01</span> → account group <code>Y003</code>, company code <code>Y100</code>, sales area <code>Y100 / Y1 / Y1</code>.</div>
            <div className="step">Company Code Data: <strong>Reconciliation Account 140000</strong>. Sales Area Data: Shipping Condition <code>01</code>, Plant <code>Y100</code>; Billing: Terms of Payment <code>0001</code>, Account Assignment Group <code>01</code>, Tax Classification <code>01</code>. Region <code>36</code> can be left blank if it is not defined (you know how to create a region).</div>
            <div className="step">Save — the customer gets a number from the range (the first is <code>300300</code>).</div>
            <div className="step">Extend the same customer to the <strong>other division</strong>: sales area <code>Y100 / Y1 / Y2</code> → Save.</div>
            <div className="step">Repeat for several customers (<code>300300</code> to <code>300304</code> in class — five customers; create 5 to 10 more after class). The 99-number range allows up to ~50+; the count depends on you.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Every customer must be extended to every division</strong>
            (here Y1 and Y2) — in a real project, extend to all the divisions
            the customer actually uses, so the later check of BP migration
            covers them all.
          </div>
          <h3>First-Time Error — Reconciliation Account / Company Code Not Maintained</h3>
          <div className="callout gold">
            ⚠️ Because company code <code>Y100</code> is brand new, customer
            creation (and later posting) expects its global FI parameters. The
            class fixed it as follows:
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>T-Code</th>
                <th>What Was Maintained</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">OBY6</span></td><td>Select company code Y100 → Details → Fiscal Year Variant <code>V3</code> (April–March), Field Status Variant <code>0001</code>, Posting Period Variant <code>0001</code> → Save</td></tr>
              <tr><td><span className="tcode">OBY2</span></td><td>Enter company code Y100 and "copy from" standard company code <code>0001</code>; <strong>uncheck Test Run</strong> → execute → confirm the "production run" message</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The audio for these two T-codes is unclear — verify OBY2 and the
            exact variant values in your own system before relying on them.
          </p>
        </div>

        {/* <!-- Section 8: Material --> */}
        <div className="card teal">
          <h2><span className="badge">8</span> Practice Step 5 — Create a Material</h2>
          <p>
            <span className="tcode">MM01</span> — create one material (more if you
            like; the class used a vaccine product with code <code>9999</code>)
            for plant <code>Y100</code> and sales area Y100 / Y1.
          </p>
          <h3>First-Time Errors and Fixes</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Error / Gap</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><em>"Company code Y100 does not exist or has not been fully maintained"</em></td>
                <td><span className="tcode">OMSY</span> → company code Y100 → maintain the current <strong>year (2026) and period (6)</strong> → Save → create the material again</td>
              </tr>
              <tr>
                <td>No values on F4 for <strong>MRP Controller</strong></td>
                <td>Press F4 → "Do you want to edit entries?" Yes → <em>Continue without specifying project</em> → choose <strong>Define MRP Controllers</strong> → copy the standard <code>001</code> entry for plant <code>Y100</code> and again for <code>Y200</code> (two plants) → Save</td>
              </tr>
              <tr>
                <td>No values on F4 for <strong>Schedule Margin Key</strong></td>
                <td>Same route → <strong>Define Schedule Margin Key</strong> → copy the standard <code>001</code> entry for both plants <code>Y100</code> and <code>Y200</code> → Save</td>
              </tr>
            </tbody>
          </table>
          <h3>Key Field Values Used</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>View</th>
                <th>Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Sales: Sales Org 2</td><td>Account Assignment Group</td><td>01</td></tr>
              <tr><td>Sales: Sales Org 2 / General Plant</td><td>Availability Check</td><td>02</td></tr>
              <tr><td>MRP 3</td><td>Replenishment Lead Time</td><td>15 days</td></tr>
              <tr><td>Accounting 1</td><td>Valuation Class</td><td>7920</td></tr>
              <tr><td>Accounting 1</td><td>Standard Price</td><td>1,000</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 9: CMIR --> */}
        <div className="card orange">
          <h2><span className="badge">9</span> Practice Step 6 — Customer Material Info Record (CMIR)</h2>
          <div className="callout orange">
            💡 <strong>CMIR</strong> = <strong>Customer Material Info
              Record</strong>, T-code <span className="tcode">VD51</span>. Some
            customers place orders using <strong>their own material
              codes</strong>; the CMIR stores which customer material code
            corresponds to your company's material code.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">VD51</span> → customer + sales area → your material → <strong>customer material number</strong> (any value, e.g., a customer's own code) → Save.</div>
            <div className="step">Maintain a CMIR for <strong>all five customers</strong> (with a single material, this is one record per customer).</div>
          </div>
          <p className="note-text">
            📌 Record the order numbers of any orders you create as well, so
            you can refer to all of your data after it is migrated to S/4HANA.
          </p>
        </div>

        {/* <!-- Section 10: Pricing --> */}
        <div className="card pink">
          <h2><span className="badge">10</span> Practice Step 7 — Pricing Procedure and Condition Records</h2>
          <div className="stepper">
            <div className="step">Create a <strong>new pricing procedure</strong> in your own series: add a step for condition type <code>PR00</code> (standard), requirement <code>2</code>, account key <code>ERL</code> → Save.</div>
            <div className="step">Assign it for sales organization <code>Y100</code>, distribution channel <code>Y1</code> and each division (<code>Y1</code>, <code>Y2</code>), with document pricing procedure <code>A</code> and customer pricing procedure <code>1</code>.</div>
            <div className="step"><span className="tcode">VK11</span> — maintain condition records for <code>PR00</code> <strong>customer-wise</strong> (customer / material combination) so each customer has a different price (e.g., 3,000, 3,100, 3,200 across the customers).</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>What went wrong in class:</strong> the trainer also tried
            creating his own condition table, access sequence and condition
            type (a copy of <code>PR00</code>), and saving the condition
            records failed with a <strong>database-related error</strong> that
            was to be raised with the server team. The standard objects work
            without problems — <strong>use the standard condition type, access
              sequence and tables</strong> for practice.
          </div>
          <p className="note-text">
            📌 The audio for the exact pricing-procedure code is unclear —
            use your own code and note it in Excel.
          </p>
        </div>

        {/* <!-- Section 11: Server clarification --> */}
        <div className="card indigo">
          <h2><span className="badge">💬</span> Class Q&amp;A — Which Server, and What Happens in Real Time?</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Which ECC system should I practice on?</td>
                <td>The <strong>online ECC practice server provided for this batch</strong> (get access from the coordinator). Basis performs the technical migration <strong>only on this server</strong> — not on your own or offline ECC</td>
              </tr>
              <tr>
                <td>When do I start practicing?</td>
                <td>As soon as you receive server access — start with the enterprise structure and the practice data</td>
              </tr>
              <tr>
                <td>How does this work in a real project?</td>
                <td>The ECC system already has its data. You just <strong>collect the four information items</strong> and then start the BP configurations. After BP configuration and migrating customers to BP, the system is handed over for technical migration</td>
              </tr>
              <tr>
                <td>When do the BP configurations start in this course?</td>
                <td>After the practice data is complete (credit management, stock posting and enquiry-to-invoice still to do), they are covered in an upcoming class</td>
              </tr>
              <tr>
                <td>Can the Excel template be shared?</td>
                <td>Yes — it is available in the class group; use it to record and follow along</td>
              </tr>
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
              <tr><td>How do you check the release and database of an SAP system?</td><td>System → Status, then the magnifier beside the product version — it shows e.g. SAP ERP 6.0 EHP 8 and the database (Sybase, a third-party database in the practice ECC system)</td></tr>
              <tr><td>Which information is collected from ECC before BP configuration?</td><td>Total customers; account groups in use with their customers; account groups with number ranges; number range From, To and External</td></tr>
              <tr><td>Which tables and T-codes are used?</td><td>KNA1 via SE16N / SE16H, T077D via SE16H, and NRIV (object DEBITOR) via SE16H</td></tr>
              <tr><td>What do the yellow and green fields in the template mean?</td><td>Yellow: collected before the project starts; green: updated during the configurations</td></tr>
              <tr><td>How do you find the table behind an account group screen?</td><td>F1 on the field → Technical Information — it is T077D, a standard table</td></tr>
              <tr><td>Why must the customer and BP number ranges match?</td><td>About 99% of clients want the customer number and BP number to be the same; the BP number range is then set to External so the customer number carries over</td></tr>
              <tr><td>When is the BP number range left Internal?</td><td>If the client wants a different BP number from the customer number</td></tr>
              <tr><td>What T-code defines BP number ranges?</td><td>BUCF</td></tr>
              <tr><td>If the customer and BP free intervals differ, which number do you use?</td><td>The higher starting number, because the lower one is already used on the other side</td></tr>
              <tr><td>Why create the BP number range early in practice?</td><td>To reserve the numbers so another student does not use them before your BP configuration</td></tr>
              <tr><td>Why extend every customer to all divisions?</td><td>So that after migration you can check that the BP was migrated for each division</td></tr>
              <tr><td>What does the error "Company code … does not exist or has not been fully maintained" during material creation mean and how is it fixed?</td><td>The new company code has no fiscal year/period for material posting — fix with OMSY by maintaining year and period for the company code</td></tr>
              <tr><td>What is a CMIR and its T-code?</td><td>Customer Material Info Record (VD51) — it maps a customer's own material code to your material, for customers who order with their own codes</td></tr>
              <tr><td>Why create master and transaction data in the practice system?</td><td>After technical migration to S/4HANA you can verify customers, materials, CMIR, condition records, transaction data and configuration data</td></tr>
              <tr><td>What is the difference between practice and a real project?</td><td>In a real project the data exists and you only collect information before starting BP configurations; in practice you create your own data first</td></tr>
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
              <tr><td><span className="tcode">SE16N</span> / <span className="tcode">SE16H</span></td><td>Table display and grouped display — collect customer counts, account groups (T077D) and number ranges (NRIV)</td></tr>
              <tr><td><span className="tcode">XDN1</span></td><td>Customer number ranges (Change Intervals, Free Intervals)</td></tr>
              <tr><td><span className="tcode">BUCF</span></td><td>Business Partner number ranges</td></tr>
              <tr><td><span className="tcode">OVT0</span></td><td>Define customer account groups</td></tr>
              <tr><td><span className="tcode">VOPAN</span></td><td>Partner determination — account group function assignment</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>Create customers and extend them to other divisions</td></tr>
              <tr><td><span className="tcode">OBY6</span> / <span className="tcode">OBY2</span></td><td>New company code parameters (fiscal year, field status and posting period variants; copy from 0001) — spelling as heard</td></tr>
              <tr><td><span className="tcode">OMSY</span></td><td>Maintain year and period for a company code for material posting</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>Create the practice material</td></tr>
              <tr><td><span className="tcode">VD51</span></td><td>Customer Material Info Record</td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Condition records (PR00, customer-wise prices)</td></tr>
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
              <tr><td>Source system</td><td>SAP ERP 6.0 EHP 8, Sybase (third-party) database</td></tr>
              <tr><td>Template colours</td><td>Yellow = before the project; green = during configurations</td></tr>
              <tr><td>Practice enterprise structure</td><td>Company code Y100; sales org Y100; distribution channel Y1; divisions Y1, Y2; plants Y100, Y200; storage locations Y100, Y200; shipping points Y100, Y200</td></tr>
              <tr><td>Customer number range</td><td>Y3, 300300–300399, External blank (internal), gap of 99</td></tr>
              <tr><td>BP number range</td><td>Y3, 300300–300399, External checked (customer and BP numbers the same)</td></tr>
              <tr><td>Account group</td><td>Y003 (copy of 0001), number range Y3</td></tr>
              <tr><td>Customers created</td><td>300300 to 300304 (five), each extended to division Y2</td></tr>
              <tr><td>Customer defaults used</td><td>Reconciliation account 140000, shipping condition 01, terms of payment 0001, account assignment group 01, tax classification 01</td></tr>
              <tr><td>Company code parameters</td><td>Fiscal year variant V3, field status variant 0001, posting period variant 0001; OMSY year 2026, period 6</td></tr>
              <tr><td>Material defaults</td><td>Valuation class 7920, standard price 1,000, RLT 15 days, availability check 02</td></tr>
              <tr><td>Pricing</td><td>Standard PR00, customer-wise condition records (e.g., 3,000, 3,100, 3,200)</td></tr>
              <tr><td>Still to do</td><td>Credit management configuration, stock posting, enquiry-to-invoice documents</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture restated the four information items to collect from
            the existing ECC system (total customers, account groups in use
            with their customers, account groups with number ranges, and the
            number range From/To/External values), with a first look at the
            <strong>system status</strong> (SAP ERP 6.0 EHP 8 on a Sybase
            third-party database), the yellow-versus-green template rule, and
            how to find a table name with F1. It then explained why — and how
            — each student builds <strong>practice data</strong> on the empty
            practice server: a small enterprise structure, matching customer
            and BP number ranges (same numbers, BP range External), a
            customer account group copied from 0001 and mapped for the four
            partner functions, five customers extended to both divisions,
            fixes for new-company-code errors (OBY6, OBY2, OMSY), a material
            with MRP controller and schedule margin key entries, CMIR via
            VD51, and a pricing procedure with customer-wise PR00 records.
            The point of all this data is to verify it after technical
            migration in S/4HANA; in a real project none of it is created —
            you only collect the information and start the BP configurations.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Collect first, configure later</strong> — four information items, yellow before the project, green during configurations</li>
            <li><strong>Practice data is for practice only</strong>; real projects already have the data</li>
            <li><strong>Customer number = BP number</strong> for ~99% of clients — match the series and set the BP range to External</li>
            <li>Use a <strong>gap of 99</strong> and the <strong>higher</strong> starting number when series differ</li>
            <li><strong>Extend customers to every division</strong> so the BP migration can be verified for each</li>
            <li><strong>Keep everything in Excel</strong> — you will need the codes and numbers after migration</li>
            <li>Use the <strong>provided online ECC server</strong> — Basis migrates only that server</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> finish the practice data (credit management, stock posting, enquiry-to-invoice), then begin the actual BP configurations.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 5 Notes — Data Collection Recap &amp; Building Practice Data 🎓
      </p>
    </div>
  );
};

export default Hana5;
