const Hana7 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-pink">
        <h1>
          🖨️ Lecture HANA 7 — Output Determination &amp; Rebate Management
          Introduction
        </h1>
        <p>
          SAP SD on S/4HANA | Configuring Output Determination end-to-end
          for Sales, Delivery and Billing documents (condition tables,
          access sequences, output types, procedures and condition
          records), then the concept, prerequisites and three rebate types
          behind S/4HANA's settlement management
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Last class completed the Credit Management practice data —
            Enquiry, Quotation, Sales Order, Delivery and Invoice were
            created and tested end-to-end. Today repeats that cycle once
            more quickly (hitting one more posting-period fix along the
            way), then moves into two new, equally important practice
            topics: <strong>Output Determination</strong> (for Sales,
            Delivery, and Billing documents) and an introduction to
            <strong>Rebate Management</strong>.
          </div>
        </div>

        {/* <!-- Section 1: One more O2C cycle + MMPV --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> One More Practice Cycle — Enquiry Through Invoice</h2>
          <div className="callout teal">
            💡 Sales Area <strong>Y100 / Y1 / Y1</strong>; mention Customer
            and Material; Enquiry saved, Quotation created with reference
            (price mentioned manually under Conditions, with the Pricing
            Date corrected if needed), then Sales Order with reference.
          </div>
          <div className="callout red">
            ⚠️ <strong>Posting period reminder:</strong> while creating the
            Delivery, the posting period was closed for the current month
            (October in the example). Fix via T-code
            <span className="tcode">MMPV</span> — enter company code, mention
            the posting period/date, and execute to open the period —
            then proceed with Delivery and Invoice as before.
          </div>
        </div>

        {/* <!-- Section 2: Output Determination - Sales Documents --> */}
        <div className="card orange">
          <h2>
            <span className="badge">2</span> Output Determination for Sales
            Documents — Overview
          </h2>
          <div className="callout orange">
            💡 <strong>Output Determination</strong> uses the same
            <strong>condition technique</strong> as pricing: Condition
            Table → Access Sequence → Output Type → Output Determination
            Procedure → assign the procedure to a document type →
            maintain condition records.
          </div>
          <p>
            Path: <strong>SPRO → Sales and Distribution → Basic Functions →
              Output Control → Output Determination → Output Determination
              Using the Condition Technique → Maintain Output Determination
              for Sales Documents</strong>.
          </p>
        </div>

        {/* <!-- Section 3: Sales Output - Condition Table --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Sales Output — Step 1: Condition Table</h2>
          <div className="stepper">
            <div className="step">Go to <strong>Maintain Condition Tables → Maintain Output Condition Table for Sales Documents</strong>. In change mode, go to Condition → Create.</div>
            <div className="step">Create a new condition table with the combination of <strong>Sales Organization</strong> and <strong>Sales Document Type</strong>.</div>
            <div className="step">Generate it ("Do you want to generate?" → Yes), mention Package <strong>Z001</strong> (a Z-package made available by Basis — in real projects a similar Z-package is provided module-wise by the Basis team) → Continue.</div>
            <div className="step">The system generates <strong>Table 505</strong>.</div>
          </div>
        </div>

        {/* <!-- Section 4: Sales Output - Access Sequence --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Sales Output — Step 2: Access Sequence</h2>
          <div className="stepper">
            <div className="step">Go to <strong>Maintain Access Sequence</strong> (standard sequences are listed; create your own) → New Entries → Access Sequence <strong>Y100</strong>, description "Output Access Sequence."</div>
            <div className="step">Double-click <strong>Accesses</strong> → New Entries → Sequence <strong>10</strong>, Table <strong>505</strong>, check <strong>Exclusive</strong>.</div>
            <div className="step">Select the access, double-click <strong>Fields</strong> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 5: Sales Output - Output Type --> */}
        <div className="card green">
          <h2><span className="badge">5</span> Sales Output — Step 3: Output Type</h2>
          <div className="callout green">
            💡 Standard output type for Order Confirmation is
            <strong>BA00</strong>.
          </div>
          <div className="stepper">
            <div className="step">Go to <strong>Maintain Output Types</strong> → change mode → select <strong>BA00</strong> → Copy As.</div>
            <div className="step">Mention your own output type: first attempt <code>YA00</code> was rejected as already existing, so <strong>Y100</strong> was used instead, with Access Sequence <strong>Y100</strong>.</div>
            <div className="step">Go to <strong>Default Values</strong> → mention Dispatch Time, Transmission Medium, and Partner Function (kept same as standard) → Enter → Copy All → Continue.</div>
            <div className="step">Select Y100 → double-click <strong>Processing Routines</strong> — already populated from the copy, so no change is needed → Save.</div>
          </div>
        </div>

        {/* <!-- Section 6: Sales Output - Procedure & Assignment --> */}
        <div className="card gold">
          <h2><span className="badge">6</span> Sales Output — Steps 4 &amp; 5: Procedure and Assignment</h2>
          <div className="stepper">
            <div className="step"><strong>Maintain Output Determination Procedure</strong> → New Entries → Procedure <strong>YY001</strong> ("Sales Document Output Procedure") → double-click <strong>Control Data</strong> → New Entries: Step <strong>10</strong>, Condition Type <strong>Y100</strong> → Save.</div>
            <div className="step"><strong>Assign Output Determination Procedure</strong> → double-click <strong>Allocate Sales Document Header</strong> → find your Sales Document Type <strong>YYOR</strong> → mention the Output Procedure (<code>YY001</code>) → Save.</div>
          </div>
        </div>

        {/* <!-- Section 7: Sales Output - Condition Records & Test --> */}
        <div className="card indigo">
          <h2><span className="badge">7</span> Sales Output — Step 6: Condition Records &amp; Test</h2>
          <div className="stepper">
            <div className="step">T-code <span className="tcode">VV11</span> (Maintain Output Condition Records for Sales Documents) → mention Output Type <strong>Y100</strong>, key combination Sales Organization + Sales Document Type (<code>Y100 / YYOR</code>).</div>
            <div className="step">Mention Language <strong>EN</strong> → select the line → click <strong>Communication</strong> → mention Output Device <strong>LP01</strong> (the standard device, already predefined as the link between SAP and the printer) → Save.</div>
            <div className="step">Create a Sales Order and check the result: Go to <strong>Extras → Output → Header → Edit</strong> — output type <strong>Y100</strong> appears. Click the print-preview icon to see the sample order-confirmation output. Save the order.</div>
          </div>
        </div>

        {/* <!-- Section 8: Output Determination - Deliveries --> */}
        <div className="card cyan">
          <h2>
            <span className="badge">8</span> Output Determination for Delivery
            Documents
          </h2>
          <p>
            Path: <strong>SPRO → Logistics Execution → Shipping → Basic
              Shipping Functions → Output Control → Output Determination →
              Maintain Output Determination for Outbound Deliveries</strong>.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Condition Table</td><td>Combination of Sales Organization and Delivery Type → generated as <strong>Table 506</strong>, Package Z001</td></tr>
              <tr><td>Access Sequence</td><td><strong>Y100</strong> ("Delivery Output") → Accesses: Sequence 10, Table 506, Exclusive checked → Fields → Save</td></tr>
              <tr><td>Output Type</td><td>Copied from standard <strong>LD00</strong> to <strong>Y100</strong>; Default Values: Dispatch Time mentioned → Save, Continue</td></tr>
              <tr><td>Output Procedure</td><td>New procedure ("Delivery Output Procedure") → Control Data: Step 10, Condition Type Y100</td></tr>
              <tr><td>Assignment</td><td>Assign Output Determination Procedure → double-click <strong>Allocate Deliveries Header</strong> → Delivery Type <strong>YYLF</strong> → mention the procedure and Output Type Y100 → Save</td></tr>
              <tr><td>Condition Records</td><td>T-code <span className="tcode">VV21</span> (Maintain Output Condition Records for Delivery Documents) → Output Type Y100, key combination Sales Organization + Delivery Type (Y100 / YYLF) → Language EN → Communication → Output Device LP01 → Save</td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Test:</strong> Create a Delivery via
            <span className="tcode">VL01N</span>, do PGI, then go to
            <strong>Extras → Delivery Output → Header</strong> (or, in
            change mode, <strong>Outbound Delivery → Issue Delivery
              Output</strong>) — output type Y100 appears; the print-preview
            icon shows the sample SAP standard delivery-note output.
          </div>
        </div>

        {/* <!-- Section 9: Output Determination - Billing --> */}
        <div className="card brown">
          <h2>
            <span className="badge">9</span> Output Determination for Billing
            Documents
          </h2>
          <p>
            Path: <strong>SPRO → Sales and Distribution → Basic Functions →
              Output Control → Output Determination → Output Determination
              Using the Condition Technique → Maintain Output Determination
              for Billing Documents</strong>.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Condition Table</td><td>Combination of Sales Organization and Billing Type → generated as <strong>Table 508</strong>, Package Z001</td></tr>
              <tr><td>Access Sequence</td><td><strong>Y100</strong> ("Billing Output") → Accesses: Sequence 10, Table 508, Exclusive checked → Fields → Save</td></tr>
              <tr><td>Output Type</td><td>Copied from standard <strong>RD00</strong> to <strong>Y100</strong>, Access Sequence Y100; Default Values: Dispatch Time mentioned, Transmission Medium noted as <strong>5 = Email</strong> or <strong>6 = EDI</strong> depending on requirement → Copy All → Continue</td></tr>
              <tr><td>Output Procedure</td><td>New procedure ("Billing Output Procedure") → Control Data: Step 10, Condition Type Y100</td></tr>
              <tr><td>Assignment</td><td>Assign Output Determination Procedure → Billing Type <strong>YYF2</strong> → mention Output Procedure and Output Type Y100 → Save</td></tr>
              <tr><td>Condition Records</td><td>T-code <span className="tcode">VV31</span> (Maintain Output Condition Records for Billing Documents) → Output Type Y100, Sales Organization + Billing Type (Y100 / YYF2) → Communication → Output Device LP01 → Save</td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Test:</strong> Create an Invoice via
            <span className="tcode">VF01</span>, go to
            <strong>Header → Output</strong> to see the output type, save,
            then in change mode (<span className="tcode">VF02</span>) go to
            <strong>Billing Document → Issue Output To</strong>, select the
            output and click print preview to see the sample invoice
            output.
          </div>
          <div className="callout gold">
            🔗 <strong>Transmission medium by output channel:</strong>
            Print, Email (medium <strong>5</strong>) and EDI (medium
            <strong>6</strong>) are all configured the same way through
            Output Determination — only the <strong>Transmission
              Medium</strong> value differs. Full EDI (Electronic Data
            Interchange) configuration is a separate, larger topic covered
            later in the course (toward the end, as "daily/EDI
            configurations") and is not covered in this session.
          </div>
          <p className="note-text">
            📌 This output-configuration knowledge also matters for
            S/4HANA, which introduces newer output types based on
            <strong>BRF+ (Business Rule Framework plus)</strong> alongside
            the classic condition-technique output — the practice setup
            here is the classic approach, useful for comparison once BRF+
            output is covered.
          </p>
        </div>

        {/* <!-- Section 10: Rebate Management - Concept --> */}
        <div className="card gold">
          <h2><span className="badge">10</span> Rebate Management — Concept</h2>
          <div className="callout gold">
            💡 A <strong>Rebate</strong> is a special kind of discount — a
            <strong>conditional discount</strong> that is valid over a
            specific period of time.
          </div>
          <div className="callout blue">
            📊 <strong>Worked example:</strong> if a customer purchases
            Material X, quantity 10,000, from <strong>1-Jan to
              31-Dec</strong>, then the customer is eligible for a
            <strong>rebate of 10%</strong>. The three parts of a rebate
            agreement are the <strong>condition</strong> (material and
            quantity purchased), the <strong>validity period</strong>
            (1-Jan to 31-Dec), and the <strong>rebate rate</strong> (10%).
          </div>
          <div className="callout red">
            ⚠️ <strong>Important for S/4HANA:</strong> rebate knowledge is
            required to understand <strong>Settlement Management</strong>
            in S/4HANA, which is why this topic is covered now — but note
            that rebate <strong>configuration and data cannot be
              migrated</strong> from ECC to S/4HANA. Settlement Management is
            a completely different concept from classic Rebate Management,
            so it must be built fresh in S/4HANA, not carried over.
          </div>
          <p className="note-text">
            📌 Availability Check (and Advanced ATP in S/4HANA) is also
            relevant to S/4HANA but is <strong>not repeated here</strong>
            since it was already covered in depth during the ECC/SD course.
          </p>
        </div>

        {/* <!-- Section 11: Rebate - Prerequisites --> */}
        <div className="card pink">
          <h2><span className="badge">11</span> Rebate Management — Prerequisites</h2>
          <div className="callout pink">
            💡 Three checks must be confirmed before rebates can be
            processed.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Prerequisite</th>
                <th>Where to Check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Rebate Process Active in Sales Organization</td>
                <td>SPRO → Enterprise Structure → Definition → Sales and Distribution → Define Sales Organization → select Y100 → Details → check <strong>Rebate Process Active</strong> flag → Save</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Rebate (checkbox) in Customer Master, Billing tab</td>
                <td>T-code <span className="tcode">XD01</span> → Account Group Y003 → Shipping Condition 01, Delivering Plant Y100 → <strong>Billing tab → check Rebate</strong> (example customer 300305)</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Billing Type is Relevant for Rebate</td>
                <td>T-code <span className="tcode">VOFA</span> → select your Billing Type (YYF2) → Details → check <strong>Relevant for Rebate</strong></td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            📌 <strong>Why keep a data backup:</strong> the class
            repeatedly needed to look up its own earlier-created values
            (e.g., account group <code>Y003</code> was not remembered
            without checking) — a reminder that recording every code and
            number in Excel while practicing is essential, both to
            continue configuring now and to cross-check master data,
            transaction data, configuration data and output settings later
            in S/4HANA after migration.
          </div>
        </div>

        {/* <!-- Section 12: Rebate - Agreement Types --> */}
        <div className="card indigo">
          <h2><span className="badge">12</span> Rebate Management — Agreement Types, Condition Type Groups &amp; Condition Types</h2>
          <div className="callout indigo">
            📌 <strong>Transcription correction:</strong> the condition
            types named in the audio ("B was 01/02/03") are the standard
            rebate condition types <strong>BO01, BO02, BO03</strong>.
          </div>
          <div className="callout blue">
            🔗 <strong>Key relationship:</strong> the
            <strong>Condition Type Group</strong> is the link between the
            <strong>Agreement Type</strong> and the
            <strong>Condition Type</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Rebate Type</th>
                <th>Agreement Type</th>
                <th>Condition Type Group</th>
                <th>Condition Type</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Group Rebate</td>
                <td>001</td>
                <td>001</td>
                <td>BO01</td>
                <td>Announcing a rebate on a group of materials — e.g., if the customer purchases a group of materials X, Y and Z from 1-Jan to 31-Dec, the customer is eligible for a 10% rebate</td>
              </tr>
              <tr>
                <td>Material Rebate</td>
                <td>002</td>
                <td>002</td>
                <td>BO02</td>
                <td>Announcing a rebate on a specific material — e.g., if the customer purchases Material X, quantity 10,000, from 1-Jan to 31-Dec, the customer is eligible for a 10% rebate</td>
              </tr>
              <tr>
                <td>Customer Rebate</td>
                <td>003</td>
                <td>003</td>
                <td>BO03</td>
                <td>Announcing a rebate irrespective of material — e.g., if the customer purchases ₹1 crore worth of goods (any material) from 1-Jan to 31-Dec, the customer is eligible for a 10% rebate</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 13: Coming Up --> */}
        <div className="card green">
          <h2><span className="badge">🔜</span> Coming Up Next</h2>
          <div className="callout green">
            💡 Next class: the actual <strong>configuration steps for
              Rebate Agreements</strong> and the Rebate process itself; after
            Rebate Management is complete, the course moves into the real
            <strong>BP (Business Partner) configurations</strong>.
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
              <tr>
                <td>What is the full sequence to configure Output Determination for any document type?</td>
                <td>Create Condition Table → Maintain Access Sequence → Maintain Output Type → Maintain Output Determination Procedure → Assign Output Determination Procedure (to the document type) → Maintain Output Condition Records</td>
              </tr>
              <tr>
                <td>What is the standard output type for a Sales Order confirmation, Delivery, and Billing document?</td>
                <td>Sales Order: BA00; Delivery: LD00; Billing: RD00</td>
              </tr>
              <tr>
                <td>What condition tables were generated for Sales, Delivery and Billing output in this practice setup?</td>
                <td>Sales: Table 505 (Sales Organization + Sales Document Type); Delivery: Table 506 (Sales Organization + Delivery Type); Billing: Table 508 (Sales Organization + Billing Type)</td>
              </tr>
              <tr>
                <td>What is Output Device LP01?</td>
                <td>A predefined standard output device that links SAP to a printer</td>
              </tr>
              <tr>
                <td>How do you preview a document's output before/after saving?</td>
                <td>Go to Extras/Header → Output → Edit (or, after save, Issue Output To in change mode) and click the print-preview icon</td>
              </tr>
              <tr>
                <td>What do Transmission Medium values 5 and 6 represent in output types?</td>
                <td>5 = Email (ERS/EMA); 6 = EDI (Electronic Data Interchange) — print is the default/other medium; full EDI configuration is a separate topic</td>
              </tr>
              <tr>
                <td>What is a Rebate, and what are its three components?</td>
                <td>A special, conditional discount valid over a specific time period; its three components are the condition (material/quantity), the validity period, and the rebate rate</td>
              </tr>
              <tr>
                <td>Why is rebate knowledge needed for S/4HANA even though rebate data cannot be migrated?</td>
                <td>Because understanding classic Rebate Management is a prerequisite to understanding S/4HANA's Settlement Management concept, which replaces it but must be configured fresh (rebate data/config cannot move from ECC to S/4HANA)</td>
              </tr>
              <tr>
                <td>What are the three prerequisites before rebates can be processed?</td>
                <td>Rebate Process Active in the Sales Organization; Rebate checkbox checked in the Customer Master's Billing tab; the Billing Type marked Relevant for Rebate (VOFA)</td>
              </tr>
              <tr>
                <td>What is the difference between Group Rebate, Material Rebate and Customer Rebate?</td>
                <td>Group Rebate announces a rebate on a group of materials; Material Rebate on one specific material; Customer Rebate irrespective of material (based on total purchase value)</td>
              </tr>
              <tr>
                <td>What links an Agreement Type to a Condition Type in rebate configuration?</td>
                <td>The Condition Type Group</td>
              </tr>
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
              <tr><td><span className="tcode">MMPV</span></td><td>Open the Material Management posting period for the current month</td></tr>
              <tr><td><span className="tcode">VV11</span></td><td>Maintain Output Condition Records for Sales Documents</td></tr>
              <tr><td><span className="tcode">VV21</span></td><td>Maintain Output Condition Records for Delivery Documents</td></tr>
              <tr><td><span className="tcode">VV31</span></td><td>Maintain Output Condition Records for Billing Documents</td></tr>
              <tr><td><span className="tcode">VL01N</span></td><td>Create an Outbound Delivery</td></tr>
              <tr><td><span className="tcode">VF01 / VF02</span></td><td>Create / change a Billing document (Invoice)</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>Create a customer — including checking the Rebate flag on the Billing tab</td></tr>
              <tr><td><span className="tcode">VOFA</span></td><td>Maintain Billing Type — including the Relevant for Rebate flag</td></tr>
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
              <tr><td>Sales Output</td><td>Table 505 (Sales Org + Sales Doc Type), Access Sequence Y100, Output Type Y100 (from BA00), Procedure YY001, assigned to document type YYOR</td></tr>
              <tr><td>Delivery Output</td><td>Table 506 (Sales Org + Delivery Type), Access Sequence Y100, Output Type Y100 (from LD00), assigned to delivery type YYLF</td></tr>
              <tr><td>Billing Output</td><td>Table 508 (Sales Org + Billing Type), Access Sequence Y100, Output Type Y100 (from RD00), assigned to billing type YYF2; Transmission Medium 5 (Email) / 6 (EDI)</td></tr>
              <tr><td>Output Device</td><td>LP01 (standard print-to-printer device)</td></tr>
              <tr><td>Package for condition tables</td><td>Z001</td></tr>
              <tr><td>Rebate Agreement Types</td><td>001 Group Rebate, 002 Material Rebate, 003 Customer Rebate</td></tr>
              <tr><td>Rebate Condition Types</td><td>BO01 (Group), BO02 (Material), BO03 (Customer)</td></tr>
              <tr><td>Rebate prerequisites checked</td><td>Y100 Rebate Process Active; customer 300305 Rebate flag; billing type YYF2 Relevant for Rebate</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture configured <strong>Output Determination</strong>
            end-to-end for all three key SD documents — Sales Orders,
            Deliveries, and Billing documents — each following the same
            condition-technique pattern: a new condition table (505, 506,
            508 respectively, keyed on Sales Organization plus the
            relevant document type), a custom access sequence, an output
            type copied from the SAP standard (BA00→Y100, LD00→Y100,
            RD00→Y100), an output determination procedure, its assignment
            to the practice document types (YYOR, YYLF, YYF2), and
            condition records pointing to output device LP01 — each tested
            with a live document and its print preview. It then introduced
            <strong>Rebate Management</strong> as a conditional,
            time-bound discount, explained why it matters for understanding
            S/4HANA's Settlement Management even though rebate
            configuration itself cannot be migrated, walked through the
            three prerequisites (active rebate process in the sales
            organization, the customer master's Rebate flag, and the
            billing type's Relevant for Rebate flag), and introduced the
            three rebate types — Group, Material, and Customer Rebate —
            each tied to its own Agreement Type, Condition Type Group
            (the link between agreement type and condition type), and
            Condition Type (BO01/BO02/BO03).
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li>
              <strong>Output Determination mirrors Pricing's condition
                technique</strong> — the same five-step pattern (table,
              access sequence, type, procedure, assignment) repeats for
              every document category
            </li>
            <li>
              Keep <strong>one shared output type code (Y100) and device
                (LP01)</strong> straight across Sales, Delivery and Billing
              configurations to avoid confusion during practice
            </li>
            <li>
              <strong>Rebate ≠ Settlement Management</strong> — understand
              classic rebates for conceptual grounding, but never assume
              the configuration carries forward into S/4HANA
            </li>
            <li>
              The <strong>Condition Type Group is the pivot</strong>
              connecting an Agreement Type to its Condition Type — memorize
              this relationship, it is commonly asked
            </li>
            <li>
              <strong>Record every code in Excel as you go</strong> — this
              class again needed to look up an old account group, proving
              the point from earlier sessions
            </li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> Rebate Agreement configuration
            and the full rebate process, followed by the start of real BP
            (Business Partner) configurations.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 7 Notes — Output Determination &amp; Rebate Management
        Introduction 🎓
      </p>
    </div>
  );
};

export default Hana7;
