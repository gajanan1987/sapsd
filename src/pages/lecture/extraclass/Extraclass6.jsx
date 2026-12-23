const Extraclass6 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-teal">
        <h1>📝 Text Determination — Customer Master, Sales Documents, Delivery, Billing &amp; Item Text</h1>
        <p>
          SAP SD | What text determination is, text IDs, text procedures, access
          sequences and text objects (KNVV, VBBK, MVKE), customer master texts
          (VOTXN, XD02), copying texts into the sales order, delivery and
          invoice, copying the material master sales text into the order item,
          and giving the text information to the ABAPer through the function
          module READ_TEXT (SE37) with the text name for every document
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 1: Concept --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> What Is Text Determination</h2>
          <div className="callout teal">
            💡 <strong>Text determination is the process of determining text
              information in the customer master and in sales documents.</strong>
          </div>
          <div className="callout gold">
            📖 <strong>Purpose:</strong> we maintain the text information once in
            the <strong>customer master</strong>; from there it is
            <strong>copied into the order, the delivery and the invoice</strong>,
            and finally the text can be <strong>printed in the output</strong>.
          </div>
          <h3>Scope of This Lecture</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Topic</th>
                <th>Text procedure</th>
                <th>Text object used</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Text determination for the <strong>customer master</strong></td><td><code>K1</code></td><td><code>KNVV</code> (Customer Text Sales)</td></tr>
              <tr><td>2</td><td>Text determination for the <strong>sales document header</strong> (order)</td><td><code>K2</code></td><td>Copy from customer master: <code>KNVV</code></td></tr>
              <tr><td>3</td><td>Text determination for the <strong>delivery header</strong></td><td><code>K3</code></td><td>Copy from sales order: <code>VBBK</code></td></tr>
              <tr><td>4</td><td>Text determination for the <strong>billing header</strong> (invoice)</td><td><code>K4</code></td><td>Copy from sales order: <code>VBBK</code></td></tr>
              <tr><td>5</td><td>Copy the <strong>material master sales text</strong> into the sales document <strong>item</strong></td><td><code>K1</code> (item level)</td><td><code>MVKE</code> (Sales Text), standard text ID <code>0001</code></td></tr>
              <tr><td>6</td><td>Giving the text information to the ABAPer — <strong>READ_TEXT</strong></td><td>—</td><td>Text ID, language, text name, text object</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 2: Building blocks --> */}
        <div className="card indigo">
          <h2><span className="badge">2</span> The Building Blocks of Text Determination</h2>
          <p>
            All the configuration is done in one place: T-code
            <span className="tcode">VOTXN</span>, or
            <span className="tcode">SPRO</span> → Sales and Distribution → Basic
            Functions → Text Control → <strong>Define Text Types</strong>. In the
            initial screen you first select <strong>what the text is for</strong>
            (customer master, sales document header, sales document item,
            delivery header, billing header …).
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Building block</th>
                <th>Meaning</th>
                <th>Example in this lecture</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Text ID (text type)</strong></td><td>One kind of text information — the code you define under <strong>Text Types</strong></td><td><code>K001</code> packing instructions; <code>KPAC</code> packing instructions in sales documents</td></tr>
              <tr><td><strong>Text procedure</strong></td><td>A group of text IDs with a <strong>sequence</strong>; this is what is assigned to the master record or document type</td><td><code>K1</code>, <code>K2</code>, <code>K3</code>, <code>K4</code></td></tr>
              <tr><td><strong>Access sequence</strong></td><td>Tells the system <strong>from where to copy</strong> the text — from the customer master or from a preceding document; one access sequence per text ID</td><td><code>60</code> to <code>66</code> (numeric)</td></tr>
              <tr><td><strong>Text object</strong></td><td>The kind of record the text is stored against — chosen with F4 in the access sequence</td><td><code>KNVV</code>, <code>VBBK</code>, <code>MVKE</code></td></tr>
              <tr><td><strong>Partner function</strong></td><td>Whose customer master text is read — entered after the text ID in the access sequence</td><td><code>SP</code> (sold-to party)</td></tr>
              <tr><td><strong>Text procedure assignment</strong></td><td>Switches the procedure on — to the account group, document type, delivery type, billing type or item category</td><td>Account group → <code>K1</code>; order type → <code>K2</code>; delivery type <code>LF</code> → <code>K3</code>; billing type → <code>K4</code></td></tr>
            </tbody>
          </table>
          <div className="flow">
            <div className="flow-step">1. Define text IDs</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">2. Text procedure</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">3. Text IDs in the procedure (sequence)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">4. Access sequence + text IDs for it</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">5. Assign access sequence in the procedure</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">6. Text procedure assignment</div>
          </div>
          <div className="callout indigo">
            💡 <strong>Customer master is the source, so it needs no access
              sequence</strong> (steps 4 and 5 are not done). Every <strong>sales
                document</strong> needs the access sequence, because that is where
            we say "copy this text from the customer master / from the order".
          </div>
        </div>

        {/* <!-- Section 3: Customer master --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> Text Determination for the Customer Master</h2>
          <div className="callout orange">
            💡 Path: <span className="tcode">VOTXN</span> (or
            <span className="tcode">SPRO</span> → Sales and Distribution → Basic
            Functions → Text Control → Define Text Types). Select
            <strong>Customer Sales and Distribution</strong>.
          </div>
          <h3>Step 1 — Define the Text IDs</h3>
          <div className="stepper">
            <div className="step">Select <strong>Customer Sales and Distribution</strong> and click <strong>Text Types</strong> → message "the table is cross-client" → <strong>Continue</strong>.</div>
            <div className="step">Go to <strong>New Entries</strong> and define the text IDs, then Save (you get a warning — press Enter and save again).</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Text ID</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>K001</code></td><td>Packing instructions</td></tr>
              <tr><td><code>K002</code></td><td>Payment instructions</td></tr>
              <tr><td><code>K003</code></td><td>Terms and conditions</td></tr>
            </tbody>
          </table>
          <h3>Step 2 — Text Procedure and Text IDs in the Procedure</h3>
          <div className="stepper">
            <div className="step">Go back → select <strong>Customer Sales and Distribution</strong> → click <strong>Change</strong> → <strong>New Entries</strong>.</div>
            <div className="step">Mention a <strong>text procedure</strong> — <code>K1</code> (any code can be used) — with the description "text determination for customer" → Enter (warning) → Enter again.</div>
            <div className="step">Select the procedure → double-click <strong>Text IDs in Text Procedure</strong> → New Entries: <strong>sequence <code>10</code> – <code>K001</code>, <code>20</code> – <code>K002</code>, <code>30</code> – <code>K003</code></strong> → Save.</div>
          </div>
          <h3>Step 3 — Text Procedure Assignment</h3>
          <div className="stepper">
            <div className="step">Double-click <strong>Text Procedure Assignment</strong> → go to your <strong>account group</strong> and mention the text procedure <code>K1</code> → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ In the customer master the procedure is assigned to the
            <strong>customer account group</strong> — not to a document type.
          </div>
          <h3>Step 4 — Maintain the Text in the Customer Master (XD02)</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">XD02</span> → customer (demo <code>100341</code>), company code and sales area → Enter.</div>
            <div className="step">Go to <strong>Sales Area Data</strong> → <strong>Extras → Texts</strong>. The three text IDs appear — whatever is configured in the procedure is shown here.</div>
            <div className="step">Maintain each text with selection <strong>*</strong> and language <strong>EN</strong>: packing instructions (some instruction), payment instructions (demo "30% immediate, 70% in 30 days"), terms and conditions (demo "Incoterms CIF, payment terms K020") → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Important:</strong> if you now create an order for this
            customer, the text will <strong>not</strong> appear — that needs its
            own configuration for the sales document (next section).
          </div>
        </div>

        {/* <!-- Section 4: Sales document --> */}
        <div className="card purple">
          <h2><span className="badge">4</span> Text Determination for Sales Documents (Order Header)</h2>
          <div className="callout purple">
            💡 Same T-code <span className="tcode">VOTXN</span> → select
            <strong>Sales Document Header</strong>. The text types defined here
            are common for <strong>inquiry, quotation, order, delivery and
              invoice</strong> — they can be reused in all of them.
          </div>
          <h3>Step 1 — Text IDs for the Sales Document</h3>
          <div className="stepper">
            <div className="step">Select <strong>Sales Document Header</strong> → <strong>Text Types</strong> → Continue → New Entries.</div>
            <div className="step">Define the three text IDs and save:</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Information</th>
                <th>Customer master text ID</th>
                <th>Sales document text ID</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Packing instructions</td><td><code>K001</code></td><td><code>KPAC</code></td></tr>
              <tr><td>Payment instructions</td><td><code>K002</code></td><td><code>KPAY</code></td></tr>
              <tr><td>Terms and conditions</td><td><code>K003</code></td><td><code>KTER</code></td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>Why two sets of IDs?</strong> The instructor defined
            different IDs only to <strong>differentiate</strong> customer master
            from sales documents. You may define the same ID (e.g. <code>K001</code>)
            again — but even if it is the same, it must be <strong>defined once
              again</strong> for the sales document header.
          </div>
          <h3>Step 2 — Text Procedure and Text IDs in It</h3>
          <div className="stepper">
            <div className="step">Select <strong>Sales Document Header</strong> → <strong>Change</strong> → New Entries → text procedure <code>K2</code> (<code>K1</code> was for the customer master, <code>K2</code> is for the sales document) → Enter.</div>
            <div className="step">Select the procedure → double-click <strong>Text IDs in Text Procedure</strong> → New Entries: <strong><code>10</code> – <code>KPAC</code>, <code>20</code> – <code>KPAY</code>, <code>30</code> – <code>KTER</code></strong> → Save.</div>
          </div>
          <h3>Step 3 — Access Sequences (One per Text ID)</h3>
          <div className="stepper">
            <div className="step">Double-click <strong>Access Sequence</strong>. Check the last number used (it was <code>54</code>), so the instructor uses numbers from <strong><code>60</code></strong>. The access sequence number is <strong>numeric</strong>.</div>
            <div className="step">New Entries → <code>60</code> "Packing in sales document" → select it → double-click <strong>Access Sequence for Text IDs</strong> → New Entries.</div>
            <div className="step"><strong>Sequence <code>10</code>:</strong> this says <em>from where to copy</em> — here from the <strong>customer master</strong>. Press <strong>F4</strong> in the text object field — the customer master sales text object is <strong><code>KNVV</code> (Customer Text Sales)</strong>. Mention text ID <strong><code>K001</code></strong> (the customer master packing ID) → Enter (warning) → Save.</div>
            <div className="step">Scroll right and, after the text ID, mention the <strong>partner function <code>SP</code></strong> (sold-to party) → Enter → Save.</div>
            <div className="step">Repeat for the other two — <strong>every text ID needs its own access sequence</strong>.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Access sequence</th>
                <th>Description</th>
                <th>Sequence</th>
                <th>Text object</th>
                <th>Text ID (source)</th>
                <th>Partner function</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>60</code></td><td>Packing in sales document</td><td><code>10</code></td><td><code>KNVV</code></td><td><code>K001</code></td><td><code>SP</code></td></tr>
              <tr><td><code>61</code></td><td>Payment instructions</td><td><code>10</code></td><td><code>KNVV</code></td><td><code>K002</code></td><td><code>SP</code></td></tr>
              <tr><td><code>62</code></td><td>Terms and conditions</td><td><code>10</code></td><td><code>KNVV</code></td><td><code>K003</code></td><td><code>SP</code></td></tr>
            </tbody>
          </table>
          <h3>Step 4 — Assign the Access Sequences in the Procedure</h3>
          <div className="stepper">
            <div className="step">Go back to <strong>Text IDs in Text Procedure</strong> → select <code>K2</code> → Continue.</div>
            <div className="step">Against each text ID mention its access sequence: <strong><code>KPAC</code> → <code>60</code>, <code>KPAY</code> → <code>61</code>, <code>KTER</code> → <code>62</code></strong> → Save.</div>
          </div>
          <h3>Step 5 — Text Procedure Assignment</h3>
          <div className="stepper">
            <div className="step">Double-click <strong>Text Procedure Assignment</strong> → go to your <strong>sales document type</strong> (as heard <code>S2</code> in the demo) → mention the text procedure <code>K2</code>.</div>
            <div className="step">Check <strong>"Text in overview screen"</strong> → Save.</div>
          </div>
          <h3>Result in the Order</h3>
          <div className="stepper">
            <div className="step">Create the order (<span className="tcode">VA01</span>). Because <strong>"Text in overview screen"</strong> is checked, scroll down in the main screen — the packing instructions, payment instructions and terms and conditions are shown there.</div>
            <div className="step">Also visible at <strong>Header Data → Texts</strong> — double-click a text (payment, packing) to read it.</div>
            <div className="step">Save the order. A new order created again shows the text the same way.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> the text maintained once in the customer
            master now flows into every order of that customer — in the overview
            screen and in the header texts.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the document type is spoken as "S2" and the
            client/plant/shipping point values in the demo are for a new server
            (S100 …); use your own order type and values. "Text in overview
            screen" is a checkbox that only controls whether the text also shows
            on the main (overview) screen.
          </p>
        </div>

        {/* <!-- Section 5: Delivery --> */}
        <div className="card pink">
          <h2><span className="badge">5</span> Text Determination for the Delivery</h2>
          <div className="callout pink">
            💡 <strong>Requirement:</strong> in the delivery only the
            <strong>packing instructions</strong> are wanted — not the payment
            information and not the terms and conditions.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">VOTXN</span> → select <strong>Delivery Header</strong> → <strong>Change</strong> → New Entries → text procedure <code>K3</code> "Delivery text" → Save.</div>
            <div className="step">Select it → double-click <strong>Text IDs in Text Procedure</strong> → New Entries: <strong>sequence <code>10</code>, text ID <code>KPAC</code></strong> (the same text types defined for sales documents can be used) → Enter → Save.</div>
            <div className="step">Double-click <strong>Access Sequence</strong> → New Entries <strong><code>63</code></strong> → select it → <strong>Access Sequence for Text IDs</strong> → New Entries: sequence <code>10</code>, text object <strong><code>VBBK</code> (Sales Header Text)</strong>, text ID <code>KPAC</code> → Save.</div>
            <div className="step">Back in <strong>Text IDs in Text Procedure</strong> → select <code>K3</code> → Continue → mention the access sequence <strong><code>63</code></strong> against <code>KPAC</code> → Enter → Save.</div>
            <div className="step"><strong>Text Procedure Assignment</strong> → go to your <strong>delivery type</strong> (<code>LF</code>) — <em>not the item category</em> — and mention the procedure <code>K3</code> → Save.</div>
          </div>
          <div className="callout pink">
            💡 <strong>Why <code>VBBK</code>:</strong> in the delivery the text is
            copied <strong>from the sales order</strong>, so the text object is
            the sales document header text (<code>VBBK</code>), not the customer
            master object <code>KNVV</code>.
          </div>
          <h3>Result in the Delivery</h3>
          <div className="stepper">
            <div className="step">Create the delivery with <span className="tcode">VL01N</span> (shipping point of the demo, plant <code>S100</code>) → Enter.</div>
            <div className="step"><strong>Header → Texts</strong> — the packing instructions are there, copied from the sales order.</div>
            <div className="step">Post goods issue. If it says "posting only possible in periods …", open the period with <span className="tcode">MMPV</span> and post again.</div>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the instructor first says "item category"
            and corrects himself to <strong>delivery type</strong> — the
            delivery text procedure is assigned to the delivery type. The year
            "2015" heard with MMPV is the demo's posting period.
          </p>
        </div>

        {/* <!-- Section 6: Billing --> */}
        <div className="card brown">
          <h2><span className="badge">6</span> Text Determination for the Invoice (Billing Header)</h2>
          <div className="callout brown">
            💡 <strong>Requirement:</strong> the invoice needs a <strong>different
              text</strong> — the <strong>payment instructions</strong> and the
            <strong>terms and conditions</strong>, but not the packing
            instructions. So it is configured separately.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">VOTXN</span> → scroll down and select <strong>Billing Header</strong> → <strong>Change</strong> → New Entries → text procedure <code>K4</code> → Enter.</div>
            <div className="step">Select it → <strong>Text IDs in Text Procedure</strong> → New Entries: <strong><code>10</code> – <code>KPAY</code>, <code>20</code> – <code>KTER</code></strong> → Save.</div>
            <div className="step"><strong>Access Sequence:</strong> <code>60</code> to <code>63</code> are used, so take <strong><code>64</code> "Billing payment text"</strong> → Access Sequence for Text IDs → sequence <code>10</code>, text object <strong><code>VBBK</code></strong> (the invoice copies from the order header), text ID <code>KPAY</code> → Save.</div>
            <div className="step">Go back → <strong><code>65</code> "Terms in billing"</strong> → sequence <code>10</code>, object <code>VBBK</code>, text ID <code>KTER</code> → Save.</div>
            <div className="step"><strong>Text IDs in Text Procedure</strong> → select <code>K4</code> → access sequence <strong><code>64</code> for payment, <code>65</code> for terms and conditions</strong> → Save.</div>
            <div className="step"><strong>Text Procedure Assignment</strong> → your <strong>billing type</strong> → mention the text procedure <code>K4</code> <strong>in the header</strong> → Save.</div>
          </div>
          <h3>Result in the Invoice</h3>
          <div className="stepper">
            <div className="step">Create the invoice with <span className="tcode">VF01</span> → <strong>Header → Texts</strong>: the payment instructions and the terms and conditions are copied from the order → Save.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Result:</strong> order — three texts; delivery — packing
            only; invoice — payment and terms only. One master text, different
            texts per document.
          </div>
        </div>

        {/* <!-- Section 7: Summary table of all procedures --> */}
        <div className="card cyan">
          <h2><span className="badge">7</span> All Procedures and Access Sequences at a Glance</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Area (VOTXN selection)</th>
                <th>Procedure</th>
                <th>Text IDs (sequence)</th>
                <th>Access sequence</th>
                <th>Copied from (text object)</th>
                <th>Assigned to</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Customer Sales and Distribution</td><td><code>K1</code></td><td><code>K001</code> (10), <code>K002</code> (20), <code>K003</code> (30)</td><td>— (source)</td><td>—</td><td>Account group</td></tr>
              <tr><td>Sales Document Header</td><td><code>K2</code></td><td><code>KPAC</code> (10), <code>KPAY</code> (20), <code>KTER</code> (30)</td><td><code>60</code>, <code>61</code>, <code>62</code></td><td>Customer master <code>KNVV</code> (<code>K001</code> / <code>K002</code> / <code>K003</code>, partner function <code>SP</code>)</td><td>Sales document type, "Text in overview screen"</td></tr>
              <tr><td>Delivery Header</td><td><code>K3</code></td><td><code>KPAC</code> (10)</td><td><code>63</code></td><td>Sales order <code>VBBK</code></td><td>Delivery type <code>LF</code></td></tr>
              <tr><td>Billing Header</td><td><code>K4</code></td><td><code>KPAY</code> (10), <code>KTER</code> (20)</td><td><code>64</code>, <code>65</code></td><td>Sales order <code>VBBK</code></td><td>Billing type (header)</td></tr>
              <tr><td>Sales Document Item</td><td><code>K1</code> (item)</td><td><code>0001</code> (10)</td><td><code>66</code></td><td>Material master <code>MVKE</code> (<code>0001</code>)</td><td>Item category (<code>TAN</code>)</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 8: READ_TEXT --> */}
        <div className="card green">
          <h2><span className="badge">8</span> Giving the Text to the ABAPer — READ_TEXT (SE37)</h2>
          <div className="callout green">
            💡 To <strong>print the text in the output</strong>, the functional
            consultant gives the text information to the <strong>ABAPer</strong>.
            The function module is <strong><code>READ_TEXT</code></strong> —
            T-code <span className="tcode">SE37</span> → <code>READ_TEXT</code> →
            click the <strong>Execute</strong> symbol. This is the ABAPer's work;
            we only give the inputs.
          </div>
          <h3>The Inputs We Give</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Input</th>
                <th>What to give</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>ID</strong></td><td>The text ID — e.g. <code>K002</code> (customer master payment instructions) or <code>KPAY</code> (order payment instructions)</td></tr>
              <tr><td><strong>Language</strong></td><td><code>EN</code></td></tr>
              <tr><td><strong>Name</strong></td><td>The <strong>text name</strong> — the key of the document / record (see the table below). <strong>Name is important.</strong></td></tr>
              <tr><td><strong>Object</strong></td><td><code>KNVV</code> for customer master; <code>VBBK</code> for sales order, delivery or invoice</td></tr>
            </tbody>
          </table>
          <h3>Demo Runs in SE37</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Text wanted</th>
                <th>ID</th>
                <th>Name</th>
                <th>Object</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Customer master payment instructions</td><td><code>K002</code></td><td><code>0000100341</code> (10-digit customer number)</td><td><code>KNVV</code></td><td>First run: 0 entries — the sales area was missing in the name. See the next demo.</td></tr>
              <tr><td>Sales order payment instructions</td><td><code>KPAY</code></td><td>Order number <code>300012</code> with leading zeros to make 10 digits</td><td><code>VBBK</code></td><td>One entry — the payment instructions copied from the order are displayed</td></tr>
              <tr><td>Customer master terms and conditions</td><td><code>K003</code></td><td><code>0000100341</code> followed by the sales area <code>S100 S1 S1</code> (no gap)</td><td><code>KNVV</code></td><td>One entry — text displayed</td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Customer text name = 10-digit customer number + sales
              area, joined without any gap.</strong> The first run (customer number
            only) returned no entry because the sales area was not added; adding
            the sales area gave the text.
          </div>
          <p>
            The instructor's message to the ABAPer: <em>go to
              <code>READ_TEXT</code>, take text ID so-and-so, language EN, text
              name so-and-so (10-digit customer number and sales area), object
              <code>KNVV</code> for customer — or <code>VBBK</code> for sales
              order, delivery or invoice.</em>
          </p>
        </div>

        {/* <!-- Section 9: Text names --> */}
        <div className="card gold">
          <h2><span className="badge">9</span> Text Name for Every Document</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Text from</th>
                <th>Text name</th>
                <th>Example</th>
                <th>Text object</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Customer master (sales text)</td><td><strong>10-digit customer number + sales area</strong> (continuous)</td><td><code>0000100341</code> + <code>S100S1S1</code></td><td><code>KNVV</code></td></tr>
              <tr><td>Sales order header</td><td><strong>10-digit sales document number</strong></td><td><code>0000300012</code></td><td><code>VBBK</code></td></tr>
              <tr><td>Delivery header</td><td><strong>10-digit delivery number</strong></td><td>zeros in front to make 10 digits</td><td><code>VBBK</code></td></tr>
              <tr><td>Billing header</td><td><strong>10-digit billing (invoice) number</strong></td><td>zeros in front to make 10 digits</td><td><code>VBBK</code></td></tr>
              <tr><td>Sales document item</td><td><strong>10-digit order number + 6-digit item number</strong></td><td>item 10 → <code>000010</code></td><td>item text object</td></tr>
              <tr><td>Delivery item</td><td><strong>10-digit delivery number + 6-digit item number</strong></td><td>same pattern as order item</td><td>item text object</td></tr>
              <tr><td>Material master (sales text)</td><td><strong>18-digit material number + sales line</strong></td><td><code>VACCINE1500</code> followed by blanks up to 18 characters</td><td><code>MVKE</code></td></tr>
            </tbody>
          </table>
          <div className="callout gold">
            📖 <strong>How to find the text name yourself:</strong> open the
            record (e.g. customer master XD02 → Extras → Texts), <strong>double-click
              the text</strong> to open the editor, then go to <strong>Go to →
                Header</strong>. The header screen shows the <strong>text name, text
                  ID, language and text object</strong>. Do the same for an order: VA02
            → Header → Texts → double-click the text → <strong>Details</strong> →
            <strong>Go to → Header</strong> (name = 10-digit order number, language
            EN, ID <code>KPAY</code>, object <code>VBBK</code>).
          </div>
          <p>
            <strong>Padding rule:</strong> numbers are always filled with
            <strong>leading zeros</strong> to the required length (e.g. order
            <code>300012</code> → four zeros in front → 10 digits). The item
            number <code>10</code> becomes <code>000010</code> — four zeros in
            front, total 6 digits.
          </p>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says the material text name is
            "18-digit material number and sales line". In a standard system the
            sales text of the material is stored under the material number plus
            the sales area part (sales organization and distribution channel) —
            check the header of your own text and use what it shows.
          </p>
        </div>

        {/* <!-- Section 10: Material text in item --> */}
        <div className="card indigo">
          <h2><span className="badge">10</span> Copy the Material Master Sales Text into the Sales Document Item</h2>
          <div className="callout indigo">
            💡 <strong>Requirement:</strong> the sales text maintained in the
            <strong>material master</strong> (<span className="tcode">MM02</span> →
            Sales → <strong>Sales Text</strong>) should appear in the
            <strong>line item</strong> of the sales document.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">VOTXN</span> → select <strong>Sales Document Item</strong> → <strong>Change</strong>. <strong>For the material text we use the standard text ID — do not define your own.</strong> The standard ID is <strong><code>0001</code></strong>.</div>
            <div className="step">New Entries → text procedure <code>K1</code> "Material text" (the same <code>K1</code> name can be reused because this is the <strong>item</strong> level — a separate object from the customer master procedure).</div>
            <div className="step">Select it → <strong>Text IDs in Text Procedure</strong> → New Entries: <strong>sequence <code>10</code>, text ID <code>0001</code></strong> → Save.</div>
            <div className="step"><strong>Access Sequence:</strong> numbers <code>60</code>, <code>61</code>, <code>62</code>, <code>65</code> are already used (and <code>63</code>, <code>64</code>), so use <strong><code>66</code> "Material text"</strong> → select it → <strong>Access Sequence for Text IDs</strong> → New Entries: sequence <code>10</code>, text object <strong><code>MVKE</code> (Sales Text — material master)</strong>, text ID <strong><code>0001</code></strong> → Save.</div>
            <div className="step"><strong>Text IDs in Text Procedure</strong> → select <code>K1</code> → Continue → mention access sequence <strong><code>66</code></strong> against <code>0001</code> → Save.</div>
            <div className="step"><strong>Text Procedure Assignment</strong> → go to your <strong>item category</strong> (<code>TAN</code> in the demo — use your own) → mention the text procedure → Save.</div>
          </div>
          <h3>Result</h3>
          <div className="stepper">
            <div className="step">Create the order → <strong>double-click the line item → Text</strong> tab: the material sales text is there.</div>
            <div className="step">Save the order, open it in change mode, double-click the item → Text → double-click the text → <strong>Details → Go to → Header</strong>: the text name is the <strong>10-digit order number and the 6-digit item number</strong> (item 10 = <code>000010</code>). <em>The text name is available only after the order is saved.</em></div>
            <div className="step">The delivery item follows the same pattern: 10-digit delivery number and 6-digit item number.</div>
          </div>
          <div className="callout cyan">
            💡 <strong>Material master text name:</strong> in <span className="tcode">MM02</span>
            → Sales → Sales Text → open the editor → <strong>Go to → Header</strong>.
            The name starts with the <strong>18-character material number</strong>
            (a numeric material gets leading zeros; a character material like
            <code>VACCINE1500</code> is written first and the remaining
            positions are blank), followed by the sales part.
          </div>
        </div>

        {/* <!-- Section 11: Common errors / checks --> */}
        <div className="card red">
          <h2><span className="badge">11</span> What to Check If the Text Does Not Come</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Check</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Text maintained in the customer master (XD02 → Sales Area Data → Extras → Texts) for the right sales area, with language <code>EN</code></td><td>The order can only copy a text that exists in the source</td></tr>
              <tr><td>Text procedure assigned to the <strong>account group</strong> (customer), <strong>document type</strong> (order), <strong>delivery type</strong>, <strong>billing type</strong> or <strong>item category</strong></td><td>Without the assignment the procedure is never used</td></tr>
              <tr><td>Access sequence entered against each text ID in <strong>Text IDs in Text Procedure</strong></td><td>No access sequence means the system does not know where to copy from</td></tr>
              <tr><td>Correct text object and source text ID in the access sequence (<code>KNVV</code> + <code>K001</code> from the customer master; <code>VBBK</code> from the order; <code>MVKE</code> + <code>0001</code> for material)</td><td>A wrong object or ID finds nothing to copy</td></tr>
              <tr><td>Partner function <code>SP</code> after the text ID (customer master source)</td><td>Tells the system which customer's text to read</td></tr>
              <tr><td>"Text in overview screen" checked</td><td>Otherwise the text is only under Header Data → Texts, not on the main screen</td></tr>
              <tr><td>Text name in READ_TEXT — customer number <strong>and sales area</strong>, 10-digit padding</td><td>A wrong name returns 0 entries</td></tr>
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
              <tr><td>What is text determination?</td><td>The process of determining text information in the customer master and in sales documents</td></tr>
              <tr><td>What is the purpose of text determination?</td><td>Maintain text once in the customer master, copy it into the order, delivery and invoice, and finally print it in the output</td></tr>
              <tr><td>Which T-code and path is used?</td><td>VOTXN; SPRO → Sales and Distribution → Basic Functions → Text Control → Define Text Types</td></tr>
              <tr><td>What are the configuration steps for text determination?</td><td>Define text IDs → text procedure → text IDs in the procedure (with sequence) → access sequence and text IDs for it (copy source) → assign the access sequence in the procedure → text procedure assignment</td></tr>
              <tr><td>What is a text ID?</td><td>One type of text information (e.g. packing instructions) defined under Text Types</td></tr>
              <tr><td>What is a text procedure?</td><td>A group of text IDs with sequence numbers; it is assigned to the account group, document type, delivery type, billing type or item category</td></tr>
              <tr><td>What is an access sequence in text determination?</td><td>It defines from where the text is copied — the customer master or a preceding document; one access sequence per text ID</td></tr>
              <tr><td>Is an access sequence needed for the customer master text?</td><td>No — the customer master is the source; the access sequence is needed for sales documents that copy the text</td></tr>
              <tr><td>Where is the text procedure assigned for customer master, order, delivery, invoice and item?</td><td>Customer master: account group; order: sales document type; delivery: delivery type; invoice: billing type; item: item category</td></tr>
              <tr><td>What is the text object for customer master text, sales order header text and material master sales text?</td><td>KNVV (Customer Text Sales), VBBK (Sales Header Text) and MVKE (Sales Text)</td></tr>
              <tr><td>What is the partner function used in the access sequence for customer text?</td><td>SP (sold-to party) — entered after the text ID</td></tr>
              <tr><td>I maintained the text in the customer master but it does not come in the order — why?</td><td>Text determination for the sales document is not configured (procedure, access sequence and assignment to the document type); it does not come in standard</td></tr>
              <tr><td>How do you copy the material master text into the order item?</td><td>Use the standard text ID 0001 in an item text procedure with an access sequence on text object MVKE (ID 0001), and assign the procedure to the item category</td></tr>
              <tr><td>How do you show only packing text in delivery and only payment / terms in invoice?</td><td>Create separate procedures (K3 with only KPAC; K4 with KPAY and KTER), each with its own access sequences copying from the order (VBBK), and assign to delivery type and billing type</td></tr>
              <tr><td>What does "Text in overview screen" do?</td><td>Shows the texts in the overview (main) screen of the document, besides the header texts</td></tr>
              <tr><td>How is the text printed in the output?</td><td>The ABAPer uses the function module READ_TEXT with the text ID, language, text name and text object</td></tr>
              <tr><td>What is the text name for customer, order, delivery, invoice, item and material?</td><td>Customer: 10-digit customer number + sales area; order / delivery / invoice: 10-digit document number; item: 10-digit document number + 6-digit item number; material: 18-digit material number + sales part</td></tr>
              <tr><td>How do you find the text name, ID and object of an existing text?</td><td>Open the text editor (double-click the text) and go to Go to → Header</td></tr>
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
              <tr><td><span className="tcode">VOTXN</span></td><td>Text determination configuration — text types, procedures, access sequences, assignments</td></tr>
              <tr><td><span className="tcode">SPRO</span></td><td>Same configuration through Sales and Distribution → Basic Functions → Text Control</td></tr>
              <tr><td><span className="tcode">XD02</span></td><td>Maintain the customer text — Sales Area Data → Extras → Texts</td></tr>
              <tr><td><span className="tcode">MM02</span></td><td>Maintain the material master sales text — Sales → Sales Text</td></tr>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VA02</span></td><td>Create / change the order to check header and item texts (VA01 as standard code — the audio says "create order")</td></tr>
              <tr><td><span className="tcode">VL01N</span></td><td>Create the delivery and check the copied packing text</td></tr>
              <tr><td><span className="tcode">MMPV</span></td><td>Open the posting period when goods issue says "posting only possible in periods …"</td></tr>
              <tr><td><span className="tcode">VF01</span></td><td>Create the invoice and check the copied payment and terms text</td></tr>
              <tr><td><span className="tcode">SE37</span></td><td>Function module READ_TEXT — check a text by ID, language, name and object</td></tr>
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
              <tr><td>Path</td><td>VOTXN, or SPRO → Sales and Distribution → Basic Functions → Text Control → Define Text Types</td></tr>
              <tr><td>Customer master text IDs</td><td><code>K001</code> packing instructions; <code>K002</code> payment instructions; <code>K003</code> terms and conditions</td></tr>
              <tr><td>Customer master procedure</td><td><code>K1</code> — <code>10</code> <code>K001</code>, <code>20</code> <code>K002</code>, <code>30</code> <code>K003</code>; assigned to the account group</td></tr>
              <tr><td>Sales document text IDs</td><td><code>KPAC</code> packing; <code>KPAY</code> payment; <code>KTER</code> terms and conditions</td></tr>
              <tr><td>Sales document procedure</td><td><code>K2</code> — <code>10</code> <code>KPAC</code> (access <code>60</code>), <code>20</code> <code>KPAY</code> (<code>61</code>), <code>30</code> <code>KTER</code> (<code>62</code>); assigned to the document type with "Text in overview screen"</td></tr>
              <tr><td>Access sequences 60 / 61 / 62</td><td>Sequence <code>10</code>, text object <code>KNVV</code>, text IDs <code>K001</code> / <code>K002</code> / <code>K003</code>, partner function <code>SP</code></td></tr>
              <tr><td>Delivery</td><td>Procedure <code>K3</code> — <code>10</code> <code>KPAC</code>; access sequence <code>63</code> (object <code>VBBK</code>, <code>KPAC</code>); assigned to delivery type <code>LF</code></td></tr>
              <tr><td>Billing</td><td>Procedure <code>K4</code> — <code>10</code> <code>KPAY</code> (access <code>64</code>), <code>20</code> <code>KTER</code> (access <code>65</code>); object <code>VBBK</code>; assigned to the billing type header</td></tr>
              <tr><td>Item text (material master)</td><td>Procedure <code>K1</code> (item) — <code>10</code> text ID <code>0001</code>; access sequence <code>66</code> (object <code>MVKE</code>, ID <code>0001</code>); assigned to the item category (<code>TAN</code> in the demo)</td></tr>
              <tr><td>Text objects</td><td><code>KNVV</code> customer text sales; <code>VBBK</code> sales header text; <code>MVKE</code> material sales text</td></tr>
              <tr><td>Rule</td><td>Every text ID needs its own access sequence; sales document text must be configured separately — it does not come in standard</td></tr>
              <tr><td>READ_TEXT inputs</td><td>ID, language <code>EN</code>, name (padded with zeros), object (<code>KNVV</code> / <code>VBBK</code>)</td></tr>
              <tr><td>Demo data</td><td>Customer <code>100341</code>; sales area <code>S100 S1 S1</code>; order <code>300012</code>; material <code>VACCINE1500</code></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            <strong>Text determination</strong> is the process of determining
            text information in the customer master and sales documents: the text
            is maintained in the customer master, copied into the order,
            delivery and invoice, and finally printed in the output. It is
            configured in <span className="tcode">VOTXN</span> through text IDs, a
            text procedure that lists the text IDs with sequence numbers,
            access sequences that say from where to copy, and a text procedure
            assignment. For the <strong>customer master</strong> the text IDs
            <code>K001</code>, <code>K002</code> and <code>K003</code> (packing,
            payment, terms and conditions) are put in procedure <code>K1</code>,
            assigned to the account group, and the texts are maintained in
            <span className="tcode">XD02</span> under Sales Area Data → Extras →
            Texts. These do not reach the order on their own. For the
            <strong>sales document header</strong> the text IDs
            <code>KPAC</code>, <code>KPAY</code> and <code>KTER</code> are put
            in procedure <code>K2</code>, with access sequences <code>60</code>,
            <code>61</code> and <code>62</code> that copy from the customer
            master (text object <code>KNVV</code>, partner function
            <code>SP</code>), and the procedure is assigned to the sales document
            type with "Text in overview screen". The <strong>delivery</strong>
            takes only the packing text (procedure <code>K3</code>, access
            sequence <code>63</code>, copy from the order with object
            <code>VBBK</code>, delivery type <code>LF</code>), and the
            <strong>invoice</strong> takes only payment and terms (procedure
            <code>K4</code>, access sequences <code>64</code> and <code>65</code>,
            copy from the order, billing type). The <strong>material master
              sales text</strong> is copied into the order item with the standard
            text ID <code>0001</code>, access sequence <code>66</code> on text
            object <code>MVKE</code>, and the procedure assigned to the item
            category. To print the text, the functional consultant gives the
            ABAPer the inputs of the function module <code>READ_TEXT</code>
            (<span className="tcode">SE37</span>): text ID, language, text name and
            text object — the name being the 10-digit customer number plus sales
            area for the customer, the 10-digit document number for the order,
            delivery and invoice, the document number plus 6-digit item for
            item text, and the 18-digit material number plus the sales part for
            the material text.
          </p>
        </div>

        {/* <!-- Best Practice --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways</h2>
          <ul>
            <li><strong>Customer master text does not flow to the order in standard</strong> — it needs the sales document configuration</li>
            <li><strong>One access sequence per text ID</strong>; the text object tells where to copy from (<code>KNVV</code> customer, <code>VBBK</code> order, <code>MVKE</code> material)</li>
            <li><strong>Different procedures give different texts per document</strong> — order all three, delivery packing only, invoice payment and terms only</li>
            <li><strong>Assign the procedure to the right object:</strong> account group, document type, delivery type, billing type or item category</li>
            <li><strong>For the ABAPer:</strong> text ID, language, text name, object — and the text name is the padded document number (customer: plus sales area)</li>
            <li><strong>Use Go to → Header in the text editor</strong> to read the text name, ID and object of any existing text</li>
          </ul>
        </div>
      </div>
      <p className="footer-note">
        Text Determination Notes — Customer Master, Sales Documents &amp; READ_TEXT 🎓
      </p>
    </div>
  );
};

export default Extraclass6;
