const Freegoods128 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-cyan">
        <h1>
          🧭 Lecture 128 — ASAP Methodology &amp; the Project Preparation Phase
        </h1>
        <p>
          SAP SD | Implementation theory: what ASAP is, the implementation
          partner / client / consultant / user roles, the five phases, who
          works in project preparation, and its activities — license and AMC,
          landscape (sandbox, development, quality, pre-production, production),
          infrastructure, team size, go-live date and the kickoff meeting
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 127 taught ALE / IDoc / EDI concepts and ALE
            configuration steps 1–5. Today the <strong>classroom server was not
              working</strong>, and the ALE practice data and configuration sit on
            that server — so ALE IDocs could not be shown. The class was used
            for <strong>theory</strong>: the <strong>ASAP methodology</strong>
            started. <strong>ALE IDoc configuration continues next class</strong>
            once the systems are provided again.
          </div>
          <p className="note-text">
            📌 The instructor said detailed ASAP notes would be sent to the
            class; these notes record what was explained in the session.
          </p>
        </div>

        {/* <!-- Section 1: ASAP & parties --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> What Is ASAP and Who Takes Part</h2>
          <div className="callout teal">
            💡 <strong>ASAP = Accelerated SAP.</strong> It is the
            <strong>methodology followed to implement SAP at any client</strong>.
            It starts <strong>after the client has finalized the implementation
              partner</strong>.
          </div>
          <div className="callout gold">
            📖 <strong>Example used in class:</strong> the client is
            <strong>Alkem Laboratories Limited</strong> and wants to implement
            SAP. It contacts companies that implement SAP — TCS, IBM, Infosys,
            Deloitte, Capgemini, Accenture (any software services company can
            be one). Suppose it finalizes <strong>TCS</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Role</th>
                <th>Who (in the example)</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Implementation partner</strong></td><td>TCS</td><td>The company that implements SAP for the client</td></tr>
              <tr><td><strong>Client</strong></td><td>Alkem Laboratories Limited</td><td>The company that wants SAP</td></tr>
              <tr><td><strong>Consultants</strong></td><td>"We" — employees of the implementation partner</td><td>Configure SAP (SD, MM, FICO, PP, ABAP, Basis…)</td></tr>
              <tr><td><strong>Users</strong></td><td>Client employees</td><td>Two kinds: <strong>core users</strong> and <strong>end users</strong></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 2: Five phases --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> The Five Phases of ASAP</h2>
          <div className="flow">
            <div className="flow-step">1. Project Preparation</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. Business Blueprint</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">3. Realization</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">4. Final Preparation</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">5. Go Live and Support</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Where the consultant's role starts:</strong> consultants
            are <strong>not involved in the Project Preparation phase</strong>.
            A consultant's role starts from the <strong>second phase, Business
              Blueprint</strong>. This is a frequent interview point.
          </div>
          <p className="note-text">
            📌 Only phase 1 was covered today; phases 2–5 follow in the next
            ASAP class.
          </p>
        </div>

        {/* <!-- Section 3: Who is involved in phase 1 --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Project Preparation — Who Is Involved</h2>
          <div className="callout purple">
            💡 Only <strong>management of both sides</strong> works in this
            phase — no consultants.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Side</th>
                <th>Management roles</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Implementation partner (TCS)</td><td>Business development managers (BDMs), delivery head, project manager, technical head</td></tr>
              <tr><td>Client (Alkem)</td><td>Vice president IT, vice president finance, their project manager, their technical expert</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 4: License --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Activity 1 — License</h2>
          <div className="callout red">
            💡 Both parties decide <strong>how many licenses are to be purchased
              from SAP</strong>, <strong>based on the number of users</strong>. A
            <strong>user is a client employee who will use SAP</strong>, and the
            <strong>client</strong> purchases the licenses from SAP.
          </div>
          <h3>Cost Example (as given — figures vary by project)</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>Paid by → to</th>
                <th>Amount (example)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Licenses: 1,500 users × ₹80,000 each</td><td>Client → SAP</td><td>₹12 crore</td></tr>
              <tr><td>Implementation services</td><td>Client → implementation partner (TCS)</td><td>about ₹50 crore, paid <strong>phase-wise</strong> (initial advance of 20–30%, then a payment each phase)</td></tr>
              <tr><td>Servers</td><td>Client → IBM / HP (etc.)</td><td>about ₹5 crore</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>AMC (Annual Maintenance Cost):</strong> the license money
            is <strong>not a one-time income</strong> for SAP — <strong>every
              year the client pays 22% of the license cost to SAP as AMC</strong>.
            On the example (₹12 crore) that is about ₹2.64 crore per year
            (calculated here from the stated 22%).
          </div>
        </div>

        {/* <!-- Section 5: Landscape --> */}
        <div className="card gold">
          <h2><span className="badge">5</span> Activity 2 — Landscape (Arrangement of Servers)</h2>
          <div className="callout gold">
            💡 <strong>Landscape = arrangement of servers.</strong> A client
            implementing SAP must purchase servers (suppliers: IBM, HP, HCL,
            Dell). <strong>SAP suggests a minimum of three servers</strong>;
            the client may buy more depending on budget and requirement.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Server</th>
                <th>Purpose</th>
                <th>Who uses it</th>
                <th>Minimum three?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Sandbox</strong></td><td>Rough use — you can practice anything; only for practice</td><td>Consultants</td><td>Extra</td></tr>
              <tr><td><strong>Development</strong></td><td>Configurations are done here</td><td>Consultants only</td><td>Yes</td></tr>
              <tr><td><strong>Quality</strong></td><td>Testing</td><td>Consultants and core users</td><td>Yes</td></tr>
              <tr><td><strong>Pre-production</strong></td><td>Used in <strong>support scenarios</strong></td><td>Support team</td><td>Extra</td></tr>
              <tr><td><strong>Production</strong></td><td>The <strong>live server</strong> — users enter day-to-day live transactions</td><td>Users (core users and end users)</td><td>Yes</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            📖 <strong>Interview answer:</strong> "What is your client's
            landscape?" → <strong>five servers</strong>: sandbox, development,
            quality, pre-production, production (the minimum three are
            development, quality, production). The clients also decide in this
            activity how many servers to purchase.
          </div>
          <p className="note-text">
            📌 The "Who uses it" entries for sandbox and pre-production are
            not stated directly in the audio; they follow from the purposes
            given (sandbox for practice, pre-production for support
            scenarios). The audio states development = consultants,
            quality = consultants and core users, production = core and end
            users.
          </p>
        </div>

        {/* <!-- Section 6: Infrastructure --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> Activity 3 — Infrastructure</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>What is decided</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Computers</strong></td><td>How many <strong>new computers</strong> to purchase to <strong>meet the number of licenses</strong></td></tr>
              <tr><td><strong>Server environment — location</strong></td><td>Where to keep the servers — in <strong>one of the client's manufacturing plants</strong></td></tr>
              <tr><td><strong>Server environment — temperature</strong></td><td>A <strong>separate room</strong> for servers with the temperature requirement maintained <strong>24/7</strong></td></tr>
              <tr><td><strong>Server environment — security</strong></td><td>Others are <strong>not allowed into the server room</strong> — only the client-side administrator and authorized people</td></tr>
              <tr><td><strong>VPN connectivity</strong></td><td>VPN = <strong>Virtual Private Network</strong>; it helps to <strong>connect servers kept at other locations</strong></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 7: Team --> */}
        <div className="card brown">
          <h2><span className="badge">7</span> Activity 4 — Consultants &amp; Core Users (Team)</h2>
          <div className="callout brown">
            💡 The <strong>implementation partner lists the consultants</strong>
            who will work on the project, and the <strong>client lists the core
              users</strong> who will work on it.
          </div>
          <div className="callout gold">
            📖 <strong>Role of core users:</strong> they <strong>explain the
              client's business process to the consultants</strong>, and the
            <strong>consultants configure it into SAP</strong>.
          </div>
          <h3>Team Size for Interview Purposes</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Team</th>
                <th>Size</th>
                <th>Breakup</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Consultants</strong></td><td>30</td><td>SD 10, FICO 10, ABAP 4, Basis 1, MM 3, PP 2 (SD and FICO have the largest teams)</td></tr>
              <tr><td><strong>Core users</strong></td><td>5</td><td>One per module (some projects have two per module; take one)</td></tr>
              <tr><td><strong>Modules implemented</strong></td><td>5</td><td>SD, MM, PP, FI, CO</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Trick questions:</strong> interviewers ask the team size,
            how many core users, how many per module, and how many modules the
            client implemented — keep these four numbers consistent
            (30 consultants, 5 core users, 1 per module, 5 modules).
          </div>
        </div>

        {/* <!-- Section 8: Go live & Kickoff --> */}
        <div className="card pink">
          <h2><span className="badge">8</span> Activity 5 — Go-Live Date &amp; the Kickoff Meeting</h2>
          <div className="callout pink">
            💡 The last activity of Project Preparation is to <strong>fix the
              go-live date</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Project type</th>
                <th>Normal duration</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Domestic (small) project</td><td><strong>6 months</strong></td></tr>
              <tr><td>MNC project (client operates in multiple countries)</td><td><strong>10 months</strong></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 For interview purposes, say your project took <strong>six
              months</strong>.
          </p>
          <h3>Kickoff Meeting</h3>
          <div className="callout blue">
            📖 After Project Preparation, the <strong>implementation partner
              conducts the kickoff meeting</strong> (kickoff = starting of the
            project). Implementation-partner management invites <strong>all the
              consultants who will work on the project</strong>. It covers:
            <br />• <strong>Introduction about the client</strong>
            <br />• <strong>Rules and regulations of the client</strong>
            <br />• <strong>Roles and responsibilities of the consultants</strong>
            <br />• The <strong>go-live date</strong> and the <strong>starting date</strong>
          </div>
          <div className="callout green">
            ✅ After the kickoff meeting, all consultants go to the client's
            place to implement SAP and the <strong>second phase — Business
              Blueprint</strong> starts; the consultant's role begins here.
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
              <tr><td>What is ASAP?</td><td>Accelerated SAP — the methodology followed to implement SAP at a client, started after the implementation partner is finalized</td></tr>
              <tr><td>Who are the implementation partner, client, consultants and users?</td><td>Implementation partner — the company implementing SAP (e.g. TCS); client — the company getting SAP (e.g. Alkem Laboratories); consultants — employees of the implementation partner; users — client employees, either core users or end users</td></tr>
              <tr><td>How many phases does ASAP have, and what are they?</td><td>Five — Project Preparation, Business Blueprint, Realization, Final Preparation, Go Live and Support</td></tr>
              <tr><td>From which phase does a consultant's role start?</td><td>Business Blueprint (the second phase); consultants are not involved in Project Preparation</td></tr>
              <tr><td>Who is involved in the Project Preparation phase?</td><td>Management of the implementation partner (BDMs, delivery head, project manager, technical head) and of the client (VP IT, VP finance, project manager, technical expert)</td></tr>
              <tr><td>What are the activities of Project Preparation?</td><td>License, landscape, infrastructure, listing of consultants and core users, and fixing the go-live date</td></tr>
              <tr><td>On what basis are the SAP licenses decided and who buys them?</td><td>Based on the number of users; the client purchases them from SAP</td></tr>
              <tr><td>What is AMC?</td><td>Annual Maintenance Cost — every year the client pays 22% of the license cost to SAP</td></tr>
              <tr><td>What is landscape and what is your client's landscape?</td><td>Landscape is the arrangement of servers; five servers — sandbox, development, quality, pre-production, production (SAP suggests a minimum of three: development, quality, production)</td></tr>
              <tr><td>What is each server used for, and by whom?</td><td>Sandbox — practice; development — configuration (consultants); quality — testing (consultants and core users); production — live transactions (core and end users); pre-production — support scenarios</td></tr>
              <tr><td>What does the infrastructure activity decide?</td><td>Number of new computers to meet the licenses, where the servers are kept (a manufacturing plant), temperature requirements (24/7), security of the server room, and VPN connectivity</td></tr>
              <tr><td>What is VPN?</td><td>Virtual Private Network — helps connect servers kept at other locations</td></tr>
              <tr><td>What is the role of core users?</td><td>They explain the client's business process to the consultants, and the consultants configure it into SAP</td></tr>
              <tr><td>What is your team size, core user count and number of modules?</td><td>30 consultants (SD 10, FICO 10, ABAP 4, Basis 1, MM 3, PP 2), 5 core users (one per module), 5 modules (SD, MM, PP, FI, CO)</td></tr>
              <tr><td>How long does an implementation take?</td><td>Domestic small projects about 6 months; MNC projects about 10 months</td></tr>
              <tr><td>What happens in the kickoff meeting?</td><td>Introduction about the client, client rules and regulations, roles and responsibilities of consultants, go-live date and starting date — after which Business Blueprint starts</td></tr>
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
            💡 <strong>No transaction codes were used in this lecture</strong>
            — it was a theory session on ASAP. The ALE codes below are listed
            only as revision for the next class, when ALE IDocs resume.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>T-Code</th>
                <th>Purpose (revision, from Lecture 127)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">SALE</span></td><td>Define logical system; assign logical system to client</td></tr>
              <tr><td><span className="tcode">SM59</span></td><td>Maintain the RFC connection</td></tr>
              <tr><td><span className="tcode">WE21</span></td><td>Define the port</td></tr>
              <tr><td><span className="tcode">BD64</span></td><td>Maintain the distribution model</td></tr>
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
              <tr><td>ASAP phases</td><td>1 Project Preparation, 2 Business Blueprint, 3 Realization, 4 Final Preparation, 5 Go Live and Support</td></tr>
              <tr><td>Consultant involvement</td><td>From Business Blueprint (phase 2); not in Project Preparation</td></tr>
              <tr><td>Project Preparation activities</td><td>License, landscape, infrastructure, consultants and core users, go-live date; then the kickoff meeting</td></tr>
              <tr><td>License example</td><td>1,500 users × ₹80,000 = ₹12 crore; AMC 22% of the license cost every year</td></tr>
              <tr><td>Cost example</td><td>Implementation about ₹50 crore (phase-wise payments, 20–30% advance); servers about ₹5 crore</td></tr>
              <tr><td>Landscape</td><td>Minimum 3 servers (development, quality, production); interview answer: 5 (plus sandbox and pre-production)</td></tr>
              <tr><td>Server usage</td><td>Development — consultants; quality — consultants and core users; production — core and end users</td></tr>
              <tr><td>Interview team numbers</td><td>30 consultants (SD 10, FICO 10, ABAP 4, Basis 1, MM 3, PP 2); 5 core users; 5 modules (SD, MM, PP, FI, CO)</td></tr>
              <tr><td>Project duration</td><td>Domestic 6 months; MNC 10 months (interview: 6 months)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            Because the classroom server was down, this lecture was theory
            only. <strong>ASAP (Accelerated SAP)</strong> is the methodology
            used once a client (for example Alkem Laboratories) has finalized
            an implementation partner (for example TCS); consultants belong to
            the implementation partner and users — core users and end users —
            to the client. ASAP has <strong>five phases</strong>: Project
            Preparation, Business Blueprint, Realization, Final Preparation,
            and Go Live and Support, and a consultant's role begins only in
            Business Blueprint. <strong>Project Preparation</strong> is handled
            by the management of both sides (BDMs, delivery head, project
            manager and technical head from the partner; VP IT, VP finance,
            project manager and technical expert from the client) and consists
            of: the <strong>license</strong> decision based on the number of
            users (example 1,500 users × ₹80,000 = ₹12 crore, plus 22% AMC
            every year); the <strong>landscape</strong> (minimum three servers
            — development, quality, production — with sandbox and
            pre-production making five for interviews); the
            <strong>infrastructure</strong> (computers, server room location,
            temperature, security, VPN); listing the <strong>consultants and
              core users</strong> (interview numbers: 30 consultants, 5 core
            users, 5 modules; core users explain the business process,
            consultants configure it); and fixing the <strong>go-live
              date</strong> (6 months domestic, 10 months MNC). The partner then
            holds the <strong>kickoff meeting</strong>, after which the
            Business Blueprint phase starts. ALE IDoc configuration resumes
            next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Consultants join at Business Blueprint</strong> — Project Preparation is a management phase</li>
            <li><strong>Licenses follow the number of users; AMC is 22% of the license cost every year</strong></li>
            <li><strong>Landscape for interviews: five servers</strong> — sandbox, development, quality, pre-production, production</li>
            <li><strong>Keep the team numbers consistent</strong> — 30 consultants, 5 core users, 5 modules, 6-month project</li>
            <li><strong>Core users explain the business process; consultants configure it</strong></li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> ALE IDoc configuration continues
            once the systems are available (the instructor expects them the
            next day), and the ASAP methodology continues with the Business
            Blueprint phase.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 128 Notes — ASAP Methodology &amp; the Project Preparation Phase 🎓
      </p>
    </div>
  );
};

export default Freegoods128;
