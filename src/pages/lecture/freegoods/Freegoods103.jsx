const Freegoods103 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-teal">
        <h1>
          ✉️ Lecture 103 — Mail Output for Order Confirmation &amp; Output
          Type Controls
        </h1>
        <p>
          SAP SD | The common output T-code NACE and table NAST, configuring a
          mail output type (PA01) with title, body text and communication
          strategy, tracking mails in SOST, and the controls inside an output
          type — each explained with its checked and unchecked result
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lectures 101 and 102 built <strong>printout</strong> outputs for
            the sales order (<code>PA00</code>) and the delivery
            (<code>PD00</code>). Today configures the <strong>mail</strong>
            output — only for the order confirmation, though the same method
            works for delivery and invoice — and then explains the
            <strong>controls inside an output type</strong>, which were
            promised last class.
          </div>
        </div>

        {/* <!-- Section 1: NACE --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> The Common T-Code for Output — NACE</h2>
          <div className="callout teal">
            💡 The <strong>common T-code for output determination is
              <span className="tcode">NACE</span></strong>, and the
            <strong>table</strong> that stores output is
            <strong><code>NAST</code></strong>. Everything configured through
            separate SPRO paths in Lectures 101–102 can also be reached here.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Application in NACE</th>
                <th>Output For</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>V1</code></td><td>Sales documents (order confirmation)</td></tr>
              <tr><td><code>V2</code></td><td>Delivery output</td></tr>
              <tr><td><code>V3</code></td><td>Billing output</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Today's work is in <code>V1</code>, because it is for the order
            confirmation.
          </p>
        </div>

        {/* <!-- Section 2: Config --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Configuring the Mail Output Type PA01</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">NACE</span> → select <code>V1</code> → <strong>Output Types</strong> → change mode (<code>PA00</code>, access sequence <code>P001</code>, already exists) → New Entries → <code>PA01</code>, "Mail Output" → access sequence <code>P001</code> → check <strong>Access to Conditions</strong>.</div>
            <div className="step"><strong>General data — for mail only:</strong> Change Output program <code>FM06AEAND</code>, form routine <code>CHANGE_FLAG</code>; Replacement of Text Symbols program <code>SAPMV45A</code>, form routine <code>TEXT_SYMBOL_REPLACE</code>.</div>
            <div className="step"><strong>Default Values:</strong> dispatch time <code>4</code> (send immediately); transmission medium <code>5</code> (email — external send; printout was <code>1</code>); partner function <code>SP</code>; <strong>communication strategy <code>CS01</code></strong>.</div>
            <div className="step"><strong>Mail Title and Text</strong> → New Entries → language <code>EN</code>, title (= the mail <strong>subject</strong>), e.g. "Sales Order Number &amp;VBAK-VBELN&amp;". Anything between ampersands is read by the system as <strong>SAP technical information</strong> — <code>VBAK</code> is the table and <code>VBELN</code> the order number — so the real order number is printed. Save (warning → Enter) → go back → click <strong>Text</strong> → the <strong>Hello</strong> button → maintain the <strong>body text</strong> of the mail → Save.</div>
            <div className="step"><strong>Processing Routines</strong> → New Entries → medium <code>5</code> (email), program <code>RVADOR01</code>, form routine <code>ENTRY</code>, form <code>RVORDER01</code> → Save.</div>
            <div className="step"><strong>Partner Functions</strong> → New Entries → medium <code>5</code>, partner function <code>SP</code> → Save.</div>
            <div className="step">Back in NACE: select <code>V1</code> → <strong>Procedures</strong> → select your procedure → <strong>Control</strong> → New Entries → step <code>20</code>, condition type <code>PA01</code> (step 10 already holds <code>PA00</code>) → Save.</div>
          </div>
        </div>

        {/* <!-- Section 3: Condition record, addresses, test --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Condition Record, Mail IDs, Test &amp; SOST</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">VV11</span> → output type <code>PA01</code> → Enter → sales organization <code>P100</code> and your sales document type → Enter → language <code>EN</code> → select the record → <strong>Communication</strong> → output device <code>LP01</code> (as dictated) → Save.</div>
            <div className="step"><strong>Company mail ID:</strong> <code>SPRO → Enterprise Structure → Definition → Sales and Distribution → Define, Copy, Delete, Check Sales Organization → Define Sales Organization</code> → <code>P100</code> → Details → <strong>Address</strong> tab → maintain the company mail ID.</div>
            <div className="step"><strong>Customer mail ID:</strong> Customer Master → <strong>Address</strong> tab → maintain the customer's mail ID. Without it you cannot see any result.</div>
            <div className="step">Create an order → <strong>Extras → Output → Header → Edit</strong> now shows <code>PA01</code> as well. Save, then wait about two minutes.</div>
            <div className="step"><span className="tcode">SOST</span> — the T-code to <strong>track whether the mail has been sent</strong>. The order (e.g., <code>20835</code>) appears with the title containing the order number and the recipient mail ID. If it is not there, check the configuration.</div>
          </div>
        </div>

        {/* <!-- Section 4: Output type controls --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Output Type Controls — Checked vs. Unchecked</h2>
          <div className="callout red">
            💡 Select output type <code>PA01</code> in change mode → Details.
            These are the controls (fields) of an output type.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Control</th>
                <th>If Checked</th>
                <th>If Unchecked</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Access to Conditions</td>
                <td>The system determines output condition records <strong>in the sales document using the condition technique</strong> (tables, access sequence, condition type, procedure) we configured</td>
                <td>The system determines output condition records <strong>from the Customer Master</strong> with the help of procedure <code>DB0001</code>, assigned to the customer account group</td>
              </tr>
              <tr>
                <td>Cannot Be Changed</td>
                <td>The output condition records <strong>cannot be changed</strong> in the sales document (e.g., nothing editable under Extras → Output → Header → Edit)</td>
                <td>Output can be changed in the document (as with <code>PA00</code>)</td>
              </tr>
              <tr>
                <td>Multiple Issuing</td>
                <td>The system allows the <strong>same output to be issued multiple times</strong></td>
                <td>Same output is issued once</td>
              </tr>
              <tr>
                <td>Partner Independent Output</td>
                <td>Each output is sent to <strong>all partner functions</strong>, irrespective of the active partner function. The partner function (<code>SP</code>) must then be <strong>removed</strong> — the system warns "do not enter a partner function in partner independent output"</td>
                <td>The partner function (<code>SP</code>) has to be maintained; the output goes to that partner</td>
              </tr>
              <tr>
                <td>Do Not Write Processing Log</td>
                <td>The system does <strong>not display the log</strong> while issuing the output</td>
                <td>A processing log is written and can be displayed</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 5: Details of controls --> */}
        <div className="card gold">
          <h2><span className="badge">5</span> The Controls in Detail</h2>
          <div className="callout gold">
            📖 <strong>Access to Conditions — unchecked case.</strong> Define the
            output procedure <code>DB0001</code> on the customer
            <strong>account group</strong> (standard <code>0001</code>, ours
            <code>P001</code>, configured through <span className="tcode">OVT0</span>
            as dictated). The Customer Master then gets an extra
            <strong>Documents</strong> tab (Sales Area Data → Shipping → Billing
            → Documents) listing output types such as <code>BA00</code>; the
            records are maintained there and read from there.
          </div>
          <div className="callout blue">
            📖 <strong>Cannot Be Changed — demo.</strong> With
            <code>PA01</code> checked and <code>PA00</code> unchecked, in a new
            order the output header edit of <code>PA01</code> cannot be changed,
            while <code>PA00</code> can. The class normally keeps this field
            checked.
          </div>
          <div className="callout purple">
            📖 <strong>Partner Independent Output — the mail logic.</strong> In
            standard scenarios the order confirmation mail goes to the
            <strong>sold-to party</strong>, the delivery mail to the
            <strong>ship-to party</strong> and the invoice mail to the
            <strong>bill-to party</strong>. Example: sold-to Apollo Jubilees and
            ship-to Apollo Vihar have different mail IDs, so each mail reaches
            the right one. With the control checked, every output goes to all
            partner functions regardless of which is active.
          </div>
          <div className="callout green">
            📖 <strong>Processing log.</strong> After saving, go to change mode →
            <strong>Extras → Output → Header → Edit</strong> → select the output
            → <strong>Processing Log</strong> to see the log and any error. With
            Do Not Write Processing Log checked, this log information is not
            displayed.
          </div>
          <div className="callout pink">
            📖 <strong>Change Output.</strong> Whenever changes happen to the
            sales order and you want to send a <strong>different format of
              mail</strong> to the customer, use Change Output (program
            <code>FM06AEAND</code>, form routine <code>CHANGE_FLAG</code>) —
            this is also for mail.
          </div>
          <div className="callout red">
            📖 <strong>Replacement of Text Symbols.</strong> Anything between
            ampersands in the mail title or text is converted from text into
            SAP information (e.g., <code>&amp;VBAK-VBELN&amp;</code> becomes the
            order number) using the program <code>SAPMV45A</code> and routine
            <code>TEXT_SYMBOL_REPLACE</code>. Without it, no conversion
            happens: a test order (<code>20837</code>) in SOST showed the
            ampersand text and <strong>no document number</strong>.
          </div>
        </div>

        {/* <!-- Section 6: Default values & other fields --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> Default Values, Medium &amp; Processing Routines</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Dispatch Time</td><td>Controls <strong>when</strong> the output should be issued — we used <code>4</code> (send immediately)</td></tr>
              <tr><td>Transmission Medium</td><td>Specifies the <strong>type of output</strong>: printout, e-mail, fax, etc.</td></tr>
              <tr><td>Communication Strategy</td><td>The <strong>link between the SAP server and the mail server</strong> — every client has a mail server besides the SAP server (we used <code>CS01</code>)</td></tr>
              <tr><td>Mail Title and Text</td><td>Where we maintain the <strong>subject</strong> and the <strong>body text</strong> of the mail</td></tr>
              <tr><td>Processing Routines</td><td>The <strong>print program</strong>: gets the data from database tables to print in the output (in print preview from VA02: customer information, order number, order date, PO number, delivery date, customer number, payment terms, incoterms)</td></tr>
            </tbody>
          </table>
          <h3>Transmission Medium Values</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Value</th>
                <th>Medium</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>1</code></td><td>Printout</td></tr>
              <tr><td><code>2</code></td><td>Fax</td></tr>
              <tr><td><code>5</code></td><td>E-mail (external send)</td></tr>
              <tr><td><code>6</code></td><td>EDI — Electronic Data Interchange</td></tr>
              <tr><td><code>A</code></td><td>ALE — Application Linking and Enabling</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 EDI and ALE are used later in the course.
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
              <tr><td>What is the common T-code for output determination, and which table stores output?</td><td>NACE; the table is NAST</td></tr>
              <tr><td>Which NACE application is used for sales documents, delivery and billing?</td><td>V1 sales documents (order confirmation), V2 delivery, V3 billing</td></tr>
              <tr><td>Which transmission medium values do you know?</td><td>1 printout, 2 fax, 5 email (external send), 6 EDI, A ALE</td></tr>
              <tr><td>How is the mail subject built so that it shows the order number?</td><td>In Mail Title and Text, put the technical name between ampersands, e.g. &amp;VBAK-VBELN&amp; — VBAK is the table, VBELN the order number</td></tr>
              <tr><td>Why is Replacement of Text Symbols required?</td><td>It converts the ampersand text in the mail title and text into SAP data; without it the order number is not printed</td></tr>
              <tr><td>What is a communication strategy?</td><td>The link between the SAP server and the mail server (e.g., CS01)</td></tr>
              <tr><td>Which mail IDs must be maintained for the mail to work?</td><td>The company mail ID in the sales organization (Address tab) and the customer mail ID in the Customer Master (Address tab)</td></tr>
              <tr><td>Which T-code tracks whether a mail was sent?</td><td>SOST</td></tr>
              <tr><td>What does Access to Conditions do?</td><td>Checked: output records are determined with the condition technique. Unchecked: they are determined from the Customer Master with the DB0001 procedure assigned to the account group</td></tr>
              <tr><td>What does Cannot Be Changed do?</td><td>Prevents changing the output condition records in the sales document</td></tr>
              <tr><td>What does Multiple Issuing do?</td><td>Allows the same output to be issued multiple times</td></tr>
              <tr><td>What is Partner Independent Output?</td><td>Used mainly for mail: when checked each output goes to all partner functions regardless of the active one (and the partner function must be removed); otherwise order confirmation goes to sold-to, delivery to ship-to and invoice to bill-to</td></tr>
              <tr><td>What does Do Not Write Processing Log do?</td><td>When checked, the system does not display log information while issuing the output</td></tr>
              <tr><td>What is Change Output used for?</td><td>To send a different mail format to the customer whenever the sales order is changed</td></tr>
              <tr><td>What is the role of the print program in processing routines?</td><td>It gets the data from the database tables to print in the output</td></tr>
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
              <tr><td><span className="tcode">NACE</span></td><td>Common T-code for output determination (V1 sales, V2 delivery, V3 billing)</td></tr>
              <tr><td><span className="tcode">VV11</span></td><td>Create output condition records for sales documents (PA01)</td></tr>
              <tr><td><span className="tcode">SOST</span></td><td>Track whether the mail has been sent</td></tr>
              <tr><td><span className="tcode">OVT0</span></td><td>Customer account groups — assign output procedure DB0001 (as dictated)</td></tr>
              <tr><td><span className="tcode">VA02</span></td><td>Open an order to see the output print preview and Extras → Output → Header → Edit</td></tr>
              <tr><td>SPRO → Enterprise Structure → Definition → Sales and Distribution → Define Sales Organization</td><td>Maintain the company mail ID (Address tab)</td></tr>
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
              <tr><td>Output table / common T-code</td><td>NAST / NACE</td></tr>
              <tr><td>Mail output type</td><td>PA01, access sequence P001, Access to Conditions checked</td></tr>
              <tr><td>Change Output</td><td>Program FM06AEAND, form routine CHANGE_FLAG</td></tr>
              <tr><td>Replacement of Text Symbols</td><td>Program SAPMV45A, form routine TEXT_SYMBOL_REPLACE</td></tr>
              <tr><td>Default values</td><td>Dispatch time 4, medium 5 (email), partner function SP, communication strategy CS01</td></tr>
              <tr><td>Mail title</td><td>Language EN; subject with &amp;VBAK-VBELN&amp;; body text via Text → Hello</td></tr>
              <tr><td>Processing routine</td><td>Medium 5, program RVADOR01, form routine ENTRY, form RVORDER01</td></tr>
              <tr><td>Procedure step</td><td>Step 10 PA00, step 20 PA01</td></tr>
              <tr><td>Condition record</td><td>VV11, PA01, sales org P100, sales document type, language EN, output device LP01</td></tr>
              <tr><td>Customer account group procedure</td><td>DB0001 (standard group 0001, ours P001) — adds the Documents tab in the Customer Master</td></tr>
              <tr><td>Test results</td><td>PA01 appears in Extras → Output → Header → Edit; mail visible in SOST (order 20835); without text-symbol replacement order 20837 shows no number</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture introduced <strong>NACE</strong> as the common output
            T-code (table <code>NAST</code>; V1 sales, V2 delivery, V3 billing)
            and configured a <strong>mail output type PA01</strong> for the
            order confirmation: change-output and text-symbol-replacement
            programs, dispatch time 4, medium 5 (email), partner function SP,
            communication strategy CS01, a mail title using
            <code>&amp;VBAK-VBELN&amp;</code>, body text, processing routine and
            partner function, procedure step 20, and a VV11 condition record.
            The company and customer mail IDs must be maintained, and
            <strong>SOST</strong> shows whether the mail was sent. The class
            then explained the output type controls: Access to Conditions
            (condition technique vs. Customer Master with DB0001), Cannot Be
            Changed, Multiple Issuing, Partner Independent Output (sold-to,
            ship-to, bill-to), Do Not Write Processing Log, Change Output,
            Replacement of Text Symbols, Dispatch Time, Transmission Medium
            (1, 2, 5, 6, A), Communication Strategy, Mail Title and Text, and
            Processing Routines (the print program). Credit Management starts
            next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>NACE is the one-stop T-code</strong> for output; NAST stores what was issued</li>
            <li><strong>Mail needs more than the output type</strong>: communication strategy, mail title/text, company and customer mail IDs</li>
            <li><strong>Ampersand text only converts</strong> when the text-symbol replacement program is maintained</li>
            <li><strong>SOST is the mail tracker</strong> — absent mail means check the configuration</li>
            <li><strong>Access to Conditions</strong> decides where output records come from: condition technique or Customer Master</li>
            <li><strong>Sold-to / ship-to / bill-to</strong> receive order / delivery / invoice mails unless Partner Independent Output is checked</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> Credit Management begins.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 103 Notes — Mail Output for Order Confirmation &amp; Output Type Controls 🎓
      </p>
    </div>
  );
};

export default Freegoods103;
