const Extraclass3 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-red">
        <h1>📥 LSMW — Legacy System Migration Workbench (Customer Master Upload)</h1>
        <p>
          SAP SD | What LSMW is, its restriction and who develops it, the 14
          steps, building a customer-master upload end to end — project /
          sub-project / object, batch input recording of XD01, source
          structure and source fields with lengths, field mapping, the
          tab-delimited input file, specify / assign files, read and convert
          data, batch input session in background — and the payment-terms
          error that was found and fixed
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 1: Concept --> */}
        <div className="card red">
          <h2><span className="badge">1</span> What Is LSMW</h2>
          <div className="callout red">
            💡 <strong>LSMW = Legacy System Migration Workbench.</strong> It is
            a <strong>tool that helps to upload data from legacy to SAP</strong>
            (used for master data and open transaction data in the cutover
            activity).
          </div>
          <div className="compare-grid">
            <div className="compare-col cc-calc">
              <h4>LSMW</h4>
              <ul>
                <li>Used when the <strong>volume of data is low</strong></li>
                <li><strong>Developed by functional consultants</strong></li>
                <li>T-code <span className="tcode">LSMW</span></li>
              </ul>
            </div>
            <div className="compare-col cc-base">
              <h4>BDC / BAPI</h4>
              <ul>
                <li>Used when the <strong>volume of data is high</strong> — <strong>LSMW does not support high volume</strong></li>
                <li>Developed by ABAP (technical) consultants</li>
              </ul>
            </div>
          </div>
          <div className="callout gold">
            📖 <strong>Objects LSMW can be built for</strong> (the process is
            the same, only the recorded T-code changes): customer master
            (<span className="tcode">XD01</span>), material master
            (<span className="tcode">MM01</span>), condition master, CMIR,
            inquiry, quotation, order and contracts.
          </div>
          <p className="note-text">
            📌 In Lecture 132 the cutover upload was explained through an SHDB
            recording and an ABAP BAPI program; LSMW is the functional
            consultant's own alternative for <strong>small volumes</strong>.
          </p>
        </div>

        {/* <!-- Section 2: 14 steps --> */}
        <div className="card teal">
          <h2><span className="badge">2</span> The 14 Steps of LSMW</h2>
          <div className="callout teal">
            💡 <strong>Interview point:</strong> "How many steps are there in
            LSMW?" → <strong>14 steps</strong>; the last one is <strong>Run
              Batch Input Session</strong>. In every step, <strong>go to change
                mode</strong> first.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Step</th>
                <th>What is done</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Maintain Object Attributes</td><td>Select <strong>Batch Input Recording</strong>; create the recording (<code>K customer</code>, <span className="tcode">XD01</span>) and map its fields</td></tr>
              <tr><td>2</td><td>Maintain Source Structures</td><td>Create the source structure (<code>K structure</code>)</td></tr>
              <tr><td>3</td><td>Maintain Source Fields</td><td>Table maintenance — fields, type, length, in the same sequence as the recording / input file</td></tr>
              <tr><td>4</td><td>Maintain Structure Relations</td><td>Change mode and <strong>save</strong> — nothing else</td></tr>
              <tr><td>5</td><td>Maintain Field Mapping and Conversion Rules</td><td><strong>Assign source field</strong> to each recording field</td></tr>
              <tr><td>6</td><td>Maintain Fixed Values, Translations, User-Defined Routines</td><td><strong>Skip — not required</strong></td></tr>
              <tr><td>7</td><td>Specify Files</td><td>Legacy data on PC frontend — file, delimiter, field names at start</td></tr>
              <tr><td>8</td><td>Assign Files</td><td>Change mode and <strong>save</strong></td></tr>
              <tr><td>9</td><td>Read Data</td><td>Execute — the system reads the records from the file</td></tr>
              <tr><td>10</td><td>Display Read Data</td><td>Cross-check the read records</td></tr>
              <tr><td>11</td><td>Convert Data</td><td>Execute — converts into the recording format</td></tr>
              <tr><td>12</td><td>Display Converted Data</td><td>Cross-check the converted records (table, T-code, fields)</td></tr>
              <tr><td>13</td><td>Create Batch Input Session</td><td>Execute</td></tr>
              <tr><td>14</td><td>Run Batch Input Session</td><td>Select the session → Process in background → check the log</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio names steps 1–4 and 7–14 as spoken
            and says only "assign source field" for step 5 and "skip the sixth
            step" for step 6; the full standard names of steps 5 and 6 are added
            for reference.
          </p>
        </div>

        {/* <!-- Section 3: Project setup --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> Create Project, Sub-Project and Object</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">LSMW</span> → project <code>K project</code>, sub-project <code>K sub-project</code>, object <code>K object</code> (any names) → Enter.</div>
            <div className="step">Click <strong>Create Entry</strong> (you may get an error first — not an issue).</div>
            <div className="step">Descriptions: "K project for customer master", "K sub-project for customer master", "K object for customer master" → Enter.</div>
            <div className="step">Click <strong>Execute</strong> (clock symbol) — all the 14 steps appear; do them <strong>one by one</strong>.</div>
          </div>
        </div>

        {/* <!-- Section 4: Step 1 recording --> */}
        <div className="card indigo">
          <h2><span className="badge">1</span> Step 1 — Maintain Object Attributes: Batch Input Recording</h2>
          <div className="stepper">
            <div className="step">Select the first step → Execute → <strong>change mode</strong> → select <strong>Batch Input Recording</strong>.</div>
            <div className="step">Click <strong>Recordings Overview</strong> → <strong>Create Recording</strong> → recording name <code>K customer</code>, description "customer master recording" → Continue.</div>
            <div className="step">Mention the T-code <span className="tcode">XD01</span> (for material master it would be <span className="tcode">MM01</span>) → Continue.</div>
          </div>
          <h3>Record the Customer Creation — Keep a Notepad of the Sequence</h3>
          <div className="callout indigo">
            💡 Open <strong>Notepad on the desktop</strong> and note every field
            <strong>in the same sequence</strong> you enter it, separated by
            <strong>tab</strong>, so no sequence is missed. After every field
            press Enter (it moves to the next field to be entered).
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Order</th>
                <th>Field entered in recording</th>
                <th>Value used</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Company code</td><td><code>K100</code></td></tr>
              <tr><td>2</td><td>Sales organization</td><td><code>K100</code></td></tr>
              <tr><td>3</td><td>Distribution channel</td><td><code>K1</code></td></tr>
              <tr><td>4</td><td>Division</td><td><code>K1</code></td></tr>
              <tr><td>5</td><td>Account group</td><td><code>3201</code> → Enter</td></tr>
              <tr><td>6</td><td>Name</td><td>any name</td></tr>
              <tr><td>7</td><td>Search term</td><td><code>LSMW</code></td></tr>
              <tr><td>8</td><td>City</td><td>any city</td></tr>
              <tr><td>9</td><td>Country</td><td><code>IN</code></td></tr>
              <tr><td>10</td><td>Language</td><td><code>EN</code></td></tr>
              <tr><td>11</td><td>Postal code</td><td>any code → Enter</td></tr>
              <tr><td>12</td><td>Transportation zone (control data)</td><td><code>901</code> → Enter; marketing tab, contact person: Enter (no mandatory fields)</td></tr>
              <tr><td>13</td><td>Reconciliation account</td><td><code>140000</code></td></tr>
              <tr><td>14</td><td>Shipping conditions</td><td><code>01</code></td></tr>
              <tr><td>15</td><td>Delivering plant (not mandatory, but entered)</td><td><code>K100</code></td></tr>
              <tr><td>16</td><td>Incoterms 1 and Incoterms 2</td><td>billing tab</td></tr>
              <tr><td>17</td><td>Terms of payment</td><td><code>0001</code></td></tr>
              <tr><td>18</td><td>Account assignment group</td><td><code>01</code></td></tr>
              <tr><td>19</td><td>Tax classification (last field)</td><td>→ <strong>Save</strong> the customer / recording</td></tr>
            </tbody>
          </table>
          <h3>Map the Recorded Fields</h3>
          <div className="stepper">
            <div className="step">After saving the recording, <strong>double-click each field you entered</strong>, one by one. The screen shows the system's field name (e.g. <code>BUKRS</code>).</div>
            <div className="step">In the mapping screen type the <strong>same field name as it is</strong>, a <strong>description</strong>, and <strong>remove the default value</strong> → Enter.</div>
            <div className="step">Do the same for all fields (table below). For tax classification take <strong>only <code>TAXKD</code> — not the bracketed "(01)"</strong>.</div>
            <div className="step">Save → go back → on the object-attributes screen press <strong>F4</strong> in the recording field to pick <code>K customer</code> → Save → go back.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field name</th>
                <th>Description</th>
                <th>Field name</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>BUKRS</code></td><td>Company code</td><td><code>PSTLZ</code></td><td>Postal code</td></tr>
              <tr><td><code>VKORG</code></td><td>Sales organization</td><td><code>LZONE</code></td><td>Transportation zone</td></tr>
              <tr><td><code>VTWEG</code></td><td>Distribution channel</td><td><code>AKONT</code></td><td>Reconciliation account</td></tr>
              <tr><td><code>SPART</code></td><td>Division</td><td><code>VSBED</code></td><td>Shipping conditions</td></tr>
              <tr><td><code>KTOKD</code></td><td>Account group</td><td><code>VWERK</code></td><td>Delivering plant</td></tr>
              <tr><td><code>NAME1</code></td><td>Name</td><td><code>INCO1</code> / <code>INCO2</code></td><td>Incoterms 1 / 2</td></tr>
              <tr><td><code>SORTL</code></td><td>Search term</td><td><code>ZTERM</code></td><td>Terms of payment</td></tr>
              <tr><td><code>ORT01</code></td><td>City</td><td><code>KTGRD</code></td><td>Account assignment group</td></tr>
              <tr><td><code>LAND1</code></td><td>Country</td><td><code>TAXKD</code></td><td>Tax classification</td></tr>
              <tr><td><code>SPRAS</code></td><td>Language</td><td></td><td></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the Incoterms field names are spoken as
            "Inco 1" and "Inco 2"; the standard field names <code>INCO1</code>
            and <code>INCO2</code> are used here.
          </p>
        </div>

        {/* <!-- Step 2 --> */}
        <div className="card pink">
          <h2><span className="badge">2</span> Step 2 — Maintain Source Structures</h2>
          <div className="stepper">
            <div className="step">Select the second step → Execute → <strong>change mode</strong> → <strong>Create</strong>.</div>
            <div className="step">Source structure <code>K structure</code>, description "customer master structure" (any name and description) → Continue → Save → go back.</div>
          </div>
        </div>

        {/* <!-- Step 3 --> */}
        <div className="card brown">
          <h2><span className="badge">3</span> Step 3 — Maintain Source Fields</h2>
          <div className="callout brown">
            💡 Place the cursor on the <strong>source structure</strong> → click
            <strong>Table Maintenance</strong> → enter the fields <strong>in the
              same sequence as in the notepad / recording</strong>.
          </div>
          <div className="callout red">
            ⚠️ <strong>Rules:</strong> in the source field name <strong>do not
              use a space</strong> or any <strong>special character</strong>
            (dot, comma, percentage, ampersand, dollar …) — e.g. write
            <code>CompanyCode</code>, not "Company code". <strong>Do not give a
              wrong sequence or a wrong length.</strong> Type <code>C</code>
            (character) and the length; the description can be anything.
          </div>
          <p>
            Check the real length in <span className="tcode">SE11</span> — tables
            <code>KNA1</code> (general), <code>KNVV</code> (sales area),
            <code>KNVI</code> (tax) — as the instructor did.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Source field</th>
                <th>Type</th>
                <th>Length</th>
                <th>Table-field checked</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Company code</td><td>C</td><td>4</td><td>—</td></tr>
              <tr><td>2</td><td>Sales organization</td><td>C</td><td>4</td><td>—</td></tr>
              <tr><td>3</td><td>Distribution channel</td><td>C</td><td>2</td><td>—</td></tr>
              <tr><td>4</td><td>Division</td><td>C</td><td>2</td><td>—</td></tr>
              <tr><td>5</td><td>Account group</td><td>C</td><td>4</td><td>—</td></tr>
              <tr><td>6</td><td>Name</td><td>C</td><td>35</td><td><code>KNA1-NAME1</code></td></tr>
              <tr><td>7</td><td>Search term</td><td>C</td><td>10</td><td><code>KNA1-SORTL</code></td></tr>
              <tr><td>8</td><td>City</td><td>C</td><td>35</td><td><code>KNA1-ORT01</code></td></tr>
              <tr><td>9</td><td>Country</td><td>C</td><td>3</td><td><code>KNA1-LAND1</code></td></tr>
              <tr><td>10</td><td>Language</td><td>C</td><td>1</td><td><code>KNA1-SPRAS</code> (EN may be typed; system understands)</td></tr>
              <tr><td>11</td><td>Postal code</td><td>C</td><td>10</td><td><code>KNA1-PSTLZ</code></td></tr>
              <tr><td>12</td><td>Transportation zone</td><td>C</td><td>10</td><td><code>KNA1-LZONE</code></td></tr>
              <tr><td>13</td><td>Reconciliation account</td><td>C</td><td>10</td><td>—</td></tr>
              <tr><td>14</td><td>Shipping conditions</td><td>C</td><td>2</td><td>—</td></tr>
              <tr><td>15</td><td>Delivering plant</td><td>C</td><td>4</td><td>—</td></tr>
              <tr><td>16</td><td>Incoterms 1</td><td>C</td><td>3</td><td><code>KNVV</code></td></tr>
              <tr><td>17</td><td>Incoterms 2</td><td>C</td><td>28</td><td><code>KNVV</code></td></tr>
              <tr><td>18</td><td>Terms of payment</td><td>C</td><td>4</td><td><code>ZTERM</code></td></tr>
              <tr><td>19</td><td>Account assignment group</td><td>C</td><td>2</td><td>—</td></tr>
              <tr><td>20</td><td>Tax classification</td><td>C</td><td>1</td><td><code>KNVI-TAXKD</code></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Save, go back, save again until the object screen. Language is
            length 1 in the table, but the instructor types <code>EN</code> in
            the file and says "the system will understand".
          </p>
        </div>

        {/* <!-- Steps 4, 5, 6 --> */}
        <div className="card cyan">
          <h2><span className="badge">4–6</span> Steps 4, 5 and 6 — Structure Relations, Field Mapping, Skip</h2>
          <div className="stepper">
            <div className="step"><strong>Step 4 — Maintain Structure Relations:</strong> Execute → <strong>change mode</strong> → <strong>Save</strong>. No need to do anything else.</div>
            <div className="step"><strong>Step 5 — field mapping:</strong> Execute → change mode. Select a recording field (e.g. <code>BUKRS</code>) → click <strong>Assign Source Field</strong> (create symbol) → double-click the matching <strong>source field</strong> (Company code). Link <strong>every field</strong> one by one: what is in the recording ↔ what is in the source fields (the file).</div>
            <div className="step">Pairs: <code>BUKRS</code>–company code, <code>VKORG</code>–sales org, <code>VTWEG</code>–distribution channel, <code>SPART</code>–division, <code>KTOKD</code>–account group, <code>NAME1</code>–name, <code>SORTL</code>–search term, <code>ORT01</code>–city, <code>LAND1</code>–country, <code>SPRAS</code>–language, <code>PSTLZ</code>–postal code, <code>LZONE</code>–transportation zone, <code>AKONT</code>–reconciliation, <code>VSBED</code>–shipping conditions, <code>VWERK</code>–plant, <code>INCO1</code>/<code>INCO2</code>–incoterms 1 / 2, <code>ZTERM</code>–<strong>payment terms</strong>, <code>KTGRD</code>–account assignment group, <code>TAXKD</code>–tax classification → Save.</div>
            <div className="step"><strong>Step 6:</strong> <strong>skip — not required</strong>.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Mistake made in class:</strong> <code>ZTERM</code> was
            linked to the <strong>wrong source field</strong> (account
            assignment group instead of payment terms). That caused the upload
            error described below — <strong>link each field to its own source
              field.</strong>
          </div>
        </div>

        {/* <!-- Input file --> */}
        <div className="card gold">
          <h2><span className="badge">📄</span> Prepare the Input File (Notepad → kcust.txt)</h2>
          <div className="callout gold">
            💡 In Notepad, <strong>use Tab between every field</strong>, in the
            <strong>same sequence as the source fields</strong>. Do not try to
            relate the values to column headings — just Tab after each value. The
            <strong>first line contains only the field names</strong> (title).
            Check lengths (e.g. transportation zone is 10; <code>901</code> is
            fine).
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>Record 1</th>
                <th>Record 2</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Company code</td><td><code>K100</code></td><td><code>K100</code></td></tr>
              <tr><td>Sales organization</td><td><code>K100</code></td><td><code>K100</code></td></tr>
              <tr><td>Distribution channel / Division</td><td><code>K1</code> / <code>K1</code></td><td><code>K1</code> / <code>K1</code></td></tr>
              <tr><td>Account group</td><td><code>3201</code></td><td><code>0001</code> (as spoken)</td></tr>
              <tr><td>Name</td><td>legacy 1</td><td>legacy 2</td></tr>
              <tr><td>Search term</td><td><code>LEG</code></td><td><code>LE2</code></td></tr>
              <tr><td>City</td><td>Hyderabad</td><td>Bangalore</td></tr>
              <tr><td>Country / Language</td><td><code>IN</code> / <code>EN</code></td><td><code>IN</code> / <code>EN</code></td></tr>
              <tr><td>Postal code</td><td><code>500040</code></td><td><code>400040</code></td></tr>
              <tr><td>Transportation zone</td><td><code>901</code></td><td><code>0902</code> (as spoken)</td></tr>
              <tr><td>Reconciliation account</td><td><code>140000</code></td><td><code>140000</code></td></tr>
              <tr><td>Shipping conditions</td><td><code>01</code></td><td><code>02</code></td></tr>
              <tr><td>Delivering plant</td><td><code>K100</code></td><td><code>K100</code></td></tr>
              <tr><td>Incoterms 1 / Incoterms 2</td><td><code>CIF</code> / <code>HUID</code></td><td><code>FOB</code> / <code>BGL</code></td></tr>
              <tr><td>Terms of payment</td><td><code>0001</code></td><td><code>0002</code></td></tr>
              <tr><td>Account assignment group / Tax classification</td><td><code>01</code> / <code>1</code></td><td><code>01</code> / <code>1</code></td></tr>
            </tbody>
          </table>
          <p>
            Save the file <strong>on the desktop</strong> as <strong><code>kcust.txt</code></strong>
            (any name is fine, but save it on the desktop) and <strong>close the
              file</strong> before the next step.
          </p>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio is rough for the sample data:
            Incoterms 2 for record 1 is "HUID", for record 2 "BGL"; the second
            account group and transportation zone are read as "0001" and "0902"
            (the instructor also hesitates on the zone length). The values are
            recorded as spoken — use your own valid values in practice.
          </p>
        </div>

        {/* <!-- Step 7, 8 --> */}
        <div className="card purple">
          <h2><span className="badge">7–8</span> Steps 7 and 8 — Specify Files and Assign Files</h2>
          <div className="stepper">
            <div className="step"><strong>Step 7 — Specify Files:</strong> Execute → change mode → double-click the first line <strong>"Legacy data on the PC frontend"</strong>.</div>
            <div className="step">Press <strong>F4</strong> in the file field → go to <strong>Desktop</strong> → select <code>kcust</code> → Open.</div>
            <div className="step"><strong>Delimiter:</strong> select <strong>Tabulator</strong> (because Tab was used between fields). <strong>Comma</strong> or <strong>semicolon</strong> can be used instead; for special characters like <code>$</code>, <code>%</code>, <code>@</code> select <strong>Other</strong> and mention the character.</div>
            <div className="step">Check <strong>"Field names at start of file"</strong> — the first line (column names) is then treated as a title and is not uploaded → Continue → Save → go back.</div>
            <div className="step"><strong>Step 8 — Assign Files:</strong> Execute → change mode → <strong>Save</strong> (the file is already assigned) → go back.</div>
          </div>
        </div>

        {/* <!-- Steps 9-12 --> */}
        <div className="card teal">
          <h2><span className="badge">9–12</span> Steps 9 to 12 — Read, Display, Convert, Display Converted Data</h2>
          <div className="stepper">
            <div className="step"><strong>Read Data:</strong> Execute (execute again if asked) → click <strong>Allow</strong> on the file-access prompt → scroll down — the system shows the <strong>2 records</strong> read. Go back (do nothing else).</div>
            <div className="step"><strong>Display Read Data:</strong> Execute → Continue → click the first line (yellow shade) and cross-check each field (company code <code>K100</code>, language EN, postal code … tax classification <code>1</code>). Check the second record also.</div>
            <div className="step"><strong>Convert Data:</strong> Execute (again) → shows 2 records converted → go back.</div>
            <div className="step"><strong>Display Converted Data:</strong> Execute → Continue → click the first line: the table <code>K customer</code>, T-code <span className="tcode">XD01</span> and all field values must be right → go back.</div>
          </div>
        </div>

        {/* <!-- Steps 13-14 --> */}
        <div className="card orange">
          <h2><span className="badge">13–14</span> Steps 13 and 14 — Batch Input Session and Run</h2>
          <div className="stepper">
            <div className="step"><strong>Create Batch Input Session:</strong> Execute (again) → Continue — nothing else to do.</div>
            <div className="step"><strong>Run Batch Input Session:</strong> Execute → select your session (<code>K object</code>) → <strong>Process</strong>.</div>
            <div className="step">Select <strong>Background</strong> and click <strong>Process</strong> — in the back end the system uploads the data from the file to SAP automatically (wait about two minutes).</div>
            <div className="step">To check the result select the session → <strong>Log</strong> → double-click the log entry — it shows success or the error message.</div>
          </div>
        </div>

        {/* <!-- Error handling --> */}
        <div className="card red">
          <h2><span className="badge">🛠️</span> Error Found in Class and How It Was Fixed</h2>
          <div className="callout red">
            ⚠️ <strong>First run:</strong> the log showed <strong>payment terms
              "01" invalid</strong> — a mapping problem, because
            <code>ZTERM</code> had been linked to the account assignment group
            source field instead of payment terms.
          </div>
          <div className="stepper">
            <div className="step">Check the file (payment terms were <code>0001</code> / <code>0002</code>) and the source fields (length 4 was correct) → the problem is in <strong>Step 5 field mapping</strong>.</div>
            <div className="step">Step 5 → change mode → select <code>ZTERM</code> → delete the wrong source field and <strong>assign the correct source field — payment terms</strong> → Save.</div>
            <div className="step">Since the file is unchanged, <strong>start again from Read Data</strong> (9) → Display Read Data → Convert Data → Display Converted Data (check payment terms) → Create Session → Run.</div>
            <div className="step"><strong>Delete the wrong sessions</strong> (the earlier ones had no log / wrong data) before processing the new one.</div>
          </div>
          <h3>Result of the Second Run</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Record</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Record 1 (legacy 1)</td><td>Customer <strong><code>100854</code></strong> created — check with <span className="tcode">XD02</span> (company code data, reconciliation account, sales area data, shipping condition <code>01</code>, delivering plant, billing incoterms <code>CIF</code>)</td></tr>
              <tr><td>Record 2 (legacy 2)</td><td><strong>Failed</strong> — payment terms <code>0002</code> invalid for country IN</td></tr>
            </tbody>
          </table>
          <h3>Re-upload with Corrected Data</h3>
          <div className="stepper">
            <div className="step">In Notepad: payment terms of the second record changed to an existing code <strong><code>K030</code></strong>; the first record renamed <strong>legacy 3 / Chennai</strong> (postal code changed) so a new customer is created. Save the file.</div>
            <div className="step"><strong>Where to restart:</strong> because the <strong>file name is the same</strong>, restart from <strong>Read Data</strong>. <strong>If it is a new file, restart from Specify Files</strong> (give the file name, assign file) and continue.</div>
            <div className="step">Read → display read data → convert → display converted data → create session → run session in background → <strong>Log</strong>.</div>
            <div className="step">Result: <strong>two customers created — <code>100855</code> (legacy 3, Chennai) and <code>100856</code> (legacy 2, Bangalore; sales area billing shows payment terms <code>K030</code>, incoterms <code>FOB</code>)</strong> — verified in <span className="tcode">XD02</span>.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "payment terms 01 is invalid"
            and later "0002 invalid for country IN"; the first message is the
            mapping error (wrong field), the second is a data error (code not
            valid) — the notes keep both as heard.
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
              <tr><td>What is LSMW?</td><td>Legacy System Migration Workbench — a tool to upload data from legacy to SAP</td></tr>
              <tr><td>What is the restriction of LSMW and what is used instead?</td><td>It does not support high volumes of data; BDC or BAPI is used for high volume</td></tr>
              <tr><td>Who develops LSMW and with which T-code?</td><td>Functional consultants; T-code LSMW</td></tr>
              <tr><td>How many steps are there in LSMW and which is the last?</td><td>14 steps; the last is Run Batch Input Session</td></tr>
              <tr><td>What is the hierarchy created at the start?</td><td>Project → sub-project → object</td></tr>
              <tr><td>How do you do the recording and for which T-code?</td><td>Step 1 — Maintain Object Attributes → Batch Input Recording → Recordings Overview → Create Recording with the T-code of the object (XD01 for customer, MM01 for material)</td></tr>
              <tr><td>What do you do with each recorded field?</td><td>Double-click it, enter the same field name (e.g. BUKRS), a description and remove the default value; for tax classification take only TAXKD (without the bracket)</td></tr>
              <tr><td>What are the rules for source field names?</td><td>No spaces and no special characters; the same sequence as the recording / input file; correct type and length (checked in SE11)</td></tr>
              <tr><td>What do you do in the structure relations step?</td><td>Go to change mode and save — nothing else</td></tr>
              <tr><td>What do you do in the field mapping step?</td><td>Assign the correct source field to each recording field; a wrong link (e.g. payment terms linked to account assignment group) causes upload errors</td></tr>
              <tr><td>Which step is skipped?</td><td>Step 6 — fixed values, translations, user-defined routines</td></tr>
              <tr><td>How do you separate the fields in the input file?</td><td>Tab (select Tabulator); comma, semicolon or any other character can be used by selecting the matching delimiter or Other</td></tr>
              <tr><td>Why check "field names at start of file"?</td><td>The first line contains only column names and must not be uploaded as data</td></tr>
              <tr><td>Where is the input file kept and how is it picked?</td><td>On the PC frontend (e.g. desktop) — Specify Files → Legacy data on the PC frontend → F4 → select the file</td></tr>
              <tr><td>What is the difference between Read Data and Convert Data?</td><td>Read Data reads the records from the file; Convert Data converts them into the recording's table / T-code / field format; both have display steps to cross-check</td></tr>
              <tr><td>How do you run the upload and where do you see errors?</td><td>Create Batch Input Session → Run Batch Input Session → select the session → Process (background) → Log</td></tr>
              <tr><td>An upload fails — where do you restart after the fix?</td><td>From Read Data if the file name is the same; from Specify Files if it is a new file; delete the wrong sessions first</td></tr>
              <tr><td>For which objects can LSMW be developed?</td><td>Customer master, material master, condition master, CMIR, inquiry, quotation, order, contracts — only the T-code changes</td></tr>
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
              <tr><td><span className="tcode">LSMW</span></td><td>Develop and run the legacy upload (project <code>K project</code> → object <code>K object</code>)</td></tr>
              <tr><td><span className="tcode">XD01</span></td><td>T-code recorded for the customer master upload</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>T-code to record for a material master upload (mentioned)</td></tr>
              <tr><td><span className="tcode">SE11</span></td><td>Check field lengths in <code>KNA1</code>, <code>KNVV</code>, <code>KNVI</code></td></tr>
              <tr><td><span className="tcode">XD02</span></td><td>Verify the uploaded customers (<code>100854</code>, <code>100855</code>, <code>100856</code>)</td></tr>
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
              <tr><td>Objects</td><td>Project <code>K project</code>; sub-project <code>K sub-project</code>; object <code>K object</code>; recording <code>K customer</code> (T-code <span className="tcode">XD01</span>); source structure <code>K structure</code></td></tr>
              <tr><td>Steps used</td><td>1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14 (step 6 skipped)</td></tr>
              <tr><td>Recorded values</td><td>Company code / sales org <code>K100</code>; channel / division <code>K1</code>; account group <code>3201</code>; zone <code>901</code>; recon <code>140000</code>; shipping condition <code>01</code>; plant <code>K100</code>; payment terms <code>0001</code>; account assignment group <code>01</code></td></tr>
              <tr><td>Source field lengths</td><td>4, 4, 2, 2, 4, 35, 10, 35, 3, 1, 10, 10, 10, 2, 4, 3, 28, 4, 2, 1 (all type C)</td></tr>
              <tr><td>File settings</td><td>Legacy data on PC frontend; <code>kcust.txt</code> on desktop; delimiter Tabulator; field names at start of file</td></tr>
              <tr><td>Execution</td><td>Create batch input session → run in <strong>background</strong> → log; delete wrong sessions</td></tr>
              <tr><td>Restart rule</td><td>Same file → restart from Read Data; new file → from Specify Files</td></tr>
              <tr><td>Customers created</td><td><code>100854</code> (run 2); <code>100855</code> (legacy 3, Chennai) and <code>100856</code> (legacy 2, Bangalore; <code>K030</code>, <code>FOB</code>)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            <strong>LSMW (Legacy System Migration Workbench)</strong> is a tool
            that helps functional consultants upload data from legacy to SAP for
            <strong>low volumes</strong> — high volumes need BDC or BAPI. After
            creating a project, sub-project and object in
            <span className="tcode">LSMW</span>, the 14 steps are done one by one in
            change mode. In <strong>step 1</strong> a batch input recording of
            <span className="tcode">XD01</span> (<code>K customer</code>) is made
            while the fields are noted in sequence in Notepad, and every
            recorded field is mapped with its field name (BUKRS, VKORG, VTWEG,
            SPART, KTOKD, NAME1, SORTL, ORT01, LAND1, SPRAS, PSTLZ, LZONE,
            AKONT, VSBED, VWERK, INCO1/INCO2, ZTERM, KTGRD, TAXKD),
            description and no default value. <strong>Step 2</strong> creates
            the source structure; <strong>step 3</strong> maintains the source
            fields in the same sequence with correct type and length (checked in
            <span className="tcode">SE11</span>, no spaces or special characters in
            names); <strong>step 4</strong> only needs a save;
            <strong>step 5</strong> assigns each recording field to its source
            field; <strong>step 6</strong> is skipped. A tab-delimited input file
            (<code>kcust.txt</code>, with field names in the first line) is
            prepared on the desktop and specified in <strong>step 7</strong>
            (tabulator delimiter, field names at start), assigned in step 8, and
            then <strong>read</strong>, <strong>displayed</strong>,
            <strong>converted</strong> and the converted data
            <strong>displayed</strong> (steps 9–12) to cross-check the records,
            followed by <strong>create batch input session</strong> and
            <strong>run batch input session</strong> in the background (steps
            13–14), with the log showing the result. In class the first upload
            failed because payment terms (<code>ZTERM</code>) had been linked to
            the wrong source field; after correcting the mapping and restarting
            from read data one customer (<code>100854</code>) was created, a
            data error (payment terms <code>0002</code> invalid for IN) was
            fixed with the valid code <code>K030</code>, and two more customers
            (<code>100855</code>, <code>100856</code>) were uploaded and verified
            in <span className="tcode">XD02</span>.
          </p>
        </div>

        {/* <!-- Best Practice --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways</h2>
          <ul>
            <li><strong>LSMW is for low volume</strong> and is built by functional consultants; high volume goes to BDC / BAPI</li>
            <li><strong>14 steps; last is Run Batch Input Session</strong> — always open each step in change mode</li>
            <li><strong>Sequence is everything:</strong> recording fields, source fields and the notepad file must follow the same order</li>
            <li><strong>Source field names: no spaces or special characters; lengths must be correct</strong> (verify in SE11)</li>
            <li><strong>Link every recording field to its own source field</strong> — a wrong mapping gives errors such as an invalid payment term</li>
            <li><strong>Restart from Read Data for the same file, from Specify Files for a new file</strong>; delete wrong sessions before re-running</li>
          </ul>
        </div>
      </div>
      <p className="footer-note">
        LSMW Notes — Legacy System Migration Workbench 🎓
      </p>
    </div>
  );
};

export default Extraclass3;
