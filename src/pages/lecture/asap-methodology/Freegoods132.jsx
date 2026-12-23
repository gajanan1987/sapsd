const Freegoods132 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-orange">
        <h1>🚀 Lecture 132 — ASAP Phases 4 &amp; 5, Support Scenario and Interview Pattern</h1>
        <p>
          SAP SD | Final Preparation (user training, UAT sign-off, transport to
          production, cutover with SHDB recording and BAPI upload, cutover
          strategy), Go Live and Support (three months post-production
          support), the support project (kickoff, SLA, change request, KT,
          ticketing tool, ticket statuses, pre-production server) and the
          normal interview pattern
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 131 covered phase 2 (Business Blueprint) and phase 3
            (Realization). In Realization the final testing is done in the
            quality server and the <strong>user manual</strong> and
            <strong>configuration document</strong> are prepared. Today the
            ASAP methodology is <strong>completed</strong> with phase 4
            <strong>Final Preparation</strong> and phase 5
            <strong>Go Live and Support</strong>, followed by the
            <strong>support project scenario</strong> and the
            <strong>interview pattern</strong>. This is the <strong>last class
              of the course</strong>.
          </div>
          <div className="flow">
            <div className="flow-step done">1. Project Preparation</div>
            <span className="arrow">→</span>
            <div className="flow-step done">2. Business Blueprint</div>
            <span className="arrow">→</span>
            <div className="flow-step done">3. Realization</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">4. Final Preparation (today)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">5. Go Live and Support (today)</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Phase</th>
                <th>Time in the 6-month project</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>2. Business Blueprint</td><td><strong>3 months</strong> (2 requirement gathering + 1 BBP document and sign-off)</td></tr>
              <tr><td>3. Realization</td><td><strong>2 months</strong></td></tr>
              <tr><td>4. Final Preparation</td><td><strong>Last 1 month</strong> (user training takes 15 days)</td></tr>
              <tr><td>5. Go Live and Support</td><td>After go-live, <strong>3 months of post-production support</strong></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 1: User training --> */}
        <div className="card purple">
          <h2><span className="badge">4</span> Phase 4 — Final Preparation: Activity 1 — User Training (15 Days)</h2>
          <div className="callout purple">
            💡 Consultants give <strong>training to the users</strong> using the
            <strong>user manual document</strong> prepared in Realization. Five
            months of the six are over (3 BBP + 2 Realization); the last month
            is Final Preparation.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Training on</th>
                <th>Content in SAP SD</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Master data</strong></td><td>Customer master, material master, CMIR, condition master</td></tr>
              <tr><td><strong>Transaction data (processes)</strong></td><td>Standard process, rush order, return, credit memo, debit memo, consignment, free of charge, contract process, scheduling agreement (if they have it), third party, IPO, STO</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 2: UAT --> */}
        <div className="card teal">
          <h2><span className="badge">4.2</span> Activity 2 — UAT Sign-Off</h2>
          <div className="callout teal">
            💡 <strong>UAT = User Acceptance Test.</strong> After training, the
            <strong>core user tests all the scenarios</strong> and, if
            everything is fine, gives the <strong>UAT sign-off</strong>.
          </div>
          <p className="note-text">
            📌 <strong>Correction:</strong> the instructor first says the core
            user tests "in development server" and immediately corrects it to
            the <strong>quality server</strong>. The notes use the quality
            server.
          </p>
        </div>

        {/* <!-- Section 3: Transport to production --> */}
        <div className="card indigo">
          <h2><span className="badge">4.3</span> Activity 3 — Transport the Requests to Production</h2>
          <div className="callout indigo">
            💡 After UAT sign-off, <strong>Basis transports all the requests
              from the quality server to the production server</strong>.
            Consultants do not do this.
          </div>
        </div>

        {/* <!-- Section 4: Cutover --> */}
        <div className="card orange">
          <h2><span className="badge">4.4</span> Activity 4 — Cutover Activity</h2>
          <div className="callout orange">
            💡 <strong>Cutover = uploading master data and open transaction
              data from the legacy system into SAP</strong>, after the requests
            have reached the production server.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Uploaded</th>
                <th>What exactly</th>
                <th>Remark</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Master data</strong></td><td>Customer master and condition master</td><td>Most clients do not have CMIR, so these two are the common uploads; the <strong>material master is handled by MM</strong></td></tr>
              <tr><td><strong>Open transaction data</strong></td><td>Open inquiries, open quotations, open contracts, open orders — in this sequence</td><td>Open deliveries are generally <strong>not uploaded</strong> — core users are asked to close them; open invoices are also closed by core users (i.e. create the invoice)</td></tr>
            </tbody>
          </table>

          <h3>Functional Consultant's Role in Cutover</h3>
          <div className="stepper">
            <div className="step"><strong>Do a recording</strong> for each object separately — customer master, condition master, open inquiries, open quotations, open contracts, open orders — with <span className="tcode">SHDB</span>.</div>
            <div className="step">While recording, prepare <strong>Excel sheet 1</strong> listing the fields entered in the recording, in the same sequence → send it to the <strong>core user</strong>, who fills in the legacy data in this format.</div>
            <div className="step">Prepare <strong>Excel sheet 2</strong> with the recording name and <strong>every field with its technical name</strong> → send it to the <strong>ABAPer</strong>.</div>
            <div className="step">The ABAPer develops a <strong>BAPI program</strong>, assigns it a <strong>T-code</strong> (e.g. similar to the recording name) and sends the T-code to the functional consultant.</div>
            <div className="step">Consultants <strong>do not have access to the production server</strong> — they take the <strong>core user's credentials</strong>, log in to production, execute the T-code, give the <strong>file name of the Excel file the core user sent</strong> when the system asks, and the data is uploaded from the legacy Excel into SAP.</div>
            <div className="step">Repeat for the condition master, open inquiries, open quotations, open contracts and open orders.</div>
          </div>
        </div>

        {/* <!-- Section 5: SHDB demo --> */}
        <div className="card gold">
          <h2><span className="badge">🧪</span> Demo — SHDB Recording for the Customer Master (PXD01)</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">SHDB</span> → <strong>New Recording</strong> → recording name <code>PXD01</code>, transaction code <code>XD01</code> → Start Recording.</div>
            <div className="step">Header: company code <code>P100</code>, sales organization <code>P100</code>, distribution channel <code>P1</code>, division <code>P1</code>, account group <code>0001</code> → Enter.</div>
            <div className="step">General data: name, search term, city, country, language <code>EN</code>, postal code, <strong>transportation zone</strong>.</div>
            <div className="step">Company code data: <strong>reconciliation account</strong> <code>140000</code> (spoken "1,40,000").</div>
            <div className="step">Sales area data: <strong>shipping</strong> — shipping condition <code>01</code>, delivering plant <code>P100</code>; <strong>billing</strong> — Incoterms 1 and 2, terms of payment, account assignment group <code>01</code>, tax classification → Save.</div>
            <div className="step">Only the <strong>mandatory / important fields</strong> are entered in the recording.</div>
          </div>
          <h3>Excel Sheet 2 for the ABAPer — Field → Technical Name</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>Table-field</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Company code</td><td><code>KNB1-BUKRS</code></td></tr>
              <tr><td>Sales organization</td><td><code>KNVV-VKORG</code></td></tr>
              <tr><td>Distribution channel</td><td><code>KNVV-VTWEG</code></td></tr>
              <tr><td>Division</td><td><code>KNVV-SPART</code></td></tr>
              <tr><td>Account group</td><td><code>KNA1-KTOKD</code></td></tr>
              <tr><td>Name</td><td><code>KNA1-NAME1</code></td></tr>
              <tr><td>Search term</td><td><code>KNA1-SORTL</code></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Corrections:</strong> the audio says "KNV1, VUKRS" for the
            company code and "VTWG" for the distribution channel; the correct
            technical names are <code>KNB1-BUKRS</code> and
            <code>KNVV-VTWEG</code>. The instructor gave only some fields as
            examples — in the real sheet <strong>all the recorded fields</strong>
            are listed with technical names. The sheet also carries the
            recording name <code>PXD01</code>.
          </p>
        </div>

        {/* <!-- Section 6: Cutover strategy --> */}
        <div className="card red">
          <h2><span className="badge">4.5</span> Cutover Strategy, Downtime and Cutover Period</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Term</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Cutover strategy</strong></td><td>The <strong>planning of when to upload the data</strong> from legacy to SAP</td></tr>
              <tr><td><strong>Downtime</strong></td><td>During the upload the <strong>client stops the business</strong> — no new transaction should happen</td></tr>
              <tr><td><strong>Cutover period</strong></td><td>The time taken to upload the data — generally <strong>two days</strong></td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Planning:</strong> cutover is usually planned for
            <strong>Saturday and Sunday</strong>. Sunday is a holiday for
            clients anyway; if a client also works on Saturday, the client
            stops business that Saturday.
          </div>
        </div>

        {/* <!-- Section 7: Go live --> */}
        <div className="card green">
          <h2><span className="badge">5</span> Phase 5 — Go Live and Support</h2>
          <div className="callout green">
            ✅ After the cutover activity <strong>go live is declared</strong>:
            from that date the <strong>client starts using SAP</strong>.
            After go-live the consultants stay and give
            <strong>three months of post-production support</strong>.
          </div>
          <p>
            The implementation therefore takes about <strong>6 + 3 = 9 months</strong>
            in total. This completes the five ASAP phases: Project Preparation,
            Business Blueprint, Realization, Final Preparation, Go Live and
            Support.
          </p>
        </div>

        {/* <!-- Section 8: Support project --> */}
        <div className="card cyan">
          <h2><span className="badge">S1</span> The Support Project — Who Supports After Go-Live</h2>
          <div className="callout cyan">
            💡 After the nine months, the client decides on a <strong>support
              project</strong>. Most clients give the first year's support to the
            <strong>same company that implemented SAP</strong> (here TCS), but
            for understanding the lecture takes a <strong>separate support
              partner — Infosys</strong>, with <strong>Alkem Laboratories</strong>
            as the client.
          </div>
          <h3>Kickoff Meeting of the Support Project</h3>
          <div className="callout blue">
            📖 Whenever a support partner gets a new support project it holds a
            <strong>kickoff meeting</strong> (kickoff = starting of the
            project). Infosys management invites <strong>all the consultants
              who will work on the project</strong> and covers:
            <br />• <strong>Introduction about the client</strong>
            <br />• <strong>Rules and regulations of the client</strong>
            <br />• <strong>Roles and responsibilities of the consultants</strong>
            <br />• <strong>Team size</strong> (for interviews say <strong>30</strong>: SD 10, FICO 10, and so on)
            <br />• <strong>Support period</strong> and <strong>starting date</strong>
          </div>
        </div>

        {/* <!-- Section 9: SLA --> */}
        <div className="card brown">
          <h2><span className="badge">S2</span> SLA — Service Level Agreement</h2>
          <div className="callout brown">
            💡 For every support project there is an agreement between the
            <strong>client and the support partner — the SLA (Service Level
              Agreement)</strong>. As a consultant you must know two things from
            it: <strong>priority of tickets</strong> and
            <strong>change request</strong>.
          </div>
          <h3>1. Priority of Tickets and Resolution Time</h3>
          <div className="four-grid">
            <div className="mini-card mc-red">
              <h4>High priority</h4>
              <p>Solve within <strong>4 hours</strong></p>
            </div>
            <div className="mini-card mc-orange">
              <h4>Medium priority</h4>
              <p>Solve within <strong>24 hours</strong></p>
            </div>
            <div className="mini-card mc-teal">
              <h4>Low priority</h4>
              <p>Solve within <strong>48 hours</strong></p>
            </div>
          </div>
          <p className="note-text">
            📌 These times differ from project to project; 4 / 24 / 48 hours
            are the general values. The SLA also lists <strong>which kind of
              issues fall under high, medium and low priority</strong>, and
            consultants should know this.
          </p>
          <h3>2. Change Request</h3>
          <div className="callout gold">
            📖 <strong>Change request</strong> = <strong>anything new the
              client asks for that is not in the existing configuration</strong>
            (not part of the implementation).
          </div>
          <div className="stepper">
            <div className="step">Consultants prepare a <strong>change request document</strong>: what the issue is, what the requirement is, and <strong>how many days it will take</strong> — functional days and technical days.</div>
            <div className="step">Send it to the <strong>core user</strong>. <strong>If the core user approves</strong>, the consultants start the work.</div>
            <div className="step">Change requests are <strong>charged separately</strong>, not in the regular support price. Example: Infosys charges <strong>15 crores a year</strong> to Alkem only for the <strong>day-to-day regular errors</strong>; new requirements are extra.</div>
          </div>
          <div className="callout blue">
            📖 <strong>Question in class:</strong> "Who is responsible for the
            change request — isn't it a financial decision?" <strong>Answer:</strong>
            the consultants prepare and send the effort / commercials (functional
            and technical days) to the core user; <strong>the core user takes
              the call</strong> and, if accepted, the work starts.
          </div>
        </div>

        {/* <!-- Section 10: KT --> */}
        <div className="card pink">
          <h2><span className="badge">S3</span> KT — Knowledge Transfer Process</h2>
          <div className="callout pink">
            💡 After the kickoff meeting all support consultants <strong>go to
              the client's place for KT (Knowledge Transfer)</strong>.
          </div>
          <div className="flow">
            <div className="flow-step">Core users hand over the configuration document</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">Consultants read it and do a system study</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">Prepare understanding document</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">Give reverse KT to core users</div>
          </div>
          <div className="stepper">
            <div className="step">The <strong>core users hand over the configuration document</strong> prepared during implementation (screenshots of all configurations) to the support consultants.</div>
            <div className="step">Consultants go through it and simultaneously <strong>check the development server configurations</strong> — this is the <strong>system study</strong>.</div>
            <div className="step">Doubts can be clarified with the <strong>TCS (implementation) consultants</strong>, who are also present during KT; if they are not physically available, the core user connects a call.</div>
            <div className="step">After the system study, consultants prepare an <strong>understanding document</strong> and give <strong>reverse KT to the core users</strong>.</div>
            <div className="step">After KT the consultants <strong>go back to the support partner (Infosys)</strong> and start supporting the client.</div>
          </div>
        </div>

        {/* <!-- Section 11: Ticket flow --> */}
        <div className="card indigo">
          <h2><span className="badge">S4</span> Day-to-Day Support — Ticket Process</h2>
          <div className="stepper">
            <div className="step"><strong>End user</strong> gets the error first in day-to-day business and sends it to the <strong>core user</strong>.</div>
            <div className="step">The <strong>core user analyses</strong> it. If it is a <strong>user (manual) mistake</strong>, the core user solves it. If it is a <strong>configuration-related issue</strong>, the core user places a <strong>ticket in the ticketing tool</strong>.</div>
            <div className="step">The system generates the <strong>ticket number</strong>, <strong>ticket date and time</strong>; the core user mentions the <strong>module</strong>, the <strong>priority</strong> (high / medium / low), the <strong>status</strong> (initially <strong>Open</strong>), the <strong>ticket description</strong> and <strong>attachments</strong> (error screenshots). The ticket goes to the support consultants, who see the details in their ticketing tool.</div>
            <div className="step">The consultant sends an <strong>acknowledgement to both the core user and the end user within 15 minutes</strong> (the ticketing tool has a mail option) and starts analysing. The status changes from Open to <strong>Work in Process</strong>.</div>
            <div className="step"><strong>Analyse in the pre-production server:</strong> repeat what the end user did in production. The error will appear here too because <strong>pre-production is a mirror image of production</strong> (same data; Basis takes backups frequently). Consultants <strong>have no access to the production server</strong>, so pre-production is used.</div>
            <div className="step"><strong>Fix:</strong> go to the <strong>development server</strong>, make the necessary configuration and save it in a <strong>new request</strong>; transport the request to the <strong>quality server and pre-production server</strong>.</div>
            <div className="step">Ask the <strong>core user and end user to test and confirm</strong> (status <strong>Waiting for Confirmation</strong>). After testing, take the <strong>UAT sign-off</strong> and finally <strong>move the request to the production server</strong>.</div>
            <div className="step">The end user tests in production and informs the core user; the <strong>core user closes the ticket</strong>.</div>
          </div>
        </div>

        {/* <!-- Section 12: Ticketing tool and statuses --> */}
        <div className="card gold">
          <h2><span className="badge">S5</span> Ticketing Tool, Ticket Statuses and Landscape</h2>
          <div className="callout gold">
            💡 <strong>Purpose of the ticketing tool:</strong> to <strong>track
              the tickets, their time and their status</strong>. At any time you
            can see how many tickets were raised (module-wise), how many are
            open, how many are being processed and how many are closed, and
            how much time each ticket has taken.
          </div>
          <p>
            Tools clients buy: <strong>ServiceNow, Jira, Remedy, Peregrine</strong>
            and others. In interviews mention <strong>ServiceNow or Jira</strong>
            — go through the <strong>demo version</strong> first.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Status</th>
                <th>When it is set</th>
                <th>Who changes it</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Open</strong></td><td>When the ticket is received (initial status)</td><td>System / core user</td></tr>
              <tr><td><strong>Work in Process</strong></td><td>After the acknowledgement is sent, and again after the missing information is received</td><td>Consultant</td></tr>
              <tr><td><strong>Waiting for Information</strong></td><td>The information from the user is not sufficient — a mail asks the core user and end user for more details</td><td>Consultant</td></tr>
              <tr><td><strong>Waiting for Confirmation</strong></td><td>The ticket is solved and the request is moved to pre-production — core and end users test and confirm</td><td>Consultant</td></tr>
              <tr><td><strong>Closed</strong></td><td>After the end user tests in production and informs the core user</td><td><strong>Core user only</strong></td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            📖 <strong>Interview answer — your client's landscape:</strong>
            always mention <strong>five servers</strong>: <strong>sandbox</strong>
            (rough use), <strong>development</strong>, <strong>quality</strong>,
            <strong>pre-production</strong>, <strong>production</strong>.
          </div>
        </div>

        {/* <!-- Section 13: Interview pattern --> */}
        <div className="card purple">
          <h2><span className="badge">🎤</span> Interview Pattern</h2>
          <div className="callout purple">
            💡 An interview is <strong>30 to 40 minutes</strong> and normally has
            <strong>two rounds — technical and HR</strong>. Sometimes a
            <strong>PM round</strong> comes before the HR round.
          </div>
          <div className="stepper">
            <div className="step"><strong>Introduction</strong> — "tell me about yourself".</div>
            <div className="step"><strong>Questions on your skill set</strong> as written in the resume.</div>
            <div className="step"><strong>Issues:</strong> a recent / present issue, a critical issue, one enhancement (<strong>user exit</strong>), one change request. Prepare <strong>three user exits</strong> and explain them; for a simple-issue question a normal issue can be explained.</div>
            <div className="step"><strong>Project questions:</strong> team size, support process, your ticketing tool.</div>
            <div className="step"><strong>ASAP methodology and support</strong> questions.</div>
          </div>
          <h3>Skill Set — What to Write in the Resume</h3>
          <p>
            Pricing, credit management, output, availability check,
            determination, copy controls, third party, STO, consignment,
            intercompany, IPO. <strong>If you are not perfect in a topic, do not
              mention it</strong> — the questions come from your skill set (for
            example, remove intercompany if you are not perfect in it).
          </p>
          <h3>Order of Importance of Topics</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Priority</th>
                <th>Topic</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1 (main)</td><td>Pricing</td></tr>
              <tr><td>2</td><td>Third party</td></tr>
              <tr><td>3</td><td>STO</td></tr>
              <tr><td>4</td><td>Consignment</td></tr>
              <tr><td>5</td><td>Credit management</td></tr>
              <tr><td>6</td><td>Availability check, determination (e.g. output / item category / plant determination), output, copy controls</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>PM round — client's business process:</strong> mention
            some of: standard, return, credit memo, debit memo, consignment,
            contract, third party, IPO and STO — not all. A resume normally
            shows <strong>one client with one company code</strong>, so you
            <strong>do not have an intercompany process</strong> — do not
            mention or explain it.
          </div>
        </div>

        {/* <!-- Section 14: Closing advice --> */}
        <div className="card slate">
          <h2><span className="badge">🎓</span> Closing Advice and What Comes Next</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Instructor's guidance</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Resume sessions</td><td><strong>Friday and Saturday</strong> — taken by madam; this lecture is the last technical class</td></tr>
              <tr><td>Attend interviews</td><td>Start attending interviews after preparing the resume — it is the most important thing; the <strong>first two interviews are experience</strong>, try to crack the third and fourth; <strong>within about five interviews</strong> the offer comes</td></tr>
              <tr><td>Doubts</td><td>If you cannot answer an interview question, post it in the group — the instructor will guide</td></tr>
              <tr><td>Next course</td><td>The <strong>S/4HANA class</strong> for the next batch will be informed next week by madam</td></tr>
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
              <tr><td>What is the fourth phase of ASAP and what are its activities?</td><td>Final Preparation — user training (15 days), UAT sign-off, transport of requests from quality to production (Basis), and cutover activity</td></tr>
              <tr><td>What do you train the users on?</td><td>Master data (customer master, material master, CMIR, condition master) and transaction data (standard, rush order, return, credit / debit memo, consignment, free of charge, contract, scheduling agreement, third party, IPO, STO)</td></tr>
              <tr><td>What is UAT and who gives the sign-off?</td><td>User Acceptance Test — the core user tests all scenarios in the quality server and gives the UAT sign-off</td></tr>
              <tr><td>What is cutover activity?</td><td>Uploading master data and open transaction data from legacy to SAP</td></tr>
              <tr><td>Which master data and open transactions are uploaded?</td><td>Customer master and condition master (material master by MM); open inquiries, quotations, contracts and orders. Open deliveries and invoices are closed by core users, not uploaded</td></tr>
              <tr><td>What is the functional consultant's role in cutover?</td><td>Record each object with SHDB; Excel sheet of fields to the core user; Excel sheet with technical names and the recording name to the ABAPer; ABAPer builds a BAPI program with a T-code; execute it in production with the core user's credentials and the file name the core user sent</td></tr>
              <tr><td>Why do we not use our own login in production?</td><td>Consultants do not have access to the production server, so the core user's credentials are used</td></tr>
              <tr><td>What is cutover strategy, downtime and cutover period?</td><td>Cutover strategy: the plan of when to upload; downtime: business is stopped, no new transactions; cutover period: time taken to upload — generally two days, usually Saturday and Sunday</td></tr>
              <tr><td>What is go live and how long is the support after it?</td><td>The date from which the client starts using SAP; three months of post-production support</td></tr>
              <tr><td>What is a kickoff meeting in a support project?</td><td>A meeting by the support partner covering the client introduction, client rules and regulations, roles and responsibilities, team size, support period and starting date</td></tr>
              <tr><td>What is SLA and what should a consultant know from it?</td><td>Service Level Agreement between client and support partner; priority of tickets (and which issues are high / medium / low) and change request</td></tr>
              <tr><td>What are the ticket priorities and their resolution times?</td><td>High — 4 hours, medium — 24 hours, low — 48 hours (generally; varies by project)</td></tr>
              <tr><td>What is a change request and how is it handled?</td><td>A new requirement not in the existing configuration; a change request document (issue, requirement, functional and technical days) goes to the core user for approval; charged separately from the regular support price</td></tr>
              <tr><td>What is the KT process?</td><td>Core users hand over the configuration document → consultants study it and the development server (system study) → prepare the understanding document → give reverse KT to core users</td></tr>
              <tr><td>Who gets the error first and what is the flow?</td><td>The end user; the core user analyses it, solves user mistakes, and raises configuration issues as tickets in the ticketing tool; support consultants take it from there</td></tr>
              <tr><td>Which ticketing tool does your client use and what is its purpose?</td><td>ServiceNow or Jira (go through the demo version); to track tickets, their time and their status</td></tr>
              <tr><td>What details does a ticket contain?</td><td>Ticket number, date and time, module, priority, status, description and attachments (error screenshots)</td></tr>
              <tr><td>Within what time is an acknowledgement sent?</td><td>Within 15 minutes, to both the core user and the end user</td></tr>
              <tr><td>Why do you analyse tickets in the pre-production server?</td><td>It is a mirror image of production with the same data (Basis backups it frequently), and consultants have no production access, so the same error can be reproduced there</td></tr>
              <tr><td>Explain how you solve and move a ticket fix.</td><td>Reproduce in pre-production → configure in development in a new request → transport to quality and pre-production → core user and end user test and confirm → UAT sign-off → move to production → core user closes</td></tr>
              <tr><td>What are the ticket statuses and who closes the ticket?</td><td>Open → Work in Process → Waiting for Information / Waiting for Confirmation → Closed; only the core user closes it</td></tr>
              <tr><td>What is your client's landscape?</td><td>Five servers: sandbox, development, quality, pre-production, production</td></tr>
              <tr><td>What is your support team size?</td><td>For interviews, 30 (for example SD 10, FICO 10, and so on)</td></tr>
              <tr><td>What is the normal interview pattern?</td><td>Introduction → skill set questions → issues (mostly user exits; prepare three) → team size, support process, ticketing tool → ASAP and support questions; PM round asks about business processes</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: T-codes --> */}
        <div className="card teal">
          <h2>
            <span className="badge">🔢</span> Important Transaction Codes &amp;
            Purpose
          </h2>
          <div className="callout teal">
            💡 Only one new T-code was used today. The instructor said the
            basic SD T-codes are already inside the configuration notes — no
            separate list is needed.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>T-Code</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">SHDB</span></td><td>Batch input recording — New Recording (e.g. <code>PXD01</code> for <span className="tcode">XD01</span>) for the cutover upload</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>Create customer master — recorded for the customer master upload</td></tr>
              <tr><td>BAPI program T-code</td><td>Assigned by the ABAPer to the BAPI program; executed in production to upload the core user's Excel file</td></tr>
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
              <tr><td>Project timing (6 months)</td><td>BBP 3 months; Realization 2 months; Final Preparation 1 month (user training 15 days); post-production support 3 months after go-live</td></tr>
              <tr><td>Final Preparation activities</td><td>User training → UAT sign-off → Basis transports quality to production → cutover</td></tr>
              <tr><td>Cutover data</td><td>Master: customer master, condition master (material master by MM). Open transactions: inquiries, quotations, contracts, orders; open deliveries and invoices closed by core users</td></tr>
              <tr><td>Cutover timing</td><td>Planned (cutover strategy); downtime; generally 2 days, Saturday and Sunday</td></tr>
              <tr><td>Recording example</td><td><span className="tcode">SHDB</span> recording <code>PXD01</code> for <span className="tcode">XD01</span>: company code / sales org <code>P100</code>, channel / division <code>P1</code>, account group <code>0001</code>, reconciliation account <code>140000</code>, shipping condition <code>01</code>, plant <code>P100</code>, account assignment group <code>01</code></td></tr>
              <tr><td>Technical names</td><td><code>KNB1-BUKRS</code>, <code>KNVV-VKORG</code>, <code>KNVV-VTWEG</code>, <code>KNVV-SPART</code>, <code>KNA1-KTOKD</code>, <code>KNA1-NAME1</code>, <code>KNA1-SORTL</code></td></tr>
              <tr><td>Support example</td><td>Implementation partner TCS; support partner Infosys; client Alkem Laboratories; support price example 15 crores a year for regular errors only</td></tr>
              <tr><td>SLA ticket times</td><td>High 4 hours; medium 24 hours; low 48 hours; acknowledgement within 15 minutes</td></tr>
              <tr><td>Ticket statuses</td><td>Open → Work in Process → Waiting for Information → Work in Process → Waiting for Confirmation → Closed (by core user)</td></tr>
              <tr><td>Ticketing tools</td><td>ServiceNow, Jira (interview answer); Remedy, Peregrine</td></tr>
              <tr><td>Landscape</td><td>Sandbox, development, quality, pre-production (mirror image of production), production</td></tr>
              <tr><td>KT sequence</td><td>Configuration document → system study → understanding document → reverse KT</td></tr>
              <tr><td>Interview</td><td>30–40 minutes; technical, (PM), HR; main topics pricing, third party, STO, consignment, credit management; prepare three user exits</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The lecture completed the <strong>ASAP methodology</strong>.
            <strong>Final Preparation</strong>, the last month of a six-month
            project, starts with <strong>user training</strong> (15 days) on
            master and transaction data using the user manual, followed by the
            core user's <strong>UAT sign-off</strong> in the quality server and
            the transport of all requests to production by Basis. The
            <strong>cutover activity</strong> then uploads the customer master,
            condition master and open inquiries, quotations, contracts and
            orders from legacy to SAP: the functional consultant records each
            object with <span className="tcode">SHDB</span> (for example
            <code>PXD01</code> for <span className="tcode">XD01</span>), sends an
            Excel of fields to the core user and an Excel with technical names
            to the ABAPer, who builds a BAPI program and T-code; the data is
            then uploaded in production with the core user's credentials during
            the planned downtime, generally over a weekend (two days). After
            cutover <strong>go live</strong> is declared and consultants give
            <strong>three months of post-production support</strong>. In the
            <strong>support project</strong> (support partner Infosys for client
            Alkem), a kickoff meeting is held; the <strong>SLA</strong> defines
            ticket priorities (4 / 24 / 48 hours) and change requests (approved
            by the core user and charged separately); <strong>KT</strong> runs
            from configuration document to system study, understanding
            document and reverse KT. In day-to-day support the end user reports
            to the core user, who raises tickets in a ticketing tool such as
            ServiceNow or Jira; the consultant acknowledges within 15 minutes,
            reproduces the issue in the pre-production (mirror) server, fixes
            it in development, transports to quality and pre-production, gets
            confirmation and UAT sign-off, moves it to production and the core
            user closes the ticket. The class ended with the interview pattern —
            introduction, skill set (pricing, third party, STO, consignment,
            credit management first), issues and user exits, ASAP and support,
            the PM round — and advice to attend interviews, with resume
            sessions on Friday and Saturday.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Steps</h2>
          <ul>
            <li><strong>Final Preparation = training → UAT → transport to production → cutover</strong>; then go live and three months of support</li>
            <li><strong>Cutover uploads customer master, condition master and open inquiries / quotations / contracts / orders</strong> — consultants record with SHDB, ABAPer builds the BAPI program</li>
            <li><strong>Consultants have no production access</strong> — use the core user's credentials for the upload and the pre-production mirror server for analysis</li>
            <li><strong>SLA = ticket priority times (4 / 24 / 48 hours) and change request</strong>; change requests need the core user's approval and are charged extra</li>
            <li><strong>Only the core user closes a ticket</strong>; acknowledge within 15 minutes</li>
            <li><strong>Mention in the resume only what you are perfect in</strong>; prepare three user exits; always give the five-server landscape</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next:</strong> resume sessions on <strong>Friday and
              Saturday</strong>, then start attending interviews; the
            <strong>S/4HANA class</strong> will be announced next week.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 132 Notes — ASAP Final Preparation, Go Live &amp; Support and Interview Pattern 🎓
      </p>
    </div>
  );
};

export default Freegoods132;
