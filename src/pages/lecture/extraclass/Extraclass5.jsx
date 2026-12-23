const Extraclass5 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-brown">
        <h1>🔐 Status Profile, Background Jobs &amp; Debugging</h1>
        <p>
          SAP SD | Status profile as an order release process — user status
          J001 / J002 / J003 with status numbers 10 / 20 / 30, forbidden
          business transactions, authorization codes (J_SALES, J_FINANCE),
          authorization object B_USER_STAT, assignment in VOV8, release with
          V.26 and the delivery / invoice blocks; background jobs — collective
          invoicing VF04 through SM36 (job wizard, program, variant) and SM37,
          with the invoices that failed; and debugging — finding the error
          through technical information, /h and break-point at message
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 1: Status profile concept --> */}
        <div className="card brown">
          <h2><span className="badge">1</span> What Is a Status Profile</h2>
          <div className="callout brown">
            💡 <strong>The status profile is an order release process.</strong>
            After the end user creates the sales order, the order is sent to an
            <strong>authorized person to cross-check and release</strong>.
            <strong>Only if the order is released will the system allow the
              delivery and the invoice to be created.</strong>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the lecture begins with "product proposal
            … status proposal is pending" — the product proposal topic is not
            covered in this recording; only the status profile, background jobs
            and debugging are.
          </p>
        </div>

        {/* <!-- Section 2: Status profile configuration --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Create the Status Profile and User Statuses</h2>
          <div className="stepper">
            <div className="step">Click <strong>Create (new entry)</strong> → status profile <strong><code>J_STATUS</code></strong> (heard "J status"), description, language → Enter.</div>
            <div className="step">Maintain the <strong>user statuses</strong> with status numbers:</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Status number</th>
                <th>User status</th>
                <th>Description</th>
                <th>Lowest – Highest</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>10</code></td><td><code>J001</code></td><td>User status — <strong>initial status</strong></td><td>10 – 20</td></tr>
              <tr><td><code>20</code></td><td><code>J002</code></td><td>Sales manager status</td><td>10 – 30</td></tr>
              <tr><td><code>30</code></td><td><code>J003</code></td><td>Finance manager status</td><td>10 – 30</td></tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step">Save → the pop-up "status profile not yet assigned to an allowed object type — assign now?" → <strong>Yes</strong>.</div>
            <div className="step">Scroll down (alphabetical order) and select <strong>Sales Order Header</strong> as the object type for this status profile → Save.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the status numbers <code>10</code>,
            <code>20</code>, <code>30</code> are the "status number" field; the
            lowest / highest values restrict which status numbers can be set
            next (the audio gives them as 10–20, 10–30 and 10–30; the finance
            manager can reset back to an earlier status, see Q&amp;A). The
            T-code for status profiles (usually <span className="tcode">BS02</span>)
            is not spoken in the audio. The profile name "J status" is written
            <code>J_STATUS</code>.
          </p>
        </div>

        {/* <!-- Section 3: Forbidden transactions --> */}
        <div className="card red">
          <h2><span className="badge">3</span> Business Transactions — Forbidden Settings per Status</h2>
          <div className="stepper">
            <div className="step">Main screen → <strong>User Status</strong> → double-click the status line → <strong>Business Transactions → New Entries</strong>.</div>
            <div className="step">Select <strong>Forbidden</strong> for the transactions you do not want to allow in that status. <strong>Forbidden means the system will not allow that transaction.</strong></div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Status</th>
                <th>Forbidden transactions</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>J001</code> — user status</td><td><strong>Create delivery</strong> and <strong>create billing document</strong></td><td>Neither delivery nor invoice until released</td></tr>
              <tr><td><code>J002</code> — sales manager status</td><td>Only <strong>create billing document</strong></td><td>Delivery and PGI allowed, invoice not</td></tr>
              <tr><td><code>J003</code> — finance manager status</td><td>Nothing</td><td>No restriction — invoice allowed</td></tr>
            </tbody>
          </table>
          <p>
            On re-opening a status the screen shows only the transactions you
            selected, not all of them.
          </p>
        </div>

        {/* <!-- Section 4: Authorization codes --> */}
        <div className="card teal">
          <h2><span className="badge">4</span> Authorization Codes</h2>
          <div className="stepper">
            <div className="step">Shortcut method: press <strong>F1</strong> → <strong>Customizing</strong> → continue without specifying a project → <strong>Define Authorization Key for Work Breakdown Structure</strong> → Continue.</div>
            <div className="step">New Entries → authorization codes <strong><code>J_FINANCE</code></strong> (finance manager) and <strong><code>J_SALES</code></strong> (sales manager) → Save.</div>
            <div className="step">In the status profile: <strong><code>J_SALES</code> against the sales manager status (20)</strong>, <strong><code>J_FINANCE</code> against the finance manager status (30)</strong>. For the <strong>user status (10) nothing</strong> is mentioned.</div>
          </div>
          <div className="callout teal">
            💡 <strong>Purpose:</strong> the authorization code is how users get
            authorization to release a status. The functional consultant sends
            the <strong>list of sales manager user IDs with code
              <code>J_SALES</code></strong> and the <strong>finance manager user
                IDs with code <code>J_FINANCE</code></strong> to Basis (e.g. each
            state has one sales manager responsible for releasing orders);
            <strong>Basis then gives the authorizations</strong>.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> "J finance / J sales" are written
            <code>J_FINANCE</code> / <code>J_SALES</code>. The F1 → Customizing
            shortcut path is spoken as shown; the exact T-code reached is not
            named in the audio.
          </p>
        </div>

        {/* <!-- Section 5: Basis authorization --> */}
        <div className="card purple">
          <h2><span className="badge">5</span> Authorization by Basis (For Reference Only)</h2>
          <div className="callout red">
            ⚠️ <strong>This is Basis's role, not ours</strong> — the instructor
            showed it only for understanding; do not take detailed notes.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Where</td><td><span className="tcode">SU01</span> → user ID → Roles → role → change mode → Authorizations → Change Authorization Data → add <strong>manually</strong></td></tr>
              <tr><td>Authorization object for status profile</td><td><strong><code>B_USER_STAT</code></strong> (remember this)</td></tr>
              <tr><td>Fields</td><td>Activity (as spoken "create or generate"); <strong>authorization key</strong> (<code>J_SALES</code>); <strong>object category</strong> = sales document header (<code>VBK</code>, "sales order header"); <strong>status profile</strong> = <code>J_STATUS</code></td></tr>
              <tr><td>Result</td><td>A user with key <code>J_SALES</code> can release only the status that carries <code>J_SALES</code> — the sales manager status</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 6: VOV8 assignment + process --> */}
        <div className="card green">
          <h2><span className="badge">6</span> Assign to the Order Type (VOV8) and Run the Process</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">VOV8</span> → your order type (<code>JJOR</code>) → assign the <strong>status profile <code>J_STATUS</code></strong> → Save.</div>
            <div className="step"><span className="tcode">VA01</span> → order type <code>JJOR</code>, sales area <code>J100</code> / <code>J1</code> / <code>J1</code>, customer <code>100553</code>, material <code>1500</code>, quantity <code>100</code>. <strong>Header → Status tab → Object status</strong> (scroll down): <code>J001</code> user status, <code>J002</code> sales manager status, <code>J003</code> finance manager status (numbers 10, 20, 30).</div>
            <div className="step">You <strong>cannot jump directly</strong> to another status — the system says you can release only the next (second) status. The order is saved in <strong>user status</strong>.</div>
            <div className="step">Try to create the delivery → <strong>"Create delivery not allowed"</strong>.</div>
          </div>
          <h3>Release by the Sales Manager (V.26)</h3>
          <div className="stepper">
            <div className="step">The sales manager uses a separate T-code <span className="tcode">V.26</span> (selection of sales orders by object status) → status <code>J001</code> (current status) → scroll down to <strong>User status</strong> → Execute → the orders waiting for release come.</div>
            <div className="step">Open the order → <strong>Header → Status → Object status</strong> → release (select the sales manager status) → Save.</div>
            <div className="step">Now the <strong>delivery is allowed</strong> and PGI can be done. Creating the invoice → <strong>not processed</strong>: Edit → Log → <strong>"Create billing document not allowed"</strong> (user status <code>J002</code>).</div>
          </div>
          <h3>Release by the Finance Manager</h3>
          <div className="stepper">
            <div className="step">The finance manager uses <span className="tcode">V.26</span> with status <code>J002</code> (only orders the sales manager has already released) → Execute → open the order.</div>
            <div className="step">Header → Status → Object status → select the <strong>finance manager status</strong> → Save. Now the <strong>invoice can be created</strong>.</div>
            <div className="step">After practice, <strong>remove the status profile</strong> (from the order type) — it was for practice only.</div>
          </div>
        </div>

        {/* <!-- Section 7: Q&A from class --> */}
        <div className="card cyan">
          <h2><span className="badge">❓</span> Doubts Clarified in Class</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Can the finance manager also have the sales manager authorization?</td><td>He can go back to the sales manager status (reset back), but he cannot directly release the sales manager status</td></tr>
              <tr><td>Who can release what?</td><td>Initially the order is in user status; the <strong>normal end user cannot release anything</strong> (no authorization); the <strong>sales manager releases the second status</strong>; the <strong>finance manager releases from the second to the third status</strong></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 8: Background jobs concept --> */}
        <div className="card gold">
          <h2><span className="badge">7</span> What Are Background Jobs</h2>
          <div className="callout gold">
            💡 <strong>Background jobs help to do transactions automatically
              in the background.</strong> Example: the <strong>collective
                processing of invoices (<span className="tcode">VF04</span>)</strong>
            done as a background job.
          </div>
          <p>
            Users do not run these manually; they schedule them so they run
            automatically in the background (e.g. every day).
          </p>
        </div>

        {/* <!-- Section 9: Background job demo --> */}
        <div className="card indigo">
          <h2><span className="badge">8</span> Background Job for VF04 — Step by Step</h2>
          <div className="stepper">
            <div className="step"><strong>Prepare deliveries due for billing:</strong> create orders and deliveries for customers <code>100553</code> and <code>100554</code> up to <strong>PGI only — no invoice</strong>. (For the Pune customer <code>100554</code>, untick the practice setting "IGST as mandatory" — a Pune customer gets CGST and SGST.) Two deliveries from this plus one earlier = <strong>three deliveries due</strong>.</div>
            <div className="step"><span className="tcode">VF04</span> → date range (1st July to 3rd July), billing type <code>JF2</code>, sales organization <code>J100</code> → Execute → the three due deliveries are listed.</div>
            <div className="step"><strong>Find the program name:</strong> in the initial screen of VF04 go to <strong>System → Status</strong> — the program is <code>SDBILLDL</code>.</div>
            <div className="step"><strong>Create the variant:</strong> in VF04 enter only <strong>billing type and sales organization — no dates</strong> → Go to Variants → <strong>Save as Variant</strong> → name <code>JVAR123</code>, description "VF04 variant only for background processing", tick <strong>background processing only</strong> → Save. The job will take these two fields by default; otherwise other deliveries come too.</div>
            <div className="step"><span className="tcode">SM36</span> → job name <code>J_BILL1</code> → click <strong>Job Wizard</strong> → Continue through the first screens (job name again, <strong>ABAP program step</strong> by default).</div>
            <div className="step">Fourth screen: ABAP <strong>program name <code>SDBILLDL</code></strong> and <strong>variant <code>JVAR123</code></strong> → Continue → select <strong>Immediately</strong> → keep continuing → <strong>Complete</strong>. The message "job saved with status released" appears.</div>
            <div className="step"><span className="tcode">SM37</span> → job name → Execute → status <strong>Finished</strong>.</div>
          </div>
          <div className="callout indigo">
            💡 <strong>Result:</strong> out of three deliveries <strong>two
              invoices were created</strong>; one delivery was not processed — in
            VF04 → Edit → Log the message shows the document is <strong>incomplete,
              so billing cannot be carried out</strong>. Invoices created are
            checked in <span className="tcode">VF05</span> (list of billing
            documents) for the billing type and date.
          </div>
          <h3>Second Run for All Deliveries</h3>
          <div className="stepper">
            <div className="step">Create a second variant <code>JVAR999</code> (billing type + sales organization only), then <span className="tcode">SM36</span> → job <code>J_BILL2</code> → job wizard → same program <code>SDBILLDL</code>, variant <code>JVAR999</code> → Immediately → Complete.</div>
            <div className="step"><span className="tcode">SM37</span> → <code>J_BILL2</code> → finished. In VF04 only the deliveries with problems remain — the log shows <strong>"incorrect / cannot be created"</strong> and, for some, <strong>POD (proof of delivery) confirmation is required</strong> before billing. The others were created as invoices (three in the list; the VF05 date selection differs, so check without the date).</div>
          </div>
          <div className="callout brown">
            💡 <strong>Does the variant have to be created every time?</strong>
            <strong>No — the variant is common every day.</strong> In VF04 the
            variant carries no dates; if you have a specific billing type,
            mention it with the sales organization. Every day the job runs and,
            if the system finds deliveries due, it creates the invoices.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> job names "J bill one / J bill two" are
            written <code>J_BILL1</code> / <code>J_BILL2</code>. The dates (1 to
            3 July, "3/7 2024") and the exact count of invoices in the second
            run are rough in the audio. The POD standard code
            (<span className="tcode">VLPOD</span>) is not spoken. "Billing type
            <code>JF2</code>" and "sales organization <code>J100</code>" are the
            demo's values.
          </p>
        </div>

        {/* <!-- Section 10: Debugging concept --> */}
        <div className="card pink">
          <h2><span className="badge">9</span> What Is Debugging</h2>
          <div className="callout pink">
            💡 <strong>Debugging helps to find out the errors — especially
              enhancement errors.</strong> The name itself says it: finding the bug
            or error.
          </div>
          <p>
            Normally an error message tells you the problem. But sometimes you
            get an error and <strong>do not know what the problem is</strong>; in
            that case you go in reverse and find out what is being checked, with
            the help of debugging.
          </p>
        </div>

        {/* <!-- Section 11: Debugging example --> */}
        <div className="card red">
          <h2><span className="badge">10</span> The Debugging Process — Error Message Example</h2>
          <div className="callout red">
            📖 <strong>Example set-up:</strong> in <span className="tcode">VOV8</span>
            the order type has <strong>check division = 2</strong> (error) and
            item division checking. Create an order with the header in division
            <code>J2</code> and the item in division <code>J1</code> → error:
            <strong>"Division J2 in the header deviates from division J1 in the
              item"</strong>.
          </div>
          <div className="stepper">
            <div className="step"><strong>Double-click the error</strong> (if it is a pop-up, click the question-mark symbol) → click <strong>Technical Information</strong>.</div>
            <div className="step">Note the <strong>application area (message ID) <code>V1</code></strong>, the <strong>message number <code>370</code></strong> and the <strong>message type <code>E</code></strong> (error).</div>
            <div className="step">Go back to the transaction where the error occurs (<span className="tcode">VA01</span>). Enter customer, material, quantity — <strong>but do not press Enter</strong>, because Enter throws the error.</div>
            <div className="step"><strong>Type <code>/h</code> in the command bar → Enter</strong> → message "debugging switched on" → Enter again.</div>
            <div className="step">In the debugger go to <strong>Breakpoints → Break-point at → Message</strong> → <strong>ID <code>V1</code></strong>, <strong>message number <code>370</code></strong>, <strong>message type <code>E</code></strong> → Continue → the break-point is set → Save.</div>
            <div className="step">Create the order again and press Enter → the system <strong>stops at the place where the error is thrown</strong>. The code shows the check — if the item division (<code>VBAP-SPART</code>) is not equal to the header division (<code>VBAK-SPART</code>), then give message <code>E 370</code>.</div>
            <div className="step">If you do not understand the code, <strong>sit with the ABAPer</strong> to know what it is checking and why it throws the error.</div>
            <div className="step"><strong>Delete all break-points</strong> (Breakpoints → delete all) → Save. Otherwise it will take you to the same place every time.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Common mistake:</strong> pressing Enter before
            <code>/h</code> — the error comes and the break-point is missed.
            Enter <code>/h</code> <strong>before the error occurs</strong>.
          </div>
        </div>

        {/* <!-- Section 12: Message types --> */}
        <div className="card orange">
          <h2><span className="badge">11</span> Warning and Information Messages</h2>
          <p>
            With <strong>check division = 1</strong> in VOV8 the same message
            appears as a <strong>pop-up information message</strong> instead of an
            error — "Division J2 in the header deviates from division J1 in the
            item". Click the question mark → Technical Information → same
            <code>V1 370</code>, but the <strong>message type is <code>I</code></strong>.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Message type</th>
                <th>Meaning</th>
                <th>How it appears</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>E</code></td><td>Error message</td><td>Stops the process (red)</td></tr>
              <tr><td><code>W</code></td><td>Warning message</td><td>Yellow symbol</td></tr>
              <tr><td><code>I</code></td><td>Information message</td><td>Pop-up information</td></tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step">Repeat the same process — <code>/h</code> before pressing Enter → Break-point at Message → ID <code>V1</code>, number <code>370</code>, <strong>message type <code>I</code></strong> (use <code>W</code> for a warning) → Continue → Save → create the order again → the debugger stops where <code>I 370</code> is raised.</div>
            <div className="step">Delete all break-points → Save.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "I-370" and "E-370" for the
            message with ID <code>V1</code>; the message type letter (E / W / I)
            must match what the technical information shows. After this the
            instructor announced a doubt-clearing session on the weekend
            (interview doubts); the timing was to be informed later.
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
              <tr><td>What is a status profile?</td><td>An order release process — after the end user creates the sales order it goes to an authorized person to cross-check and release; only when released does the system allow delivery and invoice</td></tr>
              <tr><td>How is the status profile configured?</td><td>Create the status profile with user statuses and status numbers (10, 20, 30) → assign to the object type sales order header → set forbidden business transactions per status → authorization codes → assign the profile to the order type in VOV8</td></tr>
              <tr><td>What does "forbidden" mean in a status?</td><td>The business transaction (e.g. create delivery, create billing document) is not allowed in that status</td></tr>
              <tr><td>Which settings did you use for the three statuses?</td><td>User status: delivery and billing forbidden; sales manager status: billing forbidden; finance manager status: nothing forbidden</td></tr>
              <tr><td>What is the authorization code used for?</td><td>To give users authorization to release a status — J_SALES against the sales manager status, J_FINANCE against the finance manager status; Basis assigns it to user IDs</td></tr>
              <tr><td>What is the authorization object for status profile?</td><td>B_USER_STAT (authorization key, object category sales document header, status profile)</td></tr>
              <tr><td>How does the manager release orders?</td><td>With T-code V.26 — select by status, open the order, set the next object status in the header status tab</td></tr>
              <tr><td>Who can release which status?</td><td>The end user cannot release anything; the sales manager releases the second status; the finance manager releases from the second to the third status</td></tr>
              <tr><td>What are background jobs?</td><td>Jobs that run transactions automatically in the background, e.g. collective invoice processing VF04</td></tr>
              <tr><td>How do you schedule a background job?</td><td>SM36 — job name, job wizard, ABAP program step with the program name (System → Status) and a variant, start immediately / date and time → complete; check with SM37</td></tr>
              <tr><td>What is a variant and must it be created daily?</td><td>A saved set of inputs (billing type and sales organization, no dates) — it is common and is created once; the job runs daily and creates invoices if deliveries are due</td></tr>
              <tr><td>Which T-code shows the status of a background job?</td><td>SM37</td></tr>
              <tr><td>Why would a delivery not get an invoice in the job?</td><td>It is incomplete, or POD (proof of delivery) confirmation is required — check the log in VF04</td></tr>
              <tr><td>What is debugging?</td><td>Finding out errors, especially enhancement errors, by stopping the program where the message is thrown</td></tr>
              <tr><td>How do you debug an error message?</td><td>Technical information of the error (ID, number, type) → in the transaction enter /h before the error → Breakpoints → Break-point at → Message with ID, number and type → Continue → repeat the step to stop at the code → delete the break-points</td></tr>
              <tr><td>What are the message types?</td><td>E error, W warning (yellow), I information</td></tr>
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
              <tr><td><span className="tcode">BS02</span></td><td>Create the status profile (standard code — not spoken in the audio)</td></tr>
              <tr><td><span className="tcode">VOV8</span></td><td>Assign the status profile to the order type; check division settings used in the debugging example</td></tr>
              <tr><td><span className="tcode">SU01</span></td><td>Basis — user roles and the B_USER_STAT authorization (for reference)</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the order — status tab and the debugging example</td></tr>
              <tr><td><span className="tcode">V.26</span></td><td>Select orders by status and release them (sales manager and finance manager)</td></tr>
              <tr><td><span className="tcode">VL01N</span></td><td>Delivery and PGI (standard code; the audio says "create delivery")</td></tr>
              <tr><td><span className="tcode">VF04</span></td><td>Collective processing of invoices — the transaction run in the background</td></tr>
              <tr><td><span className="tcode">SM36</span></td><td>Create (schedule) a background job — job wizard</td></tr>
              <tr><td><span className="tcode">SM37</span></td><td>Check the status of a background job</td></tr>
              <tr><td><span className="tcode">VF05</span></td><td>List of billing documents — check the invoices created by the job</td></tr>
              <tr><td><span className="tcode">/h</span></td><td>Command-bar entry that switches the debugger on</td></tr>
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
              <tr><td>Status profile</td><td><code>J_STATUS</code> — object type sales order header</td></tr>
              <tr><td>User statuses</td><td>10 <code>J001</code> user status (initial; 10–20); 20 <code>J002</code> sales manager (10–30); 30 <code>J003</code> finance manager (10–30)</td></tr>
              <tr><td>Forbidden transactions</td><td><code>J001</code>: create delivery, create billing document; <code>J002</code>: create billing document; <code>J003</code>: none</td></tr>
              <tr><td>Authorization codes</td><td><code>J_SALES</code> on status 20; <code>J_FINANCE</code> on status 30; none on status 10</td></tr>
              <tr><td>Authorization object</td><td><code>B_USER_STAT</code> — key <code>J_SALES</code>, object category sales document header (<code>VBK</code>), status profile <code>J_STATUS</code></td></tr>
              <tr><td>Assignment</td><td><span className="tcode">VOV8</span> → order type <code>JJOR</code> → status profile <code>J_STATUS</code>; remove after practice</td></tr>
              <tr><td>Release T-code</td><td><span className="tcode">V.26</span> — sales manager selects status <code>J001</code>; finance manager selects <code>J002</code></td></tr>
              <tr><td>Background job demo</td><td>Program <code>SDBILLDL</code> (VF04, found through System → Status); variants <code>JVAR123</code>, <code>JVAR999</code> (billing type <code>JF2</code> + sales organization <code>J100</code>, no dates); jobs <code>J_BILL1</code>, <code>J_BILL2</code>; start immediately; check in SM37</td></tr>
              <tr><td>Job result</td><td>First job: 2 invoices of 3 deliveries (one incomplete); second job: remaining deliveries — some failed (incomplete / POD required)</td></tr>
              <tr><td>Debugging example</td><td>Error <code>V1</code> <code>370</code>, type <code>E</code> (check division = 2); with check division = 1 type <code>I</code>; header <code>VBAK-SPART</code> not equal to item <code>VBAP-SPART</code></td></tr>
              <tr><td>Debugging steps</td><td><code>/h</code> before the error → Breakpoints → Break-point at Message (ID, number, type) → repeat step → delete break-points</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The <strong>status profile</strong> is an order release process:
            the order created by the end user is in user status
            (<code>J001</code>, number 10) and cannot be delivered or invoiced
            until an authorized person releases it. The profile
            <code>J_STATUS</code> is created with three user statuses — user
            (10), sales manager (<code>J002</code>, 20) and finance manager
            (<code>J003</code>, 30) — and assigned to the object type sales
            order header. Business transactions are set to <em>forbidden</em>:
            delivery and billing in the user status, billing in the sales
            manager status, nothing in the finance manager status. The
            authorization codes <code>J_SALES</code> and <code>J_FINANCE</code>
            are created through the customizing shortcut and put against the
            statuses; Basis assigns them to user IDs through the authorization
            object <code>B_USER_STAT</code>. The profile is assigned to the
            order type in <span className="tcode">VOV8</span>. In the demo the
            delivery was blocked in user status; the sales manager released the
            order with <span className="tcode">V.26</span>, delivery and PGI worked
            but the invoice did not; the finance manager then released the
            third status and the invoice was allowed. <strong>Background
              jobs</strong> run transactions automatically: for
            <span className="tcode">VF04</span> the program (<code>SDBILLDL</code>)
            is found through System → Status, a variant with billing type and
            sales organization (no dates) is saved, the job is created in
            <span className="tcode">SM36</span> with the job wizard, started
            immediately and checked in <span className="tcode">SM37</span> — the
            variant is common for every day and invoices are created for the
            deliveries due, while incomplete or POD-pending deliveries stay
            unbilled. <strong>Debugging</strong> finds out errors (especially
            enhancement errors): note the application area, message number and
            type from the technical information, enter <code>/h</code> in the
            command bar before the error occurs, set a break-point at the
            message with that ID, number and type (E, W or I), repeat the step
            to stop in the code (for example header division not equal to item
            division gives <code>E 370</code>), and delete the break-points
            afterwards.
          </p>
        </div>

        {/* <!-- Best Practice --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways</h2>
          <ul>
            <li><strong>Status profile = order release process</strong> — forbidden transactions per status decide what is blocked until release</li>
            <li><strong>Authorization is Basis's job</strong>; the consultant provides the authorization codes (<code>J_SALES</code>, <code>J_FINANCE</code>) and the user ID lists; the object is <code>B_USER_STAT</code></li>
            <li><strong>Release with V.26</strong>; the end user cannot release; finance can reset back but not release the sales manager status directly</li>
            <li><strong>Background variant has no dates</strong> — one common variant works every day; check results in SM37 and the VF04 log</li>
            <li><strong>Debugging: /h before the error</strong>, break-point at message with ID + number + type, and delete the break-points afterwards</li>
          </ul>
        </div>
      </div>
      <p className="footer-note">
        Status Profile, Background Jobs &amp; Debugging Notes 🎓
      </p>
    </div>
  );
};

export default Extraclass5;
