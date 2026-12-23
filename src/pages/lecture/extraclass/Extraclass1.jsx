const Extraclass1 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-purple">
        <h1>📦 Batch Management — Concept, Configuration &amp; Process</h1>
        <p>
          SAP SD | What batch management is and why batches are used, the
          batch determination configuration (condition table, access
          sequence, strategy type, search procedure and its allocation,
          automatic determination at item category, selection class, sort
          rule, shelf life), material master setup, condition records (VCH1),
          stock posting with batch (MB1C, MMBE) and the end-to-end process —
          order, delivery with batch split, PGI and invoice
        </p>
      </div>
      <div className="container">

        <div className="card purple">
          <h2><span className="badge">1</span> What Is Batch Management and Why Use It</h2>
          <div className="callout purple">
            💡 <strong>Batch management is the process of determining the batch
              number into the delivery document.</strong>
          </div>
          <div className="callout gold">
            📖 <strong>Batch number:</strong> a <strong>unique number the
              system generates for a single lot of manufacture</strong> (one lot =
            one batch).
          </div>
          <h3>Purpose of the Batch Number</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>It helps to <strong>track defective goods</strong></td></tr>
              <tr><td>2</td><td>It helps to <strong>track expired goods</strong></td></tr>
              <tr><td>3</td><td>It helps to <strong>track the person responsible</strong></td></tr>
            </tbody>
          </table>
        </div>


        <div className="card teal">
          <h2><span className="badge">2</span> Configuration Overview — Batch Determination Steps</h2>
          <div className="callout teal">
            💡 Path for every step below:
            <span className="tcode">SPRO</span> → <strong>Logistics General</strong> →
            <strong>Batch Management</strong> → <strong>Batch Determination and
              Batch Check</strong> (and, for shelf life, the Shelf Life Expiration
            Date node in the same path).
          </div>
          <div className="flow">
            <div className="flow-step">Condition table (509)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">Access sequence (KBAT)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">Strategy type (KBAT)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">Search procedure (KBATCH)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">Allocate + check batch; automatic at item category</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Step</th>
                <th>Standard object</th>
                <th>Our own object</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Condition table — plant and material</td><td>—</td><td>Table <code>509</code></td></tr>
              <tr><td>2</td><td>Access sequence</td><td><code>SD01</code>, <code>SD02</code></td><td><code>KBAT</code></td></tr>
              <tr><td>3</td><td>Strategy type (condition type)</td><td><code>SD01</code>, <code>SD02</code></td><td><code>KBAT</code></td></tr>
              <tr><td>4</td><td>Search procedure</td><td><code>SD0001</code></td><td><code>KBATCH</code></td></tr>
              <tr><td>5</td><td>Allocate search procedure and activate check</td><td>—</td><td>Sales area + sales document type → <code>KBATCH</code>, check batch</td></tr>
              <tr><td>6</td><td>Automatic batch determination for delivery item category</td><td>—</td><td>Item category <code>K10</code></td></tr>
              <tr><td>7</td><td>Selection class</td><td>Class type <code>023</code></td><td>Class "K class", character <code>LOBM_VFDAT</code></td></tr>
              <tr><td>8</td><td>Sort rule (FIFO)</td><td>—</td><td>Sort sequence "K FIFO"</td></tr>
              <tr><td>9</td><td>Shelf life expiration date check</td><td>—</td><td>Plant and movement types <code>101</code>, <code>561</code></td></tr>
            </tbody>
          </table>
        </div>


        <div className="card orange">
          <h2><span className="badge">3</span> Step 1 — Condition Table for Batch Determination</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">SPRO</span> → Logistics General → Batch Management → Batch Determination and Batch Check → <strong>Condition Tables</strong> → <strong>Define Sales and Distribution Condition Tables</strong>.</div>
            <div className="step">Double-click <strong>Create Condition Table for Batch Determination</strong>.</div>
            <div className="step">Create the condition table with the <strong>combination of plant and material</strong>: select <strong>Plant</strong> and <strong>Material</strong> (double-click each) → <strong>Generate</strong> → Enter → "Do you want to generate the condition table?" → <strong>Yes</strong>.</div>
            <div className="step">Mention the package and save. The system shows <strong>table number <code>509</code></strong> — <strong>remember 509</strong>; it is needed in the access sequence.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio gives the table name as "H 509".
            Condition tables in SAP are named <code>A</code> + number, so the
            table is most likely <code>A509</code>; the number <code>509</code>
            is what the instructor stressed.
          </p>
        </div>


        <div className="card indigo">
          <h2><span className="badge">4</span> Step 2 — Access Sequence (KBAT)</h2>
          <div className="callout indigo">
            💡 Standard access sequences for batch: <strong><code>SD01</code>,
              <code>SD02</code></strong>. We define our own.
          </div>
          <div className="stepper">
            <div className="step"><strong>Define Sales and Distribution Access Sequence</strong> → message "the table is cross-client" → Continue → <strong>New Entries</strong>.</div>
            <div className="step">Access sequence <code>KBAT</code>, description "batch access sequence" (any name can be used).</div>
            <div className="step">Select it → double-click <strong>Accesses</strong> → New Entries → <strong>sequence <code>10</code>, table <code>509</code></strong> → Enter.</div>
            <div className="step">Select the table → double-click <strong>Fields</strong> → a warning appears → press Enter → Save.</div>
          </div>
        </div>


        <div className="card pink">
          <h2><span className="badge">5</span> Step 3 — Strategy Type (Batch Condition Type KBAT)</h2>
          <div className="callout pink">
            💡 Standard condition types for batch: <strong><code>SD01</code>,
              <code>SD02</code></strong>.
          </div>
          <div className="stepper">
            <div className="step"><strong>Strategy Types</strong> → <strong>Define Sales and Distribution Strategy Types</strong> → New Entries.</div>
            <div className="step">Strategy type <code>KBAT</code>, description "batch condition type" → <strong>assign access sequence <code>KBAT</code></strong> → Save.</div>
            <div className="step">Just <strong>one condition type</strong> with the access sequence assigned is enough.</div>
          </div>
        </div>


        <div className="card brown">
          <h2><span className="badge">6</span> Step 4 — Batch Search Procedure (KBATCH)</h2>
          <div className="callout brown">
            💡 The <strong>standard search procedure is <code>SD0001</code></strong>.
            We define our own.
          </div>
          <div className="stepper">
            <div className="step"><strong>Batch Search Procedure Determination</strong> → <strong>Define Sales and Distribution Search Procedure</strong> → New Entries.</div>
            <div className="step">Procedure <code>KBATCH</code>, description "batch procedure" (any name).</div>
            <div className="step">Select the procedure → double-click <strong>Control Data</strong> → New Entries → <strong>step <code>10</code>, condition type <code>KBAT</code></strong> → Enter → Save.</div>
          </div>
        </div>


        <div className="card cyan">
          <h2><span className="badge">7</span> Step 5 — Allocate Search Procedure and Activate Check</h2>
          <div className="stepper">
            <div className="step">Go to <strong>Batch Search Procedure Allocation and Check Activation</strong> → <strong>Allocate SD Search Procedure / Activate Check</strong> → New Entries.</div>
            <div className="step">Enter your <strong>sales area</strong> and the <strong>sales document type</strong>, assign the <strong>search procedure <code>KBATCH</code></strong>.</div>
            <div className="step"><strong>Check the "Check batch" box</strong> (must be checked) → Enter → Save.</div>
          </div>
        </div>


        <div className="card red">
          <h2><span className="badge">8</span> Step 6 — Activate Automatic Batch Determination in SD</h2>
          <div className="stepper">
            <div className="step">Go to <strong>Activate Automatic Batch Determination in SD</strong> → double-click <strong>Activate Automatic Batch Determination for Delivery Item Category</strong>.</div>
            <div className="step">Select your <strong>delivery item category</strong> (ours is <code>K10</code>) → check <strong>Automatic batch determination</strong> → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ Use <strong>whichever delivery item category you defined</strong>
            for the material's delivery — the instructor's was <code>K10</code>.
          </div>
        </div>


        <div className="card green">
          <h2><span className="badge">9</span> Step 7 — Define Selection Class (Class Type 023)</h2>
          <div className="stepper">
            <div className="step"><strong>Define Selection Classes</strong> → double-click <strong>Create Selection Classes</strong>.</div>
            <div className="step">Class name <strong>"K class"</strong> (any name), <strong>class type <code>023</code></strong> (the standard class type for batch) → <strong>Create</strong>.</div>
            <div className="step">Description "batch class" → go to <strong>Characters</strong> → character name <strong><code>LOBM_VFDAT</code></strong> (the <strong>expiry date</strong>) → Enter → Save.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Meaning:</strong> the batch is determined <strong>based on
              the expiry date</strong>.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the instructor first reads out
            "<code>LOBM_LFDAT</code> or expiry date", checks, and settles on
            <code>LOBM_VFDAT</code> — the notes use <code>LOBM_VFDAT</code>,
            the shelf life expiration date.
          </p>
        </div>


        <div className="card gold">
          <h2><span className="badge">10</span> Step 8 — Sort Rule for FIFO</h2>
          <div className="callout gold">
            📖 The sort rule helps to determine the batch by the <strong>FIFO
              method — First In, First Out</strong>: the first batch goes first.
          </div>
          <div className="stepper">
            <div className="step"><strong>Define Sort Rules</strong> → double-click <strong>Create Sort Sequence</strong> → sort sequence name <strong>"K FIFO"</strong> (the screen asks for a name), description "FIFO method" → Enter.</div>
            <div className="step">Go to <strong>Characteristics</strong> → character <code>LOBM_VFDAT</code> → <strong>Ascending</strong> checked (checked by default — cross-check) → Save.</div>
          </div>
        </div>


        <div className="card teal">
          <h2><span className="badge">11</span> Step 9 — Shelf Life Expiration Date</h2>
          <div className="stepper">
            <div className="step">In the same path, below Batch Determination and Batch Check, go to <strong>Shelf Life Expiration Date → Set Expiration Date Check</strong>.</div>
            <div className="step"><strong>Plant:</strong> select your plant → check <strong>BBD / production date</strong> (BBD = <strong>best before date</strong> / production date) — do it <strong>for both plants</strong> → Save.</div>
            <div className="step"><strong>Movement type:</strong> go to movement types <code>101</code> and <code>561</code> → set <strong>Check shelf life expiry date = <code>1</code></strong> for <strong>both</strong> → Save.</div>
          </div>
        </div>


        <div className="card purple">
          <h2><span className="badge">12</span> Step 10 — Create the Material Master with Batch Management (MM01)</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> → create the material (industry sector pharmaceuticals; the material code is read out as "30050BOT" / "KVA51525…BOT" in the audio) → in the view selection <strong>also select Classification</strong> → Continue → plant, storage location, sales organization, distribution channel → Continue.</div>
            <div className="step">Base unit <code>BT</code>; <strong>check "Batch management"</strong>.</div>
            <div className="step"><strong>Classification</strong> tab → View → mention the class <strong>"K class"</strong> → Enter → next screen.</div>
            <div className="step">Sales: delivering plant <code>K100</code>, tax classification, sales organization 2: <strong>account assignment group <code>03</code></strong>, <strong>availability check <code>02</code></strong>, <strong>batch management</strong> checked, transportation group <code>0001</code>, loading group <code>0001</code>.</div>
            <div className="step">MRP: lot size <code>EX</code> (rest normal).</div>
            <div className="step"><strong>Plant data / storage 1:</strong> <strong>total shelf life <code>60</code> days</strong>, <strong>minimum remaining shelf life <code>10</code> days</strong>.</div>
            <div className="step">Accounting 1: valuation class → Save.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the material code is garbled in the audio
            (spoken first as "30050BOT" and later as "KVA51525…BOT"); it is not
            written out here. Use your own material code.
          </p>
        </div>


        <div className="card orange">
          <h2><span className="badge">13</span> Step 11 — Maintain Condition Records for Batch Determination (VCH1)</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">VCH1</span> → strategy type <code>KBAT</code> → Enter.</div>
            <div className="step">Plant <code>K100</code>, material → <strong>number of batch splits <code>5</code></strong>, <strong>selection type <code>O</code></strong> (as spoken).</div>
            <div className="step">Select the condition record → <strong>Selection Criteria</strong> → class <strong>"K class"</strong> → Enter → next screen.</div>
            <div className="step">Go to <strong>Sort</strong> → sort rule <strong>"K FIFO"</strong> → Save.</div>
          </div>
        </div>


        <div className="card indigo">
          <h2><span className="badge">🧪</span> Practice — Post Stock with Batch (MB1C, MMPV, MMBE)</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">MB1C</span> → movement type <code>561</code> (initial stock entry), plant <code>K100</code>, storage location <code>K103</code>.</div>
            <div className="step"><strong>Posting period error:</strong> "posting only possible in periods…" → run <span className="tcode">MMPV</span> for plant <code>K100</code> with today's date → Execute, then repeat the stock posting.</div>
            <div className="step">Movement <code>561</code> → material → quantity <code>200</code> → Enter. The caution "internal number allocation for batch materials handled in batches" → <strong>Yes</strong>.</div>
            <div className="step">Enter the <strong>date of production</strong> (today's date) → Enter → go back → Save. The system generates the <strong>batch number <code>578</code></strong>.</div>
            <div className="step"><span className="tcode">MMBE</span> → the stock shows <strong>batch <code>578</code>, quantity <code>200</code></strong> in plant <code>K100</code>, storage location <code>K103</code>.</div>
          </div>
        </div>


        <div className="card green">
          <h2><span className="badge">🧪</span> Practice — Order, Delivery with Batch Determination, PGI and Invoice</h2>
          <div className="stepper">
            <div className="step"><strong>Price condition record:</strong> <span className="tcode">VK11</span> → condition type <code>KR00</code>, material with plant <code>K100</code> → <strong>3,000 rupees</strong> → Save.</div>
            <div className="step"><strong>Create the sales order</strong> for quantity <code>120</code> → Save.</div>
            <div className="step"><strong>Create the delivery</strong> — shipping point <code>K102</code>, delivery type as spoken <code>DL01</code> → Enter. A message about <strong>batch determination</strong> appears — <strong>batch is determined in the delivery</strong>.</div>
            <div className="step">Go to <strong>Picking</strong> → click the <strong>batch split symbol (plus)</strong> — "batch split exists" — a <strong>second line</strong> appears.</div>
            <div className="step">In the <strong>second line</strong> enter the <strong>storage location</strong> and <strong>pick quantity <code>120</code></strong>; the batch number <code>578</code> is shown. <strong>The first line is a dummy line</strong> — leave it blank.</div>
            <div className="step"><strong>Post Goods Issue (PGI)</strong>.</div>
            <div className="step"><strong>Create the invoice</strong> → double-click the first line (as spoken) → Save.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> the batch (<code>578</code>) was
            determined into the delivery according to the expiry-date FIFO rule
            and the whole sales cycle was completed with the batch.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the T-codes for order, delivery, PGI and
            invoice are not spoken in the audio (only the activities); standard
            codes are listed in the T-code section for reference. The delivery
            type "DL01" and the invoice step "double-click on first line and
            save" are recorded as heard.
          </p>
        </div>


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
              <tr><td>What is batch management?</td><td>The process of determining the batch number into the delivery document</td></tr>
              <tr><td>What is a batch?</td><td>A unique number generated by the system for a single lot of manufacture</td></tr>
              <tr><td>What is the purpose of a batch number?</td><td>To track defective goods, track expired goods and track the person responsible</td></tr>
              <tr><td>What is the configuration path for batch management?</td><td>SPRO → Logistics General → Batch Management → Batch Determination and Batch Check</td></tr>
              <tr><td>What are the configuration steps for batch determination?</td><td>Condition table (plant + material) → access sequence → strategy type → search procedure (control data) → allocate search procedure and activate check → activate automatic batch determination for the delivery item category → selection class → sort rule → shelf life expiration date</td></tr>
              <tr><td>Standard access sequence, condition (strategy) type and search procedure for batch?</td><td>Access sequence SD01 / SD02; strategy type SD01 / SD02; search procedure SD0001</td></tr>
              <tr><td>Which combination is used for the batch condition table?</td><td>Plant and material (table 509 in the demo)</td></tr>
              <tr><td>Where is the search procedure assigned and what must be checked?</td><td>Allocate SD Search Procedure / Activate Check — by sales area and sales document type; the "Check batch" box must be checked</td></tr>
              <tr><td>Where do you activate automatic batch determination?</td><td>Activate Automatic Batch Determination for Delivery Item Category — check the box for your item category (K10 in the demo)</td></tr>
              <tr><td>What is the class type for batch and which character is used for expiry date?</td><td>Class type 023; character LOBM_VFDAT (expiry date)</td></tr>
              <tr><td>How do you get FIFO batch determination?</td><td>Create a sort sequence with LOBM_VFDAT in ascending order and assign it in the batch condition record (VCH1)</td></tr>
              <tr><td>What settings are needed for shelf life?</td><td>Set Expiration Date Check: BBD / production date for the plant, "check shelf life expiry date = 1" for movement types 101 and 561; total shelf life and minimum remaining shelf life in the material master</td></tr>
              <tr><td>What do you maintain in the material master for batch management?</td><td>Batch management checkbox, classification (class), total shelf life (60 days) and minimum remaining shelf life (10 days) in plant data / storage 1</td></tr>
              <tr><td>Which T-code maintains condition records for batch determination and what fields?</td><td>VCH1 — strategy type KBAT, plant, material, number of batch splits, selection type, selection criteria (class) and sort rule</td></tr>
              <tr><td>How do you post initial stock with a batch?</td><td>MB1C with movement type 561; if the period is closed run MMPV; give the production date; the system generates the batch number; check in MMBE</td></tr>
              <tr><td>At which document is the batch determined and how is it handled?</td><td>In the delivery — a batch split (plus symbol) creates a second line where storage location and pick quantity are entered; the first line is a dummy line left blank</td></tr>
            </tbody>
          </table>
        </div>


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
              <tr><td><span className="tcode">SPRO</span></td><td>All batch determination configuration (Logistics General → Batch Management)</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>Create the material with batch management, classification and shelf life data</td></tr>
              <tr><td><span className="tcode">VCH1</span></td><td>Maintain condition records for batch determination (strategy type <code>KBAT</code>)</td></tr>
              <tr><td><span className="tcode">MB1C</span></td><td>Post stock with movement type <code>561</code>; creates the batch number</td></tr>
              <tr><td><span className="tcode">MMPV</span></td><td>Open the posting period when stock posting is not possible</td></tr>
              <tr><td><span className="tcode">MMBE</span></td><td>Stock overview — shows the batch number and quantity</td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Price condition record (<code>KR00</code>, 3,000 rupees)</td></tr>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VL01N</span> / <span className="tcode">VF01</span></td><td>Create order / delivery (batch split and PGI) / invoice — standard codes, not spoken in the audio</td></tr>
            </tbody>
          </table>
        </div>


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
              <tr><td>Path</td><td>SPRO → Logistics General → Batch Management → Batch Determination and Batch Check</td></tr>
              <tr><td>Condition table</td><td>Plant + material; table number <code>509</code> (name as spoken "H 509", likely <code>A509</code>)</td></tr>
              <tr><td>Access sequence</td><td>Standard <code>SD01</code> / <code>SD02</code>; ours <code>KBAT</code> — sequence <code>10</code>, table <code>509</code></td></tr>
              <tr><td>Strategy type</td><td>Standard <code>SD01</code> / <code>SD02</code>; ours <code>KBAT</code> with access sequence <code>KBAT</code></td></tr>
              <tr><td>Search procedure</td><td>Standard <code>SD0001</code>; ours <code>KBATCH</code> — control data step <code>10</code>, condition type <code>KBAT</code></td></tr>
              <tr><td>Allocation</td><td>Sales area + sales document type → <code>KBATCH</code>; "Check batch" checked</td></tr>
              <tr><td>Automatic batch determination</td><td>Delivery item category <code>K10</code> checked</td></tr>
              <tr><td>Selection class</td><td>"K class", class type <code>023</code>, character <code>LOBM_VFDAT</code> (expiry date)</td></tr>
              <tr><td>Sort rule</td><td>"K FIFO" — <code>LOBM_VFDAT</code> ascending (first in, first out)</td></tr>
              <tr><td>Shelf life</td><td>Plant: BBD / production date; movement types <code>101</code> and <code>561</code>: check shelf life expiry date <code>1</code></td></tr>
              <tr><td>Material master</td><td>Base unit <code>BT</code>; batch management checked; classification class "K class"; delivering plant <code>K100</code>; account assignment group <code>03</code>; availability check <code>02</code>; transportation / loading group <code>0001</code>; lot size <code>EX</code>; total shelf life <code>60</code> days; minimum remaining shelf life <code>10</code> days</td></tr>
              <tr><td>Condition record (VCH1)</td><td>Strategy type <code>KBAT</code>; plant <code>K100</code>; number of batch splits <code>5</code>; selection type <code>O</code>; class "K class"; sort rule "K FIFO"</td></tr>
              <tr><td>Stock</td><td>MB1C movement <code>561</code>, plant <code>K100</code>, storage location <code>K103</code>, quantity <code>200</code>; batch <code>578</code></td></tr>
              <tr><td>Process</td><td>Price <code>KR00</code> 3,000; order quantity <code>120</code>; delivery shipping point <code>K102</code>; batch split in picking (first line dummy); PGI; invoice</td></tr>
            </tbody>
          </table>
        </div>


        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            <strong>Batch management</strong> is the process of determining the
            batch number into the delivery document; a batch is a unique number
            the system generates for a single lot of manufacture, and it helps
            to track defective goods, expired goods and the person responsible.
            The configuration (SPRO → Logistics General → Batch Management →
            Batch Determination and Batch Check) starts with a
            <strong>condition table</strong> for plant and material (table
            <code>509</code>), an <strong>access sequence</strong>
            <code>KBAT</code> (standards <code>SD01</code> / <code>SD02</code>),
            a <strong>strategy type</strong> <code>KBAT</code> and a
            <strong>search procedure</strong> <code>KBATCH</code> (standard
            <code>SD0001</code>) with step 10 pointing to <code>KBAT</code>.
            The procedure is <strong>allocated</strong> to the sales area and
            sales document type with "Check batch", and
            <strong>automatic batch determination</strong> is switched on for
            the delivery item category (<code>K10</code>). A
            <strong>selection class</strong> (class type <code>023</code>,
            character <code>LOBM_VFDAT</code> — expiry date) and a
            <strong>sort rule</strong> sorted ascending on the same character
            give a <strong>FIFO</strong> determination, and the
            <strong>shelf life</strong> check is set for the plant and for
            movement types <code>101</code> and <code>561</code>. The material
            master carries batch management, the class and shelf life values
            (total 60 days, minimum remaining 10 days); the batch condition
            record is maintained with <span className="tcode">VCH1</span> (strategy
            type <code>KBAT</code>, 5 batch splits, class, sort rule). In the
            practice, stock of 200 was posted with movement type <code>561</code>
            (<span className="tcode">MB1C</span>; <span className="tcode">MMPV</span>
            for the period), creating batch <code>578</code> (seen in
            <span className="tcode">MMBE</span>); an order for 120 was created, the
            delivery determined the batch, the batch split line (second line)
            was used for storage location and pick quantity with the first line
            as a dummy, followed by PGI and the invoice.
          </p>
        </div>


        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways</h2>
          <ul>
            <li><strong>Batch is determined in the delivery</strong>, not in the order</li>
            <li><strong>Three things must align:</strong> the search procedure allocated to sales area + document type with "Check batch", automatic determination at the delivery item category, and batch management in the material master</li>
            <li><strong>Remember the standards:</strong> SD01 / SD02 for access sequence and strategy type, SD0001 for search procedure, class type 023</li>
            <li><strong>FIFO = LOBM_VFDAT ascending</strong> in the sort rule, assigned in VCH1 together with the class</li>
            <li><strong>In the delivery the first line is a dummy</strong> — pick on the second (batch split) line</li>
          </ul>
        </div>
      </div>
      <p className="footer-note">
        Batch Management Notes — Concept, Configuration &amp; Process 🎓
      </p>
    </div>
  );
};

export default Extraclass1;
