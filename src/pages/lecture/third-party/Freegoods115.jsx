const Freegoods115 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-orange">
        <h1>
          🔄 Lecture 115 — Third Party Process: Practice, Automatic PO &amp; Q&amp;A
        </h1>
        <p>
          SAP SD | Re-running the third party process, when the quantity is
          confirmed, how customer information reaches the PO, changing
          quantities after PO, automatic PO creation (configuration and master
          data), and why the vendor raises a pro forma invoice to the customer
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 114 explained the third party process and its
            prerequisites; many students could not complete the practice. Today
            the process is run again quickly, important questions are noted
            along the way, and <strong>automatic PO creation</strong> is
            covered. The <strong>configuration</strong> of the third party
            process is explained next class.
          </div>
          <div className="callout gold">
            📖 <strong>Quick checklist before practicing:</strong> purchasing
            organization (assigned to company code and plant), vendor
            (<span className="tcode">XK01</span>), input tax code
            <code>PT</code> (<span className="tcode">OBBG</span> /
            <span className="tcode">FTXP</span>) and the third party material with
            item category group <code>BANS</code> (written "BNS" in the
            audio).
          </div>
        </div>

        {/* <!-- Section 1: Process rerun --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Process Re-Run — Order, Confirmation, PR and PO</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">VA01</span> → <code>POR</code>, <code>P100</code>/<code>P1</code>/<code>P1</code>, customer <code>100640</code>, PO number, third party material, quantity <strong>500</strong> → pop-up about no stock → <strong>Continue</strong> (continue without confirming). Schedule lines: <strong>not confirmed</strong>. Save.</div>
            <div className="step">Order change/display → Schedule Lines → the <strong>PR number</strong> is there (generated automatically).</div>
            <div className="step"><span className="tcode">ME21N</span> → vendor, purchasing organization, purchasing group, company code → on the right selector enter the PR number → Enter → Conditions: enter the price; Invoice tab: tax code.</div>
          </div>
          <div className="callout teal">
            📖 <strong>Price and tax code:</strong> for the first PO the price
            is entered manually in condition type <code>PBXX</code>; from the
            second PO onwards the system takes the price and tax code
            automatically. Always cross-check the <strong>conditions</strong>
            and the <strong>tax code</strong> on the PO.
          </div>
          <div className="callout red">
            ❓ <strong>Q: In the third party process, when does the system
              confirm the quantity?</strong> A: <strong>After creating the
                PO.</strong>
            <br />❓ <strong>Q: When do we send the order confirmation mail to
              the customer?</strong> A: <strong>After creating the PO</strong> —
            before the PO the confirmed quantity is zero, so no confirmation
            can be sent.
          </div>
          <div className="callout purple">
            ❓ <strong>Q: What customer information goes to the vendor?</strong>
            A: Because the vendor delivers directly to the customer, the
            <strong>customer details (name, address, contact numbers) are
              passed from the order to the PR, from the PR to the PO, and the PO
              goes to the vendor</strong>. See it in the PO <strong>print
                preview</strong> ("please deliver to …" with the customer's
            address).
          </div>
        </div>

        {/* <!-- Section 2: Quantity changes --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Changing Quantities After the PO</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>If the quantity is increased in the <strong>PO</strong> (e.g. 500 → 750), is the sales order updated?</td>
                <td><strong>Yes</strong> — automatically, in the sales order <strong>Schedule Lines tab → Confirmed Quantity</strong> (the order quantity itself stays 500; confirmed quantity shows 750)</td>
              </tr>
              <tr>
                <td>After creating the sales order and PO, can the quantity be increased in the <strong>sales order</strong>?</td>
                <td><strong>Standard: no.</strong> Error: "schedule line is already ordered — you need to create a new schedule line"</td>
              </tr>
              <tr>
                <td>How to allow it anyway?</td>
                <td>Check <strong>Create PO Automatic</strong> in the third party item category <code>TAS</code> (<span className="tcode">VOV7</span> → <code>TAS</code> → Details). Then increasing the order quantity (e.g. to 700) <strong>updates the PO automatically</strong></td>
              </tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Student question:</strong> if the PO has already gone
            to the vendor? The changed PO must be <strong>sent again</strong>,
            so the vendor receives two POs and may be confused (deliver only
            the first, or deliver twice). Hence, <strong>practically, quantities
              in the sales order are not changed after the PO</strong> — the
            setting is a correction, "which is not correct, actually".
          </div>
          <div className="callout blue">
            🔗 <strong>Second way to create the PO:</strong>
            <span className="tcode">ME21N</span> → first enter vendor, purchasing
            organization, purchasing group, company code → Document Overview
            On → <strong>My Purchase Requisitions</strong> → drag and drop the
            latest PR into the PO → check conditions and tax code → Save.
          </div>
          <p className="note-text">
            📌 In the practice run, the PO was raised to 750 and the MIRO
            amount was <strong>5,31,000</strong> (750 × 600 = 4,50,000 plus
            18% tax). The customer's account assignment group was changed to
            <code>P1</code> so the customer invoice also generated accounting.
          </p>
        </div>

        {/* <!-- Section 3: Quick Q&A --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Important Third Party Questions</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>What is the integration in the third party process?</td><td>Sales order and customer invoice = SD; PR, PO and MIRO = MM</td></tr>
              <tr><td>Five line items in the order — how many PRs?</td><td><strong>One PR only</strong> (with item numbers 10, 20, 30 …)</td></tr>
              <tr><td>There is no delivery — why does SAP provide a schedule line category?</td><td><strong>To create the PR</strong> (corrected from the first answer given, "to create delivery")</td></tr>
              <tr><td>Item category group / item category / schedule line category of third party?</td><td><code>BANS</code> / <code>TAS</code> / <code>CS</code></td></tr>
              <tr><td>T-code to create the PO in the third party process (real time)? And the PR?</td><td><span className="tcode">ME59N</span> (automatic PO from PRs); PR creation is <span className="tcode">ME51N</span> (ME21N is used for practice)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 4: Automatic PO --> */}
        <div className="card red">
          <h2><span className="badge">4</span> Automatic PO in the Third Party Process</h2>
          <div className="callout red">
            💡 Instead of creating the PO manually, the system can create it
            automatically when the order is saved. This needs <strong>two
              configuration steps</strong> and <strong>four master data
                changes</strong> (done by users).
          </div>

          <h3>Configuration (Consultant) — 2 Steps</h3>
          <div className="stepper">
            <div className="step"><strong>Maintain data for the purchase order in the sales organization:</strong> SPRO → Enterprise Structure → Definition → Sales and Distribution → <strong>Maintain Sales Organization</strong> → <code>P100</code> → Details: <strong>purchasing organization</strong> <code>P100</code>, <strong>plant</strong>, <strong>purchasing group</strong> <code>001</code>, <strong>storage location</strong> (<code>P103</code> as noted in class), <strong>movement type</strong> <code>101</code>, and the order type. The left side is enough; the right side is optional. <strong>Do not enter a vendor</strong> — vendors differ material-wise and are maintained later.</div>
            <div className="step"><strong>Check Create PO Automatic in item category <code>TAS</code></strong> (<span className="tcode">VOV7</span> → <code>TAS</code> → Details) — already done earlier.</div>
          </div>

          <h3>Master Data Changes (Users) — 4 Steps</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Master Data</th>
                <th>What to Maintain</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Material master — <span className="tcode">MM02</span></td><td>Purchasing view → check <strong>Automatic PO</strong></td></tr>
              <tr><td>2</td><td>Vendor master — <span className="tcode">XK02</span></td><td>Purchasing data → check <strong>Automatic Purchase Order</strong></td></tr>
              <tr><td>3</td><td>Purchasing info record — <span className="tcode">ME11</span></td><td>Vendor, material, purchasing organization, plant; <strong>planned delivery time</strong> (main), <strong>purchasing group <code>001</code></strong> (main), standard quantity (100), net price <strong>600</strong> (vendor price), tax code <code>PT</code></td></tr>
              <tr><td>4</td><td>Source list — <span className="tcode">ME01</span></td><td>Material and plant; valid from / valid to dates; vendor <code>P third</code>; purchasing organization. <strong>In the source list we fix the vendor for the material</strong></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The audio mentions purchasing organization "P400" in the source
            list step — most likely <code>P100</code>, the organization used
            throughout; confirm in the system.
          </p>

          <h3>Result and Fallback</h3>
          <div className="callout green">
            ✅ Create an order (quantity 250) → Save → Document Flow now shows
            the <strong>PO created automatically</strong>; it can be opened in
            change mode to adjust price or conditions.
          </div>
          <div className="callout gold">
            📖 <strong>If the PO is not created automatically,</strong> run
            <span className="tcode">ME59N</span> (Automatic creation of purchase
            orders from requisitions): enter purchasing group, purchasing
            organization, vendor and plant → Execute; then check the order's
            document flow. In real projects ME59N is used for third party
            POs, converting the PRs to POs.
          </div>
          <div className="callout red">
            ❓ <strong>Q: What are the configurations for automatic PO?</strong>
            A: Two — PO data in the sales organization, and Create PO
            Automatic in item category <code>TAS</code>. <strong>Q: What are
              the master data changes?</strong> A: Automatic PO in material
            master, automatic purchase order in vendor master, purchasing info
            record, source list.
          </div>
        </div>

        {/* <!-- Section 5: Vendor pro forma invoice --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> Does the Vendor Raise an Invoice to the Customer?</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>When the vendor delivers to the customer, will the vendor raise an invoice?</td><td><strong>Yes</strong></td></tr>
              <tr><td>Which invoice?</td><td>A <strong>pro forma invoice</strong> (dummy) — made out in the company's name with the <strong>consignee address = customer (ship-to party)</strong></td></tr>
              <tr><td>Why?</td><td>To fulfill the <strong>legal requirement</strong> — goods cannot be transported without an invoice; it can be shown to tax/GST officials who stop the truck</td></tr>
              <tr><td>At what price?</td><td>The <strong>vendor price</strong> — 600 in the example, not the 1,000 selling price</td></tr>
              <tr><td>Will the vendor submit it to the customer?</td><td><strong>No</strong> — it is only for the legal requirement. The company's own invoice (1,000) is sent to the customer by mail or EDI</td></tr>
            </tbody>
          </table>
          <div className="callout indigo">
            📖 <strong>Whom do we use third party for?</strong> For
            <strong>dealers and distributors</strong> — no risk, because they
            are the company's customers whatever the source of the product.
            <strong>Not for institutional customers</strong> (e.g. a hospital
            group): the vendor's contact details and the PO reach them, so
            they may contact the vendor directly and bypass the company. For
            such customers the <strong>IPO process</strong> is used — covered
            later.
          </div>
          <p className="note-text">
            📌 <strong>Next class:</strong> the third party configuration —
            item category controls (order type, item category, account
            assignment category), billing relevancy, Create PO Automatic, and
            the billing quantity field in copy controls (sales document →
            invoice) deferred from Lecture 113.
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
              <tr><td>Explain the third party process.</td><td>Customer order → system generates PR → PR converted to PO → PO to vendor → vendor delivers directly to customer and invoices the company → MIRO → company invoices customer</td></tr>
              <tr><td>When does the system confirm the quantity in third party?</td><td>After the PO is created; before that the confirmed quantity is zero</td></tr>
              <tr><td>When is the order confirmation mail sent?</td><td>After creating the PO</td></tr>
              <tr><td>How does the vendor know where to deliver?</td><td>Customer details pass from order to PR to PO, visible in the PO print preview</td></tr>
              <tr><td>If the PO quantity is increased, does the sales order update? Where?</td><td>Yes — Schedule Lines tab, Confirmed Quantity</td></tr>
              <tr><td>Can the sales order quantity be increased after the PO? What is the setting?</td><td>Not in standard; check Create PO Automatic in item category TAS, then the PO updates automatically (not recommended in practice)</td></tr>
              <tr><td>Five line items — how many PRs?</td><td>One</td></tr>
              <tr><td>Why a schedule line category without delivery?</td><td>To create the PR</td></tr>
              <tr><td>Item category group, item category and schedule line category for third party?</td><td>BANS, TAS, CS</td></tr>
              <tr><td>What are the configurations and master data for automatic PO?</td><td>Configuration: PO data in sales organization + Create PO Automatic in TAS. Master data: automatic PO in material and vendor master, info record (ME11), source list (ME01)</td></tr>
              <tr><td>Which T-code creates POs from PRs automatically?</td><td>ME59N</td></tr>
              <tr><td>Does the vendor raise an invoice to the customer? What kind, at what price, and is it submitted?</td><td>Yes, a pro forma invoice for the legal requirement, at vendor price (600), not submitted to the customer</td></tr>
              <tr><td>Why not use third party for institutional customers?</td><td>Risk that the customer contacts the vendor directly; the IPO process is used instead</td></tr>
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
              <tr><td><span className="tcode">ME21N</span></td><td>Create PO manually (with PR number or via My Purchase Requisitions drag-and-drop)</td></tr>
              <tr><td><span className="tcode">ME59N</span></td><td>Automatic creation of POs from PRs (used in real projects)</td></tr>
              <tr><td><span className="tcode">ME51N</span></td><td>Create PR (manual)</td></tr>
              <tr><td><span className="tcode">VOV7</span></td><td>Item category <code>TAS</code> — Create PO Automatic</td></tr>
              <tr><td><span className="tcode">MM02</span> / <span className="tcode">XK02</span></td><td>Set Automatic PO in the material / vendor master purchasing data</td></tr>
              <tr><td><span className="tcode">ME11</span></td><td>Maintain purchasing info record</td></tr>
              <tr><td><span className="tcode">ME01</span></td><td>Maintain source list (fix the vendor for a material)</td></tr>
              <tr><td><span className="tcode">MIRO</span></td><td>Enter vendor invoice (5,31,000 in the demo)</td></tr>
              <tr><td>SPRO → Enterprise Structure → Definition → Sales and Distribution</td><td>Maintain Sales Organization (PO data for automatic PO)</td></tr>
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
              <tr><td>Third party objects</td><td>Item category group <code>BANS</code>; item category <code>TAS</code>; schedule line category <code>CS</code></td></tr>
              <tr><td>PO price condition (manual)</td><td><code>PBXX</code></td></tr>
              <tr><td>Quantity example</td><td>Order 500; PO 750 → confirmed quantity 750; order raised to 700 only after Create PO Automatic is checked</td></tr>
              <tr><td>Sales organization PO data</td><td>Purchasing organization <code>P100</code>, plant, purchasing group <code>001</code>, storage location (<code>P103</code>), movement type <code>101</code>; vendor left blank</td></tr>
              <tr><td>Info record values</td><td>Purchasing group 001; standard quantity 100; net price 600; planned delivery time 15 days; tax code PT</td></tr>
              <tr><td>Vendor pro forma invoice</td><td>Vendor price 600; consignee = customer; not submitted to the customer</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture re-ran the third party process and added the key
            behaviors. The order is not confirmed until the <strong>PO is
              created</strong>, so the confirmation mail is sent only after the
            PO; customer details travel from order to PR to PO. Increasing the
            quantity in the PO updates the confirmed quantity of the sales
            order, but increasing the sales order quantity after the PO is not
            allowed unless <strong>Create PO Automatic</strong> is checked in
            item category <code>TAS</code> — and even then it is not
            recommended because the vendor would receive two POs. Several
            line items produce a single PR, and the schedule line category
            <code>CS</code> exists only to create the PR. <strong>Automatic
              PO</strong> needs two configuration steps (PO data in the sales
            organization and Create PO Automatic) plus four master data
            changes (material, vendor, info record, source list), with
            <span className="tcode">ME59N</span> as the fallback and real-time
            tool. The vendor raises a <strong>pro forma invoice at vendor
              price</strong> to the customer only for legal transit purposes,
            and third party is used for dealers and distributors but not for
            institutional customers, who go through the IPO process.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>No PO, no confirmation</strong> — confirmed quantity and the confirmation mail follow the PO</li>
            <li><strong>Do not change the sales order quantity after the PO</strong> — the setting exists but creates duplicate-PO confusion</li>
            <li><strong>Automatic PO = 2 configurations + 4 master data items</strong> — memorize both lists</li>
            <li><strong>ME59N is the real-time tool</strong> for PR-to-PO conversion</li>
            <li><strong>Pro forma invoice from the vendor is legal paperwork</strong>, at vendor price, never submitted to the customer</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> third party configuration — item category controls, billing relevancy, Create PO Automatic and the billing quantity field in copy controls.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 115 Notes — Third Party Process: Practice, Automatic PO &amp; Q&amp;A 🎓
      </p>
    </div>
  );
};

export default Freegoods115;
