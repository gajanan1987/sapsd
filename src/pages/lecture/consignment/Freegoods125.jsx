const Freegoods125 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-pink">
        <h1>
          🎯 Lecture 125 — Consignment Revision &amp; STO Interview Questions
        </h1>
        <p>
          SAP SD | Interview-focused revision: the four consignment processes
          with document type, item category, schedule line category, movement
          type, stock and accounting effects, pricing / billing relevance —
          then the STO question bank, resume advice, and preparation for ALE
          IDocs (client 810)
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Intercompany sales (intercompany billing) finished the business
            processes in Lecture 124. Today is a <strong>revision class for
              interviews</strong>: the <strong>consignment process</strong> is
            revisited in question-and-answer form, followed by the
            <strong>STO questions</strong> that had not been discussed as
            questions before. The interviewer typically asks about the
            document type, item category, schedule line category, movement
            type, the effect of the movement type, and what happens when the
            delivery is done.
          </div>
        </div>

        {/* <!-- Section 1: Consignment overview --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Consignment Process — Overview &amp; Technical Details</h2>
          <div className="callout teal">
            💡 The consignment process further classifies into
            <strong>four types</strong>: <strong>consignment fill-up</strong>,
            <strong>consignment issue</strong>, <strong>consignment
              returns</strong> and <strong>consignment pickup</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Process</th>
                <th>Document type</th>
                <th>Item category</th>
                <th>Schedule line category</th>
                <th>Movement type</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Consignment Fill-Up</td><td><code>CF</code></td><td><code>KBN</code></td><td><code>E1</code></td><td><code>631</code></td></tr>
              <tr><td>Consignment Issue</td><td><code>CI</code></td><td><code>KEN</code></td><td><code>C1</code></td><td><code>633</code></td></tr>
              <tr><td>Consignment Returns</td><td><code>CR</code></td><td><code>KRN</code></td><td><code>D0</code></td><td><code>634</code></td></tr>
              <tr><td>Consignment Pickup</td><td><code>CP</code></td><td><code>KAN</code></td><td><code>F1</code></td><td><code>632</code></td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Correction / flag:</strong> the audio gives the document
            types for consignment issue and returns as "<code>CA</code>" and
            "<code>CONR</code>". The standard SAP consignment document types
            are <code>CI</code> (Consignment Issue) and <code>CR</code>
            (Consignment Returns); the notes use those — confirm against your
            system. <code>CF</code> and <code>CP</code> are as spoken.
          </div>
          <div className="callout gold">
            📖 <strong>When is each process done?</strong>
            <br />• <strong>Fill-up:</strong> when our customer agrees to take
            the goods on a <strong>consignment basis</strong>.
            <br />• <strong>Issue:</strong> when our customer sells the goods
            to <em>their</em> customer and informs our company.
            <br />• <strong>Returns:</strong> when the end customer returns
            the goods to our customer, who informs our company.
            <br />• <strong>Pickup:</strong> when our customer requests that
            the consignment goods be taken back.
          </div>
        </div>

        {/* <!-- Section 2: Effects per process --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Effect of the Movement Types and of the Delivery</h2>
          <div className="callout orange">
            💡 In every consignment question the <strong>effect of the
              movement type</strong> and <strong>what happens when you do the
                delivery</strong> have the <strong>same answer</strong> — the
            delivery is what triggers the movement type.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Process / Movement type</th>
                <th>Stock effect</th>
                <th>Accounting document</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Fill-Up — <code>631</code></td>
                <td>Reduced from <strong>unrestricted stock</strong>, added to <strong>consignment stock</strong></td>
                <td><strong>Not generated</strong></td>
                <td>Ownership is not transferred to the customer</td>
              </tr>
              <tr>
                <td>Issue — <code>633</code></td>
                <td>Reduced from <strong>consignment stock</strong></td>
                <td><strong>Generated</strong> — cost of goods sold account <strong>debit</strong>, inventory account <strong>credit</strong></td>
                <td>Ownership is transferred to the customer</td>
              </tr>
              <tr>
                <td>Returns — <code>634</code></td>
                <td>Added to <strong>consignment stock</strong></td>
                <td><strong>Generated</strong> — inventory account <strong>debit</strong>, cost of goods sold account <strong>credit</strong></td>
                <td>Ownership is taken back from the customer</td>
              </tr>
              <tr>
                <td>Pickup — <code>632</code></td>
                <td>Reduced from <strong>consignment stock</strong>, added to <strong>unrestricted stock</strong></td>
                <td><strong>Not generated</strong></td>
                <td>Goods only move back; ownership never changed</td>
              </tr>
            </tbody>
          </table>
          <div className="callout purple">
            📖 <strong>Purpose of special stock <code>W</code> in <code>KEN</code>
              and <code>KRN</code>:</strong> when you do the delivery in
            consignment issue (<code>KEN</code>) or the return delivery in
            consignment returns (<code>KRN</code>), the system considers
            <strong>only consignment stock</strong> — not unrestricted stock
            (see Lecture 54, Special Stock).
          </div>
          <p className="note-text">
            📌 <strong>Correction:</strong> while answering the
            <code>KRN</code> question the instructor first says "consignment
            stock" and then, on the repeat, "sales order stock". Special stock
            <code>W</code> means <strong>consignment stock</strong> (sales
            order stock is <code>E</code>, used by <code>TAK</code> /
            <code>TAB</code>), so the notes use consignment stock. Likewise the
            instructor starts the returns effect with "reduced from consignment
            stock", corrects himself ("sorry"), and states it is
            <strong>added</strong> to consignment stock.
          </p>
        </div>

        {/* <!-- Section 3: Relevance --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Pricing, Billing &amp; Availability Check Relevance</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Which consignment processes are <strong>not relevant for pricing</strong>?</td><td>Consignment Fill-Up and Consignment Pickup</td></tr>
              <tr><td>Which consignment processes are <strong>not relevant for billing</strong>?</td><td>Consignment Fill-Up and Consignment Pickup</td></tr>
              <tr><td>Which consignment processes are <strong>relevant for pricing</strong>?</td><td>Consignment Issue and Consignment Returns</td></tr>
              <tr><td>Which consignment processes are <strong>relevant for billing</strong>?</td><td>Consignment Issue and Consignment Returns</td></tr>
              <tr><td>Which consignment process is <strong>not relevant for the availability check</strong>?</td><td>Consignment Returns</td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Consistent with the item category controls (Lecture
              54):</strong> <code>KBN</code> and <code>KAN</code> carry Billing
            Relevance blank; <code>KEN</code> carries <code>A</code>
            (delivery-related billing) and <code>KRN</code> carries
            <code>B</code> (order-related billing). Only the processes that
            sell or take back ownership (issue, returns) are priced and billed.
          </div>
        </div>

        {/* <!-- Section 4: STO question bank --> */}
        <div className="card red">
          <h2><span className="badge">4</span> STO Interview Questions — Quick Revision</h2>
          <div className="callout red">
            💡 The STO questions had not been discussed in question form
            before. The recommendation: <strong>take the process screenshots
              and update your notes</strong> (STO process, STO one-step, STO
            return, third-party, IPO).
          </div>
          <h3>STO Technical Details</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>PO type</td><td><code>UB</code></td></tr>
              <tr><td>Delivery type</td><td><code>NL</code></td></tr>
              <tr><td>Item category</td><td><code>NLN</code></td></tr>
              <tr><td>Schedule line category</td><td><code>NN</code></td></tr>
              <tr><td>Movement type — two-step</td><td><code>641</code></td></tr>
              <tr><td>Movement type — one-step</td><td><code>647</code></td></tr>
              <tr><td>Copy control (PO → delivery)</td><td><code>DL</code> to <code>NL</code> (<span className="tcode">VTLA</span>)</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Correction:</strong> the audio gives the STO item
            category as "NLM"; it is <code>NLN</code> (as in Lectures 120–121).
          </p>
          <h3>Effect of the Movement Types</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Movement type</th>
                <th>Stock effect</th>
                <th>Accounting</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>641</code> (two-step)</td><td>Reduced from the supplying plant; shown as <strong>stock in transit</strong> in the receiving plant</td><td>Accounting document generated — receiving plant <strong>debit</strong>, supplying plant <strong>credit</strong></td></tr>
              <tr><td><code>647</code> (one-step)</td><td>Reduced from the supplying plant and <strong>directly added</strong> to the receiving plant</td><td>Accounting document generated — receiving plant <strong>debit</strong>, supplying plant <strong>credit</strong></td></tr>
            </tbody>
          </table>
          <h3>STO Configuration — How Each Value Is Determined</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>What the PO determines</th>
                <th>Where it comes from</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Customer number</strong></td><td>Define Shipping Data for Plants → <strong>receiving plant</strong> → customer number</td></tr>
              <tr><td><strong>Sales area</strong></td><td>Define Shipping Data for Plants → <strong>supplying plant</strong> → sales area</td></tr>
              <tr><td><strong>Delivery type</strong></td><td>Assign Delivery Type and Checking Rule → delivery type <code>NL</code> + checking rule <code>B</code> to the combination of PO type <code>UB</code> and supplying plant</td></tr>
              <tr><td><strong>Whether STO is allowed / one-step or two-step</strong></td><td>Assign Document Type, One-Step Procedure, Underdelivery Tolerance → PO type <code>UB</code> to the combination of supplying plant and receiving plant; the <strong>One-Step checkbox</strong> decides the procedure</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>One-step vs. two-step control:</strong> in the last
            configuration step, for the combination of supplying plant and
            receiving plant, <strong>checked = one-step process</strong>,
            <strong>unchecked = two-step process</strong>.
          </div>
          <div className="callout blue">
            📖 <strong>Price from PO to proforma invoice:</strong> the control
            is in <strong>copy control</strong> — maintain the <strong>pricing
              source <code>A</code></strong> (the audio says "price source A")
            for <code>F8</code> ← <code>NL</code>, item <code>NLN</code>
            (<span className="tcode">VTFL</span>), together with the pricing
            configuration from Lecture 121.
          </div>
          <p className="note-text">
            📌 The audio says "assign document type, one-step procedure,
            <em>under delivery</em> tolerance" — the node is <strong>Underdelivery
              Tolerance</strong> (as in Lecture 120).
          </p>
        </div>

        {/* <!-- Section 5: Interview Guidance --> */}
        <div className="card gold">
          <h2><span className="badge">5</span> Interview Guidance &amp; Resume Advice</h2>
          <div className="callout gold">
            💡 <strong>Intercompany STO and intercompany sales should not be
              listed in the resume</strong> — the project experience written in
            the resume reflects a client with <strong>only one company
              code</strong>, and with one company code there is no intercompany
            STO or intercompany sales. <strong>But you must still know the
              process</strong>, because interviewers do ask for it.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Priority</th>
                <th>Process</th>
                <th>Revise</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Third-party process</td><td>Flow (PR → PO → vendor delivers → MIRO → invoice), billing relevance <code>F</code>, <code>TAS</code></td></tr>
              <tr><td>2</td><td>IPO (individual purchase order)</td><td>Flow, <code>TAB</code>, special stock <code>E</code>, Create PO Automatic</td></tr>
              <tr><td>3</td><td>Normal STO (and STO one-step / returns)</td><td>Objects, movement types, configuration, T-codes</td></tr>
              <tr><td>4</td><td>Consignment (four processes)</td><td>The tables in this lecture</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 These four — <strong>third-party, IPO, STO and
              consignment</strong> — are called the most important for interview
            questions. The "issues" topic was already completed during pricing;
            go through those for interview purposes as well.
          </p>
        </div>

        {/* <!-- Section 6: ALE IDocs prep --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> Preparation for the Next Class — ALE IDocs (Client 810)</h2>
          <div className="callout indigo">
            💡 <strong>Tomorrow starts ALE IDocs.</strong> To practice, every
            student needs access to <strong>client 810</strong> (in addition
            to the working client).
          </div>
          <div className="stepper">
            <div className="step">Open the SAP logon and <strong>change the client to <code>810</code></strong>; use the <strong>same user ID</strong>.</div>
            <div className="step">The <strong>first-time password is the initial password</strong> sent in your <strong>initial-password mail</strong> — check the mail and enter exactly that password.</div>
            <div className="step">The system then asks you to <strong>create your own password</strong>; set it and log on.</div>
            <div className="step">Offline (recorded-batch) students follow the same procedure — same client, user ID and initial password.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Do not guess passwords.</strong> If you do not remember
            the initial password, <strong>do not keep trying</strong> — if the
            user ID gets locked, a mail must be sent to the server team and
            unlocking takes time. Look up the initial password in your mail
            first.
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
              <tr><td>Explain the consignment process.</td><td>It classifies into four types: consignment fill-up, consignment issue, consignment returns and consignment pickup</td></tr>
              <tr><td>When do we do consignment fill-up?</td><td>When our customer agrees to take the goods on a consignment basis</td></tr>
              <tr><td>Document type, item category, schedule line category and movement type of consignment fill-up?</td><td>CF, KBN, E1, 631</td></tr>
              <tr><td>What is the effect of movement type 631 / what happens when you deliver in consignment fill-up?</td><td>Stock is reduced from unrestricted stock and added to consignment stock; no inventory accounting document is generated because ownership is not transferred to the customer</td></tr>
              <tr><td>When do we do consignment issue?</td><td>When our customer sells the goods to their own customer and informs our company</td></tr>
              <tr><td>Document type, item category, schedule line category and movement type of consignment issue?</td><td>CI (audio: "CA"), KEN, C1, 633</td></tr>
              <tr><td>What is the purpose of special stock W in item category KEN?</td><td>When you deliver in consignment issue, the system considers only consignment stock</td></tr>
              <tr><td>What is the effect of movement type 633 / what happens when you deliver in consignment issue?</td><td>Stock is reduced from consignment stock; an inventory accounting document is generated because ownership is transferred to the customer — cost of goods sold account debit, inventory account credit</td></tr>
              <tr><td>When do we do consignment returns?</td><td>When the end customer returns the goods to our customer, who informs our company</td></tr>
              <tr><td>Document type, item category, schedule line category and movement type of consignment returns?</td><td>CR (audio: "CONR"), KRN, D0, 634</td></tr>
              <tr><td>What is the purpose of special stock W in item category KRN?</td><td>When you do the return delivery in consignment returns, the system considers only consignment stock</td></tr>
              <tr><td>What is the effect of movement type 634 / what happens on the return delivery in consignment returns?</td><td>Stock is added to consignment stock; an inventory accounting document is generated because ownership is taken back from the customer — inventory account debit, cost of goods sold account credit</td></tr>
              <tr><td>When do we do consignment pickup?</td><td>When our customer requests to take back the consignment goods</td></tr>
              <tr><td>Document type, item category, schedule line category and movement type of consignment pickup?</td><td>CP, KAN, F1, 632</td></tr>
              <tr><td>What is the effect of movement type 632 / what happens on the return delivery in consignment pickup?</td><td>Stock is reduced from consignment stock and added to unrestricted stock; no inventory accounting document is generated</td></tr>
              <tr><td>Which consignment processes are not relevant for pricing and for billing?</td><td>Consignment fill-up and consignment pickup</td></tr>
              <tr><td>Which consignment processes are relevant for pricing and for billing?</td><td>Consignment issue and consignment returns</td></tr>
              <tr><td>Which consignment process is not relevant for the availability check?</td><td>Consignment returns</td></tr>
              <tr><td>Explain the STO process / PO type, delivery type, item category, schedule line category of STO?</td><td>UB, NL, NLN, NN (audio: "NLM")</td></tr>
              <tr><td>Movement types of the STO two-step and one-step process and their effects?</td><td>641 — stock reduced from the supplying plant and shown as stock in transit in the receiving plant; 647 — stock reduced from the supplying plant and directly added to the receiving plant; both generate an accounting document, receiving plant debit and supplying plant credit</td></tr>
              <tr><td>How does the data copy from the PO to the delivery in STO?</td><td>Copy control between DL and NL</td></tr>
              <tr><td>Why do we create the receiving plant as a customer in STO?</td><td>To create the delivery</td></tr>
              <tr><td>Explain the configuration for the STO process.</td><td>Define Shipping Data for Plants (receiving plant → customer number, supplying plant → sales area); Assign Delivery Type and Checking Rule (NL + B for UB + supplying plant); Assign Document Type, One-Step Procedure, Underdelivery Tolerance (UB for supplying plant + receiving plant)</td></tr>
              <tr><td>In which scenarios is the Shipping tab not determined in an STO PO?</td><td>When shipping point determination is not in place, or when the STO configuration is not in place</td></tr>
              <tr><td>How does the system determine the customer number, sales area and delivery type in the STO PO?</td><td>Customer number from the receiving plant; sales area from the supplying plant; delivery type NL from the combination of PO type UB and supplying plant</td></tr>
              <tr><td>What is the T-code to create the delivery with reference to the PO in STO?</td><td>VL10D</td></tr>
              <tr><td>Where is the control for the one-step or two-step STO process?</td><td>In the last configuration step (Assign Document Type, One-Step Procedure, Underdelivery Tolerance), the One-Step checkbox for supplying plant + receiving plant: checked = one-step, unchecked = two-step</td></tr>
              <tr><td>The client wants the price copied from the PO to the proforma invoice — where is the control?</td><td>In copy control, maintain pricing source A (F8 ← NL, item NLN)</td></tr>
              <tr><td>Why are intercompany STO and intercompany sales not written in the resume?</td><td>The resume project has a single company code, where these processes do not exist — but the process must still be known for the interview</td></tr>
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
              <tr><td><span className="tcode">VL10D</span></td><td>Create the STO delivery with reference to the PO (supplying shipping point)</td></tr>
              <tr><td><span className="tcode">VTLA</span></td><td>Copy control PO → delivery in STO (<code>NL</code> ← <code>DL</code>)</td></tr>
              <tr><td><span className="tcode">VTFL</span></td><td>Copy control delivery → proforma invoice (<code>F8</code> ← <code>NL</code>, item <code>NLN</code>, pricing source <code>A</code>)</td></tr>
              <tr><td>Define Shipping Data for Plants / Assign Delivery Type and Checking Rule / Assign Document Type, One-Step Procedure, Underdelivery Tolerance</td><td>The three STO configuration nodes (SPRO → Materials Management → Purchasing → Purchase Order → Set Up Stock Transport Order)</td></tr>
              <tr><td><span className="tcode">VOV7</span></td><td>Item categories <code>KBN</code>, <code>KEN</code>, <code>KRN</code>, <code>KAN</code> and their controls (special stock <code>W</code>, billing relevance, pricing)</td></tr>
              <tr><td><span className="tcode">VOV8</span></td><td>Consignment document types <code>CF</code>, <code>CI</code>, <code>CR</code>, <code>CP</code></td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the consignment documents (fill-up, issue, returns, pickup)</td></tr>
              <tr><td><span className="tcode">VL01N</span></td><td>Deliveries for consignment fill-up, issue, returns (return delivery) and pickup (return delivery) — movement types <code>631</code> to <code>634</code> post on PGI / goods receipt</td></tr>
              <tr><td><span className="tcode">MMBE</span></td><td>Check unrestricted vs. consignment (special) stock after each consignment step</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 No transaction code is spoken in the consignment section of the
            audio (it is a question-and-answer revision). <span className="tcode">VOV8</span>,
            <span className="tcode">VL01N</span> and <span className="tcode">MMBE</span>
            are the usual codes for those objects, added here for revision —
            only <span className="tcode">VL10D</span> is spoken for the STO delivery.
          </p>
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
              <tr><td>Consignment fill-up</td><td><code>CF</code> / <code>KBN</code> / <code>E1</code> / <code>631</code>; unrestricted → consignment stock; no accounting; not priced, not billed</td></tr>
              <tr><td>Consignment issue</td><td><code>CI</code> / <code>KEN</code> / <code>C1</code> / <code>633</code>; special stock <code>W</code>; consignment stock reduced; COGS debit, inventory credit; priced and billed</td></tr>
              <tr><td>Consignment returns</td><td><code>CR</code> / <code>KRN</code> / <code>D0</code> / <code>634</code>; special stock <code>W</code>; added to consignment stock; inventory debit, COGS credit; priced and billed; no availability check</td></tr>
              <tr><td>Consignment pickup</td><td><code>CP</code> / <code>KAN</code> / <code>F1</code> / <code>632</code>; consignment → unrestricted stock; no accounting; not priced, not billed</td></tr>
              <tr><td>STO objects</td><td><code>UB</code> / <code>NL</code> / <code>NLN</code> / <code>NN</code> / <code>641</code> (two-step) / <code>647</code> (one-step); copy control <code>DL</code> → <code>NL</code></td></tr>
              <tr><td>STO configuration nodes</td><td>Shipping data for plants (receiving → customer, supplying → sales area); delivery type <code>NL</code> + checking rule <code>B</code> for <code>UB</code> + supplying plant; document type <code>UB</code> for supplying + receiving plant with One-Step checkbox</td></tr>
              <tr><td>Price from PO to proforma invoice</td><td>Copy control pricing source <code>A</code> (plus the Lecture 121 pricing configuration)</td></tr>
              <tr><td>Client 810 access (ALE IDocs)</td><td>Same user ID; initial password from the mail; then set your own password; avoid repeated wrong attempts (user lock)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This revision class re-taught the <strong>consignment
              process</strong> in interview format. Its four types — fill-up
            (<code>CF</code> / <code>KBN</code> / <code>E1</code> /
            <code>631</code>), issue (<code>CI</code> / <code>KEN</code> /
            <code>C1</code> / <code>633</code>), returns (<code>CR</code> /
            <code>KRN</code> / <code>D0</code> / <code>634</code>) and pickup
            (<code>CP</code> / <code>KAN</code> / <code>F1</code> /
            <code>632</code>) — differ in when they are done, in the stock
            they move (unrestricted ↔ consignment) and in accounting: only
            issue (COGS debit, inventory credit) and returns (inventory debit,
            COGS credit) generate an accounting document, since only they
            transfer or take back ownership. Issue and returns are the
            processes relevant for pricing and billing; fill-up and pickup are
            not; returns is not relevant for the availability check; special
            stock <code>W</code> on <code>KEN</code> and <code>KRN</code> makes
            the delivery use only consignment stock. The <strong>STO
              questions</strong> were then summarised: objects (<code>UB</code>,
            <code>NL</code>, <code>NLN</code>, <code>NN</code>,
            <code>641</code> / <code>647</code>), copy control <code>DL</code>
            → <code>NL</code>, how the PO determines customer, sales area and
            delivery type, the One-Step checkbox as the one-step / two-step
            control, <span className="tcode">VL10D</span> for the delivery, and
            pricing source <code>A</code> in copy control for copying the PO
            price to the proforma invoice. Interview advice: do not list
            intercompany STO and intercompany sales in the resume (single
            company code), but know the processes; focus on third-party, IPO,
            STO and consignment. Students were asked to log on to client
            <code>810</code> with the initial password for tomorrow's ALE
            IDocs class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Accounting only where ownership changes:</strong> issue (<code>633</code>) and returns (<code>634</code>) post an accounting document; fill-up (<code>631</code>) and pickup (<code>632</code>) do not</li>
            <li><strong>Special stock <code>W</code> = consignment stock</strong> for both <code>KEN</code> and <code>KRN</code> deliveries</li>
            <li><strong>The movement-type effect and the delivery effect are the same answer</strong> — answer once, confidently</li>
            <li><strong>One-Step checkbox</strong> decides STO one-step vs. two-step; <strong>pricing source A</strong> copies the PO price to the proforma invoice</li>
            <li><strong>Know intercompany processes even if they are not on the resume</strong>; the big four for interviews are third-party, IPO, STO and consignment</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> ALE IDocs begin — make sure you can
            log on to client <code>810</code> beforehand; then ASAP
            methodology, implementation process and support process (the last
            topics).
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 125 Notes — Consignment Revision &amp; STO Interview Questions 🎓
      </p>
    </div>
  );
};

export default Freegoods125;
