const Freegoods90 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-brown">
        <h1>🔄 Lecture 90 — Material Determination Configuration: Condition Technique, Substitution Reasons &amp; Controls</h1>
        <p>
          SAP SD | Item category check, condition table → access sequence →
          condition type → procedure, substitution reasons (Entry, Warning,
          Strategy, Outcome), condition records (VB11) and the MRP indicator
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Last class introduced <strong>Material Determination</strong>
            (substituting one material for another): manual vs. automatic;
            automatic = auto replacement or substituted item shown as a
            sub-item (with header pricing or item pricing). Today covers the
            <strong>configuration</strong> and the effect of every control
            field.
          </div>
          <div className="callout">
            🧩 Material determination is <strong>also based on condition
              technique</strong> — condition table → access sequence →
            condition type → procedure → assignment to sales document type.
          </div>
        </div>

        {/* <!-- Section 1: Item category check --> */}
        <div className="card orange">
          <h2><span className="badge">1</span> First Check — Item Category Determination (VOV4)</h2>
          <div className="callout orange">
            💡 Cross-check these entries in <span className="tcode">VOV4</span>
            before configuring — practice systems can differ from standard.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Pricing Type</th>
                <th>Item</th>
                <th>Doc. Type / Item Cat. Group / Usage / Higher-Level</th>
                <th>Item Category</th>
              </tr>
            </thead>
            <tbody>
              <tr><td rowspan="2">Header pricing</td><td>Main</td><td>OR / NORM / <code>PSHP</code> / none</td><td><code>TAX</code></td></tr>
              <tr><td>Sub-item</td><td>OR / NORM / <code>PSEL</code> / <code>TAX</code></td><td><code>TAPS</code></td></tr>
              <tr><td rowspan="2">Item pricing</td><td>Main</td><td>OR / NORM / <code>PSA1</code> / none</td><td><code>TAPA</code></td></tr>
              <tr><td>Sub-item</td><td>OR / NORM / <code>PSA2</code> / <code>TAPA</code></td><td><code>TAN</code></td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Practice-system correction:</strong> the
            <code>PSA1</code> main-item entry was wrongly set to
            <code>TAX</code> — change it to <code>TAPA</code>. The same set of
            entries is also needed for the course's custom order type.
          </div>
        </div>

        {/* <!-- Section 2: Condition table --> */}
        <div className="card teal">
          <h2><span className="badge">2</span> Step 1 — Create the Condition Table</h2>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Material Determination</span><span className="sep">→</span>
            <span className="node">Maintain Prerequisites for Material Determination</span>
          </div>
          <div className="stepper">
            <div className="step">Double-click <strong>Create Condition Tables</strong>.</div>
            <div className="step">Field combination: <strong>Sales Organization + Material Entered</strong>.</div>
            <div className="step">Generate → Yes → mention the package → new transport request → Save. Table number used: <code>510</code> (as spoken in class; remember it for the next step).</div>
          </div>
        </div>

        {/* <!-- Section 3: Access sequence --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Step 2 — Access Sequence</h2>
          <div className="callout purple">
            💡 Standard access sequences: <code>A001</code>, <code>A002</code>.
            Custom: <code>P001</code>, "Material Determination Access
            Sequence".
          </div>
          <div className="stepper">
            <div className="step">Maintain Access Sequence → New Entries → <code>P001</code>.</div>
            <div className="step">Select it → double-click <strong>Accesses</strong> → New Entries → Sequence <code>10</code>, Table <code>510</code> → Enter.</div>
            <div className="step">Select the row → double-click <strong>Fields</strong> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 4: Condition type --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> Step 3 — Condition Type</h2>
          <div className="callout gold">
            💡 Standard: <code>A001</code>. Custom: <code>P001</code>,
            "Material Determination Condition Type", Access Sequence
            <code>P001</code> → Save (New Entries; no copying needed).
          </div>
        </div>

        {/* <!-- Section 5: Procedure --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> Step 4 — Material Determination Procedure</h2>
          <div className="callout indigo">
            💡 Standard procedure: <code>A40101</code>. Custom:
            <code>P40101</code>, "Material Determination Procedure".
          </div>
          <div className="stepper">
            <div className="step">Maintain Procedure → New Entries → <code>P40101</code>.</div>
            <div className="step">Select it → double-click <strong>Control</strong> → New Entries → Step <code>10</code>, Condition Type <code>P001</code> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 6: Assignment --> */}
        <div className="card red">
          <h2><span className="badge">6</span> Step 5 — Assign Procedure to Sales Document Types</h2>
          <div className="stepper">
            <div className="step">Go to <strong>Assign Procedures to Sales Document Types</strong> → find your sales order type (audio: "POR", i.e. the course's custom order type) → enter Procedure <code>P40101</code> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 7: Substitution reasons --> */}
        <div className="card teal">
          <h2><span className="badge">7</span> Step 6 — Define Substitution Reasons</h2>
          <div className="callout teal">
            💡 Go to <strong>Define Substitution Reasons</strong> → New
            Entries → create the reason (used in class:
            <code>P111</code>, description "stock is not available").
            Four control fields sit on it: <strong>Entry, Warning,
              Strategy, Outcome</strong> — explained in the next sections with
            results.
          </div>
          <p className="note-text">
            📌 The reason code was garbled in the recording at its first
            mention; <code>P111</code> is the value used in all the later
            steps.
          </p>
        </div>

        {/* <!-- Section 8: Condition records --> */}
        <div className="card orange">
          <h2><span className="badge">8</span> Step 7 — Maintain Condition Records (VB11)</h2>
          <div className="callout orange">
            💡 T-code <span className="tcode">VB11</span>. Forgot the T-code? Go to
            SAP Easy Access → Logistics → Sales and Distribution → Master
            Data → Products → <strong>Material Determination</strong>.
            (Free goods records, by comparison, sit under Conditions —
            <span className="tcode">VBN1</span>.)
          </div>
          <div className="stepper">
            <div className="step">Three materials were created for the demo via <span className="tcode">MM01</span> — <code>PMAT7</code>, <code>PMAT8</code>, <code>PMAT9</code> — and priced via <span className="tcode">VK11</span> (<code>PPR0</code>): ₹1,000, ₹1,050 and ₹1,100.</div>
            <div className="step"><span className="tcode">VB11</span> → condition type <code>P001</code> → substitution reason <code>P111</code>.</div>
            <div className="step">Material Entered <code>PMAT7</code> → Substituted Material <code>PMAT8</code> → Save.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Test:</strong> create an order for <code>PMAT7</code> —
            on pressing Enter the system takes <code>PMAT8</code>. This is
            <strong>auto replacement</strong>. <em>Material entered</em> =
            PMAT7; <em>substituted material</em> = PMAT8.
          </div>
        </div>

        {/* <!-- Section 9: Controls --> */}
        <div className="card purple">
          <h2><span className="badge">9</span> The Four Substitution-Reason Controls</h2>

          <h3>9a. Entry — Which Material Prints on the Output</h3>
          <table className="table-reponsive">
            <thead><tr><th>Entry</th><th>Material Printed in the Output</th></tr></thead>
            <tbody>
              <tr><td>✅ Checked</td><td>The <strong>material entered</strong> (PMAT7)</td></tr>
              <tr><td>❌ Unchecked</td><td>The <strong>substituted material</strong> (PMAT8)</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            🖨️ <strong>To see this in practice:</strong> output isn't
            normally set up yet, so use <span className="tcode">VV11</span> —
            output type <code>BA00</code>, sales document type (course order
            type), Dispatch Time <code>4</code>, Language <code>EN</code>,
            Communication → Output Device <code>LP01</code> → Save. Create the
            order again and use <strong>Print Preview</strong> in the output
            screen: with Entry unchecked it shows PMAT8; after checking Entry,
            it shows PMAT7. (Output is a separate concept covered later.)
          </div>

          <h3>9b. Warning</h3>
          <div className="callout">
            ⚠️ If checked, the system gives a <strong>warning message before
              substituting</strong> — e.g. "Material PMAT8 found on the basis of
            entry PMAT7. Reason: stock is not available." Without it the
            substitution is silent and the user may get confused (re-entering
            PMAT7 and wondering why PMAT8 appears).
          </div>

          <h3>9c. Strategy</h3>
          <table className="table-reponsive">
            <thead><tr><th>Value</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>Blank</td><td><strong>Automatic</strong> substitution</td></tr>
              <tr><td>A</td><td><strong>Manual</strong> substitution — a pop-up appears; the user selects the substitute and continues, or cancels (then the entered material PMAT7 is kept)</td></tr>
            </tbody>
          </table>

          <h3>9d. Outcome</h3>
          <table className="table-reponsive">
            <thead><tr><th>Value</th><th>Meaning</th><th>Item Categories Seen</th></tr></thead>
            <tbody>
              <tr><td>Blank</td><td>Auto replacement (PMAT7 replaced by PMAT8)</td><td>—</td></tr>
              <tr><td>A</td><td>Substituted item shown as a <strong>sub-item with header pricing</strong> — pricing taken at the main item</td><td>Main <code>TAX</code>, sub-item <code>TAPS</code></td></tr>
              <tr><td>B</td><td>Substituted item shown as a <strong>sub-item with item pricing</strong> — price taken for the sub-item</td><td>Main <code>TAPA</code>, sub-item <code>TAN</code></td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Warning must be unchecked</strong> when Outcome is set
            to <code>A</code> — otherwise the system does not accept the
            combination (as shown in class).
          </div>
        </div>

        {/* <!-- Section 10: MRP indicator --> */}
        <div className="card gold">
          <h2><span className="badge">10</span> MRP Indicator (in the Condition Record — VB12)</h2>
          <div className="callout gold">
            💡 Change the condition record via <span className="tcode">VB12</span>
            and add several substitutes (e.g. PMAT8 first, PMAT9 next). With
            the <strong>MRP indicator checked</strong>, the system
            <strong>checks the stock of the substituted material</strong>; if
            stock is not available, it moves on and substitutes the
            <strong>next</strong> material.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr><th>Stock Situation</th><th>Order for PMAT7 Gets</th></tr>
            </thead>
            <tbody>
              <tr><td>PMAT8 has no stock; PMAT9 has 100</td><td>PMAT9</td></tr>
              <tr><td>PMAT8 has stock</td><td>PMAT8</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 For this check the substitute materials need an
            <strong>RLT (replenishment lead time)</strong> maintained in the
            MRP 3 view — RLT is the time taken to manufacture the goods and
            get them ready for dispatch; its detail comes next class.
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
              <tr><td>Is material determination based on condition technique?</td><td>Yes — condition table, access sequence, condition type, procedure, assigned to sales document types</td></tr>
              <tr><td>What are the standard access sequence, condition type and procedure?</td><td>Access sequence A001/A002, condition type A001, procedure A40101</td></tr>
              <tr><td>What fields form the condition table for material determination?</td><td>Sales Organization + Material Entered</td></tr>
              <tr><td>What T-code maintains material determination condition records, and how can you find it if forgotten?</td><td>VB11 (VB12 to change); SAP Easy Access → Logistics → Sales and Distribution → Master Data → Products → Material Determination</td></tr>
              <tr><td>What is a substitution reason?</td><td>A code (e.g. "stock not available") assigned in the condition record and carrying the controls Entry, Warning, Strategy and Outcome</td></tr>
              <tr><td>What does the Entry field control?</td><td>Checked: the material entered prints on the output; unchecked: the substituted material prints</td></tr>
              <tr><td>What does the Warning field do?</td><td>Gives a warning message before substituting, so the user knows a substitution is happening</td></tr>
              <tr><td>What does Strategy control?</td><td>Blank = automatic substitution, A = manual substitution (pop-up)</td></tr>
              <tr><td>What does Outcome control?</td><td>Blank = auto replacement; A = sub-item with header pricing; B = sub-item with item pricing</td></tr>
              <tr><td>Which item categories appear for Outcome A and B?</td><td>A: main TAX, sub-item TAPS; B: main TAPA, sub-item TAN</td></tr>
              <tr><td>What does the MRP indicator do?</td><td>Checks the stock of the substituted material and, if not available, substitutes the next material in the list</td></tr>
              <tr><td>How do you test the Entry field's effect?</td><td>Maintain output via VV11 (BA00, output device LP01), create the order, and view Print Preview with Entry checked and unchecked</td></tr>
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
              <tr><td><span className="tcode">VOV4</span></td><td>Check/correct item category determination for material determination (TAX/TAPS, TAPA/TAN)</td></tr>
              <tr><td>SPRO → SD → Basic Functions → Material Determination</td><td>Prerequisites (table, access sequence, condition type), procedure, assignment to document types, substitution reasons</td></tr>
              <tr><td><span className="tcode">VB11</span> / <span className="tcode">VB12</span></td><td>Create / change material determination condition records</td></tr>
              <tr><td><span className="tcode">VV11</span></td><td>Maintain output records (BA00) to view the Entry field's effect</td></tr>
              <tr><td><span className="tcode">MM01</span> / <span className="tcode">VK11</span></td><td>Create demo materials and maintain their prices</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the order to test substitution</td></tr>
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
              <tr><td>Condition table</td><td>510 — Sales Organization + Material Entered</td></tr>
              <tr><td>Access sequence</td><td>P001 (standard A001/A002), sequence 10 → table 510</td></tr>
              <tr><td>Condition type</td><td>P001 (standard A001), access sequence P001</td></tr>
              <tr><td>Procedure</td><td>P40101 (standard A40101), step 10 → P001; assigned to the sales order type</td></tr>
              <tr><td>Substitution reason</td><td>P111 — "stock is not available"</td></tr>
              <tr><td>Condition record</td><td>PMAT7 → PMAT8 (PMAT9 as next substitute)</td></tr>
              <tr><td>Prices (PPR0)</td><td>PMAT7 ₹1,000; PMAT8 ₹1,050; PMAT9 ₹1,100</td></tr>
              <tr><td>Strategy</td><td>Blank automatic; A manual</td></tr>
              <tr><td>Outcome</td><td>Blank auto replacement; A header pricing sub-item; B item pricing sub-item</td></tr>
              <tr><td>Output test (VV11)</td><td>BA00, dispatch time 4, language EN, output device LP01</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture configured <strong>Material Determination</strong>
            end to end. After verifying (and correcting) the item category
            determination in VOV4, the condition technique was built:
            condition table 510 (Sales Organization + Material Entered),
            access sequence <code>P001</code>, condition type
            <code>P001</code> and procedure <code>P40101</code>, then
            assigned to the sales order type, followed by the substitution
            reason <code>P111</code>. A VB11 record substituted PMAT8 for
            PMAT7 (auto replacement). The reason's controls were then tested:
            <strong>Entry</strong> (material entered vs. substituted material
            on the output), <strong>Warning</strong> (message before
            substituting), <strong>Strategy</strong> (automatic vs. manual)
            and <strong>Outcome</strong> (auto replacement, or sub-item with
            header pricing or item pricing — TAX/TAPS vs. TAPA/TAN). Finally
            the <strong>MRP indicator</strong> in the condition record
            (VB12) makes the system check stock and fall through to the next
            substitute. Revenue Account Determination is next.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li>Material determination = <strong>condition technique</strong> + substitution reason controls</li>
            <li><strong>Entry</strong> decides which material prints; <strong>Warning</strong> keeps users informed</li>
            <li><strong>Strategy</strong> = manual/automatic; <strong>Outcome</strong> = replacement vs. sub-item (header/item pricing)</li>
            <li><strong>MRP indicator</strong> tries substitutes in order until one has stock</li>
            <li>Always verify <strong>VOV4</strong> entries first — practice systems can have wrong ones</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> RLT (replenishment lead time), then
            the next concept — <strong>Revenue Account Determination</strong>.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 90 Notes — Material Determination Configuration: Condition
        Technique, Substitution Reasons &amp; Controls 🎓
      </p>
    </div>
  );
};

export default Freegoods90;
