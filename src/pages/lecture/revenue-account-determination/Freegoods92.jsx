const Freegoods92 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-blue">
        <h1>🧾 Lecture 92 — Revenue Account Determination Completed &amp; Delivery Scheduling Introduced</h1>
        <p>
          SAP SD | SD–FI hand-off via VKOA and FS00, GST account assignment
          (SM30 + OB40), end-to-end test with three live errors resolved —
          then a new concept: Delivery Scheduling and the parameters it
          considers
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 91 built the Revenue Account Determination
            configuration (SPRO → Sales and Distribution → Basic Functions →
            Account Assignment / Costing → Revenue Account Determination)
            and ended with <strong>64 combinations</strong> entered in
            table <code>550</code> under <strong>Assign G/L Accounts</strong>,
            waiting for the FI consultant. Today completes the G/L side,
            assigns tax accounts, tests the whole flow through an invoice,
            and then opens <strong>Delivery Scheduling</strong>.
          </div>
        </div>

        {/* <!-- Section 1: SD-FI integration --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> How SD Integrates With the FI Consultant</h2>
          <div className="callout teal">
            ❓ <strong>Interview question:</strong> <em>How do you
              integrate with the FI consultant in Revenue Account
              Determination?</em>
          </div>
          <div className="stepper">
            <div className="step">The SD consultant <strong>lists out all the combinations in <span className="tcode">VKOA</span></strong> and sends them to the FI consultant.</div>
            <div className="step">The FI consultant <strong>creates all the G/L accounts</strong> and sends them back to the SD consultant.</div>
            <div className="step">The SD consultant goes back to <span className="tcode">VKOA</span> and <strong>assigns all the G/L accounts</strong> against the combinations.</div>
          </div>
          <div className="callout blue">
            📖 This is why Revenue Account Determination is called an
            <strong>integration between SD and FI</strong>: SD owns the
            combinations, FI owns the G/L accounts.
          </div>
        </div>

        {/* <!-- Section 2: Preparing the Excel --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Preparing the Combinations List for FI</h2>
          <div className="stepper">
            <div className="step">In table <code>550</code> (Assign G/L Accounts), go to <strong>Table View → Print</strong>.</div>
            <div className="step">Choose the <strong>Spreadsheet</strong> option → Continue → save the file (e.g., on the desktop as a "POFI…" Excel file) → Allow.</div>
            <div className="step">Add <strong>proper descriptions</strong> to the codes before sending, so FI knows what each combination means.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>Code</th>
                <th>Description to Give FI</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Account Assignment Group of Customer</td><td>P1</td><td>Domestic</td></tr>
              <tr><td>Account Assignment Group of Customer</td><td>P2</td><td>Foreign Revenue</td></tr>
              <tr><td>Account Assignment Group of Material</td><td>P1</td><td>Trading Goods</td></tr>
              <tr><td>Account Assignment Group of Material</td><td>P3</td><td>Finished Goods</td></tr>
              <tr><td>Account Key</td><td>ERB</td><td>Rebate</td></tr>
              <tr><td>Account Key</td><td>ERF</td><td>Freight</td></tr>
              <tr><td>Account Key</td><td>ERL</td><td>Revenue</td></tr>
              <tr><td>Account Key</td><td>ERS</td><td>Discounts</td></tr>
              <tr><td>Account Key</td><td>ERU</td><td>Accruals</td></tr>
              <tr><td>Account Key</td><td>PIN</td><td>Insurance</td></tr>
              <tr><td>Account Key</td><td>PLO</td><td>Loading</td></tr>
              <tr><td>Account Key</td><td>PAC (spoken as "PPC")</td><td>Packing</td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>This settles the open question from Lecture
              91:</strong> the eight account keys are ERB, ERF, ERL, ERS, ERU,
            PIN, PLO and the packing key — which turns out to be
            <code>PAC</code>, not "PPC" (see Error 3 below, where this
            exact mix-up caused a live failure). 8 keys × 4 group
            combinations = 32 per plant, which confirms the total of 64.
          </div>
        </div>

        {/* <!-- Section 3: FS00 --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> FI Side — Creating the G/L Accounts (FS00)</h2>
          <div className="callout purple">
            💡 T-code <span className="tcode">FS00</span> (if the T-code is
            forgotten, it can be found from the menu). The FI consultant
            creates each account by copying from a template.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">FS00</span> → mention a new G/L number → Company Code <code>P100</code> → click <strong>With Template</strong>.</div>
            <div className="step">Template: G/L account <code>800000</code> (the standard revenue account used earlier) → Continue.</div>
            <div className="step">Change the <strong>short text and long text</strong> to the description from the Excel (Rebate, Freight, Revenue …) → Save.</div>
            <div className="step">Copy the new G/L number back into the Excel against that account key.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Account Key</th>
                <th>Description</th>
                <th>G/L Account</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>ERB</td><td>Rebate</td><td>First account of the series (number not clearly audible — 311001 by sequence; verify)</td></tr>
              <tr><td>ERF</td><td>Freight</td><td>311002</td></tr>
              <tr><td>ERL</td><td>Revenue</td><td>311003</td></tr>
              <tr><td>ERS</td><td>Discounts</td><td>311004</td></tr>
              <tr><td>ERU</td><td>Accruals</td><td>311005</td></tr>
              <tr><td>PIN</td><td>Insurance</td><td>311006</td></tr>
              <tr><td>PLO</td><td>Loading</td><td>311007</td></tr>
              <tr><td>PAC</td><td>Packing</td><td>311008</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📌 <strong>Accruals special case:</strong> the Accruals G/L
            account is entered in <strong>both</strong> the
            <em>G/L Account</em> column and the <em>Provisions
              (provisional) Account</em> column when assigning.
          </div>
          <div className="callout red">
            ⚠️ <strong>Real project note:</strong> only these eight were
            created in class for practice; in real time the FI consultant
            has to create <strong>all 64</strong> G/L accounts, sends the
            completed Excel back, and the SD consultant copies the numbers
            into <span className="tcode">VKOA</span> and saves.
          </div>
        </div>

        {/* <!-- Section 4: Taxes --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> Tax Accounts — Not Assigned in VKOA</h2>
          <div className="callout gold">
            💡 <strong>Taxes are not assigned in VKOA.</strong> GL accounts
            for taxes are maintained separately — the GST route was
            covered during the GST concept; normal taxes use OB40 directly.
          </div>
          <h3>GST Conditions — Two Steps</h3>
          <div className="stepper">
            <div className="step">
              <strong>Step 1 — <span className="tcode">SM30</span>:</strong>
              table <code>J_1I030K_B</code> (as spoken) → Maintain → Chart of
              Accounts <code>INT</code> → pick the transaction → Continue →
              enter Tax Code, Business Place and the G/L account (maintain
              for both places) → Save. Repeat for each transaction.
            </div>
            <div className="step">
              <strong>Step 2 — <span className="tcode">OB40</span>:</strong>
              Chart of Accounts <code>INT</code> → double-click each
              transaction → enter Tax Code and G/L account → Save.
            </div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Custom Transaction Key</th>
                <th>Tax</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>PY</td><td>IGST</td></tr>
              <tr><td>POC</td><td>CGST</td></tr>
              <tr><td>POS</td><td>SGST</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            📖 <strong>Normal (non-GST) taxes:</strong> only
            <span className="tcode">OB40</span> is needed — double-click the
            standard transaction <code>MWS</code> and mention the G/L
            account (the course's normal tax codes start with
            <code>P1</code>).
          </div>
        </div>

        {/* <!-- Section 5: Testing --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> End-to-End Test — Order → Delivery → Invoice → Accounting</h2>
          <div className="stepper">
            <div className="step">Create a sales order → in <strong>Conditions</strong> confirm base price, discounts, surcharge/freight, insurance, packing, loading and <strong>IGST 18%</strong> all determine → Save.</div>
            <div className="step">Create delivery → picking → PGI → create invoice → Save → check <strong>Accounting</strong> to see the G/L accounts hit.</div>
          </div>
          <div className="callout indigo">
            💡 <strong>Where the account assignment groups come from:</strong>
            the customer-side group is on the <strong>Customer Master →
              Billing Documents tab</strong> (<code>P1</code>); the
            material-side group is on the <strong>Material Master → Sales
              Org 2</strong> view (<code>P3</code> for finished goods).
            For a quick test they can be changed manually in the invoice
            (header = customer group, line item = material group), but
            maintaining them in the masters means no manual change each
            time.
          </div>
        </div>

        {/* <!-- Section 6: Errors --> */}
        <div className="card red">
          <h2><span className="badge">6</span> Three Live Errors and Their Fixes</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Symptom</th>
                <th>Root Cause</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Accounting document not generated: "Tax code PA in tax procedure TXD is invalid"</td>
                <td>The country was still using the standard tax procedure <code>TXD</code> instead of the India procedure</td>
                <td><span className="tcode">OBBG</span> → Country <code>IN</code> → tax procedure <code>TAXINN</code> → Save → <span className="tcode">VF02</span> → click the Flag → accounting generates</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Accounting generates, but posts to the old standard G/L (<code>800000</code>) even though billing type <code>PPF2</code> is assigned <code>POFI00</code></td>
                <td>When the procedure <code>POFI00</code> was built (Lecture 91), the <strong>standard</strong> condition types <code>KOFI</code> and <code>KOFK</code> were mistakenly put in it</td>
                <td>Edit procedure <code>POFI00</code> (Define Account Determination Procedures → Control Data) so the steps use <strong><code>POFI</code> and <code>POFK</code></strong>; retest</td>
              </tr>
              <tr>
                <td>3</td>
                <td>"Error in account determination" — packing line has no G/L, while loading and others do</td>
                <td>The G/L entries were created for account key <code>PPC</code>; the actual packing account key is <code>PAC</code></td>
                <td>Add <code>PAC</code> entries (Application V, POFI, INT, plant, customer group, material group) with G/L <code>311008</code> for all 8 combinations → Save → VF02 → Flag</td>
              </tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Correction to Lecture 91's notes:</strong> the
            verification note there (procedure POFI00 built with KOFI/KOFK)
            is now confirmed as a mistake — POFI00 must contain
            <strong>POFI</strong> and <strong>POFK</strong>. The
            requirement numbers (3 for the without-CO type, 2 for the
            with-CO type) were not restated in this lecture, so they stay
            as taught earlier.
          </div>
          <h3>PAC Entries Added for the Packing Key</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Plant</th>
                <th>Customer Group</th>
                <th>Material Group</th>
                <th>Account Key</th>
                <th>G/L</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>P100</td><td>P1</td><td>P1</td><td>PAC</td><td>311008</td></tr>
              <tr><td>P100</td><td>P1</td><td>P3</td><td>PAC</td><td>311008</td></tr>
              <tr><td>P100</td><td>P2</td><td>P1</td><td>PAC</td><td>311008</td></tr>
              <tr><td>P100</td><td>P2</td><td>P3</td><td>PAC</td><td>311008</td></tr>
              <tr><td>P200</td><td>P1</td><td>P1</td><td>PAC</td><td>311008</td></tr>
              <tr><td>P200</td><td>P1</td><td>P3</td><td>PAC</td><td>311008</td></tr>
              <tr><td>P200</td><td>P2</td><td>P1</td><td>PAC</td><td>311008</td></tr>
              <tr><td>P200</td><td>P2</td><td>P3</td><td>PAC</td><td>311008</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 7: Final result --> */}
        <div className="card green">
          <h2><span className="badge">7</span> Final Result — G/L Accounts Determined in the Invoice</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>G/L Account Determined</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Revenue</td><td>311003</td></tr>
              <tr><td>Discounts</td><td>311004</td></tr>
              <tr><td>Freight</td><td>311002</td></tr>
              <tr><td>Insurance</td><td>311006</td></tr>
              <tr><td>Packing</td><td>311008</td></tr>
              <tr><td>Loading</td><td>311007</td></tr>
              <tr><td>IGST</td><td>511110</td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ Students are asked to <strong>practice this on their own
              systems and verify that the correct G/L accounts are being
              determined</strong>. This completes Revenue Account
            Determination.
          </div>
        </div>

        {/* <!-- Section 8: Delivery scheduling concept --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> New Concept — Delivery Scheduling</h2>
          <div className="callout cyan">
            💡 <strong>Delivery Scheduling</strong> is the process of
            determining <strong>delivery dates and confirmed
              quantities</strong>.
          </div>
          <h3>Parameters the System Considers</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Parameter</th>
                <th>Where Maintained</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Pick / Pack Time</td><td>Shipping Point or Route-dependent</td></tr>
              <tr><td>2</td><td>Loading Time</td><td>Shipping Point or Route-dependent</td></tr>
              <tr><td>3</td><td>Replenishment Lead Time (RLT)</td><td>Material Master — MRP 3 view</td></tr>
              <tr><td>4</td><td>Transportation Lead Time</td><td>Route</td></tr>
              <tr><td>5</td><td>Transit Time (travelling time)</td><td>Route</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 9: RLT vs PDT --> */}
        <div className="card brown">
          <h2><span className="badge">9</span> RLT vs. Planned Delivery Time — Depends on Material Type</h2>
          <div className="callout brown">
            💡 The third parameter changes with the <strong>material
              type</strong>:
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Material Type</th>
                <th>Time Considered</th>
                <th>Maintained In</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Finished Goods</td><td>Replenishment Lead Time (RLT)</td><td>MRP 3 view</td></tr>
              <tr><td>Trading Goods</td><td>Planned Delivery Time</td><td>MRP 2 view</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔁 <strong>Links back to earlier lectures:</strong> Lecture 32
            used an RLT of 15 days to show how a 160-unit order splits into
            an immediate confirmation plus a future-dated one, and Lecture
            90 noted that the MRP indicator's stock check needs RLT in the
            MRP 3 view. This lecture is where RLT is formally placed among
            the delivery scheduling parameters.
          </div>
        </div>

        {/* <!-- Section 10: Definitions --> */}
        <div className="card pink">
          <h2><span className="badge">10</span> Definitions of the Time Parameters</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Definition</th>
                <th>Maintained In</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Replenishment Lead Time (RLT)</td>
                <td>The total time taken to <strong>manufacture the goods and make them ready</strong></td>
                <td>Material Master — MRP 3</td>
              </tr>
              <tr>
                <td>Planned Delivery Time</td>
                <td>The time taken to <strong>receive the goods from the vendor</strong>. Considered <strong>only for trading goods</strong>, and <strong>only if stock is not available</strong></td>
                <td>Material Master — MRP 2</td>
              </tr>
              <tr>
                <td>Transportation Lead Time</td>
                <td>The time taken to <strong>arrange the vehicle</strong> for dispatching the goods to customers</td>
                <td>Route</td>
              </tr>
              <tr>
                <td>Transit Time (travelling time)</td>
                <td>The time taken to <strong>deliver the goods from the plant to the customer</strong></td>
                <td>Route</td>
              </tr>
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
              <tr><td>How do you integrate with the FI consultant in Revenue Account Determination?</td><td>List all combinations in VKOA and send them to the FI consultant; FI creates the G/L accounts and sends them back; the SD consultant then assigns them in VKOA</td></tr>
              <tr><td>How do you export the combinations to send to FI?</td><td>In the Assign G/L Accounts table: Table View → Print → Spreadsheet, then save the Excel and add descriptions for the codes</td></tr>
              <tr><td>Which T-code creates G/L accounts, and how can it be done quickly?</td><td>FS00, using "With Template" and copying from an existing account (e.g., 800000), changing only the description</td></tr>
              <tr><td>Are tax G/L accounts assigned in VKOA?</td><td>No — GST accounts are assigned via SM30 (tax account table) plus OB40; normal taxes only via OB40 (transaction MWS)</td></tr>
              <tr><td>What are the two steps to assign G/L accounts for GST conditions?</td><td>Step 1: SM30 on the GST tax account table (tax code, business place, G/L per transaction); Step 2: OB40 (tax code and G/L per transaction)</td></tr>
              <tr><td>Where do the customer and material account assignment groups come from in an invoice?</td><td>Customer Master (Billing Documents tab) and Material Master (Sales Org 2 view); they can be overridden manually in the invoice for a quick test</td></tr>
              <tr><td>"Tax code PA in tax procedure TXD is invalid" — how is it fixed?</td><td>OBBG → country IN → tax procedure TAXINN → Save, then VF02 → Flag</td></tr>
              <tr><td>Invoice posts to the standard G/L even though the custom procedure is assigned — why?</td><td>The custom account determination procedure was built with the standard condition types (KOFI/KOFK) instead of the custom POFI/POFK</td></tr>
              <tr><td>Why does one account key (e.g., packing) show "no G/L" while others work?</td><td>No G/L entry exists for that exact account key (PAC was missing because entries were made against PPC) — add entries for every group/plant combination</td></tr>
              <tr><td>What is Delivery Scheduling?</td><td>The process of determining delivery dates and confirmed quantities</td></tr>
              <tr><td>What parameters does the system consider for delivery scheduling, and where are they maintained?</td><td>Pick/pack time and loading time (shipping point or route), RLT (Material Master MRP 3), transportation lead time and transit time (route); planned delivery time (MRP 2) for trading goods</td></tr>
              <tr><td>When does the system use RLT and when Planned Delivery Time?</td><td>RLT for finished goods (MRP 3); Planned Delivery Time for trading goods (MRP 2), and only when stock is not available</td></tr>
              <tr><td>What is the difference between Transportation Lead Time and Transit Time?</td><td>Transportation lead time = time to arrange the vehicle for dispatch; transit time (travelling time) = time to deliver from plant to customer; both maintained in the route</td></tr>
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
              <tr><td><span className="tcode">VKOA</span></td><td>List and assign G/L accounts for revenue account determination combinations</td></tr>
              <tr><td><span className="tcode">FS00</span></td><td>Create G/L accounts (FI consultant), using "With Template"</td></tr>
              <tr><td><span className="tcode">SM30</span></td><td>Maintain the GST tax account table (Step 1 of GST G/L assignment)</td></tr>
              <tr><td><span className="tcode">OB40</span></td><td>Assign G/L accounts to tax transactions (GST Step 2; normal taxes via MWS)</td></tr>
              <tr><td><span className="tcode">OBBG</span></td><td>Assign the tax procedure to the country (IN → TAXINN)</td></tr>
              <tr><td><span className="tcode">VF02</span></td><td>Change invoice — click Flag to regenerate accounting after a fix</td></tr>
              <tr><td>SPRO → SD → Basic Functions → Account Assignment / Costing → Revenue Account Determination</td><td>Procedure definition/assignment and Assign G/L Accounts</td></tr>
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
              <tr><td>Account keys (8)</td><td>ERB Rebate, ERF Freight, ERL Revenue, ERS Discounts, ERU Accruals, PIN Insurance, PLO Loading, PAC Packing</td></tr>
              <tr><td>G/L accounts created</td><td>Freight 311002, Revenue 311003, Discounts 311004, Accruals 311005, Insurance 311006, Loading 311007, Packing 311008 (Rebate: first of the series)</td></tr>
              <tr><td>G/L template</td><td>Copy from 800000, company code P100</td></tr>
              <tr><td>Accruals</td><td>Entered in both the G/L Account and Provisions Account columns</td></tr>
              <tr><td>GST transaction keys</td><td>PY (IGST), POC (CGST), POS (SGST); chart of accounts INT</td></tr>
              <tr><td>IGST G/L (invoice result)</td><td>511110</td></tr>
              <tr><td>Tax procedure fix</td><td>OBBG: country IN → TAXINN (not TXD)</td></tr>
              <tr><td>Procedure POFI00 fix</td><td>Condition types must be POFI and POFK (not KOFI/KOFK)</td></tr>
              <tr><td>Delivery scheduling parameters</td><td>Pick/pack and loading (shipping point/route); RLT (MRP 3, finished goods); planned delivery time (MRP 2, trading goods, only if no stock); transportation lead time and transit time (route)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture completed <strong>Revenue Account
              Determination</strong>. The SD–FI hand-off works in three moves:
            the SD consultant lists the 64 combinations from
            <strong>VKOA</strong> (exported to Excel with descriptions for
            the customer groups, material groups and the eight account
            keys), the FI consultant creates the G/L accounts with
            <strong>FS00</strong> (using a template), and SD copies the
            numbers back into VKOA. Tax accounts are kept out of VKOA: GST
            uses <strong>SM30</strong> plus <strong>OB40</strong> with the
            PY/POC/POS transactions, and normal taxes use OB40 on MWS. An
            end-to-end invoice test then exposed three errors — the wrong
            tax procedure (fixed in <strong>OBBG</strong> with
            <strong>TAXINN</strong>), the custom procedure POFI00 wrongly
            built with KOFI/KOFK instead of <strong>POFI/POFK</strong>, and
            missing entries for the packing key <strong>PAC</strong> — after
            which every line determined its correct G/L (Revenue 311003,
            Discounts 311004, Freight 311002, Insurance 311006, Packing
            311008, Loading 311007, IGST 511110). The lecture then opened
            <strong>Delivery Scheduling</strong> — determining delivery
            dates and confirmed quantities — and listed its parameters:
            pick/pack and loading time, RLT (finished goods) or planned
            delivery time (trading goods, only without stock), transportation
            lead time and transit time, with their maintenance locations.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>SD defines combinations, FI creates accounts</strong> — the Excel export from VKOA is the working document between the two consultants</li>
            <li><strong>Account key spelling matters</strong> — a single wrong key (PPC vs PAC) leaves one line without a G/L and fails the whole invoice</li>
            <li><strong>Check the procedure's condition types</strong> if the standard G/L keeps appearing despite a custom setup</li>
            <li><strong>Taxes live elsewhere</strong> — SM30 + OB40 for GST, OB40 for normal taxes, never VKOA</li>
            <li><strong>Delivery scheduling = dates + confirmed quantities</strong>, driven by five time parameters spread across shipping point/route, MRP 2/MRP 3 and the route</li>
            <li><strong>RLT for finished goods, planned delivery time for trading goods</strong> — and the latter only if stock isn't available</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> continuing Delivery Scheduling.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 92 Notes — Revenue Account Determination Completed &amp;
        Delivery Scheduling Introduced 🎓
      </p>
    </div>
  );
};

export default Freegoods92;
