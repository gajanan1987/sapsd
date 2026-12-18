const Freegoods91 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-cyan">
        <h1>💹 Lecture 91 — Revenue Account Determination: Configuration Build</h1>
        <p>
          SAP SD | The SD–FI integration that decides which revenue G/L
          account an invoice posts to — account assignment groups,
          condition tables 550–555, access sequence, account determination
          types &amp; procedure, billing type assignment, and G/L account
          combinations
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 90 finished Material Determination (condition
            technique, substitution reasons and their Entry / Warning /
            Strategy / Outcome controls, and the MRP indicator) and flagged
            <strong>Revenue Account Determination</strong> as the next
            concept. This recording opens directly on Revenue Account
            Determination — the RLT (replenishment lead time) topic that
            Lecture 90 mentioned for next class does not appear in this
            session.
          </div>
          <div className="callout gold">
            🔗 <strong>Connects back to earlier work:</strong> Lecture 36
            introduced the <strong>Account Assignment Group</strong> field
            on the Customer Master (01 domestic, 02 foreign) as "one of the
            parameters to determine the revenue G/L account," and Lecture 33
            fixed a "no accounting document generated" invoice error by
            adding an entry in <span className="tcode">VKOA</span> (Application
            V, condition type KOFI). Today builds the complete mechanism
            behind both.
          </div>
        </div>

        {/* <!-- Section 1: Concept --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> What Is Revenue Account Determination?</h2>
          <div className="callout teal">
            💡 <strong>Revenue Account Determination</strong> is the
            process of <strong>determining revenue G/L accounts while
              posting invoice values into Accounting</strong>.
          </div>
          <div className="callout blue">
            📖 It is an <strong>integration between SD and FI</strong>:
            when a sales order → delivery → invoice chain reaches the
            invoice, the system generates an <strong>accounting
              document</strong>. The accounting entry is
            <strong>Customer Account — Debit</strong> to
            <strong>Revenue Account — Credit</strong>, and the G/L account
            used for the revenue side is the one this process determines.
          </div>
          <div className="flow">
            <div className="flow-step flow-teal">Sales Order</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">Delivery</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">Invoice</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-gold">Accounting Document: Customer Dr / Revenue Cr</div>
          </div>
          <p className="note-text">
            📌 Like pricing, free goods and material determination, this
            is built on the <strong>condition technique</strong> — new
            condition tables can be created for it.
          </p>
        </div>

        {/* <!-- Section 2: Roadmap --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Configuration Roadmap</h2>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Account Assignment / Costing</span><span className="sep">→</span>
            <span className="node">Revenue Account Determination</span>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Activity (under Revenue Account Determination)</th>
                <th>Custom Object Created</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Check Master Data Relevant for Account Assignment</td>
                <td>Material and Customer Account Assignment Groups (P1, P3 / P1, P2)</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Define Dependencies of Revenue Account Determination → Create Tables</td>
                <td>Condition tables 550–555</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Maintain Access Sequence for Account Determination</td>
                <td>Access sequence POFI</td>
              </tr>
              <tr>
                <td>4</td>
                <td>Define Account Determination Types</td>
                <td>POFI (without CO), POFK (with CO)</td>
              </tr>
              <tr>
                <td>5</td>
                <td>Define Account Determination Procedures</td>
                <td>Procedure POFI00</td>
              </tr>
              <tr>
                <td>6</td>
                <td>Assign Account Determination Procedures</td>
                <td>Billing type PPF2 → POFI00</td>
              </tr>
              <tr>
                <td>7</td>
                <td>Assign G/L Accounts</td>
                <td>64 combinations across table 550</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 3: Account assignment groups --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Step 1 — Check Master Data Relevant for Account Assignment</h2>
          <div className="callout purple">
            💡 Two groupings drive the determination: one on the
            <strong>material</strong> side, one on the <strong>customer</strong>
            side. Custom codes are created for this course.
          </div>
          <h3>Material Account Assignment Groups</h3>
          <div className="stepper">
            <div className="step">Double-click <strong>Material Account Assignment Groups</strong> → New Entries.</div>
            <div className="step">Create <code>P1</code> — Trading Goods and <code>P3</code> — Finished Goods → Save.</div>
          </div>
          <h3>Customer Account Assignment Groups</h3>
          <div className="stepper">
            <div className="step">Go back → double-click <strong>Customer Account Assignment Groups</strong> → New Entries.</div>
            <div className="step">Create <code>P1</code> — Domestic Revenues and <code>P2</code> — Foreign Revenues → Save.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Group Type</th>
                <th>Code</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Material</td><td>P1</td><td>Trading Goods</td></tr>
              <tr><td>Material</td><td>P3</td><td>Finished Goods</td></tr>
              <tr><td>Customer</td><td>P1</td><td>Domestic Revenues</td></tr>
              <tr><td>Customer</td><td>P2</td><td>Foreign Revenues</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The customer-side group is the value maintained in the
            Customer Master (Lecture 36, Account Assignment Group field);
            the material-side group is maintained in the Material Master's
            sales data. Both feed the lookup below.
          </p>
        </div>

        {/* <!-- Section 4: Condition tables --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> Step 2 — Define Dependencies: Create Condition Tables (550–555)</h2>
          <div className="callout gold">
            💡 In this context, <strong>"dependencies" means condition
              tables</strong>. Go to <strong>Define Dependencies of Revenue
                Account Determination → Create Tables</strong> and build six
            field combinations, most specific first.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Table</th>
                <th>Field Combination</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>550</code></td>
                <td>Sales Organization + Plant + Account Assignment Group of Customer + Account Assignment Group of Material + Account Key</td>
              </tr>
              <tr>
                <td><code>551</code></td>
                <td>Sales Organization + Account Assignment Group of Customer + Account Assignment Group of Material + Account Key</td>
              </tr>
              <tr>
                <td><code>552</code></td>
                <td>Sales Organization + Account Assignment Group of Customer + Account Key</td>
              </tr>
              <tr>
                <td><code>553</code></td>
                <td>Sales Organization + Account Assignment Group of Material + Account Key</td>
              </tr>
              <tr>
                <td><code>554</code></td>
                <td>Sales Organization + Account Key</td>
              </tr>
              <tr>
                <td><code>555</code></td>
                <td>Sales Organization only</td>
              </tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step">Select the fields for each combination. To confirm which group is which, select the field and click <strong>Field Attributes</strong> — the customer group is selected first, then the material group, then Account Key.</div>
            <div className="step">Click <strong>Generate</strong> → Yes → mention the Package → note the table number (550, then 551 … 555) → Save → Go back and repeat for the next combination.</div>
          </div>
          <div className="callout blue">
            🔍 <strong>Specific to general:</strong> table 550 is the most
            specific (includes Plant), narrowing down to table 555 which
            depends on Sales Organization alone — exactly the "most
            specific first" ordering used in every access sequence.
          </div>
        </div>

        {/* <!-- Section 5: Access sequence --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> Step 3 — Maintain the Access Sequence</h2>
          <div className="callout indigo">
            💡 The <strong>standard access sequence for account
              determination is <code>KOFI</code></strong>. A custom one,
            <code>POFI</code> ("Revenue Account Access Sequence"), is
            created for this course.
          </div>
          <div className="stepper">
            <div className="step">Open <strong>Maintain Access Sequence for Account Determination</strong> → New Entries → <code>POFI</code>.</div>
            <div className="step">Select it → double-click <strong>Accesses</strong> → New Entries → add the six accesses below; for each, select the row and double-click <strong>Fields</strong>, then go back.</div>
            <div className="step">Save.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Sequence</th>
                <th>Table</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>10</td><td>550</td></tr>
              <tr><td>20</td><td>551</td></tr>
              <tr><td>30</td><td>552</td></tr>
              <tr><td>40</td><td>553</td></tr>
              <tr><td>50</td><td>554</td></tr>
              <tr><td>60</td><td>555</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 6: Account determination types --> */}
        <div className="card red">
          <h2><span className="badge">6</span> Step 4 — Define Account Determination Types</h2>
          <div className="callout red">
            💡 The standard account determination types are
            <code>KOFI</code> and <code>KOFK</code>. <strong>KOFI is
              without CO</strong> and <strong>KOFK is with CO</strong>
            (CO = <strong>Controlling</strong>).
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Type</th>
                <th>Standard / Custom</th>
                <th>CO Account Assignment</th>
                <th>Access Sequence</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>KOFI</code></td><td>Standard</td><td>Without CO</td><td>KOFI</td></tr>
              <tr><td><code>KOFK</code></td><td>Standard</td><td>With CO</td><td>KOFI</td></tr>
              <tr><td><code>POFI</code></td><td>Custom</td><td>Without CO</td><td>POFI</td></tr>
              <tr><td><code>POFK</code></td><td>Custom</td><td>With CO</td><td>POFI</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Both custom types use the <strong>same</strong> access
            sequence, <code>POFI</code>. Save.
          </p>
          <div className="callout">
            📌 <strong>Transcription correction:</strong> the audio says
            "KOFI is without CO" and then "KOFI is with CO." The second
            statement is the instructor's slip — it is <strong>KOFK</strong>
            that is with CO, consistent with the custom pair POFI / POFK
            defined right afterwards.
          </div>
        </div>

        {/* <!-- Section 7: Procedure --> */}
        <div className="card green">
          <h2><span className="badge">7</span> Step 5 — Define Account Determination Procedure</h2>
          <div className="callout green">
            💡 The standard account determination procedure is
            <code>KOFI00</code>. Its Control Data shows both
            <code>KOFI</code> and <code>KOFK</code>, each with a
            <strong>requirement</strong> number.
          </div>
          <div className="callout blue">
            ❓ <strong>How does the system decide whether to determine
              KOFI or KOFK?</strong> Through the <strong>requirements</strong>
            on those steps — <strong>requirement 3</strong> on KOFI and
            <strong>requirement 2</strong> on KOFK, as taught in class.
          </div>
          <div className="stepper">
            <div className="step">Go to <strong>Define Account Determination Procedures</strong> → New Entries → <code>POFI00</code>, "Revenue Account Procedure".</div>
            <div className="step">Select it → double-click <strong>Control Data</strong> → New Entries.</div>
            <div className="step">Maintain the two steps below → Save.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Step</th>
                <th>Condition Type</th>
                <th>Requirement</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>10</td><td><code>KOFI</code></td><td>3</td></tr>
              <tr><td>20</td><td><code>KOFK</code></td><td>2</td></tr>
            </tbody>
          </table>
          <div className="callout">
            📌 <strong>Note for verification:</strong> the transcript is
            explicit that the custom procedure POFI00 is built with
            condition types <code>KOFI</code> and <code>KOFK</code> (copying
            the standard pattern), while the G/L account entries later use
            the custom condition type <code>POFI</code>. If your practice
            system doesn't behave as expected, cross-check this step
            against the system.
          </div>
        </div>

        {/* <!-- Section 8: Assign procedure --> */}
        <div className="card teal">
          <h2><span className="badge">8</span> Step 6 — Assign Account Determination Procedure</h2>
          <div className="stepper">
            <div className="step">Open <strong>Assign Account Determination Procedure</strong>.</div>
            <div className="step">Find your billing type <code>PPF2</code> (the course's custom invoice type) → enter Procedure <code>POFI00</code> → Save.</div>
          </div>
          <div className="callout teal">
            💡 This is the link that makes an invoice of type
            <code>PPF2</code> actually use the new procedure when it posts
            to accounting.
          </div>
        </div>

        {/* <!-- Section 9: Assign GL accounts --> */}
        <div className="card orange">
          <h2><span className="badge">9</span> Step 7 — Assign G/L Accounts</h2>
          <div className="callout orange">
            💡 Open <strong>Assign G/L Accounts</strong> and double-click
            table <code>550</code> (the most specific table) → New Entries
            → maintain one row per <strong>Account Key</strong>.
          </div>
          <div className="callout gold">
            🔗 <strong>Cross-reference:</strong> this is the same
            activity reached via T-code <span className="tcode">VKOA</span>
            that fixed the "no accounting document generated" error in
            Lecture 33.
          </div>

          <h3>First Block — Plant P100, Customer Group P1, Material Group P1</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Application</th>
                <th>Cond. Type</th>
                <th>Chart of Accounts</th>
                <th>Sales Org</th>
                <th>Plant</th>
                <th>Cust. Group</th>
                <th>Mat. Group</th>
                <th>Account Key</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>V</td><td>POFI</td><td>INT</td><td>P100</td><td>P100</td><td>P1</td><td>P1</td><td>ERL</td></tr>
              <tr><td>V</td><td>POFI</td><td>INT</td><td>P100</td><td>P100</td><td>P1</td><td>P1</td><td>ERS</td></tr>
              <tr><td>V</td><td>POFI</td><td>INT</td><td>P100</td><td>P100</td><td>P1</td><td>P1</td><td>ERF</td></tr>
              <tr><td>V</td><td>POFI</td><td>INT</td><td>P100</td><td>P100</td><td>P1</td><td>P1</td><td>ERB</td></tr>
              <tr><td>V</td><td>POFI</td><td>INT</td><td>P100</td><td>P100</td><td>P1</td><td>P1</td><td>ERU</td></tr>
              <tr><td>V</td><td>POFI</td><td>INT</td><td>P100</td><td>P100</td><td>P1</td><td>P1</td><td>PIN (custom — insurance)</td></tr>
              <tr><td>V</td><td>POFI</td><td>INT</td><td>P100</td><td>P100</td><td>P1</td><td>P1</td><td>PLO (custom)</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Audio gap on the account keys:</strong> the
            instructor dictates the keys one by one, correcting himself
            partway ("KOFI … sorry, POFI. We have taken POFI") and
            repeating ERB. Seven keys can be heard clearly (table above); a
            further one is garbled ("PPC") — and the stated total of 32
            combinations only works with <strong>8 keys</strong>
            (8 × 4 group combinations). Verify the eighth key against the
            system or the class notes rather than assuming.
          </div>

          <h3>Multiplying the Combinations by Copy</h3>
          <div className="stepper">
            <div className="step">Select all entered rows → <strong>Copy</strong> → change <strong>Material Account Assignment Group</strong> from <code>P1</code> to <code>P3</code> → Save. (Finished Goods now covered.)</div>
            <div className="step">Go back → select all rows (both material groups) → Copy → change <strong>Customer Account Assignment Group</strong> to <code>P2</code> → Save. (Foreign Revenues now covered.)</div>
            <div className="step">Select all rows → Copy → change <strong>Plant</strong> to <code>P200</code> → Save.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Stage</th>
                <th>Combinations Covered</th>
                <th>Running Total</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Plant P100, Cust P1, Mat P1 (8 account keys)</td><td>8</td><td>8</td></tr>
              <tr><td>+ Mat P3</td><td>8</td><td>16</td></tr>
              <tr><td>+ Cust P2 (both material groups)</td><td>16</td><td>32</td></tr>
              <tr><td>+ Plant P200 (everything above)</td><td>32</td><td><strong>64</strong></td></tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Hand-off:</strong> the 64 combinations are sent to
            the <strong>FI consultant</strong>, who creates the actual G/L
            accounts. Entering the G/L account numbers against these
            combinations is continued in the next class.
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
              <tr><td>What is Revenue Account Determination?</td><td>The process of determining revenue G/L accounts while posting invoice values into Accounting — an integration between SD and FI</td></tr>
              <tr><td>What is the accounting entry generated when an invoice is created?</td><td>Customer Account Debit to Revenue Account Credit; the revenue G/L account comes from revenue account determination</td></tr>
              <tr><td>What is the SPRO path for this configuration?</td><td>SPRO → Sales and Distribution → Basic Functions → Account Assignment / Costing → Revenue Account Determination</td></tr>
              <tr><td>Which two groupings are used in the lookup?</td><td>Account Assignment Group of Customer and Account Assignment Group of Material</td></tr>
              <tr><td>What does "dependencies" mean in Define Dependencies of Revenue Account Determination?</td><td>Condition tables</td></tr>
              <tr><td>What fields did the custom condition tables 550–555 combine?</td><td>550: Sales Org + Plant + Customer Group + Material Group + Account Key; 551: without Plant; 552: Sales Org + Customer Group + Account Key; 553: Sales Org + Material Group + Account Key; 554: Sales Org + Account Key; 555: Sales Org only</td></tr>
              <tr><td>What is the standard access sequence for account determination?</td><td>KOFI (custom version in class: POFI, with accesses 10–60 pointing to tables 550–555)</td></tr>
              <tr><td>What are the standard account determination types and what differs between them?</td><td>KOFI (without CO) and KOFK (with CO — Controlling); the custom equivalents are POFI and POFK, both using access sequence POFI</td></tr>
              <tr><td>What is the standard account determination procedure, and how does it choose between KOFI and KOFK?</td><td>KOFI00; through the requirements on its steps — requirement 3 on KOFI and requirement 2 on KOFK</td></tr>
              <tr><td>How does the system know which procedure to use for an invoice?</td><td>The procedure is assigned to the billing type (e.g., PPF2 → POFI00)</td></tr>
              <tr><td>Why were 64 G/L combinations needed?</td><td>8 account keys × 2 material groups (P1, P3) × 2 customer groups (P1, P2) = 32 combinations, repeated for 2 plants (P100, P200) = 64</td></tr>
              <tr><td>Who creates the G/L accounts, and who defines the combinations?</td><td>The SD consultant defines the combinations and sends them to the FI consultant, who creates the G/L accounts</td></tr>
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
              <tr><td>SPRO → Sales and Distribution → Basic Functions → Account Assignment / Costing → Revenue Account Determination</td><td>All configuration steps in this lecture — account assignment groups, condition tables, access sequence, types, procedure, assignment, G/L accounts</td></tr>
              <tr><td><span className="tcode">VKOA</span></td><td>Assign G/L Accounts for revenue account determination (the same activity as step 7; used in Lecture 33 to fix "no accounting document generated")</td></tr>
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
              <tr><td>Material account assignment groups</td><td>P1 Trading Goods, P3 Finished Goods</td></tr>
              <tr><td>Customer account assignment groups</td><td>P1 Domestic Revenues, P2 Foreign Revenues</td></tr>
              <tr><td>Condition tables</td><td>550 (Sales Org + Plant + Cust Grp + Mat Grp + Acct Key), 551, 552, 553, 554, 555 (Sales Org only)</td></tr>
              <tr><td>Access sequence</td><td>POFI (standard KOFI): 10→550, 20→551, 30→552, 40→553, 50→554, 60→555</td></tr>
              <tr><td>Account determination types</td><td>POFI (without CO), POFK (with CO); standard KOFI, KOFK; access sequence POFI</td></tr>
              <tr><td>Account determination procedure</td><td>POFI00 (standard KOFI00): step 10 KOFI req. 3, step 20 KOFK req. 2</td></tr>
              <tr><td>Procedure assignment</td><td>Billing type PPF2 → POFI00</td></tr>
              <tr><td>G/L assignment entry</td><td>Application V, condition type POFI, chart of accounts INT, sales org P100, plant P100, cust grp P1, mat grp P1, account key (ERL, ERS, ERF, ERB, ERU, PIN, PLO …)</td></tr>
              <tr><td>Total combinations</td><td>32 per plant → 64 across plants P100 and P200</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture began <strong>Revenue Account Determination</strong>
            — the SD–FI integration that decides which revenue G/L account
            is credited when an invoice posts (Customer debit / Revenue
            credit). Because it runs on the condition technique, the build
            follows a familiar shape. First, custom
            <strong>account assignment groups</strong> were created for
            materials (P1 Trading Goods, P3 Finished Goods) and customers
            (P1 Domestic, P2 Foreign). Next, six <strong>condition
              tables (550–555)</strong> were generated, from the most
            specific (Sales Org + Plant + both groups + Account Key) down to
            Sales Org alone, and wired into the custom <strong>access
              sequence POFI</strong> (standard KOFI) in that order.
            <strong>Account determination types</strong> POFI (without CO)
            and POFK (with CO) were defined, then the procedure
            <strong>POFI00</strong> (standard KOFI00) with KOFI at step 10
            (requirement 3) and KOFK at step 20 (requirement 2), and the
            procedure was assigned to billing type <strong>PPF2</strong>.
            Finally, <strong>G/L account combinations</strong> were entered
            in table 550 per account key and multiplied by copy — material
            group P3, customer group P2, then plant P200 — to reach
            <strong>64 combinations</strong>, which go to the FI consultant
            to create the actual G/L accounts.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Revenue account determination is condition technique again</strong> — tables → access sequence → types → procedure → assignment, with G/L accounts as the "condition records"</li>
            <li><strong>Specific to general</strong> — table 550 (with Plant) is checked first, table 555 (Sales Org only) last</li>
            <li><strong>KOFI = without CO, KOFK = with CO</strong>, and requirements 3 and 2 on the procedure's steps decide which applies</li>
            <li><strong>The procedure is attached to the billing type</strong> — without that link, invoices of that type won't use it</li>
            <li><strong>Copy-and-change is the efficient way</strong> to build the full set of G/L combinations (32 per plant, 64 for two plants)</li>
            <li><strong>SD defines the combinations; FI creates the G/L accounts</strong> — a typical SD–FI hand-off</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> continuing Revenue Account
            Determination — creating/assigning the G/L accounts against the
            64 combinations and testing the result.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 91 Notes — Revenue Account Determination: Configuration
        Build 🎓
      </p>
    </div>
  );
};

export default Freegoods91;
