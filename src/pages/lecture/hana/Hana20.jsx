const Hana20 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-red">
        <h1>🖨️ Lecture HANA 20 — BRF+ Output Management (Billing Document)</h1>
        <p>
          SAP SD on S/4HANA | The old NAS output versus the new BRF+ output, why
          BRF+ makes output determination easy, application object type
          activation, output types, output channels, master form template and
          form template, the BRF+ output parameter determination rules (output
          type, receiver, channel, printer, form template, output relevance),
          testing with an invoice, India-specific content (HSN code, business
          place, GST numbers) and answers to student doubts
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Context --> */}
        <div className="card red">
          <h2><span className="badge">↩️</span> Where We Are</h2>
          <div className="callout blue">
            💡 Last class covered credit management in the migration project.
            Today starts <strong>output management with BRF+</strong> (the
            audio says "BRF output" and "VRF"). This lecture does the
            <strong>billing document</strong>; the sales document output follows
            next class.
          </div>
          <div className="callout gold">
            📌 <strong>Terminology note:</strong> "PGA" is PGI, "GSD" is GST,
            "BRF / VRF" is BRF+, and the many buzzer noises are recording noise.
            Items not heard clearly are marked "as heard".
          </div>
        </div>

        {/* <!-- Section 1: NAS vs BRF+ --> */}
        <div className="card orange">
          <h2><span className="badge">1</span> NAS Output versus BRF+ Output</h2>
          <div className="callout orange">
            💡 In the previous class demo, an order, delivery and invoice
            already gave the output <code>Y100</code>: the output type is
            determined per document through the normal <strong>ECC output
              determination</strong>, called the <strong>NAS output</strong>.
            In S/4HANA the <strong>previous (NAS) output still works</strong>.
            The new one is the <strong>BRF+ output</strong>, but it needs
            configuration if you want to use it.
          </div>
          <div className="stepper">
            <div className="step">Create the order → the output symbol shows the order output; the delivery and invoice also give <code>Y100</code> (output type determined per document type).</div>
            <div className="step">To see why an output is determined: in change mode of the document → <strong>Extras → Delivery Output → Header</strong> → <strong>Determination Analysis</strong> → shows the <strong>output type and output procedure</strong> (someone in the class had changed the procedure — a shared-system effect).</div>
            <div className="step">Preview the invoice output: Output → select → change mode → <strong>Print Preview</strong> — the normal output.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Aspect</th>
                <th>NAS output (ECC style)</th>
                <th>BRF+ output (new)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Configuration</td><td>Condition technique: condition table → access sequence → condition type (output type) → procedure → condition records</td><td>A rule table in the BRF+ app — <strong>no condition technique needed</strong>; maintain combinations and assign the output</td></tr>
              <tr><td>Client requirement: different output for different customers or dealers</td><td>New condition table / access sequence / records for every requirement</td><td>Add a row (or a customer column) in the BRF+ rule — one step; change it next week as needed</td></tr>
              <tr><td>Documents supported</td><td>All, including delivery</td><td><strong>Only billing document and sales document</strong> (delivery still uses the old method; future releases are expected to add it)</td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Benefit:</strong> you can fulfil client requirements in one
            step — any combination can be maintained and assigned an output
            type, even if the requirement changes next week.
          </div>
        </div>

        {/* <!-- Section 2: Config steps --> */}
        <div className="card teal">
          <h2><span className="badge">2</span> Configuration — Output Control Overview</h2>
          <div className="callout teal">
            💡 Path: <span className="tcode">SPRO</span> → <strong>Cross-Application
              Components</strong> → <strong>Output Control</strong>. Then a link at
            the end opens the BRF+ rule screens.
          </div>
          <div className="flow">
            <div className="flow-step">Application object type activation</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">Define output type (YBILLING)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">Assign output channels</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">Master form template rule + form template</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">BRF+ rules (6 determination steps)</div>
          </div>
        </div>

        {/* <!-- Step 1 activation --> */}
        <div className="card indigo">
          <h2><span className="badge">3</span> Step 1 — Maintain Application Object Type Activation</h2>
          <div className="stepper">
            <div className="step">SPRO → Cross-Application Components → Output Control → <strong>Maintain Application Object Type Activation</strong> (normally blank).</div>
            <div className="step">New Entries → application object type <strong><code>BILLING_DOCUMENT</code></strong>, status <strong>application active</strong>.</div>
            <div className="step">Another entry → <strong><code>SALES_DOCUMENT</code></strong>, status <strong>application active</strong> → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>If you do not activate these, BRF+ will not work.</strong>
            The instructor removed the activation to show this: without
            "application active" for billing document and sales document, BRF+
            output is not used.
          </div>
        </div>

        {/* <!-- Step 2 output type --> */}
        <div className="card pink">
          <h2><span className="badge">4</span> Step 2 — Define Output Types</h2>
          <div className="callout pink">
            💡 Standard output types exist for every process: for billing the
            standard is <strong><code>BILLING_DOCUMENT</code></strong>; for the
            sales order <strong><code>ORDER_CONFIRMATION</code></strong>. There
            are also standard types (each with a "change" version) for cash
            sale, credit memo request, customer returns, debit memo request,
            free of charge, sales contract, inquiry, quotation and scheduling
            agreement.
          </div>
          <div className="stepper">
            <div className="step"><strong>Define Output Types</strong> → select the standard <code>BILLING_DOCUMENT</code> → <strong>Copy</strong>.</div>
            <div className="step">Mention the application object type <code>BILLING_DOCUMENT</code> (same) and your own output type <strong><code>YBILLING</code></strong> (heard "Y order / Y billing"; billing is the one used) → Enter → Save → transport request (create request → Continue).</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the instructor first typed "Y order" and
            then corrected to <code>YBILLING</code> ("why billing") since this
            lecture is the billing output. The sales document output (copy of
            <code>ORDER_CONFIRMATION</code>) is next class.
          </p>
        </div>

        {/* <!-- Step 3 channels --> */}
        <div className="card brown">
          <h2><span className="badge">5</span> Step 3 — Assign Output Channels</h2>
          <div className="stepper">
            <div className="step"><strong>Assign Output Channels</strong> → New Entries → application object type <code>BILLING_DOCUMENT</code>, output type <code>YBILLING</code>, <strong>channel: print</strong> (the other available channel is e-mail; the demo uses print) → Save.</div>
          </div>
        </div>

        {/* <!-- Step 4 master form template --> */}
        <div className="card gold">
          <h2><span className="badge">6</span> Step 4 — Define Rules for Determination of Master Form Template</h2>
          <div className="stepper">
            <div className="step">Go inside → New Entries → <strong>rule ID</strong> (any number — the demo used <code>9</code>).</div>
            <div className="step"><strong>Organization type: company</strong>; <strong>organization ID: your company code (<code>Y100</code>)</strong>; <strong>organization unit type: sales organization</strong>; <strong>organization unit: your sales organization</strong> (<code>Y1</code> in the demo).</div>
            <div className="step"><strong>Channel: print</strong>; <strong>master form template</strong>: the standard <code>APOC_DEMO_FORM_MASTER_IN</code> (heard) → Save.</div>
          </div>
          <div className="callout gold">
            💡 <strong>What is the master form template?</strong> It holds the
            <strong>outlook of the output — logo and general layout</strong>. If
            a client has several companies with different logos, create one rule
            per company code (a different rule ID — e.g. 9, 10 …) and assign each
            company code its own master form template. In real projects the
            developers build these and you assign them here; the demo uses the
            standard.
          </div>
        </div>

        {/* <!-- Step 5 form template --> */}
        <div className="card cyan">
          <h2><span className="badge">7</span> Step 5 — Assign Form Templates</h2>
          <div className="stepper">
            <div className="step"><strong>Assign Form Template</strong> → New Entries → application object type <code>BILLING_DOCUMENT</code>, output type <code>YBILLING</code>.</div>
            <div className="step"><strong>Form type <code>1</code></strong> (output forms); <strong>form template ID</strong> — F4 shows the standard forms <strong>country-wise</strong> (UAE, Australia, Belgium, Bulgaria …). For India take the <code>…_IN</code> form: <code>SDBIL_CI_STANDARD_IN</code> (heard "SDBIL_CA_standard_IN" and "CIM") → Save.</div>
          </div>
          <div className="callout cyan">
            💡 <strong>Why country forms:</strong> SAP provides a standard form
            per country for the country requirements. For India the form prints
            the <strong>HSN code</strong> and the <strong>GST number</strong>.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the form template ID is heard in two
            garbled ways ("CA standard IN" / "CIM standard IN"); pick the India
            form from the F4 list in your system.
          </p>
        </div>

        {/* <!-- BRF+ rules --> */}
        <div className="card purple">
          <h2><span className="badge">8</span> Step 6 — BRF+ Rules for Output Parameter Determination</h2>
          <div className="callout purple">
            💡 The last configuration step is a <strong>link</strong> (the
            instructor sent it separately; the SPRO path itself led to a wrong
            screen in the practice system). Click the link, <strong>log on with
              your user ID and password</strong>, and you get the BRF+ screen
            "Manage business rules for output parameter determination".
            <strong>Only two options exist — billing document and sales
              document; delivery is not there.</strong>
          </div>
          <div className="callout red">
            ⚠️ <strong>Don't delete others' entries.</strong> The instructor
            deleted all standard entries only at the start of the practice; when
            you practise <strong>do not delete</strong> — just add your own rows
            (deleting removes everyone's entries).
          </div>
          <p>
            Choose <strong>Billing Document</strong>. There are six
            <strong>determination steps</strong>; for each one: <strong>Edit →
              click the place (add row) symbol → fill the columns → Activate</strong>
            ("object saved and activated").
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Determination step</th>
                <th>Entries</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><strong>Output Type</strong></td><td>Billing type — direct value input → <strong><code>YYF2</code></strong> (heard "Y Y F2"; <strong>your own billing type</strong>); output type → direct value input → <code>YBILLING</code>; dispatch time → direct value input → F4 → <strong>Immediately</strong> → Activate</td></tr>
              <tr><td>2</td><td><strong>Receiver</strong></td><td>Output type <code>YBILLING</code>; role → direct value input → <strong><code>RE</code></strong> (bill-to party / payer, as heard) → Activate</td></tr>
              <tr><td>3</td><td><strong>Channel</strong></td><td>Output type <code>YBILLING</code>; channel → <strong>print</strong> → Activate</td></tr>
              <tr><td>4</td><td><strong>Printer Settings</strong></td><td>Output type <code>YBILLING</code>; <strong>sales organization <code>Y100</code></strong> (as heard); print queue → F4 → <code>LP01</code>; <strong>scroll right</strong> for the number of copies → <code>1</code> → Activate</td></tr>
              <tr><td>5</td><td><strong>Form Template</strong></td><td>Output type <code>YBILLING</code>; scroll right → form template → F4 (shows only the form <strong>you assigned</strong> in configuration); language <code>EN</code> → Activate</td></tr>
              <tr><td>6</td><td><strong>Output Relevance</strong></td><td>Plus symbol → output type <code>YBILLING</code>; relevance indicator → <strong><code>X</code> with posting status <code>C</code></strong> → Activate</td></tr>
            </tbody>
          </table>
          <div className="callout orange">
            💡 <strong>Why your own billing type:</strong> if you use the
            standard <code>F2</code>, multiple people use it and you would get
            multiple output types. A separate billing type (<code>YYF2</code>)
            determines <strong>only your output type</strong> — this is why we
            created our own billing type at the beginning of the course.
          </div>
          <div className="callout indigo">
            💡 <strong>Output relevance:</strong> relevance indicator
            <code>X</code> means "determine this output only <strong>if</strong>
            the condition holds". With <strong>posting status = C</strong>
            (accounting document generated) the output is determined only after
            the accounting document exists. If you set the relevance indicator
            as false (blank), the output will <em>not</em> be determined when the
            accounting document is generated. Besides posting status you can use
            other document categories — "whatever you mention in these fields,
            if that happens, only then the output is determined".
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the sales organization in the printer
            settings is heard "Y100" (the same value as the company code; the
            sales organization in the demo is <code>Y1</code> — use your own).
            The role is heard "RE"; the receiver role names are as heard.
          </p>
        </div>

        {/* <!-- Test --> */}
        <div className="card green">
          <h2><span className="badge">9</span> Testing the BRF+ Billing Output</h2>
          <div className="stepper">
            <div className="step">Go to your <strong>billing type</strong> and check <strong>Posting Block</strong> — then the accounting document is <strong>not generated automatically</strong> (needed to demonstrate the output relevance).</div>
            <div className="step">Create the order → delivery → PGI → <strong>invoice</strong> (the delivery uses the old method).</div>
            <div className="step">Open the invoice → <strong>Output</strong> — with no accounting document (no journal entry) the <strong><code>YBILLING</code> output is not determined</strong> (output relevance: posting status C).</div>
            <div className="step">Generate the accounting document (the <strong>flag</strong> icon / release to accounting). If there are errors — as one technical error in the demo not related to us — the status shows them. After posting, go to <strong>change mode → Output → <code>YBILLING</code> → Preview</strong> — it is now determined and the <strong>sample output</strong> is displayed.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> the invoice output is the BRF+ output
            (<code>YBILLING</code>) using the India form, printed only after the
            accounting document exists.
          </div>
        </div>

        {/* <!-- India specific --> */}
        <div className="card orange">
          <h2><span className="badge">10</span> India-Specific Content on the Output — HSN Code, Business Place, GST</h2>
          <div className="callout orange">
            💡 The sample output prints the <strong>HSN code</strong>, the
            <strong>company GST number</strong> and the <strong>customer GST
              number</strong>. If they are not maintained you only get
            <strong>warnings</strong> when you create the invoice (HSN code is
            missing, business place is missing).
          </div>
          <h3>HSN Code</h3>
          <div className="stepper">
            <div className="step">Create an HSN code in <span className="tcode">J1ID</span>: select the HSN chapter → right-click → <strong>Maintain</strong> → New Entries → HSN code (demo "HSN.Y100"), unit of measure, description → Save (discussed earlier in the GST lectures).</div>
            <div className="step">Maintain it in the <strong>material master</strong> — the <strong>control code</strong> field in the foreign trade / export data view.</div>
          </div>
          <h3>Company GST Number — Business Place</h3>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Cross-Application Components</span><span className="sep">→</span>
            <span className="node">General Application Functions</span><span className="sep">→</span>
            <span className="node">Business Place</span>
          </div>
          <div className="stepper">
            <div className="step"><strong>Activate Business Place</strong> for country <code>IN</code>.</div>
            <div className="step"><strong>Define Business Place</strong> → company code <code>Y100</code> → business place <code>Y100</code> → go down and mention the <strong>tax number 3</strong> field (the GST number) — <strong>this prints in the output</strong>.</div>
            <div className="step"><strong>Assign Business Place to Plant</strong> (heard "to client"): the demo has two plants (<code>Y100</code>, <code>Y200</code>) — assign business place <code>Y100</code> to both → Save.</div>
          </div>
          <h3>Customer GST Number</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">BP</span> (or <span className="tcode">XD02</span> in ECC) → the customer (<code>300332</code>) → customer role → <strong>Control</strong> tab → <strong>tax number category <code>IN3</code></strong> → enter the customer's GST registration number → Save.</div>
            <div className="step">Create order → delivery → invoice again → Output → change mode → release to accounting → <strong>Preview</strong>: the output now prints <strong>both the company (top) and the customer</strong> GST numbers.</div>
          </div>
        </div>

        {/* <!-- Q&A --> */}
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
              <tr><td>Credit exposure differs between FD33 (about 2 lakhs) and BP (about 4 lakhs) for a customer</td><td>Not an error. <strong>After migration, new transactions update only in the BP</strong> (UKM000), not in FD33. FD33 is only a reference to check at migration time whether the data migrated correctly</td></tr>
              <tr><td>"Reconcile documented credit decision" shows six blocked documents when executed</td><td>Not an issue — but <strong>do not execute the FI migration steps</strong>; the instructor only showed them and had asked not to practise them</td></tr>
              <tr><td>Order shows the SAP credit management screen with the credit segment as zeros while my segment is <code>K003</code> / <code>KA00</code></td><td>Check that you maintained <strong>credit check at segment level only</strong> and <strong>saved</strong> it. Then <strong>create a new BP</strong> after the configuration — an old BP keeps the earlier setting. "Always check the notes when you are practising"; others should also check this setting</td></tr>
              <tr><td>Can we give different output formats to different customers?</td><td>Yes. In each BRF+ screen use <strong>change mode → Table Settings → Insert Column</strong> and add <strong>Recipient / Customer</strong>; then assign a different form template per customer (e.g. one recipient gets the <code>IN</code> form, another the <code>DE</code> form). Output type and country can also be added as columns. Table settings are explored next class</td></tr>
              <tr><td>Real clients have their own output design — how does that fit?</td><td>The designer / developer builds the company's form template; you assign it in the <strong>Assign Form Template</strong> step in place of the standard <code>SDBIL_…_STANDARD_IN</code> form</td></tr>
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
              <tr><td>What is NAS output and what is BRF+ output?</td><td>NAS is the ECC output determination through condition technique (still available in S/4HANA); BRF+ is the new rule-based output determination that avoids condition tables, access sequences and records</td></tr>
              <tr><td>For which documents is BRF+ output available?</td><td>Billing document and sales document only; delivery still uses the NAS method</td></tr>
              <tr><td>What is the benefit of BRF+ output?</td><td>Any combination (billing type, customer, country …) can be maintained and an output assigned in one step, making requirement changes easy</td></tr>
              <tr><td>What must be done before BRF+ output will work?</td><td>Maintain application object type activation — BILLING_DOCUMENT and SALES_DOCUMENT set to application active</td></tr>
              <tr><td>What are the standard output types for billing and sales order?</td><td>BILLING_DOCUMENT for billing and ORDER_CONFIRMATION for the sales order (with others for cash sale, credit memo request, returns, quotation etc.)</td></tr>
              <tr><td>What are the configuration steps of BRF+ billing output?</td><td>Application object type activation → define output type (copy of BILLING_DOCUMENT) → assign output channels → rules for master form template → assign form template → BRF+ rules (output type, receiver, channel, printer settings, form template, output relevance)</td></tr>
              <tr><td>What is a master form template?</td><td>The layout and logo of the output; assigned per company code and sales organization, so different companies can have different logos</td></tr>
              <tr><td>Why are country-wise form templates delivered?</td><td>To meet country requirements — the India form prints HSN code and GST number</td></tr>
              <tr><td>Why should you use your own billing type in the output rule?</td><td>With the standard F2 many users share it and get multiple output types; your own billing type determines only your output type</td></tr>
              <tr><td>What is the use of output relevance?</td><td>It restricts determination to defined conditions, e.g. relevance indicator X with posting status C determines the output only after the accounting document is generated</td></tr>
              <tr><td>Where do HSN code and GST numbers for the invoice come from?</td><td>HSN code via J1ID and the material master control code; company GST number in the business place (tax number 3); customer GST number in the BP control data (IN3)</td></tr>
              <tr><td>How do you give a different form to a customer?</td><td>BRF+ table settings → insert the customer / recipient column and assign the form template for that customer</td></tr>
              <tr><td>Does FD33 still show new credit data after migration?</td><td>No — new transactions update only the BP credit segment data; FD33 is a reference for the migrated data</td></tr>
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
                <th>T-Code / App</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">SPRO</span> → Output Control</td><td>Application object type activation, output types, channels, master form template, form templates</td></tr>
              <tr><td>BRF+ output parameter determination (link / app)</td><td>Rules for output type, receiver, channel, printer settings, form template, output relevance — billing document and sales document</td></tr>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VL01N</span> / <span className="tcode">VF01</span> / <span className="tcode">VF02</span></td><td>Create order, delivery with PGI, invoice; change mode of the invoice to see and preview output (standard codes; the audio says "create order, delivery, invoice")</td></tr>
              <tr><td><span className="tcode">J1ID</span></td><td>Maintain HSN codes (India)</td></tr>
              <tr><td><span className="tcode">BP</span> / <span className="tcode">XD02</span></td><td>Customer GST registration number (control tab, tax number category IN3)</td></tr>
              <tr><td><span className="tcode">FD33</span></td><td>Display credit data (reference for migrated data only)</td></tr>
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
              <tr><td>Path</td><td>SPRO → Cross-Application Components → Output Control</td></tr>
              <tr><td>Application object types</td><td><code>BILLING_DOCUMENT</code>, <code>SALES_DOCUMENT</code> — application active</td></tr>
              <tr><td>Output types</td><td>Standard <code>BILLING_DOCUMENT</code>, <code>ORDER_CONFIRMATION</code>; own <code>YBILLING</code> (copy of <code>BILLING_DOCUMENT</code>)</td></tr>
              <tr><td>Channels</td><td>Print (BILLING_DOCUMENT / YBILLING)</td></tr>
              <tr><td>Master form template rule</td><td>Rule ID 9, organization type company, ID <code>Y100</code>, unit type sales organization, channel print, master <code>APOC_DEMO_FORM_MASTER_IN</code> (as heard)</td></tr>
              <tr><td>Form template</td><td>Form type 1; <code>SDBIL_CI_STANDARD_IN</code> (as heard); India form prints HSN and GST</td></tr>
              <tr><td>BRF+ rules (billing)</td><td>Billing type <code>YYF2</code> → <code>YBILLING</code>, dispatch immediately; receiver role <code>RE</code>; channel print; printer queue <code>LP01</code>, 1 copy; form template + language <code>EN</code>; output relevance <code>X</code> with posting status <code>C</code></td></tr>
              <tr><td>Test setting</td><td>Billing type posting block checked, so the accounting document is generated manually and the output is determined afterwards</td></tr>
              <tr><td>India content</td><td>HSN via J1ID and material control code; business place (country IN, company code Y100, tax number 3 = GST, assigned to plants); customer GST in BP (IN3)</td></tr>
              <tr><td>Customer-specific forms</td><td>Table Settings → Insert Column → Recipient / Customer in the form template rule</td></tr>
              <tr><td>Next</td><td>Sales document output with BRF+; then credit management greenfield (from scratch, with formulas)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            S/4HANA still supports the ECC-style <strong>NAS output</strong>
            (output type <code>Y100</code> per document, checked through the
            determination analysis), but a new <strong>BRF+ output</strong> is
            available for the <strong>billing document and the sales
              document</strong> — it replaces the condition technique with a
            simple rule table where any combination (billing type, customer,
            country …) can be assigned an output in one step; delivery still
            uses the old method. The configuration under
            SPRO → Cross-Application Components → Output Control activates the
            application object types (<code>BILLING_DOCUMENT</code>,
            <code>SALES_DOCUMENT</code>), copies the standard output type into
            <code>YBILLING</code>, assigns the print channel, defines the
            master form template rule (company code, sales organization, channel
            — the logo and layout) and assigns the country form template (the
            India form for HSN and GST). The BRF+ rule screens (reached through a
            link) then define six determination steps for the billing type
            <code>YYF2</code>: output type with immediate dispatch, receiver
            role, channel, printer settings (queue <code>LP01</code>, one
            copy), form template with language, and output relevance
            (indicator X with posting status C). In the test the billing type
            had a posting block, so the output appeared only after the
            accounting document was generated, and the preview showed the HSN
            code and the company and customer GST numbers, maintained through
            J1ID with the material control code, the business place (tax number
            3, assigned to plants) and the BP control tab (IN3). Student doubts
            confirmed that new credit transactions update only the BP (not
            FD33), that the credit segment must be set to segment level only with
            a new BP created after the change, and that customer-specific form
            templates are added through table settings. The sales document
            output and greenfield credit management follow.
          </p>
        </div>

        {/* <!-- Best Practice --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>NAS output still works; BRF+ is optional but easier</strong> — no condition technique, only for billing and sales documents</li>
            <li><strong>Activate the application object types first</strong> — otherwise BRF+ output does nothing</li>
            <li><strong>Use your own billing type</strong> in the rule so only your output type is determined</li>
            <li><strong>Master form template = logo and layout; form template = content</strong> — country-wise standard forms exist</li>
            <li><strong>Output relevance with posting status C</strong> determines the output only after the accounting document exists</li>
            <li><strong>HSN code, business place and GST numbers</strong> must be maintained for a proper India invoice (otherwise only warnings)</li>
            <li><strong>Don't delete others' BRF+ entries</strong> when practising on the shared system</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next:</strong> BRF+ output for the sales document (and
            table settings), then credit management greenfield implementation
            from scratch with the score and limit formulas.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 20 Notes — BRF+ Output Management for Billing 🎓
      </p>
    </div>
  );
};

export default Hana20;
