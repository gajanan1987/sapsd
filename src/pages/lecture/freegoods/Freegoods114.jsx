const Freegoods114 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-indigo">
        <h1>
          🚛 Lecture 114 — Third Party Process: Concept &amp; Live Practice
        </h1>
        <p>
          SAP SD | What a third party sale is, the step-by-step process
          (order → PR → PO → vendor delivery → MIRO → customer invoice), the
          MM/FI prerequisites (purchasing organization, vendor, tax code,
          third party material) and a full practice run with the errors met
          and how each was fixed
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 113 finished copy controls except <strong>sales
              document → invoice</strong> (<span className="tcode">VTFA</span>),
            whose <strong>billing quantity</strong> field is generally used
            for third party. That field is deliberately left for the third
            party <em>configuration</em> class. Today starts the <strong>third
              party process</strong> itself — concept, process and practice.
            Controls and configuration come next class.
          </div>
        </div>

        {/* <!-- Section 1: Concept --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> What Is a Third Party Process?</h2>
          <div className="callout teal">
            💡 A company does <strong>not manufacture every product it
              sells</strong>. In <strong>pharma</strong>, for example, a
            company markets some products that a <strong>third party</strong>
            has made.
          </div>
          <div className="stepper">
            <div className="step">The third party holds the <strong>patent</strong> for a particular formula and manufactures the medicine, but has <strong>no infrastructure to market</strong> it.</div>
            <div className="step">The pharma company with employees and a sales team checks the product; if satisfied, it signs an <strong>agreement</strong> — commercials, number of years of supply, and (optionally) that the product cannot be supplied to other companies in that period.</div>
            <div className="step">After the agreement the company <strong>markets the product</strong>. Orders come from dealers, distributors or hospitals — the company does not manufacture or stock the goods.</div>
          </div>
          <div className="callout gold">
            📖 <strong>Key point:</strong> there is <strong>no stock</strong>
            of third party material — the <strong>vendor delivers the goods
              directly to the customer</strong>.
          </div>
        </div>

        {/* <!-- Section 2: Process flow --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> The Process Flow</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Action</th>
                <th>Module</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Customer places an order with the company (sales order)</td><td>SD</td></tr>
              <tr><td>2</td><td>On saving the order, the <strong>system automatically generates a Purchase Requisition (PR)</strong></td><td>MM (automatic)</td></tr>
              <tr><td>3</td><td>The PR is <strong>manually converted to a Purchase Order (PO)</strong></td><td>MM</td></tr>
              <tr><td>4</td><td>The PO is sent to the vendor (outside SAP: email or EDI / IDoc transaction); the <strong>vendor delivers the goods directly to the customer</strong> (outside SAP)</td><td>Outside SAP</td></tr>
              <tr><td>5</td><td>The vendor raises an invoice to the company; on receiving it the company does <span className="tcode">MIRO</span> (invoice verification / incoming invoice)</td><td>MM</td></tr>
              <tr><td>6</td><td>After MIRO, the company creates the <strong>invoice to the customer</strong> with reference to the order</td><td>SD</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            📖 <strong>In SAP terms:</strong> order and customer invoice are
            <strong>SD</strong> transactions; PR, PO and MIRO are
            <strong>MM</strong> transactions. The customer invoice is created
            only <strong>after MIRO</strong>.
          </div>
          <p className="note-text">
            📌 <strong>Correction:</strong> the audio gives a spoken
            expansion for MIRO that is unclear; the transaction is
            <strong>Enter Incoming Invoice</strong> (logistics invoice
            verification). In the recording the customer invoice is counted
            as the "seventh step" in the full real-world flow and the
            "fifth step" in the system flow; the table above lists the
            sequence once.
          </p>
        </div>

        {/* <!-- Section 3: Prerequisites --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Prerequisites to Practice (Master Data &amp; Settings)</h2>

          <h3>A. Purchasing Organization</h3>
          <div className="stepper">
            <div className="step">SPRO → Enterprise Structure → Definition → Materials Management → <strong>Maintain Purchasing Organization</strong>. <code>P100</code> already exists (created during availability check); create it with New Entries if missing.</div>
            <div className="step">SPRO → Enterprise Structure → Assignment → Materials Management → <strong>Assign Purchasing Organization to Company Code</strong> (already assigned).</div>
            <div className="step">Same area → <strong>Assign Purchasing Organization to Plant</strong> → New Entries → purchasing organization + plant → Enter → Save. (An "already assigned" error is fine, but do this step.)</div>
          </div>

          <h3>B. Vendor — <span className="tcode">XK01</span></h3>
          <div className="callout purple">
            📖 Create vendor <strong>P third</strong>: company code
            <code>P100</code>, purchasing organization <code>P100</code>,
            account group <code>0001</code> (external number range, in this
            system). Only mandatory fields: <strong>reconciliation
              account</strong> <code>160000</code>, cash management group
            (<code>PA1</code>, audio unclear) and <strong>order currency
              <code>INR</code></strong> → Save.
          </div>

          <h3>C. Input Tax Code</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">OBBG</span> → country <code>IN</code> → tax procedure <code>TAXD</code> (practice setting).</div>
            <div className="step"><span className="tcode">FTXP</span> → country <code>IN</code> → create tax code <strong><code>PT</code></strong> (input tax, third party) → tax type input tax → <strong>18%</strong> in the second field → Save.</div>
          </div>

          <h3>D. Third Party Material (MM01) and Pricing</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>View / Field</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Item Category Group</td><td><strong><code>BANS</code></strong> (third party) — written as "BNS" in the audio</td></tr>
              <tr><td>Material type</td><td>Trading goods</td></tr>
              <tr><td>Sales</td><td>Sales org <code>P100</code> / distribution channel <code>P1</code>; plant <code>P103</code> (audio unclear); account assignment group <code>P1</code>; tax classification maintained</td></tr>
              <tr><td>Purchasing view (important)</td><td>Purchasing group <code>001</code></td></tr>
              <tr><td>MRP view</td><td>MRP type <code>PD</code>; planned delivery time <strong>15 days</strong>; scheduling margin key</td></tr>
              <tr><td>Accounting 1</td><td>Valuation class <code>3100</code>; moving price <strong>600</strong> = <strong>vendor price</strong> (cost)</td></tr>
              <tr><td>Selling price</td><td>Condition record <code>PPR0</code> for the material at <strong>1,000 rupees</strong></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 4: Live process --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Live Practice — Step by Step</h2>
          <div className="stepper">
            <div className="step"><strong>Sales order — <span className="tcode">VA01</span></strong>: order type <code>POR</code>, sales area <code>P100</code>/<code>P1</code>/<code>P1</code>, customer <code>100640</code>, PO number, third party material, quantity 100. A message about no stock appears — click <strong>Continue</strong> (continue without confirming). Schedule lines show <strong>not confirmed</strong>; the entire third party process should not be confirmed. Save.</div>
            <div className="step"><strong>PR</strong>: <span className="tcode">VA02</span> → item → Schedule Lines tab → the <strong>PR number is generated automatically</strong>. Copy it. <em>A PR is never created manually.</em></div>
            <div className="step"><strong>PO — <span className="tcode">ME21N</span></strong>: enter vendor <code>P third</code>, purchasing organization, purchasing group <code>001</code>, company code → open the document overview selector on the right (purchase requisition) → enter the PR number → adopt the item.</div>
            <div className="step">Maintain the <strong>price 600</strong> (vendor price; the company's price is 1,000) in conditions, and on the <strong>Invoice tab enter tax code <code>PT</code></strong> — important, do not miss it. Taxes show value 60,000, tax 18% = 10,800. Save → PO <code>4500022577</code>.</div>
            <div className="step"><strong>If the tax code was missed:</strong> <span className="tcode">VA02</span> → Document Flow → select the PO → Display Document → change mode → item details → Invoice tab → enter the tax code → Save. (The PO number can also be found this way.)</div>
            <div className="step"><strong>Outside SAP:</strong> PO sent to the vendor by email or EDI/IDoc; vendor delivers to the customer and sends its invoice to the company.</div>
            <div className="step"><strong><span className="tcode">MIRO</span></strong>: transaction <em>Invoice</em>, today's date, PO number → Payment tab: <strong>baseline date</strong> → Tax tab: <strong>Calculate tax</strong> → Basic Data: enter the amount <strong>70,800</strong> (60,000 + 10,800 tax) → balance must become <strong>zero</strong> → Save. Fix the errors below as they appear.</div>
            <div className="step"><strong>Customer invoice — <span className="tcode">VF01</span></strong> with reference to the order: it takes the selling price (1,000 per unit). No accounting document was generated in the practice system — the instructor said this is fine (account assignment group <code>P1</code> in the customer master).</div>
          </div>
        </div>

        {/* <!-- Section 5: Errors --> */}
        <div className="card gold">
          <h2><span className="badge">🛠️</span> Errors Met in MIRO and How They Were Fixed</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Error</th>
                <th>Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>In company code <code>P100</code>, number range <strong>51</strong> is missing for year 2026</td>
                <td><span className="tcode">FBN1</span> → company code → <strong>Change Intervals</strong> → insert number range <code>51</code> for 2026 with a from–to range (values unclear in the audio) → Save, then repeat MIRO</td>
              </tr>
              <tr>
                <td>Company code is different after entering the PO</td>
                <td>MIRO → <strong>Edit → Switch Company Code</strong> → enter the company code → Continue</td>
              </tr>
              <tr>
                <td>Account <code>893010</code> has been set as <strong>not relevant for tax</strong></td>
                <td><span className="tcode">FS00</span> → G/L <code>893010</code>, company code <code>P100</code> → Change → <strong>Control Data</strong> tab → tax category <code>*</code> → Save</td>
              </tr>
              <tr>
                <td>Table <code>T169V</code> entry (<code>N3</code> / <code>P100</code>) does not exist (appears after save)</td>
                <td><span className="tcode">SM30</span> → <code>T169V</code> → Maintain → copy the standard company code (1000) entry to <code>P100</code> → <strong>remove all tax codes</strong> → Enter → Save (exact entries partly unclear in the audio)</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 After these fixes MIRO saved without errors and the customer
            invoice could be created.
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
              <tr><td>What is a third party process?</td><td>The company sells a product it does not manufacture or stock; the vendor delivers directly to the customer and the company invoices the customer</td></tr>
              <tr><td>Give a business example.</td><td>A pharma company marketing a patented medicine made by another party that has no marketing infrastructure, under an agreement</td></tr>
              <tr><td>Explain the third party process steps.</td><td>Customer order → system generates PR → PR converted to PO → PO sent to vendor → vendor delivers to customer and invoices the company → MIRO → company invoices the customer</td></tr>
              <tr><td>Which steps are SD and which are MM?</td><td>Sales order and customer invoice are SD; PR, PO and MIRO are MM</td></tr>
              <tr><td>How is the PR created?</td><td>Automatically when the sales order is saved — visible in the schedule lines tab; never manually</td></tr>
              <tr><td>Is stock maintained for a third party material? Is the order confirmed?</td><td>No stock is maintained; the schedule line is not confirmed (continue past the no-stock message)</td></tr>
              <tr><td>Which item category group identifies a third party material?</td><td>BANS</td></tr>
              <tr><td>What is the moving price on the third party material?</td><td>The vendor price (cost) — 600 in the example, against a selling price of 1,000</td></tr>
              <tr><td>Which T-code converts the PR to a PO, and what must be maintained on the PO?</td><td>ME21N; the vendor price and, on the Invoice tab, the tax code</td></tr>
              <tr><td>What is MIRO and when is it done?</td><td>Incoming invoice / invoice verification, done when the vendor invoice is received, before the customer invoice</td></tr>
              <tr><td>Can the customer invoice be created before MIRO?</td><td>No — the customer invoice follows MIRO</td></tr>
              <tr><td>What master data is needed to practice the process?</td><td>Purchasing organization (assigned to company code and plant), vendor, input tax code and a third party material with BANS and a purchasing view</td></tr>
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
              <tr><td><span className="tcode">XK01</span></td><td>Create vendor (<code>P third</code>)</td></tr>
              <tr><td><span className="tcode">OBBG</span></td><td>Country tax procedure (IN → TAXD) for practice</td></tr>
              <tr><td><span className="tcode">FTXP</span></td><td>Create input tax code <code>PT</code> at 18%</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>Create the third party material (BANS)</td></tr>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VA02</span></td><td>Create order; check PR in schedule lines and the PO in document flow</td></tr>
              <tr><td><span className="tcode">ME21N</span></td><td>Create purchase order with reference to the PR</td></tr>
              <tr><td><span className="tcode">MIRO</span></td><td>Enter incoming invoice (invoice verification)</td></tr>
              <tr><td><span className="tcode">FBN1</span></td><td>Fix missing FI number range 51 for 2026</td></tr>
              <tr><td><span className="tcode">FS00</span></td><td>Change G/L control data (tax category) for account 893010</td></tr>
              <tr><td><span className="tcode">SM30</span></td><td>Maintain table T169V entry for company code P100</td></tr>
              <tr><td><span className="tcode">VF01</span></td><td>Create invoice to the customer after MIRO</td></tr>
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
              <tr><td>Purchasing organization</td><td><code>P100</code> — defined, assigned to company code and plant</td></tr>
              <tr><td>Vendor</td><td>P third; account group 0001; recon account 160000; currency INR; company code and purchasing org P100</td></tr>
              <tr><td>Input tax code</td><td>PT, 18% (country IN, procedure TAXD)</td></tr>
              <tr><td>Third party material</td><td>Item category group BANS; purchasing group 001; MRP type PD; planned delivery 15 days; valuation class 3100; moving price 600; selling price (PPR0) 1,000</td></tr>
              <tr><td>Worked numbers</td><td>Quantity 100 × 600 = 60,000; tax 18% = 10,800; MIRO amount 70,800; customer invoice at 1,000 per unit</td></tr>
              <tr><td>Documents</td><td>PO 4500022577; customer 100640; order type POR</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The third party process covers products the company markets but
            does not manufacture or stock. A customer order generates a PR
            automatically, the PR is manually converted into a PO
            (<span className="tcode">ME21N</span>), the PO goes to the vendor
            outside SAP, the vendor delivers directly to the customer and
            invoices the company, the company records it with
            <span className="tcode">MIRO</span>, and only then invoices the
            customer. The order and customer invoice are SD; PR, PO and MIRO
            are MM. To practice, a purchasing organization (assigned to
            company code and plant), a vendor, input tax code
            <code>PT</code> and a <code>BANS</code> material with a
            purchasing view and vendor-price moving price are needed. The
            live run (100 units at vendor price 600, selling price 1,000)
            produced four MIRO errors — missing number range 51, company
            code switch, G/L 893010 not tax relevant, and the T169V entry —
            all fixed as tabulated. Controls, configuration and the billing
            quantity field follow next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>PR is automatic, PO is manual</strong> — never create the PR yourself</li>
            <li><strong>No stock, no confirmation</strong> — continue past the stock message</li>
            <li><strong>Tax code on the PO invoice tab</strong> is easy to miss and breaks MIRO later</li>
            <li><strong>Customer invoice only after MIRO</strong></li>
            <li><strong>Vendor price vs. selling price</strong> — 600 cost, 1,000 sale in the example</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> third party process controls and configuration (including billing quantity), and completion of the process; questions also.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 114 Notes — Third Party Process: Concept &amp; Live Practice 🎓
      </p>
    </div>
  );
};

export default Freegoods114;
