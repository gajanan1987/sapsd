const Freegoods126 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-indigo">
        <h1>
          🔗 Lecture 126 — ALE IDocs Prerequisites: Same Data in Clients 800 &amp; 810
        </h1>
        <p>
          SAP SD | Building the practice enterprise structure P900 in client
          800, master data and pricing for a test order, transporting it to
          client 810 with SCC1, and the extra country / global company code /
          unit-of-measure settings (OY01, OB72, OBY6, CUNI) needed before ALE
          IDocs can be practiced
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 125 revised consignment and STO for interviews and asked
            everyone to log on to <strong>client 810</strong>. Today starts the
            ALE IDocs topic — but only with the <strong>prerequisite
              setup</strong>. <strong>What ALE is, what EDI is, why ALE is
                important, and in which scenarios it is used were not started
                today</strong> — they, and the ALE configuration, come next class.
          </div>
          <div className="callout gold">
            📖 <strong>The rule for practicing ALE IDocs:</strong> the
            <strong>same data must exist in both clients, 800 and 810</strong>.
            So a new, simple enterprise structure is created in client 800,
            tested there, <strong>transported to client 810</strong>, and the
            remaining master data and settings are then completed in both
            clients.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Object</th>
                <th>Practice value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Company code / sales organization / plant / shipping point</td><td><code>P900</code></td></tr>
              <tr><td>Distribution channel / division</td><td><code>P9</code> / <code>P9</code></td></tr>
              <tr><td>Storage location</td><td><code>P900</code></td></tr>
              <tr><td>Customer (client 800)</td><td><code>100694</code></td></tr>
              <tr><td>Material</td><td><code>P900MAT</code></td></tr>
              <tr><td>Pricing procedure</td><td><code>P99999</code></td></tr>
              <tr><td>Clients</td><td>Source <code>800</code>, target <code>810</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 1: Enterprise structure in 800 --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Create the Enterprise Structure in Client 800</h2>
          <div className="callout red">
            ⚠️ <strong>Create one new transport request first</strong> and
            keep saving <strong>every step in that same request</strong> —
            that request is what is moved to client 810 later. Give it a
            description (the instructor's request text was "ALE IDoc").
          </div>
          <h3>Definition (SPRO → Enterprise Structure → Definition)</h3>
          <div className="stepper">
            <div className="step"><strong>Company code</strong> (Financial Accounting → Edit, Copy, Delete, Check Company Code → Edit Company Code Data) → New Entries → <code>P900</code> → address → Save (this is where the new request is created).</div>
            <div className="step"><strong>Sales organization:</strong> New Entries → <code>P900</code>, currency <code>INR</code>, calendar <code>01</code> → Enter → Address → Save.</div>
            <div className="step"><strong>Distribution channel:</strong> New Entries → <code>P9</code> (description "dealers") → Save.</div>
            <div className="step"><strong>Division:</strong> New Entries → <code>P9</code> → Save. (Sales office and sales group are <strong>not required</strong>.)</div>
            <div className="step"><strong>Plant:</strong> <code>P900</code> with calendar and name → Save.</div>
            <div className="step"><strong>Storage location:</strong> <code>P900</code> → Save.</div>
            <div className="step"><strong>Shipping point:</strong> <code>P900</code> with calendar → Address → Save.</div>
          </div>
          <h3>Assignment (SPRO → Enterprise Structure → Assignment)</h3>
          <div className="stepper">
            <div className="step"><strong>Assign distribution channel to sales organization</strong> → Save.</div>
            <div className="step"><strong>Assign division to sales organization</strong> (<code>P900</code>, <code>P9</code>) → Save.</div>
            <div className="step"><strong>Set up sales area</strong> → Save.</div>
            <div className="step"><strong>Assign plant to company code</strong> → New Entries <code>P900</code>, <code>P900</code> → Save.</div>
            <div className="step"><strong>Assign sales organization, distribution channel, plant</strong> → New Entries <code>P900</code>, <code>P9</code>, <code>P900</code> → Save.</div>
            <div className="step"><strong>Assign shipping point to plant</strong> (go to the plant, find, assign <code>P900</code>) → Save.</div>
          </div>
          <h3>Company Code Settings — OBY6, OBY2, OMSY</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>T-Code</th>
                <th>What is maintained</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">OBY6</span></td><td>Company code <code>P900</code> → Details: chart of accounts <code>INT</code>, fiscal year variant <code>V3</code>, field status variant <code>1000</code>, posting period variant <code>1000</code> → Save</td></tr>
              <tr><td><span className="tcode">OBY2</span></td><td>Company code <code>P900</code>, <strong>copy from <code>1000</code></strong>, <strong>uncheck Test Run</strong> → Execute → Continue</td></tr>
              <tr><td><span className="tcode">OMSY</span></td><td>Company code <code>P900</code>, year <code>2026</code>: set the current posting period (period <code>9</code> = December with fiscal year variant <code>V3</code>); it must be changed again when the month changes → Save</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Corrections / flags:</strong> the audio says "PU900" for
            the OBY2 company code — it is <code>P900</code>. The audio on
            OMSY is garbled ("today is 30… December, 9… tomorrow onwards we
            have to change"); the notes record that the instructor set period
            <code>9</code> for December and said it must be updated as the
            period moves on — period 9 for December follows from variant
            <code>V3</code> starting in April (my inference, not stated in the
            audio).
          </p>
        </div>

        {/* <!-- Section 2: Master data & pricing in 800 --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Master Data, Shipping Point Determination &amp; Pricing in Client 800</h2>
          <h3>Customer and Material</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">XD01</span> → account group <code>0001</code> → sales area <code>P900</code>/<code>P9</code>/<code>P9</code> → fill the reconciliation account and check for errors → Save. Customer <code>100694</code>.</div>
            <div className="step"><span className="tcode">MM01</span> → material <code>P900MAT</code> → plant / sales org / distribution channel <code>P900</code> / <code>P900</code> / <code>P9</code> → MRP 1: MRP type <code>PD</code>, lot size <code>EX</code>, MRP controller and schedule margin key (see below) → Accounting 1: valuation class <code>7920</code>, cost <code>1000</code> → Save.</div>
          </div>
          <div className="callout blue">
            📖 <strong>No values in F4 for MRP controller and schedule margin
              key?</strong> A new plant has none. Press F4 → "no values selected,
            maintain entries" → <strong>Yes</strong> → continue without
            specifying a project → select the customizing node (<em>Define
              MRP Controllers</em> / <em>Define Scheduling Margin Key</em> under
            production orders) → <strong>copy the <code>1000</code> / <code>000</code>
              combination</strong> and name it <code>P900</code> → Save in the
            same request.
          </div>
          <h3>Shipping Point Determination (OVL2)</h3>
          <div className="callout teal">
            📖 <span className="tcode">OVL2</span> → New Entries: shipping condition
            <code>01</code>, loading group <code>0001</code>, plant
            <code>P900</code> → shipping point <code>P900</code> (these
            values come from the customer master — shipping condition
            <code>01</code> — and the material master — loading group
            <code>0001</code>).
          </div>
          <h3>Pricing</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">V/08</span> → New Entries → pricing procedure <code>P99999</code> → Control: step <code>10</code>, condition type <code>PR00</code>, requirement <code>2</code>, account key <code>ERL</code>; step <code>20</code>, <code>EDI1</code> (customer expected price), <strong>manual</strong>; step <code>30</code>, <code>EDI2</code>, <strong>manual</strong>.</div>
            <div className="step"><span className="tcode">OVKK</span> → New Entries → sales area <code>P900</code>/<code>P9</code>/<code>P9</code>, document pricing procedure <code>A</code>, customer pricing procedure <code>1</code>, pricing procedure <code>P99999</code> (condition type <code>PR00</code>) → Save.</div>
            <div className="step"><span className="tcode">VK11</span> → <code>PR00</code> → sales organization, distribution channel, material <code>P900MAT</code> → price → Save.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> for <code>EDI1</code> / <code>EDI2</code> the
            instructor first says calculation type "008 / 8", then says the
            first should be <code>9</code> and the second <code>8</code>
            ("I'll make it 9 first one… second one 8"). The final values were
            <code>EDI1</code> = <code>9</code> and <code>EDI2</code> = <code>8</code>
            (alternative calculation type column, as spoken). Verify against
            the standard procedure <code>RVAA01</code> in your system; these
            two condition types are the "customer expected price / value"
            pair used for EDI orders.
          </p>
          <h3>Test Order in Client 800</h3>
          <div className="callout green">
            ✅ <span className="tcode">VA01</span> → order type <code>OR</code>,
            sales area <code>P900</code>/<code>P9</code>/<code>P9</code> →
            customer <code>100694</code>, material <code>P900MAT</code>,
            quantity <strong>100</strong> → Save. <strong>The order saves
              without error</strong> — the structure works in 800.
          </div>
        </div>

        {/* <!-- Section 3: country / global company code / UoM --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Extra Prerequisites in Client 800 (Country, Global Company Code, Unit of Measure)</h2>
          <div className="callout purple">
            💡 These were <strong>missed at first</strong> and are the
            "ninth step" of the preparation: <strong>complete them in 800
              before the final import</strong>, saving in the same request (the
            request can be imported again).
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">OY01</span> → country <code>IN</code> → Details → check: language <code>EN</code>, hard currency <code>INR</code>, ISO code <code>IN</code>, 3-character ISO code <code>IND</code>, tax procedure <code>TAXD</code>. Maintain any blank value and Save. (The tax procedure can alternatively be assigned in <span className="tcode">OBBG</span> → country <code>IN</code> → <code>TAXD</code>.)</div>
            <div className="step"><span className="tcode">OB72</span> → <strong>create global company code</strong> → New Entries → <code>P900</code> → Save.</div>
            <div className="step"><span className="tcode">OBY6</span> → company code <code>P900</code> → Details → <strong>assign the global company code <code>P900</code></strong> → Save.</div>
            <div className="step"><span className="tcode">CUNI</span> (units of measure) → select unit <code>KAR</code> (displayed as <code>KAR</code>, it is the normal unit <code>CAR</code>) → Details → <strong>ISO code <code>CT</code></strong>, check <strong>Primary Code</strong> → Save. This is the <strong>ALE / EDI</strong> section of the unit; accept any message that appears. If it is already maintained, nothing to do.</div>
          </div>
          <div className="callout gold">
            📖 In the instructor's 800 system these were already set; in a
            fresh system any blank value must be filled. Country settings
            (<span className="tcode">OY01</span>) and the unit-of-measure ISO code
            (<span className="tcode">CUNI</span>) are needed because ALE / EDI
            messages carry <strong>ISO codes</strong> — the detailed reason is
            for the ALE lectures.
          </div>
        </div>

        {/* <!-- Section 4: Import to 810 --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Import the Request into Client 810 (SCC1)</h2>
          <div className="stepper">
            <div className="step">Log on to <strong>client 810</strong> (same user ID).</div>
            <div className="step"><span className="tcode">SCC1</span> → <strong>source client <code>800</code></strong> → transport request (press F4, continue, execute; pick the <strong>customizing request</strong> — not a workbench request — by its description).</div>
            <div className="step">Double-click the request → check <strong>Include Request Subtasks</strong> and <strong>Start Immediately</strong> → Continue.</div>
            <div className="step">When asked whether to <strong>copy client-specific data from 800 to 810 → Yes</strong>. This copies the enterprise structure, <span className="tcode">OBY6</span>, <span className="tcode">OBY2</span>, <span className="tcode">OMSY</span>, shipping point determination, <span className="tcode">V/08</span> and <span className="tcode">OVKK</span>.</div>
            <div className="step">Check in 810: the enterprise structure shows <code>P900</code> etc.; <span className="tcode">OBY6</span> shows the global company code.</div>
          </div>
          <div className="callout blue">
            📖 <strong>Order of work:</strong> finish all 800-side settings →
            import with <span className="tcode">SCC1</span> → complete the
            remaining settings in 810. If you add anything in 800 later
            (as happened with OY01 / OB72 / OBY6 / CUNI), save it in the
            <strong>same request</strong> and run <span className="tcode">SCC1</span>
            again for the same request.
          </div>
          <p className="note-text">
            📌 <span className="tcode">SCC1</span> is a <strong>client copy of a
              single transport request</strong> within the same system —
            customizing from 800 is brought into 810 without a full client
            copy.
          </p>
        </div>

        {/* <!-- Section 5: Client 810 side --> */}
        <div className="card gold">
          <h2><span className="badge">5</span> Completing the Setup in Client 810</h2>
          <div className="callout gold">
            💡 Master data is <strong>client-specific</strong> and was not
            transported — it must be created again in 810. Anything missing in
            810 (country data, units, transportation zone) shows up as errors
            at this point.
          </div>
          <h3>Country and Unit of Measure in 810</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">OY01</span> → country <code>IN</code> → Details → maintain language <code>EN</code>, hard currency <code>INR</code>, ISO code <code>IN</code>, 3-character ISO code <code>IND</code>, tax procedure <code>TAXD</code> → Save. <strong>810 does not have this data</strong>, so it must be maintained here.</div>
            <div className="step"><span className="tcode">CUNI</span> → unit <code>KAR</code> (= <code>CAR</code>) → Details → ISO code <code>CT</code>, check <strong>Primary Code</strong> → Save.</div>
          </div>
          <h3>Customer, Material, Price and Test Order</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">XD01</span> → <code>P900</code> / <code>P900</code> / <code>P9</code> / <code>P9</code> → company code data: reconciliation account → sales area data → Shipping: shipping condition <code>01</code>, delivering plant <code>P900</code> → Billing: account assignment group <code>01</code>, tax classification <code>1</code> → Save. <strong>Error:</strong> no transportation zone exists in 810 (see below).</div>
            <div className="step"><span className="tcode">MM01</span> → material <code>P900MAT</code>: <strong>base unit of measure <code>CAR</code> (not <code>BT</code>)</strong>; sales org 1 and 2 data (tax classification <code>1</code>, account assignment group <code>03</code>), sales general / plant, purchasing, MRP: type <code>PD</code>, controller <code>000</code>, lot size <code>EX</code>, schedule margin key; Accounting 1 as in 800 → Save. No issues.</div>
            <div className="step"><span className="tcode">VK11</span> → <code>PR00</code> → material combination → price <strong>3000</strong> → Save.</div>
            <div className="step"><span className="tcode">VA01</span> → create a sales order in 810 for the new customer and the same material → double-click the item → Conditions (check <code>PR00</code>) → Save.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Problem in client 810</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Unit <code>BT</code> not available in the material master</td><td>810 does not have it — use <strong><code>CAR</code></strong> as base unit of measure</td></tr>
              <tr><td>Customer master: no transportation zone available</td><td>Press F1 → customizing shortcut, or SPRO → Logistics Execution → Transportation → Route Determination → transportation zone: <strong>define a zone (e.g. <code>9001</code>, "standard") and assign it</strong> in the customer</td></tr>
              <tr><td>Country / tax procedure / ISO code data missing</td><td>Maintain in <span className="tcode">OY01</span> (language, currency, ISO codes, <code>TAXD</code>) and <span className="tcode">CUNI</span> (ISO code <code>CT</code>, primary)</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flags:</strong> the 810 customer number is only spoken as
            "customer 9" — use the number your system assigns. The Billing-tab
            instruction ("0001, account assignment group 01, tax
            classification 1") is unclear for the first value; account
            assignment group <code>01</code> and tax classification
            <code>1</code> are the clear ones. The Accounting 1 value in 810 is
            spoken only as "1000"; it mirrors the 800 material.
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
              <tr><td>What is needed in the system before practicing ALE IDocs?</td><td>The same data in both clients (800 and 810): enterprise structure, company code settings, customer, material, shipping point determination, pricing, country settings and unit-of-measure ISO codes</td></tr>
              <tr><td>How do you bring the enterprise structure and configuration from client 800 to 810?</td><td>Save all configuration in one customizing transport request and import it into 810 with SCC1 (source client 800, include request subtasks, start immediately)</td></tr>
              <tr><td>Is master data (customer, material, condition records) transported by this request?</td><td>No — it is client-specific and must be created again in 810</td></tr>
              <tr><td>Which settings must be checked in OY01 for country IN?</td><td>Language EN, hard currency INR, ISO code IN, 3-character ISO code IND, tax procedure TAXD</td></tr>
              <tr><td>How do you create and assign a global company code?</td><td>Create it with OB72 (P900) and assign it to the company code in OBY6 → Details</td></tr>
              <tr><td>Where is the ISO code of a unit of measure maintained, and for what?</td><td>CUNI — ISO code (CT for CAR) with Primary Code checked; used for ALE / EDI</td></tr>
              <tr><td>Which pricing steps does the test procedure have?</td><td>P99999: step 10 PR00 (requirement 2, account key ERL); EDI1 and EDI2 (manual) for customer expected price / value</td></tr>
              <tr><td>What do you do when F4 shows no values for MRP controller or schedule margin key in a new plant?</td><td>Maintain them in customizing by copying the 1000 / 000 entry to the new plant (P900), saving in the same request</td></tr>
              <tr><td>What is the OVL2 combination for the new plant?</td><td>Shipping condition 01 + loading group 0001 + plant P900 → shipping point P900</td></tr>
              <tr><td>What errors appear in client 810 after the import, and how are they solved?</td><td>No BT unit (use CAR); no transportation zone (define and assign one, e.g. 9001); missing country / ISO data (OY01, CUNI)</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 These are the setup-related questions this lecture supports.
            ALE / EDI concept questions (definition, importance, scenarios)
            come with the next lectures.
          </p>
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
              <tr><td>SPRO → Enterprise Structure → Definition / Assignment</td><td>Create company code, sales organization, distribution channel, division, plant, storage location, shipping point (<code>P900</code>, <code>P9</code>) and assign them</td></tr>
              <tr><td><span className="tcode">OBY6</span></td><td>Company code global parameters (chart of accounts <code>INT</code>, variants <code>V3</code> / <code>1000</code>); assign the global company code</td></tr>
              <tr><td><span className="tcode">OBY2</span></td><td>Copy company code settings from <code>1000</code> (test run unchecked)</td></tr>
              <tr><td><span className="tcode">OMSY</span></td><td>Set the posting period for the company code and year</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>Create the customer (800: <code>100694</code>; 810: own number)</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>Create material <code>P900MAT</code> in 800 and 810</td></tr>
              <tr><td><span className="tcode">OVL2</span></td><td>Shipping point determination (<code>01</code> + <code>0001</code> + <code>P900</code> → <code>P900</code>)</td></tr>
              <tr><td><span className="tcode">V/08</span></td><td>Pricing procedure <code>P99999</code> (<code>PR00</code>, <code>EDI1</code>, <code>EDI2</code>)</td></tr>
              <tr><td><span className="tcode">OVKK</span></td><td>Assign <code>P99999</code> to <code>P900</code>/<code>P9</code>/<code>P9</code> with <code>A</code> and <code>1</code></td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Condition record <code>PR00</code> for <code>P900MAT</code> (810: 3000)</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Test sales order (<code>OR</code>) in 800 and 810</td></tr>
              <tr><td><span className="tcode">SCC1</span></td><td>Client copy of one transport request: import the 800 customizing request into 810</td></tr>
              <tr><td><span className="tcode">OY01</span></td><td>Country settings for <code>IN</code> (language, currency, ISO codes, tax procedure)</td></tr>
              <tr><td><span className="tcode">OBBG</span></td><td>Assign tax procedure <code>TAXD</code> to country <code>IN</code> (alternative to OY01)</td></tr>
              <tr><td><span className="tcode">OB72</span></td><td>Create the global company code <code>P900</code></td></tr>
              <tr><td><span className="tcode">CUNI</span></td><td>Units of measure — ISO code <code>CT</code> and primary code for <code>CAR</code> (ALE / EDI)</td></tr>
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
              <tr><td>Practice org structure</td><td>Company code, sales org, plant, shipping point, storage location <code>P900</code>; distribution channel and division <code>P9</code>; sales org currency <code>INR</code>, calendar <code>01</code></td></tr>
              <tr><td>Company code settings (OBY6)</td><td>Chart of accounts <code>INT</code>; fiscal year variant <code>V3</code>; field status variant <code>1000</code>; posting period variant <code>1000</code></td></tr>
              <tr><td>OBY2 / OMSY</td><td>Copy from <code>1000</code>, test run off; posting period 9 (December, variant V3) for 2026</td></tr>
              <tr><td>Material <code>P900MAT</code></td><td>MRP type <code>PD</code>; controller <code>P900</code> (copied from <code>1000</code>/<code>000</code>); lot size <code>EX</code>; schedule margin key <code>P900</code>; valuation class <code>7920</code>; base unit <code>CAR</code> (810 has no <code>BT</code>)</td></tr>
              <tr><td>Shipping point determination</td><td><code>01</code> + <code>0001</code> + plant <code>P900</code> → <code>P900</code></td></tr>
              <tr><td>Pricing</td><td>Procedure <code>P99999</code>: <code>PR00</code> (req. 2, ERL), <code>EDI1</code> (9), <code>EDI2</code> (8), manual; <code>OVKK</code>: <code>P900</code>/<code>P9</code>/<code>P9</code> + <code>A</code> + <code>1</code>; price in 810 = 3000</td></tr>
              <tr><td>Country IN</td><td>Language <code>EN</code>; hard currency <code>INR</code>; ISO <code>IN</code> / <code>IND</code>; tax procedure <code>TAXD</code></td></tr>
              <tr><td>Global company code</td><td>Created in <span className="tcode">OB72</span> and assigned in <span className="tcode">OBY6</span>: <code>P900</code></td></tr>
              <tr><td>Unit of measure</td><td><code>CAR</code> (<code>KAR</code>): ISO code <code>CT</code>, primary code checked</td></tr>
              <tr><td>Customer (800)</td><td><code>100694</code>; account group <code>0001</code>; shipping condition <code>01</code>; delivering plant <code>P900</code>; account assignment group <code>01</code>; tax classification <code>1</code>; transportation zone required in 810 (e.g. <code>9001</code>)</td></tr>
              <tr><td>Transport</td><td>One customizing request for everything; <span className="tcode">SCC1</span> from source client <code>800</code>; include subtasks, start immediately; re-import after later changes</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture prepared the practice environment for ALE IDocs: the
            <strong>same data must exist in clients 800 and 810</strong>. In
            client 800 a new transport request was opened and a simple
            enterprise structure was built — company code, sales organization
            and plant <code>P900</code>, distribution channel and division
            <code>P9</code>, storage location, shipping point and all
            assignments — followed by the company code settings
            (<span className="tcode">OBY6</span>, <span className="tcode">OBY2</span>,
            <span className="tcode">OMSY</span>), a customer <code>100694</code>, a
            material <code>P900MAT</code> (including the MRP controller and
            schedule margin key copied from <code>1000</code>), shipping point
            determination in <span className="tcode">OVL2</span>, pricing procedure
            <code>P99999</code> (<code>PR00</code>, <code>EDI1</code>,
            <code>EDI2</code>) assigned in <span className="tcode">OVKK</span>, a
            <code>PR00</code> record, and a successful test order. Additional
            prerequisites were then added in 800 — country <code>IN</code>
            settings in <span className="tcode">OY01</span>, the global company
            code in <span className="tcode">OB72</span> / <span className="tcode">OBY6</span>,
            and the ISO code <code>CT</code> for unit <code>CAR</code> in
            <span className="tcode">CUNI</span>. The request was imported into 810
            with <span className="tcode">SCC1</span> (source client 800, include
            subtasks, start immediately), and client 810 was completed:
            <span className="tcode">OY01</span> and <span className="tcode">CUNI</span>
            maintained again, a transportation zone defined, customer and
            material created (unit <code>CAR</code>, since <code>BT</code>
            does not exist there), a price of 3000 and a test order. ALE / EDI
            theory and configuration start next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>One request for everything</strong> — every customizing step for the new structure is saved in the same request so a single <span className="tcode">SCC1</span> run brings it to 810 (and can be repeated)</li>
            <li><strong>Test in 800 before importing</strong> — the successful test order proves the structure, pricing and shipping point determination</li>
            <li><strong>Master data is not transported</strong> — customer, material and condition records are created again in 810</li>
            <li><strong>ISO / country data matters for ALE and EDI</strong> — <span className="tcode">OY01</span>, the global company code and <span className="tcode">CUNI</span> must match in both clients</li>
            <li><strong>810 starts emptier than 800</strong> — expect to define the transportation zone and use <code>CAR</code> instead of <code>BT</code></li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> what ALE is, what EDI is, the
            importance of ALE and the scenarios where it is used, then the
            configuration for ALE IDocs. Complete today's practice data in both
            clients first.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 126 Notes — ALE IDocs Prerequisites: Clients 800 &amp; 810 🎓
      </p>
    </div>
  );
};

export default Freegoods126;
