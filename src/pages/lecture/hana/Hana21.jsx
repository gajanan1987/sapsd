const Hana21 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-green">
        <h1>🧾 Lecture HANA 21 — BRF+ Output for the Sales Document &amp; Fiori Processing</h1>
        <p>
          SAP SD on S/4HANA | Fixing the hosts file so the BRF+ link opens, the
          BRF+ output configuration for the sales document (output type
          YORDER copied from ORDER_CONFIRMATION, print channel, master form
          template, form template, six output parameter determination rules),
          testing with an order, running the order-to-invoice cycle through the
          Fiori launchpad, and student doubts on the "no pricing procedure"
          error and BP groupings
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Context --> */}
        <div className="card green">
          <h2><span className="badge">↩️</span> Where We Are</h2>
          <div className="callout blue">
            💡 Lecture HANA 20 did the <strong>BRF+ output for the billing
              document</strong> (<code>YBILLING</code>). Today does the same for
            the <strong>sales document</strong>. Before that, the class could
            not open the BRF+ link, so the lecture starts with a fix in the
            Windows <strong>hosts</strong> file.
          </div>
          <div className="callout gold">
            📌 <strong>Terminology note:</strong> "BRA / BRF / VRF" is BRF+,
            "PGA" is PGI, "hose / host" is the hosts file. The recording is
            noisy (buzzing, clicking, audio drop-outs); unclear names are marked
            "as heard".
          </div>
        </div>

        {/* <!-- Section 1: Hosts file --> */}
        <div className="card red">
          <h2><span className="badge">1</span> Fix First — Add a Line to the Hosts File</h2>
          <div className="callout red">
            ⚠️ <strong>If this line is missing, the BRF+ link will not work.</strong>
            The instructor had missed it the previous week; add it first and
            only then click the link.
          </div>
          <div className="stepper">
            <div className="step">Press <strong>Windows + R</strong> (Run) → type <code>drivers</code> → open the <strong>etc</strong> folder → you will see the <strong>hosts</strong> file.</div>
            <div className="step"><strong>You cannot edit the file in place</strong> — it will not allow saving. <strong>Copy (or cut) the hosts file to the Desktop.</strong></div>
            <div className="step">Open the copy in <strong>Notepad</strong> → scroll to the bottom → add this line: IP address <code>144.48.75.51</code>, press <strong>Tab</strong>, then the <strong>host name</strong> of the practice system (as given by the trainer) → Save. A second line is not required.</div>
            <div className="step">Cut the edited file from the Desktop and paste it into the <strong>etc</strong> folder → when asked, choose <strong>Replace</strong>.</div>
            <div className="step">Open the file in <strong>etc</strong> again and <strong>cross-check that the last line is updated</strong>.</div>
          </div>
          <div className="callout orange">
            💡 <strong>Safety rules from class:</strong> do <strong>not delete</strong> the original file, and
            if you <strong>cut</strong> it from <strong>etc</strong>, you must paste it back — otherwise you
            will have a problem. One student deleted it by mistake; the advice
            was to look in the <strong>Recycle Bin</strong>. Always copy to the
            Desktop first, change it there, then put it back.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the IP address <code>144.48.75.51</code> is
            clear in the audio, but the host name after the Tab is garbled
            ("…dem system … press … com"). Use the exact host name the
            instructor sent with the link.
          </p>
        </div>

        {/* <!-- Section 2: Config --> */}
        <div className="card teal">
          <h2><span className="badge">2</span> BRF+ Output for Sales Document — Configuration</h2>
          <div className="callout teal">
            💡 Same SPRO path as billing: <span className="tcode">SPRO</span> →
            <strong>Cross-Application Components</strong> →
            <strong>Output Control</strong>. The only change is the
            application object type: <strong><code>SALES_DOCUMENT</code></strong>.
          </div>
          <div className="flow">
            <div className="flow-step">Application object type activation</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">Define output type (YORDER)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">Assign output channel</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">Master form template rule + form template</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">BRF+ rules (6 steps)</div>
          </div>
          <div className="stepper">
            <div className="step"><strong>Maintain Application Object Type Activation:</strong> application object type <code>SALES_DOCUMENT</code> with status <strong>application active</strong>. It was already done in the previous class; if it is not there, add it with New Entries.</div>
            <div className="step"><strong>Define Output Types:</strong> select the standard <code>ORDER_CONFIRMATION</code> → <strong>Copy</strong> → application object type <code>SALES_DOCUMENT</code> (same) and your own output type <strong><code>YORDER</code></strong> → Enter → Save (transport request). The <strong>callback class</strong> is copied with it; it helps determine the output condition records that are maintained in the last (BRF+) step.</div>
            <div className="step"><strong>Assign Output Channels:</strong> New Entries → application object type <code>SALES_DOCUMENT</code>, output type <code>YORDER</code>, channel <strong>print</strong> → Save.</div>
            <div className="step"><strong>Define Rules for Determination of Master Form Template:</strong> already maintained in the billing lecture (rule ID <code>9</code>: organization type company, company code <code>Y100</code>, unit type sales organization, channel print, standard master form template). If you did not maintain it, create it now with a new rule ID — otherwise reuse it.</div>
            <div className="step"><strong>Assign Form Templates:</strong> New Entries → application object type <code>SALES_DOCUMENT</code>, output type <code>YORDER</code>, form type <code>1</code> → form template ID via F4 → select the <strong>standard sales order form</strong> (name starts with <code>D_SLS_ORDER_…</code> as heard) → Save.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the exact standard form template ID is
            garbled in the audio — pick the sales order form from the F4 list in
            your system. The callback class name is also unclear.
          </p>
        </div>

        {/* <!-- Section 3: BRF+ rules --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> BRF+ Rules — Output Parameter Determination (Sales Document)</h2>
          <div className="callout purple">
            💡 Click the link, log on with your <strong>user ID and password</strong>
            and open <strong>Define Rules for Output Parameter Determination</strong>.
            Choose the <strong>Sales Document</strong> option. For every step:
            <strong>Edit → click the add-row (plus) symbol → fill the columns →
              Activate</strong>.
          </div>
          <div className="callout red">
            ⚠️ <strong>Do not delete the entries already there</strong> — only
            add your own rows. (Deleting removes everyone's entries on the
            shared system.)
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Determination Step</th>
                <th>Entries</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><strong>Output Type</strong></td><td>Sales document type — <strong>direct value input</strong> (your order type); output type — direct value input → <code>YORDER</code> → Activate</td></tr>
              <tr><td>2</td><td><strong>Receiver</strong></td><td>Output type <code>YORDER</code>; role → <strong><code>AG</code></strong> (sold-to party). The other indicator column is not required → Activate</td></tr>
              <tr><td>3</td><td><strong>Channel</strong></td><td>Output type <code>YORDER</code>; channel <strong>print</strong> → Activate</td></tr>
              <tr><td>4</td><td><strong>Printer Settings</strong></td><td>Output type <code>YORDER</code>; print queue <code>LP01</code>; number of copies <code>1</code> → Activate</td></tr>
              <tr><td>5</td><td><strong>Form Template</strong></td><td>Output type <code>YORDER</code>; scroll right → form template — direct value input → F4 → the standard sales order form; language <code>EN</code> (direct value input) → Activate</td></tr>
              <tr><td>6</td><td><strong>Output Relevance</strong></td><td>Plus symbol → output type <code>YORDER</code>; scroll right → relevance indicator <strong><code>X</code></strong> → Activate</td></tr>
            </tbody>
          </table>
          <div className="callout indigo">
            🔗 <strong>Difference from billing (HANA 20):</strong> the rule uses
            the <strong>sales document type</strong> (not the billing type), the
            receiver role is the sold-to party <code>AG</code>, and the
            output relevance carries only the indicator <code>X</code> —
            <strong>no posting status</strong>, because a sales order has no
            accounting document.
          </div>
        </div>

        {/* <!-- Section 4: Testing --> */}
        <div className="card orange">
          <h2><span className="badge">4</span> Testing the Sales Document Output</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">VA01</span> → your order type (<code>YYOR</code>), sales area <code>Y100 / Y1 / Y1</code> → customer (<code>300332</code>), material, quantity → Save.</div>
            <div className="step">Click the <strong>output symbol</strong> → the output type <code>YORDER</code> is determined.</div>
            <div className="step">Click <strong>Display Document</strong> → the <strong>sample output</strong> opens, showing the customer information, PO number, customer number and ship-to party address.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Practice more:</strong> repeat the same process for
            <strong>inquiry, quotation, cash sale, return order and scheduling
              agreement</strong>. Standard output types already exist for them
            (copy each one); the output type is different for each document,
            while the steps stay the same.
          </div>
        </div>

        {/* <!-- Section 5: BRF vs BRF+ --> */}
        <div className="card cyan">
          <h2><span className="badge">5</span> BRF vs. BRF+ and the Link in Real Time</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Doubt</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>What is the difference between BRF and BRF+?</td><td>They are the same thing — it is now called <strong>BRF+</strong>. BRF+ is a general business-rules tool with activities for other modules too, but <strong>in SD we use it only for output</strong>; the T-code remains the same</td></tr>
              <tr><td>Do we go to the BRF+ workbench to configure output?</td><td>No. We follow the SPRO path and the link maps the determination steps (output type, receiver, channel …)</td></tr>
              <tr><td>Is there a separate link in real time?</td><td>No. In the real project you simply click the SPRO step <strong>Define Rules for Output Parameter Determination</strong> and it opens the Fiori screen (you log in with user ID and password). The separate link was sent only for the practice system</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 6: Fiori --> */}
        <div className="card pink">
          <h2><span className="badge">6</span> Doing the Sales Cycle Through the Fiori Launchpad</h2>
          <div className="callout pink">
            💡 Open the launchpad from SAP GUI with
            <span className="tcode">/n/UI2/FLP</span> (it logs in directly because you
            are already logged on). Transactions and Fiori apps can both be used;
            users' tasks, including creating a BP, can be done as apps.
          </div>
          <div className="callout gold">
            📌 In practice we search the catalogue for apps; in <strong>real
              time</strong> a user sees <strong>only the apps for his role</strong>
            — he will not get all of them.
          </div>
          <div className="stepper">
            <div className="step"><strong>Create sales order:</strong> Sales Orders → <strong>Create Sales Order (VA01)</strong>, or <strong>Manage Sales Orders → Create</strong> → order type, sales organization, distribution channel, division → Continue → customer (<code>300332</code>), material, quantity <code>100</code> → Save. For a reference document use <strong>Create from Quotation</strong> or <strong>Create from Contract</strong>.</div>
            <div className="step"><strong>Create outbound delivery with order reference:</strong> enter shipping point (or sales document) → select the order → <strong>Create Delivery</strong>. Set the <strong>creation date range to the next 10 days</strong> — in the practice system calendar Saturday and Sunday are holidays, so "today / tomorrow" may not list the order.</div>
            <div className="step">Alternatively use <strong>Create Outbound Delivery without Reference</strong> or <strong>Create Outbound Deliveries with Order Reference</strong> (shipping point, date, order number) → <strong>Picking</strong>: storage location and pick quantity → <strong>PGI</strong>.</div>
            <div className="step"><strong>Create billing documents:</strong> Billing Documents → Create Billing Documents (VF01) → Save. If it says no accounting document was generated, go to change mode or <strong>release to accounting</strong>.</div>
          </div>
          <div className="callout green">
            ✅ The complete processes — <strong>inquiry to invoice, returns, cash sale</strong> and others — can be run through apps, not only through transactions.
          </div>
          <p className="note-text">
            📌 <strong>Open point:</strong> a student asked whether the system
            records that an order was created through Fiori. The instructor was
            not sure and said he would check in the tables.
          </p>
        </div>

        {/* <!-- Section 7: Student doubts --> */}
        <div className="card slate">
          <h2><span className="badge">❓</span> Student Doubts Clarified in Class</h2>
          <h3>"No pricing procedure could be determined" on Post-Migration BPs</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Observation</th>
                <th>Explanation / Fix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>The error appears only for BPs created after migration; pre-migration customers work</td><td>The customer used in the order was <strong>not a sold-to party</strong> — its BP grouping/account group (<code>P003</code>) is a <strong>payer</strong> account group in which the sales-area fields are <strong>suppressed</strong>, so there is no customer pricing procedure on it</td></tr>
              <tr><td>Customer pricing procedure cannot be maintained for the customer</td><td>A <strong>payer does not have the sales tab fields</strong>. Create the order for a <strong>sold-to party</strong> grouping (e.g., <code>P001</code>/<code>P006</code> in the students' systems), where the fields are optional. Or make the important fields optional in the account group, then maintain the customer pricing procedure</td></tr>
              <tr><td>Why use the wrong account group?</td><td>Often a new account group is copied from the wrong one during migration. Check the field status of the account group and use the grouping you actually practised with</td></tr>
              <tr><td>BP number differs from the customer number</td><td>If the BP grouping and customer account group use <strong>different numbers</strong>, do not use the "same number" configuration; instead <strong>assign the BP grouping directly to the number range</strong> and maintain the BP role / number assignment steps from the migration lectures (also assign the other groupings, e.g., <code>P006</code>, <code>P007</code>)</td></tr>
              <tr><td>How to see the customer number of a BP?</td><td>In <span className="tcode">BP</span> → the customer role → <strong>General Data</strong> → customer number</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> this part of the recording is partly
            garbled (account group names and the exact number-range step). The
            principle — payer groupings have sales fields suppressed, and
            number assignment must match the BP grouping — is what was
            explained. A "smart pricing procedure" idea was mentioned and
            deferred.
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
              <tr><td>Which application object type is used for BRF+ output of sales documents?</td><td>SALES_DOCUMENT, set to application active; billing uses BILLING_DOCUMENT</td></tr>
              <tr><td>What is the standard output type for the sales order, and how do you create your own?</td><td>ORDER_CONFIRMATION; copy it in Define Output Types with your own name (YORDER) and the same application object type</td></tr>
              <tr><td>What are the configuration steps of BRF+ output for the sales document?</td><td>Application object type activation → define output type → assign output channel → rule for master form template → assign form template → BRF+ rules (output type, receiver, channel, printer settings, form template, output relevance)</td></tr>
              <tr><td>Which receiver role is used for the sales order output?</td><td>AG — the sold-to party</td></tr>
              <tr><td>How does output relevance differ between sales and billing documents?</td><td>Billing uses indicator X with posting status C (output only after the accounting document); the sales document uses only X because there is no accounting document</td></tr>
              <tr><td>For which sales documents can BRF+ output be configured the same way?</td><td>Inquiry, quotation, order, cash sale, return order, scheduling agreement and others — copy the respective standard output type</td></tr>
              <tr><td>What is the difference between BRF and BRF+?</td><td>None in practice — BRF+ is the current name; in SD it is used only for output</td></tr>
              <tr><td>Why might the BRF+ link not open on a practice system?</td><td>The hosts file lacks the line with the system's IP address (144.48.75.51) and host name; it must be added by editing a copy on the Desktop and pasting it back into the etc folder</td></tr>
              <tr><td>Which T-code opens the Fiori launchpad from SAP GUI?</td><td>/n/UI2/FLP</td></tr>
              <tr><td>Why might a delivery app not list your order?</td><td>The creation date range excludes it — in the practice calendar Saturday/Sunday are holidays; extend the range to the next 10 days and filter by shipping point</td></tr>
              <tr><td>Why does an order for a payer-type customer give "No pricing procedure could be determined"?</td><td>A payer account group has the sales-area fields suppressed, so no customer pricing procedure exists; use a sold-to party account group or make the fields optional</td></tr>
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
                <th>T-Code / App</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">SPRO</span> → Output Control</td><td>Application object type activation, output types, channels, master form template, form templates</td></tr>
              <tr><td>BRF+ output parameter determination (link / SPRO step)</td><td>Rules for output type, receiver, channel, printer settings, form template and output relevance — sales document</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the test order; the output symbol shows YORDER</td></tr>
              <tr><td><span className="tcode">/n/UI2/FLP</span></td><td>Open the Fiori launchpad</td></tr>
              <tr><td><span className="tcode">BP</span></td><td>View customer number / role data of a business partner</td></tr>
              <tr><td>Fiori apps: Create Sales Order, Create Outbound Deliveries, Create Billing Documents</td><td>Order-to-invoice cycle through apps</td></tr>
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
              <tr><td>Hosts file</td><td>Windows + R → drivers → etc → hosts; edit a copy on the Desktop; line: 144.48.75.51 + Tab + host name; paste back and replace</td></tr>
              <tr><td>Application object type</td><td>SALES_DOCUMENT — application active</td></tr>
              <tr><td>Output type</td><td>Standard ORDER_CONFIRMATION; own YORDER (copy)</td></tr>
              <tr><td>Channel</td><td>Print (SALES_DOCUMENT / YORDER)</td></tr>
              <tr><td>Master form template rule</td><td>Reuse rule ID 9: company, Y100, sales organization, print, standard master form template</td></tr>
              <tr><td>Form template</td><td>Form type 1; standard sales order form (D_SLS_ORDER_… as heard)</td></tr>
              <tr><td>BRF+ rules (sales)</td><td>Sales document type → YORDER; receiver role AG; channel print; printer queue LP01, 1 copy; form template + language EN; output relevance X</td></tr>
              <tr><td>Test</td><td>VA01 order type YYOR, customer 300332 → output symbol YORDER → Display Document</td></tr>
              <tr><td>Fiori launchpad</td><td>/n/UI2/FLP; delivery app date range next 10 days; users see only role-based apps</td></tr>
              <tr><td>Pricing error fix</td><td>Use a sold-to party grouping, or make the payer account group's sales fields optional; match BP grouping to number range</td></tr>
              <tr><td>Next</td><td>Credit management configuration — greenfield implementation on a new server</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            The class first fixed access to the BRF+ link by adding a line with
            the system IP address (<code>144.48.75.51</code>) and host name to
            the Windows <strong>hosts</strong> file — editing a copy on the
            Desktop and pasting it back into the etc folder, never deleting the
            original. It then configured the <strong>BRF+ output for the sales
              document</strong> under SPRO → Cross-Application Components →
            Output Control: application object type <code>SALES_DOCUMENT</code>
            active, own output type <code>YORDER</code> copied from
            <code>ORDER_CONFIRMATION</code>, print channel, the existing master
            form template rule, the standard sales order form template, and the
            six BRF+ determination steps (output type per sales document type,
            receiver role <code>AG</code>, print channel, printer queue
            <code>LP01</code> with one copy, form template with language
            <code>EN</code>, and output relevance <code>X</code>). A test order
            showed the <code>YORDER</code> output and its sample printout; the
            same process applies to inquiry, quotation, cash sale, return order
            and scheduling agreement. BRF and BRF+ were clarified as the same
            tool, used in SD only for output, and reached in real projects
            directly from the SPRO step. The lecture then showed the whole
            order-to-invoice cycle through the <strong>Fiori launchpad</strong>
            (<code>/n/UI2/FLP</code>), and closed with student doubts: the "no
            pricing procedure could be determined" error comes from using a
            payer-type account group with suppressed sales fields, and BP
            groupings must be assigned correctly to the number ranges.
            Credit management configuration (greenfield) starts next class.
          </p>
        </div>

        {/* <!-- Best Practice --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Fix the hosts file first</strong> — edit a copy on the Desktop, never the original in place</li>
            <li><strong>Same BRF+ method for every document</strong> — only the application object type, output type and rule columns change</li>
            <li><strong>Receiver AG for sales documents</strong>; output relevance X alone, without posting status</li>
            <li><strong>Add rows, don't delete</strong> in the shared BRF+ tables</li>
            <li><strong>Fiori and GUI do the same work</strong> — users only see the apps of their role</li>
            <li><strong>A payer is not a sold-to party</strong> — orders for a payer grouping fail with the pricing procedure error</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next:</strong> credit management configuration and the greenfield implementation on a new server (to be confirmed by the instructor).
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 21 Notes — BRF+ Output for Sales Document &amp; Fiori Processing 🎓
      </p>
    </div>
  );
};

export default Hana21;
