const Hana4 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-pink">
        <h1>🗂️ Lecture HANA 4 — Pre-Migration Data Collection</h1>
        <p>
          SAP SD on S/4HANA | Brownfield migration: the information to collect
          from the existing ECC system before any BP configuration begins —
          customers, account groups and number ranges, using SE16N, SE16H,
          T077D and NRIV
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture HANA 3 showed how a migration moves through the
            development, quality and production servers, and the practice plan
            included keeping an <strong>Excel replica</strong> of the ECC
            data to verify after migration. Today starts the
            <strong>real work of a brownfield (migration) project</strong>:
            before the BP-related pre-migration configurations, we
            <strong>collect information from the existing ECC system</strong>.
          </div>
          <div className="flow">
            <div className="flow-step done">Production backup (Basis) ✅</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">Collect data from ECC 🆕</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">Pre-migration configurations (BP)</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-gold">Technical migration</div>
          </div>
        </div>

        {/* <!-- Section 1: Why and the Excel template --> */}
        <div className="card orange">
          <h2><span className="badge">1</span> Why Collect Data First — The Excel Template</h2>
          <div className="callout orange">
            💡 When a migration project starts, the <strong>first step is to
              collect information from the existing system</strong>, and it must
            be filled in <strong>before starting the project's
              configurations</strong>. The information is gathered in a
            standard Excel format.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item Collected</th>
                <th>Source</th>
                <th>When Filled</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Total number of customers</td><td>Table KNA1</td><td>Now (before the project)</td></tr>
              <tr><td>Account groups and the number of customers in each</td><td>Table KNA1, grouped by account group</td><td>Now</td></tr>
              <tr><td>Account groups in use and their number ranges</td><td>Table T077D</td><td>Now</td></tr>
              <tr><td>Number range From, To and External (checked / unchecked)</td><td>Table NRIV, object DEBITOR</td><td>Now</td></tr>
              <tr><td>CVI link and BP grouping columns</td><td>—</td><td>Filled <strong>later</strong>, during the BP configurations</td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            🎨 <strong>Colour convention in the template:</strong> cells marked
            <strong>yellow</strong> are the ones to fill <em>before</em>
            starting the project; cells in other colours are filled
            <em>later</em>.
          </div>
          <p className="note-text">
            📌 The audio names one column as "TV_LINK" — most likely the
            customer link table <code>CVI_CUST_LINK</code> from Lecture HANA 3;
            verify against the template. This data feeds the BP-related
            pre-migration configurations (number ranges, BP groupings and
            assigning customer account groups) from Lecture HANA 2.
          </p>
        </div>

        {/* <!-- Section 2: Total customers --> */}
        <div className="card teal">
          <h2><span className="badge">2</span> Data 1 — Total Number of Customers</h2>
          <div className="path">
            <span className="node">SE16N</span><span className="sep">→</span>
            <span className="node">Table KNA1</span><span className="sep">→</span>
            <span className="node">Number of Entries</span>
          </div>
          <div className="stepper">
            <div className="step">Go to T-code <span className="tcode">SE16N</span> and enter table <code>KNA1</code> (customer master general data).</div>
            <div className="step">Click <strong>Number of Entries</strong> — the count of customers in the system is shown (in the practice system: <strong>4</strong>).</div>
            <div className="step">Enter this figure in the Excel template.</div>
          </div>
          <div className="callout blue">
            🌐 <strong>Not related to company code:</strong> KNA1 is general
            data, so the count covers <strong>all customers in the client's
              system, irrespective of how many company codes exist</strong>. The
            same method applies even with several company codes.
          </div>
        </div>

        {/* <!-- Section 3: Account groups and customers --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Data 2 — Account Groups and Their Customers</h2>
          <div className="callout purple">
            💡 We need to know <strong>each account group and how many
              customers it has</strong>. For this we use <span className="tcode">SE16H</span>,
            which offers a <strong>grouping</strong> option.
          </div>
          <h3>SE16N vs. SE16H</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>T-Code</th>
                <th>Grouping Option?</th>
                <th>Use Here</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">SE16N</span></td><td>No</td><td>Simple entry count (total customers)</td></tr>
              <tr><td><span className="tcode">SE16H</span></td><td>Yes — group by a field</td><td>Account-group-wise customer count</td></tr>
            </tbody>
          </table>
          <div className="stepper">
            <div className="step">Go to <span className="tcode">SE16H</span> and enter table <code>KNA1</code>.</div>
            <div className="step">Find the <strong>Account Group</strong> field and tick its <strong>Group</strong> (check group) checkbox — the one against the Account Group field itself, <em>not</em> a separate "group" field higher up the screen.</div>
            <div className="step">Execute (the <strong>clock symbol</strong> is the Execute button).</div>
            <div className="step">The result lists every <strong>account group with its number of entries</strong> (practice system: 2 account groups; real projects typically have 10–20 or more, and it differs from client to client).</div>
            <div className="step"><strong>Select All</strong> → Ctrl+C → paste into the Excel template.</div>
          </div>
        </div>

        {/* <!-- Section 4: Account groups and number ranges --> */}
        <div className="card green">
          <h2><span className="badge">4</span> Data 3 — Account Groups and Their Number Ranges</h2>
          <div className="callout green">
            💡 Next we need <strong>which number range each account group
              uses</strong>. The account groups are stored in table
            <code>T077D</code> (the table behind <span className="tcode">OVT0</span>).
          </div>
          <div className="stepper">
            <div className="step">Go to <span className="tcode">SE16H</span> and enter table <code>T077D</code>.</div>
            <div className="step">Menu <strong>Edit → Selection Functions → Deselect All</strong> (or use the small select/deselect shortcut button beside "Number of Entries").</div>
            <div className="step">Select only the fields <strong>Account Group</strong> and <strong>Number Range</strong>.</div>
            <div className="step">Restrict the <strong>Account Group</strong> field to the account groups <strong>actually in use</strong>: click the multiple-selection arrow, paste the list collected in Data 2 from Excel, confirm.</div>
            <div className="step">Execute, then copy the result (each account group with its number range) into Excel.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Account Group</th>
                <th>Number Range</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Y001</td><td>Y1</td></tr>
              <tr><td>Z001</td><td>Z1</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Practice-system example. In real projects with 20–30 account
            groups, paste <strong>all of the in-use groups</strong> into the
            selection so no group is missed.
          </p>
        </div>

        {/* <!-- Section 5: Number range details --> */}
        <div className="card red">
          <h2><span className="badge">5</span> Data 4 — From Number, To Number and External Indicator</h2>
          <div className="callout red">
            💡 For each number range we need the <strong>From number, To
              number and whether External is checked or unchecked</strong>.
            This lives in table <code>NRIV</code>; the same details can be
            seen in <span className="tcode">XDN1</span> (customer number ranges).
          </div>
          <div className="stepper">
            <div className="step">Go to <span className="tcode">SE16H</span> and enter table <code>NRIV</code>.</div>
            <div className="step">Enter the <strong>Object</strong> = <code>DEBITOR</code> — <em>debitor means customer</em>; this restricts the result to customer number ranges only and is the most important selection.</div>
            <div className="step">Restrict the <strong>Number Range</strong> field with the number ranges collected in Data 3 (multiple selection → paste/upload from Excel → confirm).</div>
            <div className="step">Edit → Selection Functions → <strong>Deselect All</strong>, then select only <strong>Number Range, From Number, To Number, External</strong>.</div>
            <div className="step">Execute (clock symbol) → Select All → Ctrl+C.</div>
            <div className="step">Paste it on a <strong>separate sheet</strong> in Excel and link it to the account group sheet using <strong>VLOOKUP</strong> on the number range.</div>
          </div>
          <div className="callout blue">
            🔎 <strong>Reading the External column:</strong> blank means
            <strong>Internal</strong> numbering (system generates the number);
            an X means External (the user enters it).
          </div>
          <div className="callout gold">
            📊 <strong>VLOOKUP:</strong> with only two account groups the
            match can be typed by hand (Y1, Z1), but in real projects with
            20, 30 or even 100 account groups and number ranges you must use
            VLOOKUP to join the sheets reliably.
          </div>
        </div>

        {/* <!-- Section 6: Landscape Q&A --> */}
        <div className="card indigo">
          <h2><span className="badge">💬</span> Class Q&amp;A — From Which Server Is This Data Collected?</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Is this data collected from the production server?</td>
                <td>
                  The <strong>production server backup</strong> is restored by
                  <strong>Basis</strong> into the development (or sandbox)
                  server — functional consultants do not do that step. We
                  start from the second step: with that copy in place we
                  collect the data in the <strong>development server</strong>
                </td>
              </tr>
              <tr>
                <td>Do the same steps repeat in quality?</td>
                <td>
                  Yes — as per the landscape, the same process is done on each
                  server (quality and production too), each time after its
                  backup is in place, exactly as in Lecture HANA 3
                </td>
              </tr>
              <tr>
                <td>When does this happen relative to configuration?</td>
                <td>
                  Before the pre-migration configurations start: whenever you
                  receive a real ECC system, collect this information first,
                  <strong>then</strong> start the BP-related configurations
                </td>
              </tr>
              <tr>
                <td>Why does SE16H need "check group" on the account group field?</td>
                <td>
                  To get <strong>account-group-wise customer counts</strong>
                  instead of one total — SE16N has no such grouping option
                </td>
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
              <tr><td>What is the first step when a migration (brownfield) project starts?</td><td>Collecting information from the existing ECC system — total customers, account groups and their customers, account groups and number ranges, and the number range From/To/External details</td></tr>
              <tr><td>Which table and T-code give the total number of customers?</td><td>Table KNA1 in SE16N, using Number of Entries</td></tr>
              <tr><td>Does the customer count depend on company code?</td><td>No — KNA1 is general data, so the count covers all customers irrespective of company codes</td></tr>
              <tr><td>What is the difference between SE16N and SE16H?</td><td>SE16H has a grouping option (e.g., group by account group to count customers per group); SE16N does not</td></tr>
              <tr><td>How do you get the number of customers per account group?</td><td>SE16H → table KNA1 → check the Group box on the Account Group field → execute</td></tr>
              <tr><td>Which table holds customer account groups and their number ranges?</td><td>T077D — shown through SE16H after deselecting all fields and selecting Account Group and Number Range</td></tr>
              <tr><td>Which table holds number range From, To and External values?</td><td>NRIV, with Object = DEBITOR for customers</td></tr>
              <tr><td>What does the object DEBITOR mean?</td><td>Debitor means customer — it restricts NRIV to customer number ranges</td></tr>
              <tr><td>How do you read the External column in NRIV?</td><td>Blank = Internal number range; X = External</td></tr>
              <tr><td>Why use VLOOKUP when collecting this data?</td><td>To link the number range details to the account groups reliably when there are many (20, 30, 100) account groups</td></tr>
              <tr><td>Who restores the production backup into development, and when do consultants begin?</td><td>Basis restores the backup; functional consultants begin with the data collection and pre-migration configurations afterwards</td></tr>
              <tr><td>What does the yellow colour in the Excel template mean?</td><td>Those cells must be filled before the project starts; other colours are filled later</td></tr>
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
                <th>T-Code / Table</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">SE16N</span></td><td>Table display — count of customers via Number of Entries on KNA1</td></tr>
              <tr><td><span className="tcode">SE16H</span></td><td>Table display with grouping — account-group-wise customer counts; also used to read T077D and NRIV</td></tr>
              <tr><td><code>KNA1</code></td><td>Customer master general data — source of the customer counts</td></tr>
              <tr><td><code>T077D</code></td><td>Customer account groups with their number ranges</td></tr>
              <tr><td><code>NRIV</code></td><td>Number range intervals — From, To, External (object DEBITOR for customers)</td></tr>
              <tr><td><span className="tcode">OVT0</span> / <span className="tcode">XDN1</span></td><td>Screens where account groups and customer number ranges are maintained — the same information can be seen there</td></tr>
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
              <tr><td>Practice system — customers</td><td>4 (table KNA1)</td></tr>
              <tr><td>Practice system — account groups in use</td><td>2 (Y001 → range Y1, Z001 → range Z1)</td></tr>
              <tr><td>Real-project scale</td><td>10–20 or more account groups; VLOOKUP for 20–100 groups</td></tr>
              <tr><td>NRIV object for customers</td><td>DEBITOR</td></tr>
              <tr><td>External indicator</td><td>Blank = Internal</td></tr>
              <tr><td>Execute button</td><td>Clock symbol</td></tr>
              <tr><td>Template colour rule</td><td>Yellow = fill before the project; other colours = fill later</td></tr>
              <tr><td>Where it is done</td><td>Development (or sandbox) server after Basis restores the production backup; repeated per landscape</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture began the hands-on side of a <strong>migration
              (brownfield) project</strong> with the mandatory first step:
            collecting data from the existing ECC system before any BP
            configuration. Using an Excel template (yellow cells to be filled
            up front), four items were gathered: the total number of customers
            from <code>KNA1</code> via <span className="tcode">SE16N</span>; the
            account groups with their customer counts from
            <code>KNA1</code> via <span className="tcode">SE16H</span> using the
            grouping option; the in-use account groups with their number
            ranges from <code>T077D</code>; and the number range From, To and
            External values from <code>NRIV</code> with object
            <code>DEBITOR</code>, joined to the account groups with VLOOKUP.
            None of this depends on company code. A Q&amp;A clarified that
            Basis restores the production backup and that consultants collect
            the data in the development server, repeating the process on each
            landscape server.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Collect before you configure</strong> — the ECC data must be gathered before the BP-related pre-migration configurations</li>
            <li><strong>SE16H gives grouping</strong>; SE16N gives plain counts</li>
            <li><strong>T077D</strong> = account group → number range; <strong>NRIV with object DEBITOR</strong> = number range → From / To / External</li>
            <li><strong>Pass the in-use account groups</strong> from Excel into the selection so none is missed</li>
            <li>Join sheets with <strong>VLOOKUP</strong> in real projects; <strong>blank External = Internal</strong></li>
            <li>Customer data is <strong>not company-code specific</strong> — count all customers of the system</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the actual pre-migration configurations (BP-related), using this collected data.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 4 Notes — Pre-Migration Data Collection 🎓
      </p>
    </div>
  );
};

export default Hana4;
