const Freegoods127 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-brown">
        <h1>
          📡 Lecture 127 — ALE, IDoc &amp; EDI Concepts and ALE Configuration (Steps 1–5)
        </h1>
        <p>
          SAP SD | What ALE, IDoc and EDI mean, SAP-to-SAP vs. non-SAP
          translators, IDoc structure and tables, outbound / inbound status
          numbers, message types, IDoc monitoring and reprocessing T-codes —
          then configuring ALE for the customer master (DEBMAS) between
          clients 800 and 810: logical system, client assignment, RFC
          connection, port and distribution model
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 126 completed the prerequisites (the same data in
            clients 800 and 810). Today the ALE / IDoc / EDI <strong>concepts
              are taught</strong> and the <strong>configuration is started with
                the customer master as the example</strong>: client 800 is the
            sender, client 810 the receiver. Steps 1–5 are done today; the
            remaining steps follow next class.
          </div>
        </div>

        {/* <!-- Section 1: Concept --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> ALE, IDoc and EDI — Full Forms and Purpose</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Term</th>
                <th>Full form / meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>ALE</strong></td><td>Application Linking and Enabling</td></tr>
              <tr><td><strong>IDoc</strong></td><td>Intermediate Document — the <strong>data carrier</strong> that carries the data from one system to another</td></tr>
              <tr><td><strong>EDI</strong></td><td>Electronic Data Interchange</td></tr>
            </tbody>
          </table>
          <div className="callout teal">
            💡 <strong>ALE and EDI help to transfer documents from one system
              to another system.</strong>
          </div>
          <div className="callout gold">
            📖 <strong>Example (SAP to SAP):</strong> Apollo is our customer
            and also uses SAP. When Apollo creates a <strong>PO</strong> in
            its system, it is converted <strong>automatically into a sales
              order (SO)</strong> in our system. The other way round, a PO
            created in our SAP system can be converted into an SO in the
            vendor's system.
          </div>
        </div>

        {/* <!-- Section 2: Translators --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> SAP to Non-SAP — Translators</h2>
          <div className="callout orange">
            💡 Documents can also be transferred between <strong>non-SAP and
              SAP</strong> systems (for example, the customer is non-SAP and our
            company is SAP, or our PO becomes an SO in a non-SAP vendor
            system). For that a <strong>translator</strong> is required.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Translator</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>SAP <strong>XI</strong> / <strong>PI</strong> (PI = Process Integration; PI is the latest)</td><td>SAP-side translator</td></tr>
              <tr><td>Seeburger, Dell Boomi</td><td>Third-party translators</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio expands XI as "Exchange of
            Information"; SAP's own expansion is <strong>Exchange
              Infrastructure</strong> (the earlier name of the product that
            became PI). The notes keep the instructor's point — XI / PI are
            SAP's middleware translators.
          </p>
        </div>

        {/* <!-- Section 3: IDoc structure --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Structure of an IDoc</h2>
          <div className="callout purple">
            💡 An <strong>IDoc</strong> is an intermediate document — a data
            carrier — made of <strong>three records</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Record</th>
                <th>Content</th>
                <th>Table</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Control record</strong></td><td>Sender information, receiver information, RFC connection, port information</td><td><code>EDIDC</code></td></tr>
              <tr><td><strong>Data record</strong></td><td>The actual data being transferred from one system to the other</td><td><code>EDIDD</code>, <code>EDID4</code></td></tr>
              <tr><td><strong>Status record</strong></td><td>Status information of the IDoc</td><td><code>EDIDS</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 4: Message numbers --> */}
        <div className="card red">
          <h2><span className="badge">4</span> IDoc Status (Message) Numbers</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Side</th>
                <th>Number range</th>
                <th>Success</th>
                <th>Failure</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Outbound (sender system)</td><td><code>0</code> to <code>49</code></td><td><code>03</code></td><td><code>27</code> or <code>29</code></td></tr>
              <tr><td>Inbound (receiver system)</td><td><code>50</code> and above</td><td><code>53</code></td><td><code>51</code></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Correction:</strong> the first time the outbound failure
            numbers are spoken as "37 or 29"; the instructor repeats them as
            <strong>27 or 29</strong>, and the notes use 27 or 29.
          </p>
        </div>

        {/* <!-- Section 5: Message types & T-codes --> */}
        <div className="card gold">
          <h2><span className="badge">5</span> Message Types, IDoc Monitoring &amp; Reprocessing</h2>
          <h3>Message Types</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Message type</th>
                <th>Document</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>DEBMAS</code></td><td>Customer master</td></tr>
              <tr><td><code>CREMAS</code></td><td>Vendor master</td></tr>
              <tr><td><code>MATMAS</code></td><td>Material master</td></tr>
              <tr><td><code>ORDERS</code></td><td>PO to SO</td></tr>
              <tr><td><code>ORDRSP</code></td><td>Order confirmation to PO</td></tr>
              <tr><td><code>DESADV</code></td><td>Deliveries</td></tr>
              <tr><td><code>INVOIC</code></td><td>Invoice</td></tr>
            </tbody>
          </table>
          <h3>Transaction Codes</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Purpose</th>
                <th>T-Code</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Track whether the IDoc is a success or a failure</td><td><span className="tcode">WE02</span> or <span className="tcode">WE05</span> or <span className="tcode">WE07</span> or <span className="tcode">WE09</span></td></tr>
              <tr><td>Reprocess the IDoc with the <strong>same number</strong></td><td><span className="tcode">BD87</span></td></tr>
              <tr><td>Reprocess the IDoc with a <strong>different (new) number</strong></td><td><span className="tcode">WE19</span></td></tr>
              <tr><td>Common T-code (menu) for ALE / EDI</td><td><span className="tcode">WEDI</span></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 6: Configuration overview --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> ALE Configuration — Customer Master Example (Overview)</h2>
          <div className="callout indigo">
            💡 <strong>Scenario:</strong> send the <strong>customer master
              (<code>DEBMAS</code>)</strong> from <strong>client 800 (sender)</strong>
            to <strong>client 810 (receiver)</strong>. Every step has an
            800-side and an 810-side activity.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Step</th>
                <th>T-Code</th>
                <th>Responsible</th>
                <th>Done in</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Define logical system</td><td><span className="tcode">SALE</span></td><td>Basis consultant</td><td>800 and 810</td></tr>
              <tr><td>2</td><td>Assign logical system to client</td><td><span className="tcode">SALE</span></td><td>Basis consultant</td><td>800 and 810</td></tr>
              <tr><td>3</td><td>Maintain RFC connection</td><td><span className="tcode">SM59</span></td><td>Basis consultant</td><td>800 and 810</td></tr>
              <tr><td>4</td><td>Define port</td><td><span className="tcode">WE21</span></td><td>Basis consultant</td><td>800 and 810</td></tr>
              <tr><td>5</td><td>Maintain distribution model</td><td><span className="tcode">BD64</span></td><td>Functional consultant</td><td>800 (create / distribute), 810 (check)</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Steps 1–5 were completed today; the remaining steps continue
            next class.
          </p>
        </div>

        {/* <!-- Step 1 --> */}
        <div className="card brown">
          <h2><span className="badge">7</span> Step 1 — Define Logical System (SALE)</h2>
          <div className="callout brown">
            💡 A <strong>logical system</strong> is a name identifying each
            client in ALE. Path: <span className="tcode">SALE</span> → Basic
            Settings → Logical Systems → <strong>Define Logical System</strong>.
          </div>
          <div className="stepper">
            <div className="step"><strong>Client 800:</strong> <span className="tcode">SALE</span> → Define Logical System → message <em>"The table is cross-client"</em> → Continue → New Entries → <code>PSD800</code>, description "800 logical system" → Save.</div>
            <div className="step"><strong>Client 810:</strong> <span className="tcode">SALE</span> → Define Logical System → New Entries → <code>PSD810</code>, description "810 logical system" → Save (<strong>create a new request</strong> here).</div>
          </div>
        </div>

        {/* <!-- Step 2 --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> Step 2 — Assign Logical System to Client (SALE)</h2>
          <div className="stepper">
            <div className="step"><strong>Client 800:</strong> <span className="tcode">SALE</span> → Basic Settings → Logical Systems → <strong>Assign Logical System to Client</strong> → double-click client <code>800</code> → mention logical system <code>PSD800</code>.</div>
            <div className="step">Set <strong>Cross-Client Object Changes</strong> (blank by default) to <strong>"Changes to Repository and Cross-Client Customizing Allowed"</strong> → Save.</div>
            <div className="step"><strong>Client 810:</strong> same path → double-click client <code>810</code> → mention logical system <code>PSD810</code> → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Restore the standard after practice:</strong> the
            standard logical system of the client is <code>T90CLNT090</code>.
            After practicing ALE IDocs, <strong>change the client's logical
              system back to the standard value</strong>.
          </div>
          <p className="note-text">
            📌 The audio is unclear about whether the cross-client setting is
            changed on the 800 entry, the 810 entry, or both (the instructor
            says "double-click on 810 client… change cross-client object
            changes"). Change it for each client in which you maintain the
            logical system if the system refuses the assignment; the client
            table itself is maintained with <span className="tcode">SCC4</span>
            (code not spoken in the lecture).
          </p>
        </div>

        {/* <!-- Step 3 --> */}
        <div className="card pink">
          <h2><span className="badge">9</span> Step 3 — Maintain RFC Connection (SM59)</h2>
          <div className="callout pink">
            💡 The <strong>RFC destination</strong> is the technical
            connection from one client to the other. Always check the client
            shown below the screen before you create it.
          </div>
          <h3>Client 800 — RFC to 810</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">SM59</span> → select <strong>ABAP Connections</strong> → <strong>Create</strong>.</div>
            <div className="step">RFC destination <code>PSD810</code> (connection to the 810 client); description "connection to 810".</div>
            <div className="step"><strong>Target host and instance number:</strong> <em>Offline system</em> — in SAP Logon Pad, right-click your server → Properties: the <strong>application server</strong> is the target host and the instance number is shown there. <em>Online system</em> — in the system, go to <strong>System → Status</strong>: copy the <strong>host</strong> (whatever it looks like) as the target host; the <strong>instance number is the last two digits on the left of the server name</strong> (<code>67</code> here). Enter both → Enter.</div>
            <div className="step"><strong>Logon &amp; Security</strong> tab: language <code>EN</code> (type it — you will see whether Caps Lock is on; keep it <strong>off</strong>, as the password is case-sensitive), <strong>client <code>810</code></strong>, user ID, password → Enter → Save.</div>
            <div className="step"><strong>Connection Test</strong> → go back → <strong>Remote Logon</strong>. It should take you automatically into client 810 (check the client shown below the screen).</div>
          </div>
          <h3>Client 810 — RFC to 800</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">SM59</span> → ABAP Connections → Create → RFC destination <code>PSD800</code> (connection to 800).</div>
            <div className="step">Target host and instance number <code>67</code> are the <strong>same</strong>, because the server is the same.</div>
            <div className="step">Logon &amp; Security: Caps Lock off, language <code>EN</code>, <strong>client <code>800</code></strong>, user ID, password → Save → Connection Test (no error) → Remote Logon should take you to client 800.</div>
          </div>
        </div>

        {/* <!-- Step 4 --> */}
        <div className="card teal">
          <h2><span className="badge">10</span> Step 4 — Define Port (WE21)</h2>
          <div className="stepper">
            <div className="step"><strong>Client 800:</strong> <span className="tcode">WE21</span> → select <strong>Transactional RFC</strong> → Create → choose <strong>own port name</strong> <code>PSD810</code> → Continue → description "810 port" → <strong>RFC destination <code>PSD810</code></strong> → Save.</div>
            <div className="step"><strong>Client 810:</strong> <span className="tcode">WE21</span> → Transactional RFC → Create → own port name <code>PSD800</code> → Continue → description "800 port" → <strong>RFC destination <code>PSD800</code></strong> → Enter → Save.</div>
          </div>
          <p className="note-text">
            📌 The port ties the IDoc's receiver to the RFC destination of the
            other client (the port information in the control record).
          </p>
        </div>

        {/* <!-- Step 5 --> */}
        <div className="card orange">
          <h2><span className="badge">11</span> Step 5 — Maintain Distribution Model (BD64)</h2>
          <div className="callout orange">
            💡 This step is done by the <strong>functional consultant</strong>:
            it defines <strong>who sends which message type to whom</strong>.
          </div>
          <div className="stepper">
            <div className="step"><strong>Client 800:</strong> <span className="tcode">BD64</span> → change mode → select <strong>Model Views</strong> → <strong>Create Model View</strong> → short text "P customer", <strong>technical name</strong> (e.g. <code>PCUS</code>).</div>
            <div className="step"><strong>The technical name must be unique</strong> — the server is shared online, so base it on your own user ID (for example your user ID plus <code>P1</code> / <code>CU</code>) → Continue → Save.</div>
            <div className="step">Select the distribution model → <strong>Add Message Type</strong> → sender <code>PSD800</code>, receiver <code>PSD810</code>, message type <code>DEBMAS</code> → Save.</div>
            <div className="step">Select the distribution model → <strong>Environment → Generate Partner Profile</strong> → Execute (no error).</div>
            <div className="step">Go back → select the distribution model → <strong>Edit → Model View → Distribute</strong> → Continue (no error).</div>
            <div className="step"><strong>Client 810:</strong> <span className="tcode">BD64</span> → just cross-check: the model view (<code>P cust</code>) now appears here because it was distributed from 800.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result so far:</strong> logical systems, client
            assignment, RFC destinations, ports and a distributed model for
            <code>DEBMAS</code> (<code>PSD800</code> → <code>PSD810</code>) are
            in place. The remaining steps and the actual customer transfer
            come next class.
          </div>
          <p className="note-text">
            📌 The audio ends with a student reporting an error while creating
            a customer after raising a new request; it was not resolved in the
            recording and is left out. If an error appears in your own
            practice, work through the five steps above in both clients first.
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
              <tr><td>What do ALE, IDoc and EDI stand for?</td><td>ALE — Application Linking and Enabling; IDoc — Intermediate Document; EDI — Electronic Data Interchange</td></tr>
              <tr><td>What is the purpose of ALE and EDI?</td><td>To transfer documents from one system to another system (for example the customer's PO automatically becomes a sales order in the vendor's system)</td></tr>
              <tr><td>What is needed to exchange documents between SAP and non-SAP systems?</td><td>A translator — SAP XI / PI, or third-party translators such as Seeburger and Dell Boomi</td></tr>
              <tr><td>What is an IDoc and what is its structure?</td><td>An intermediate document, a data carrier; control record (sender, receiver, RFC connection, port — EDIDC), data record (actual data — EDIDD / EDID4), status record (status information — EDIDS)</td></tr>
              <tr><td>What are the outbound and inbound IDoc status numbers?</td><td>Outbound 0–49: success 03, failure 27 or 29; inbound 50 and above: success 53, failure 51</td></tr>
              <tr><td>Give the message types for customer master, vendor master, material master, PO to SO, order confirmation, deliveries, invoice.</td><td>DEBMAS, CREMAS, MATMAS, ORDERS, ORDRSP, DESADV, INVOIC</td></tr>
              <tr><td>How do you check whether an IDoc succeeded or failed?</td><td>WE02, WE05, WE07 or WE09</td></tr>
              <tr><td>How do you reprocess a failed IDoc with the same number, and with a different number?</td><td>BD87 for the same number; WE19 for a different (new) number</td></tr>
              <tr><td>What are the ALE configuration steps?</td><td>Define logical system (SALE) → assign logical system to client (SALE) → maintain RFC connection (SM59) → define port (WE21) → maintain distribution model (BD64) → remaining steps (next class)</td></tr>
              <tr><td>Who is responsible for each configuration step?</td><td>Basis consultant — logical system, client assignment, RFC, port; functional consultant — distribution model (BD64)</td></tr>
              <tr><td>How do you find the target host and instance number for the RFC destination?</td><td>Online: System → Status (host; instance number = the two digits in the server name). Offline: SAP Logon Pad → right-click the server → Properties (application server and instance number)</td></tr>
              <tr><td>How do you verify an RFC connection?</td><td>Connection Test, then Remote Logon — it must log you into the other client</td></tr>
              <tr><td>What must you do with the logical system of the client after practicing ALE?</td><td>Change it back to the standard value (T90CLNT090)</td></tr>
              <tr><td>Why must the distribution model's technical name be unique?</td><td>The server is shared, so model views of different users would clash — base the name on your user ID</td></tr>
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
              <tr><td><span className="tcode">SALE</span></td><td>ALE basic settings — Define Logical System, Assign Logical System to Client (<code>PSD800</code> / <code>PSD810</code>)</td></tr>
              <tr><td><span className="tcode">SM59</span></td><td>RFC destinations — ABAP connection <code>PSD810</code> (from 800) and <code>PSD800</code> (from 810); connection test and remote logon</td></tr>
              <tr><td><span className="tcode">WE21</span></td><td>Define ports — transactional RFC port with the RFC destination</td></tr>
              <tr><td><span className="tcode">BD64</span></td><td>Maintain distribution model — model view, add message type <code>DEBMAS</code>, generate partner profile, distribute</td></tr>
              <tr><td><span className="tcode">WE02</span> / <span className="tcode">WE05</span> / <span className="tcode">WE07</span> / <span className="tcode">WE09</span></td><td>Track whether an IDoc is a success or a failure</td></tr>
              <tr><td><span className="tcode">BD87</span></td><td>Reprocess an IDoc with the same number</td></tr>
              <tr><td><span className="tcode">WE19</span></td><td>Reprocess an IDoc with a different number</td></tr>
              <tr><td><span className="tcode">WEDI</span></td><td>Common (menu) T-code for ALE / EDI</td></tr>
              <tr><td><span className="tcode">SCC4</span></td><td>Client table where the logical system and cross-client change settings sit (not spoken in the audio; added for reference)</td></tr>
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
              <tr><td>IDoc tables</td><td>Control record <code>EDIDC</code>; data record <code>EDIDD</code> / <code>EDID4</code>; status record <code>EDIDS</code></td></tr>
              <tr><td>IDoc status numbers</td><td>Outbound 0–49 (success <code>03</code>, failure <code>27</code> / <code>29</code>); inbound 50+ (success <code>53</code>, failure <code>51</code>)</td></tr>
              <tr><td>Message types</td><td><code>DEBMAS</code> customer, <code>CREMAS</code> vendor, <code>MATMAS</code> material, <code>ORDERS</code> PO→SO, <code>ORDRSP</code> confirmation, <code>DESADV</code> delivery, <code>INVOIC</code> invoice</td></tr>
              <tr><td>Logical systems</td><td>Client 800 → <code>PSD800</code>; client 810 → <code>PSD810</code> (standard value to restore later: <code>T90CLNT090</code>)</td></tr>
              <tr><td>Client assignment setting</td><td>Cross-Client Object Changes = "Changes to Repository and Cross-Client Customizing Allowed"</td></tr>
              <tr><td>RFC destinations</td><td>800 side <code>PSD810</code> (client 810); 810 side <code>PSD800</code> (client 800); same target host; instance number <code>67</code>; language <code>EN</code>; Caps Lock off</td></tr>
              <tr><td>Ports (transactional RFC)</td><td>800 side port <code>PSD810</code> → RFC destination <code>PSD810</code>; 810 side port <code>PSD800</code> → RFC destination <code>PSD800</code></td></tr>
              <tr><td>Distribution model</td><td>Model view "P customer" (unique technical name, e.g. <code>PCUS</code>); sender <code>PSD800</code>, receiver <code>PSD810</code>, message type <code>DEBMAS</code>; Generate Partner Profile; Distribute</td></tr>
              <tr><td>Responsibility</td><td>Basis: steps 1–4; functional consultant: step 5 (BD64)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The lecture defined <strong>ALE</strong> (Application Linking and
            Enabling), <strong>IDoc</strong> (Intermediate Document — the data
            carrier) and <strong>EDI</strong> (Electronic Data Interchange) as
            the means of transferring documents from one system to another,
            for example a customer's PO becoming a sales order in the vendor's
            system. Transfers between SAP and non-SAP systems need a
            translator — SAP XI / PI or third-party tools such as Seeburger and
            Dell Boomi. An IDoc has a control record (<code>EDIDC</code>:
            sender, receiver, RFC connection, port), a data record
            (<code>EDIDD</code> / <code>EDID4</code>) and a status record
            (<code>EDIDS</code>); outbound statuses run 0–49 (success
            <code>03</code>, failure <code>27</code> / <code>29</code>) and
            inbound 50+ (success <code>53</code>, failure <code>51</code>). The
            main message types are <code>DEBMAS</code>, <code>CREMAS</code>,
            <code>MATMAS</code>, <code>ORDERS</code>, <code>ORDRSP</code>,
            <code>DESADV</code> and <code>INVOIC</code>; IDocs are checked with
            <span className="tcode">WE02</span> / <span className="tcode">WE05</span> /
            <span className="tcode">WE07</span> / <span className="tcode">WE09</span>
            and reprocessed with <span className="tcode">BD87</span> (same number)
            or <span className="tcode">WE19</span> (different number). The
            configuration for the customer master (<code>DEBMAS</code>) from
            client 800 to client 810 was then built: logical systems
            <code>PSD800</code> / <code>PSD810</code> and their client
            assignment in <span className="tcode">SALE</span> (to be reset to
            <code>T90CLNT090</code> after practice), RFC destinations in
            <span className="tcode">SM59</span> tested with connection test and
            remote logon, transactional RFC ports in
            <span className="tcode">WE21</span>, and a distribution model with
            partner profile generation and distribution in
            <span className="tcode">BD64</span>. The remaining configuration
            continues next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Every ALE step is done on both sides</strong> — 800 as sender, 810 as receiver — and Basis owns steps 1–4, the functional consultant owns BD64</li>
            <li><strong>Remote Logon is the real RFC test</strong> — if it does not land in the other client, fix the host, instance number, client, user or Caps Lock</li>
            <li><strong>Outbound 03 / inbound 53 are the success statuses</strong>; failures are 27 / 29 outbound and 51 inbound</li>
            <li><strong>BD87 reprocesses the same IDoc, WE19 creates a new one</strong> — a common interview pair</li>
            <li><strong>Reset the logical system to <code>T90CLNT090</code> after practice</strong> so the client returns to standard</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the remaining ALE configuration
            steps for the customer master and the actual transfer, continuing
            from the distribution model.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 127 Notes — ALE, IDoc &amp; EDI Concepts and ALE Configuration 🎓
      </p>
    </div>
  );
};

export default Freegoods127;
