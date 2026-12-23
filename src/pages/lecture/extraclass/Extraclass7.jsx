const Extraclass7 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-pink">
        <h1>💻 Variant Configuration &amp; Super BOM (Laptop Example)</h1>
        <p>
          SAP SD | What a variant material is and why variant configuration is
          used, the laptop example (hard disk, RAM, processor, screen), creating
          characteristics (CT04) including the price characteristic, the class of
          class type 300 (CL02), the configurable material of type KMAT (MM01,
          OMS2, classification), the configuration profile (CU41), dependencies
          (procedures) for variant prices, the variant condition type VA00 in the
          pricing procedure, condition records (VK11) for PR00 and VA00, the
          sales order test with the price calculation, and the Super BOM —
          component materials, BOM (CS01) and selection conditions so that only
          the selected values are determined as components
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 1: Concept --> */}
        <div className="card pink">
          <h2><span className="badge">1</span> What Is Variant Configuration</h2>
          <div className="callout pink">
            💡 <strong>Variant configuration</strong> is configured for a
            <strong>variant material</strong>. A <strong>variant material is a
              product having multiple characteristics and multiple values.</strong>
          </div>
          <h3>The Laptop Example</h3>
          <p>
            A laptop has different <strong>characteristics</strong>, and under
            every characteristic there are different <strong>values</strong>:
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Characteristic</th>
                <th>Values</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Hard disk</td><td>500 GB, 1 TB, 2 TB</td></tr>
              <tr><td>RAM</td><td>4 GB, 8 GB, 16 GB</td></tr>
              <tr><td>Processor</td><td>i3, i5, i7</td></tr>
              <tr><td>Screen</td><td>14 inch, 16 inch, 18 inch</td></tr>
            </tbody>
          </table>
          <h3>Why Not Create a Material for Every Combination</h3>
          <div className="callout orange">
            💡 We <strong>do not know which combination the customer will
              order</strong> — e.g. 500 GB hard disk, 8 GB RAM, i3 processor and
            16 inch screen. Without variant configuration a separate material
            would have to be created for <strong>every combination</strong>:
            3 × 3 × 3 × 3 = <strong>81 materials</strong>. For real products
            there can be <strong>thousands of combinations</strong>, which is far
            more complex.
          </div>
          <div className="callout green">
            ✅ <strong>Purpose:</strong> variant configuration <strong>simplifies
              the maintenance of the complex structure of materials</strong> — one
            configurable material with characteristics and values replaces all
            the combination materials.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio calculates "3 × 3 = 9, 9 × 3 =
            27, 27 × 3 = 71" and says "71 materials"; the correct product is
            <strong>81</strong>, used here. The first example line mentions
            "hard disk, RAM, processor, screens" — the characteristics are the
            four above.
          </p>
        </div>

        {/* <!-- Section 2: Overview --> */}
        <div className="card teal">
          <h2><span className="badge">2</span> Configuration Flow at a Glance</h2>
          <div className="flow">
            <div className="flow-step">Characteristics (CT04)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">Class (CL02, type 300)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">Configurable material (MM01, KMAT)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">Configuration profile (CU41)</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-gold">Dependencies → Pricing → Records → Order</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Step</th>
                <th>T-code / path</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Create characteristics (four + one price characteristic)</td><td><span className="tcode">CT04</span></td></tr>
              <tr><td>2</td><td>Create the class — groups all the characteristics</td><td><span className="tcode">CL02</span>, class type <code>300</code></td></tr>
              <tr><td>3</td><td>Create the configurable material</td><td><span className="tcode">MM01</span>, material type <code>KMAT</code></td></tr>
              <tr><td>4</td><td>Create the configuration profile</td><td><span className="tcode">CU41</span></td></tr>
              <tr><td>5</td><td>Create dependencies (procedures) for variant pricing</td><td><span className="tcode">CT04</span></td></tr>
              <tr><td>6</td><td>Maintain the variant condition type <code>VA00</code> in the pricing procedure</td><td>SPRO — pricing procedure (<code>V/08</code>)</td></tr>
              <tr><td>7</td><td>Maintain condition records for <code>PR00</code> and <code>VA00</code></td><td><span className="tcode">VK11</span></td></tr>
              <tr><td>8</td><td>Create an order and see the result</td><td><span className="tcode">VA01</span></td></tr>
              <tr><td>9</td><td>Super BOM — materials, BOM, selection conditions, order test</td><td><span className="tcode">MM01</span>, <span className="tcode">CS01</span></td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Step 1 characteristics --> */}
        <div className="card orange">
          <h2><span className="badge">3</span> Step 1 — Create Characteristics (CT04)</h2>
          <div className="callout orange">
            💡 We have four characteristics (hard disk, RAM, processor, screen)
            and must create them <strong>one by one</strong>. You can use any
            names — the demo names start with <strong>M</strong> (as spoken
            "M-Hardis", M-RAM, M-processor, M-screen, M-price).
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">CT04</span> → characteristic name (e.g. the hard-disk characteristic) → <strong>Create</strong>.</div>
            <div className="step">Give a <strong>description</strong>; <strong>data type = CHAR</strong> (character); <strong>number of characters</strong> — the length of the values (the demo used a generous length, heard as <code>28</code>).</div>
            <div className="step">On the right side choose <strong>single value</strong> or <strong>multiple values</strong> as per requirement.</div>
            <div className="step">Go to the <strong>Values</strong> tab → enter each <strong>value</strong> and its <strong>description</strong> → Save. <strong>Remember the values</strong> for the later configuration.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Why the length matters:</strong> the number of characters
            is the length of one value. If the value is "500 GB" plus the word
            "hard disk" (5 + 7 = 12 characters) and the length is only 10, it
            exceeds and gives an issue — <strong>give an excess number of
              characters</strong>.
          </div>
          <h3>Single Value versus Multiple Values</h3>
          <div className="compare-grid">
            <div className="compare-col cc-calc">
              <h4>Single value</h4>
              <ul>
                <li>The user gets a <strong>radio button</strong></li>
                <li>Only <strong>one value</strong> can be selected</li>
                <li>Used in the demo for hard disk, processor, screen, price</li>
              </ul>
            </div>
            <div className="compare-col cc-base">
              <h4>Multiple values</h4>
              <ul>
                <li>The user gets a <strong>check box</strong></li>
                <li><strong>Several values</strong> can be selected</li>
                <li>Used in the demo for RAM — "just to show the difference"</li>
              </ul>
            </div>
          </div>
          <h3>The Four Characteristics and Values</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Characteristic</th>
                <th>Selection</th>
                <th>Values (description)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Hard disk</td><td>Single value</td><td><code>500GB</code> (500 GB hard disk), <code>1TB</code> (1 TB hard disk), <code>2TB</code> (2 TB hard disk)</td></tr>
              <tr><td>RAM</td><td><strong>Multiple values</strong></td><td><code>4GB</code> (4 GB RAM), <code>8GB</code> (8 GB RAM), <code>16GB</code> (16 GB RAM)</td></tr>
              <tr><td>Processor</td><td>Single value</td><td><code>I3</code> (i3 processor), <code>I5</code> (i5 processor), <code>I7</code> (i7 processor)</td></tr>
              <tr><td>Screen</td><td>Single value</td><td><code>14IN</code> (14 inch screen), <code>16IN</code> (16 inch screen), <code>18IN</code> (18 inch screen)</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio gives value codes as "500 GB",
            "1 TB", "14 inch" and in the dependencies as "14 IN / 16 IN / 18 IN";
            the codes above are compact forms of those. Whatever codes you pick,
            <strong>use exactly the same spelling everywhere</strong> (price
            characteristic, dependencies, selection conditions).
          </p>
        </div>

        {/* <!-- Price characteristic --> */}
        <div className="card red">
          <h2><span className="badge">4</span> The Extra Price Characteristic</h2>
          <div className="callout red">
            💡 In the example there are only four characteristics, but in the
            configuration <strong>one more characteristic — the price
              characteristic</strong> (demo name M-price) — must be created. It is
            used to <strong>determine the variant price</strong>.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">CT04</span> → price characteristic → Create → description, <strong>data type CHAR</strong>, number of characters (same as before), <strong>single value</strong>.</div>
            <div className="step">Go to <strong>Additional Data</strong> — here is the difference: table name <code>SDCOM</code>, field name <code>VKOND</code> (the variant condition key). The field becomes <strong>not ready for input</strong>.</div>
            <div className="step">Go to <strong>Values</strong> and enter <strong>all the values of all four characteristics</strong> — hard disk, RAM, processor and screen values, one after the other (<code>500GB</code>, <code>1TB</code>, <code>2TB</code>, <code>4GB</code>, <code>8GB</code>, <code>16GB</code>, <code>I3</code>, <code>I5</code>, <code>I7</code>, <code>14IN</code>, <code>16IN</code>, <code>18IN</code>) with descriptions → Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>No spelling mistakes — not even a space.</strong> The
            values here must be <strong>exactly the same</strong> as in the
            original characteristics. "500GB" with a space ("500 GB") will not
            work and you will get an error. Cross-check against the
            characteristic values (the instructor copied them through Excel).
            Do not give wrong values.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says the field name as "VKO and
            E" — the variant condition key field is <code>VKOND</code> in table
            <code>SDCOM</code>.
          </p>
        </div>

        {/* <!-- Step 2 class --> */}
        <div className="card indigo">
          <h2><span className="badge">5</span> Step 2 — Create the Class (CL02, Class Type 300)</h2>
          <div className="callout indigo">
            💡 <strong>The class groups all the characteristics.</strong>
            <strong>Class type 300</strong> is the one <strong>for variant</strong>
            (variant class).
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">CL02</span> → class name (demo "M class") → <strong>class type <code>300</code></strong> → Create.</div>
            <div className="step">Go to the <strong>Characteristics</strong> tab → enter <strong>all five characteristics</strong> — hard disk, RAM, processor, screen <strong>and the price characteristic</strong> — with no spelling mistakes → Save.</div>
          </div>
        </div>

        {/* <!-- Step 3 configurable material --> */}
        <div className="card green">
          <h2><span className="badge">6</span> Step 3 — Create the Configurable Material (MM01, KMAT)</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> → the configurable material (demo "M laptop"); industry sector <strong>pharmaceuticals</strong> (the same practised from the beginning — another industry gives different errors); <strong>material type <code>KMAT</code></strong> (configurable material).</div>
            <div className="step"><strong>Accounting view not available</strong> for KMAT in this system: go to <span className="tcode">OMS2</span> → select material type <code>KMAT</code> → Details → select the <strong>Accounting</strong> view → Save. (Any view not offered can be enabled the same way.)</div>
            <div className="step">Go back to MM01 → same material, industry, type <code>KMAT</code> → in the view selection <strong>also select Accounting and Classification</strong>. Basic data 2, purchasing, plant data / storage 1 are not available and are not required.</div>
            <div className="step">Enter plant, storage location, sales organization, distribution channel → Continue.</div>
            <div className="step"><strong>Sales:</strong> account assignment group <code>03</code>. For material type KMAT the <strong>item category group is defaulted to <code>0002</code></strong> (variant) — do not change it.</div>
            <div className="step"><strong>Accounting 1:</strong> valuation class for KMAT (heard "79000 / 79020"), and a <strong>standard price</strong> (cost of the product, demo <code>10,000</code>).</div>
            <div className="step"><strong>Classification view (important):</strong> mention the class (demo "M class") → Enter → all characteristics appear below. For each characteristic (hard disk, RAM, processor, screen) press <strong>F4 and select all values → Continue</strong>. <strong>Do not select the price characteristic</strong> — select only the actual characteristics.</div>
            <div className="step">Remaining views as normal (plant <code>K100</code>, loading group etc.) → Save the material.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Values that are outdated:</strong> if you do not want a
            value any more, go to the characteristic / material master and
            uncheck it for the future (the instructor mentions "if it is
            outdated, uncheck"). Classification is the key step — the class
            first, then select the values of every characteristic, but
            <strong>never the price characteristic</strong>.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "people 0.2" and
            "triple zero two" for the item category group — taken as
            <code>0002</code>; the valuation class is heard "79000" and
            "79020" — the standard valuation class for KMAT is
            <code>7920</code> (use the one available in your system). Plant and
            storage location values in this section are partly garbled in the
            audio (plant <code>K100</code> as used in earlier lectures).
          </p>
        </div>

        {/* <!-- Step 4 CU41 --> */}
        <div className="card purple">
          <h2><span className="badge">7</span> Step 4 — Create the Configuration Profile (CU41)</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">CU41</span> → select <strong>Material</strong> → Continue → mention the configurable material.</div>
            <div className="step">Profile <strong>priority <code>10</code></strong> (any number), <strong>profile name</strong> (any name; demo "M laptop"), <strong>class type <code>300</code></strong> → Enter.</div>
            <div className="step">Select the line → <strong>Profile Detail</strong> → <strong>Configuration Initial Screen</strong>.</div>
            <div className="step">Select <strong>Sales Order</strong> and, on the right, <strong>Single-level BOM</strong>; below, enter application <code>SD01</code> → Enter → Save.</div>
          </div>
        </div>

        {/* <!-- Step 5 dependencies --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> Step 5 — Create Dependencies (Procedures) for Variant Price</h2>
          <div className="callout cyan">
            💡 A <strong>procedure</strong> is attached to every <strong>value</strong>
            of the four characteristics (but <strong>not</strong> to the price
            characteristic). It <strong>sets the price characteristic to the same
              value</strong>, so that the variant condition type can find a price
            for each selected value.
          </div>
          <div className="stepper">
            <div className="step"><span className="tcode">CT04</span> → first characteristic (hard disk) → <strong>change mode</strong> → <strong>Values</strong> tab → select the first value.</div>
            <div className="step"><strong>Extras → Object Dependencies → Editor → select Procedure → Continue</strong> → go to the <strong>source code</strong>.</div>
            <div className="step">Write the statement: <code>$SELF.M_PRICE = '500GB'</code> — the dollar-self, a dot, the <strong>price characteristic</strong>, equals, and the <strong>characteristic value in single inverted commas</strong>, opened and closed. Save.</div>
            <div className="step">Deselect the value, select the second value → Extras → Object Dependencies → Editor → Procedure → source code <code>$SELF.M_PRICE = '1TB'</code> → Save. Do the same for the third value (<code>'2TB'</code>).</div>
            <div className="step"><strong>Save the characteristic finally.</strong></div>
          </div>
          <h3>Repeat for All Four Characteristics</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Characteristic</th>
                <th>Statements (one per value)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Hard disk</td><td><code>$SELF.M_PRICE = '500GB'</code>, <code>'1TB'</code>, <code>'2TB'</code></td></tr>
              <tr><td>RAM</td><td><code>$SELF.M_PRICE = '4GB'</code>, <code>'8GB'</code>, <code>'16GB'</code></td></tr>
              <tr><td>Processor</td><td><code>$SELF.M_PRICE = 'I3'</code>, <code>'I5'</code>, <code>'I7'</code></td></tr>
              <tr><td>Screen</td><td><code>$SELF.M_PRICE = '14IN'</code>, <code>'16IN'</code>, <code>'18IN'</code></td></tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>The single inverted commas are important</strong> —
            otherwise the system gives an error message. The value in the
            quotes must be identical to the characteristic value (and to the
            value in the price characteristic). <strong>Not for the price
              characteristic itself.</strong>
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "$self.m price" /
            "dollar self dot M price" — the price characteristic name is
            written here as <code>M_PRICE</code>. The first line of the
            instruction says "this is objective ... price it is not required"
            — meaning these dependencies are for pricing only; selection of the
            values themselves does not need them.
          </p>
        </div>

        {/* <!-- Step 6 pricing procedure --> */}
        <div className="card brown">
          <h2><span className="badge">9</span> Step 6 — Maintain the Variant Condition Type in the Pricing Procedure</h2>
          <div className="callout brown">
            💡 The standard <strong>variant condition type is <code>VA00</code></strong>.
            It is added to the pricing procedure (demo <code>V/08</code> — heard
            "wish less zero eight") so that the variant prices are added to the
            base price.
          </div>
          <div className="stepper">
            <div className="step">SPRO → Sales and Distribution → Basic Functions → Pricing → Pricing Control → <strong>Define and Assign Pricing Procedures</strong> → select your pricing procedure → double-click <strong>Control</strong> → New Entries.</div>
            <div className="step">After step <code>10</code> (<code>PR00</code> or our own <code>MR00</code>) place <strong>step <code>15</code>, condition type <code>VA00</code></strong>, <strong>requirement <code>2</code></strong> and the <strong>account key</strong> for revenue (heard "ERN", likely <code>ERL</code>).</div>
            <div className="step">If you have a <strong>base value (net value) step</strong> after <code>PR00</code>, change it so it takes values <strong>from <code>10</code> to <code>15</code></strong> — not only <code>10</code> — otherwise <strong>the variant price will not be taken</strong>. Save.</div>
          </div>
          <div className="callout red">
            ⚠️ <strong>Check the From / To of the base-value step:</strong>
            "mention 10 to 15, don't mention only 10".
          </div>
        </div>

        {/* <!-- Step 7 condition records --> */}
        <div className="card gold">
          <h2><span className="badge">10</span> Step 7 — Condition Records for PR00 and VA00 (VK11)</h2>
          <h3>Base Price — PR00</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VK11</span> → the base-price condition type (<code>PR00</code>; your own can be different) → sales organization, distribution channel, <strong>material = the configurable material</strong> → <strong>price <code>16,000</code></strong> → Save.</div>
          </div>
          <h3>Variant Price — VA00</h3>
          <div className="stepper">
            <div className="step"><span className="tcode">VK11</span> → condition type <strong><code>VA00</code></strong> → Enter → mention sales organization, distribution channel, material.</div>
            <div className="step">Mention <strong>every characteristic value one by one</strong> with its price (table below) → Save. After selecting variants in the order, these prices are added.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Characteristic</th>
                <th>Value</th>
                <th>Variant price (as heard)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Hard disk</td><td><code>500GB</code></td><td>Not clear in the audio (heard around 1,500 / 2,000)</td></tr>
              <tr><td>Hard disk</td><td><code>1TB</code></td><td><strong>3,500</strong></td></tr>
              <tr><td>Hard disk</td><td><code>2TB</code></td><td><strong>5,000</strong></td></tr>
              <tr><td>RAM</td><td><code>4GB</code></td><td>3,500 (3,200 as heard in the second pass)</td></tr>
              <tr><td>RAM</td><td><code>8GB</code></td><td>5,200 (5,000 as heard in the second pass)</td></tr>
              <tr><td>RAM</td><td><code>16GB</code></td><td><strong>6,250</strong></td></tr>
              <tr><td>Processor</td><td><code>I3</code></td><td><strong>5,000</strong></td></tr>
              <tr><td>Processor</td><td><code>I5</code></td><td><strong>7,500</strong></td></tr>
              <tr><td>Processor</td><td><code>I7</code></td><td><strong>9,000</strong></td></tr>
              <tr><td>Screen</td><td><code>14IN</code></td><td><strong>1,500</strong></td></tr>
              <tr><td>Screen</td><td><code>16IN</code></td><td><strong>2,500</strong></td></tr>
              <tr><td>Screen</td><td><code>18IN</code></td><td><strong>3,000</strong></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the price dictation is noisy (the
            instructor says "I'll take some price"). The values in bold are
            confirmed by the order test (16,000 + 3,500 + 6,250 + 7,500 + 1,500
            = 34,750); the hard-disk 500 GB price and the 4 GB / 8 GB prices
            are rough in the audio. The base-price transaction is spoken as
            "AK11 / week 11" — it is <span className="tcode">VK11</span>.
          </p>
        </div>

        {/* <!-- Step 8 order test --> */}
        <div className="card teal">
          <h2><span className="badge">11</span> Step 8 — Create the Order and See the Result (VA01)</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">VA01</span> → order type (the demo's own, heard "M100"), customer, enter the configurable material and quantity.</div>
            <div className="step">A <strong>pop-up</strong> appears — the user must select the values. <strong>Hard disk:</strong> radio button (single value) → select <code>1TB</code>. <strong>RAM:</strong> <strong>check box</strong> (multiple values) → select only <code>16GB</code>. <strong>Processor:</strong> <code>I5</code>. <strong>Screen:</strong> <code>14IN</code>.</div>
            <div className="step">Enter → go to the main screen → double-click the item → <strong>Conditions</strong>.</div>
          </div>
          <h3>Price Determined</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Condition</th>
                <th>Reason</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>PR00</code></td><td>Base price</td><td>16,000</td></tr>
              <tr><td><code>VA00</code></td><td>1 TB hard disk</td><td>3,500</td></tr>
              <tr><td><code>VA00</code></td><td>16 GB RAM</td><td>6,250</td></tr>
              <tr><td><code>VA00</code></td><td>i5 processor</td><td>7,500</td></tr>
              <tr><td><code>VA00</code></td><td>14 inch screen</td><td>1,500</td></tr>
              <tr><td><strong>Total per piece</strong></td><td>—</td><td className="amount"><strong>34,750</strong></td></tr>
            </tbody>
          </table>
          <div className="callout teal">
            💡 For an order of quantity 10 the total is 34,750 × 10 =
            <strong>3,47,500</strong>. <strong>Whatever characteristic values
              are selected, that price is determined</strong> — one base price plus
            one variant price per selected value.
          </div>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio says "$47,500" for the total of
            10 pieces — 34,750 × 10 is 3,47,500 (the leading "3" is lost). The
            line-by-line reading in the audio ("14 inch … 1,500; 16 GB …
            6,250; 1 TB … 3,500; i5 … 7,500") matches the table above.
          </p>
        </div>

        {/* <!-- Super BOM concept --> */}
        <div className="card red">
          <h2><span className="badge">12</span> Super BOM in Variant Configuration</h2>
          <div className="callout red">
            💡 <strong>Super BOM determines the selected values as the BOM
              components while creating the sales order.</strong> Whatever
            characteristic values the user selects in the order — only those are
            determined as components.
          </div>
          <p>
            <strong>Purpose:</strong> suppose the user selects 14 inch screen,
            16 GB RAM, 1 TB hard disk, i5 processor — only these materials
            are determined as components. Otherwise there is <strong>confusion
              while assembling</strong> and while delivering: wrong materials could
            be selected or delivered. With the Super BOM there are the proper
            components for exactly what was selected, so the <strong>correct
              product is delivered</strong>.
          </p>
          <div className="flow">
            <div className="flow-step">Create a material for every characteristic value</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-teal">Create the BOM (CS01) with all of them</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-orange">Selection condition on each component</div>
            <span className="arrow">→</span>
            <div className="flow-step flow-purple">Order → only selected components</div>
          </div>
        </div>

        {/* <!-- Super BOM materials --> */}
        <div className="card green">
          <h2><span className="badge">13</span> Super BOM — Step 1: Create a Material for Every Characteristic Value</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">MM01</span> → create a <strong>normal material</strong> (not KMAT) for each characteristic value — a name with prefix "M" for the value (demo: M500GB, M1TB, M2TB, M4GB, M8GB, M16GB, MI3, MI5, MI7, M14IN, M16IN, M18IN).</div>
            <div className="step"><strong>Classification is not required</strong> for these — it is a normal material; everything else is created as normal (description e.g. "500 GB hard disk").</div>
            <div className="step">To save time <strong>copy from the first material</strong> and only change the description for the remaining ones.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Characteristic</th>
                <th>Component materials created</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Hard disk</td><td>M500GB, M1TB, M2TB</td></tr>
              <tr><td>RAM</td><td>M4GB, M8GB, M16GB</td></tr>
              <tr><td>Processor</td><td>MI3, MI5, MI7</td></tr>
              <tr><td>Screen</td><td>M14IN, M16IN, M18IN</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Super BOM BOM --> */}
        <div className="card indigo">
          <h2><span className="badge">14</span> Super BOM — Step 2: Create the BOM (CS01)</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">CS01</span> → the configurable material (M laptop), plant (heard "M100"), <strong>BOM usage <code>5</code></strong> (sales and distribution) → Enter.</div>
            <div className="step">Enter <strong>all twelve materials as components</strong>: item category <strong><code>L</code></strong> (stock item), component material, <strong>quantity <code>1</code></strong> each.</div>
          </div>
        </div>

        {/* <!-- Super BOM selection conditions --> */}
        <div className="card orange">
          <h2><span className="badge">15</span> Super BOM — Step 3: Selection Condition on Each Component</h2>
          <div className="stepper">
            <div className="step">Select the first component → <strong>Extras → Object Dependencies → Editor</strong> → by default it is <strong>Selection Condition</strong> → Continue → go to <strong>source code</strong>.</div>
            <div className="step">Write: <code>M_HARDDISK = '500GB'</code> — the characteristic, equals, the characteristic value in <strong>single inverted commas</strong> (the material is the 500 GB one, so the characteristic and its value are mentioned). Save.</div>
            <div className="step">Repeat for <strong>every component</strong> one by one (table below). Finally <strong>save the BOM</strong>.</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Component</th>
                <th>Selection condition</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>M500GB</td><td><code>M_HARDDISK = '500GB'</code></td></tr>
              <tr><td>M1TB</td><td><code>M_HARDDISK = '1TB'</code></td></tr>
              <tr><td>M2TB</td><td><code>M_HARDDISK = '2TB'</code></td></tr>
              <tr><td>M4GB</td><td><code>M_RAM = '4GB'</code></td></tr>
              <tr><td>M8GB</td><td><code>M_RAM = '8GB'</code></td></tr>
              <tr><td>M16GB</td><td><code>M_RAM = '16GB'</code></td></tr>
              <tr><td>MI3</td><td><code>M_PROCESSOR = 'I3'</code></td></tr>
              <tr><td>MI5</td><td><code>M_PROCESSOR = 'I5'</code></td></tr>
              <tr><td>MI7</td><td><code>M_PROCESSOR = 'I7'</code></td></tr>
              <tr><td>M14IN</td><td><code>M_SCREEN = '14IN'</code></td></tr>
              <tr><td>M16IN</td><td><code>M_SCREEN = '16IN'</code></td></tr>
              <tr><td>M18IN</td><td><code>M_SCREEN = '18IN'</code></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 <strong>Flag:</strong> the audio repeatedly says "M-hard is" for
            the hard-disk characteristic and mis-hears the RAM selection once as
            "M-hard is = 4 GB" (corrected by the instructor to the RAM
            characteristic). Characteristic names are written here as
            <code>M_HARDDISK</code>, <code>M_RAM</code>,
            <code>M_PROCESSOR</code>, <code>M_SCREEN</code> — use your own
            names exactly.
          </p>
        </div>

        {/* <!-- Super BOM test --> */}
        <div className="card pink">
          <h2><span className="badge">16</span> Super BOM — Result in the Sales Order</h2>
          <div className="stepper">
            <div className="step"><span className="tcode">VA01</span> → order with the configurable material → in the pop-up select <strong>2 TB hard disk, 8 GB RAM, i7 processor, 16 inch screen</strong> → Enter → go to the main screen.</div>
            <div className="step">Only these four materials are <strong>determined as components</strong> (M2TB, M8GB, MI7, M16IN). You can cross-check: <strong>all components are in the BOM, but only what you selected in the variant is determined</strong> in the order.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Purpose of the Super BOM:</strong> normally every BOM item
            would come into the order; here only the selected values are
            determined as components.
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
              <tr><td>What is a variant material?</td><td>A product having multiple characteristics and multiple values (e.g. a laptop with hard disk, RAM, processor and screen)</td></tr>
              <tr><td>Why is variant configuration used?</td><td>To simplify the maintenance of a complex structure of materials — instead of creating a separate material for every combination (e.g. 81 for the laptop, thousands for other products)</td></tr>
              <tr><td>What are the steps of variant configuration?</td><td>Characteristics (CT04) → class type 300 (CL02) → configurable material KMAT (MM01 with classification) → configuration profile (CU41) → dependencies → variant condition type VA00 in the pricing procedure → condition records (PR00, VA00) → sales order test</td></tr>
              <tr><td>What is the use of the number of characters in a characteristic?</td><td>It is the length of a value; give more than needed so the values and descriptions do not exceed it</td></tr>
              <tr><td>Single value versus multiple values?</td><td>Single value gives a radio button (one value only); multiple values give a check box (several values)</td></tr>
              <tr><td>What is the extra price characteristic?</td><td>A characteristic with table SDCOM and field VKOND, holding all the values of all other characteristics (same spelling), used to determine the variant price</td></tr>
              <tr><td>What does the class do and which class type?</td><td>It groups all the characteristics; class type 300 is for variant — include the price characteristic in the class</td></tr>
              <tr><td>Which material type and item category group for a configurable material?</td><td>Material type KMAT; item category group 0002 is defaulted; add the accounting view through OMS2; select the classification view</td></tr>
              <tr><td>What do you select in the classification view of the material?</td><td>The class, then the values of the four actual characteristics — not the price characteristic</td></tr>
              <tr><td>What is the use of CU41?</td><td>It creates the configuration profile — priority, profile name, class type 300, configuration initial screen sales order, single-level BOM and application SD01</td></tr>
              <tr><td>What dependency is written for variant pricing?</td><td>A procedure on every value of the four characteristics: $SELF.&lt;price characteristic&gt; = '&lt;same value&gt;' — with single inverted commas, not for the price characteristic itself</td></tr>
              <tr><td>Which condition type is used for variant prices and where is it placed?</td><td>VA00 — in the pricing procedure after PR00 (step 15, requirement 2, account key); the base-value step must be from 10 to 15</td></tr>
              <tr><td>How is the final variant price calculated?</td><td>PR00 base price plus a VA00 amount for every selected characteristic value (16,000 + 3,500 + 6,250 + 7,500 + 1,500 = 34,750)</td></tr>
              <tr><td>What is a Super BOM and what is its purpose?</td><td>A BOM holding all characteristic-value materials with selection conditions, so that only the components of the values selected in the order are determined — avoids confusion in assembling and delivery</td></tr>
              <tr><td>How is the Super BOM configured?</td><td>Create a normal material for every characteristic value → CS01 BOM (usage 5, item category L, quantity 1) → selection condition on each component, e.g. M_RAM = '8GB'</td></tr>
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
              <tr><td><span className="tcode">CT04</span></td><td>Create characteristics and values; create dependencies (procedures) on values; price characteristic with SDCOM-VKOND</td></tr>
              <tr><td><span className="tcode">CL02</span></td><td>Create the class (class type 300 for variant) and assign the characteristics</td></tr>
              <tr><td><span className="tcode">MM01</span></td><td>Create the configurable material (KMAT) with classification; create the component materials for the Super BOM</td></tr>
              <tr><td><span className="tcode">OMS2</span></td><td>Enable the accounting view for material type KMAT</td></tr>
              <tr><td><span className="tcode">CU41</span></td><td>Create the configuration profile</td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Condition records for PR00 (base price) and VA00 (variant prices)</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the sales order — value selection pop-up, price and Super BOM components</td></tr>
              <tr><td><span className="tcode">CS01</span></td><td>Create the Super BOM with selection conditions through object dependencies</td></tr>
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
              <tr><td>Characteristics</td><td>Hard disk (single), RAM (multiple), processor (single), screen (single), price (single; table <code>SDCOM</code>, field <code>VKOND</code>, all values of all characteristics); data type CHAR, generous length</td></tr>
              <tr><td>Values</td><td><code>500GB</code>, <code>1TB</code>, <code>2TB</code>; <code>4GB</code>, <code>8GB</code>, <code>16GB</code>; <code>I3</code>, <code>I5</code>, <code>I7</code>; <code>14IN</code>, <code>16IN</code>, <code>18IN</code> — identical spelling everywhere</td></tr>
              <tr><td>Class</td><td>Class type <code>300</code> (variant); all five characteristics</td></tr>
              <tr><td>Material</td><td>Industry pharmaceuticals; material type <code>KMAT</code>; accounting + classification views (accounting enabled in <span className="tcode">OMS2</span>); item category group <code>0002</code>; account assignment group <code>03</code>; standard price <code>10,000</code>; classification: only four characteristics</td></tr>
              <tr><td>Configuration profile</td><td>Priority <code>10</code>; class type <code>300</code>; initial screen sales order; single-level BOM; application <code>SD01</code></td></tr>
              <tr><td>Dependency</td><td>Procedure on each value: <code>$SELF.&lt;price characteristic&gt; = '&lt;value&gt;'</code></td></tr>
              <tr><td>Pricing procedure</td><td>After <code>PR00</code>: step <code>15</code> condition type <code>VA00</code>, requirement <code>2</code>, revenue account key; base-value step from <code>10</code> to <code>15</code></td></tr>
              <tr><td>Condition records</td><td><code>PR00</code> 16,000; <code>VA00</code> per value (1 TB 3,500; 2 TB 5,000; 16 GB 6,250; i3 5,000; i5 7,500; i7 9,000; 14 inch 1,500; 16 inch 2,500; 18 inch 3,000)</td></tr>
              <tr><td>Order test</td><td>1 TB, 16 GB, i5, 14 inch → 34,750 per piece (3,47,500 for 10)</td></tr>
              <tr><td>Super BOM</td><td>12 normal component materials (no classification); BOM usage <code>5</code>, item category <code>L</code>, quantity <code>1</code>; selection condition per component, e.g. <code>M_RAM = '8GB'</code></td></tr>
              <tr><td>Super BOM result</td><td>Selected 2 TB, 8 GB, i7, 16 inch → only M2TB, M8GB, MI7, M16IN determined</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            <strong>Variant configuration</strong> is used for a variant
            material — a product with multiple characteristics and multiple
            values, like a laptop with hard disk, RAM, processor and screen. It
            simplifies the maintenance of complex material structures, because
            creating a material for every combination (81 here, thousands in
            real products) is replaced by one configurable material. The
            configuration starts with <strong>characteristics</strong>
            (<span className="tcode">CT04</span>; CHAR type, generous length, single
            value = radio button, multiple values = check box) plus an extra
            <strong>price characteristic</strong> (<code>SDCOM-VKOND</code>)
            carrying all values with identical spelling. A <strong>class of
              type 300</strong> (<span className="tcode">CL02</span>) groups all five
            characteristics. The <strong>configurable material</strong> is
            created in <span className="tcode">MM01</span> with material type
            <code>KMAT</code> (accounting view enabled through
            <span className="tcode">OMS2</span>, item category group
            <code>0002</code>, classification with values of the four actual
            characteristics only). The <strong>configuration profile</strong>
            (<span className="tcode">CU41</span>) uses class type 300 and the
            sales-order initial screen with single-level BOM and application
            <code>SD01</code>. <strong>Dependencies</strong> (procedures
            <code>$SELF.price characteristic = 'value'</code>) on each value
            feed the price characteristic, the variant condition type
            <code>VA00</code> is placed after <code>PR00</code> in the pricing
            procedure (base-value step 10 to 15), and
            <span className="tcode">VK11</span> records give the base price 16,000
            and the variant prices. In the order the user selects values in a
            pop-up and the price is the base plus the variant prices of the
            selected values (34,750 in the example). The <strong>Super
              BOM</strong> then makes sure only the selected values become
            components: a normal material is created for every value, a BOM is
            created in <span className="tcode">CS01</span> with all of them (usage
            5, item category L, quantity 1), and each component carries a
            selection condition such as <code>M_RAM = '8GB'</code>; in the order
            only the selected components are determined, avoiding confusion at
            assembly and delivery.
          </p>
        </div>

        {/* <!-- Best Practice --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways</h2>
          <ul>
            <li><strong>Same spelling everywhere</strong> — characteristic values, price characteristic values, dependencies and selection conditions must match exactly (not even a space)</li>
            <li><strong>The price characteristic is in the class but not in the material classification</strong></li>
            <li><strong>Single value = radio button; multiple values = check box</strong></li>
            <li><strong>KMAT needs the accounting view enabled in OMS2</strong>; item category group 0002 comes by default</li>
            <li><strong>VA00 after PR00 in the pricing procedure, and the base-value step must be 10 to 15</strong> or the variant price is not taken</li>
            <li><strong>Super BOM = all value materials in the BOM + a selection condition on each</strong> — only selected values become components</li>
          </ul>
        </div>
      </div>
      <p className="footer-note">
        Variant Configuration &amp; Super BOM Notes 🎓
      </p>
    </div>
  );
};

export default Extraclass7;
