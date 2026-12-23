const Freegoods89 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-pink">
        <h1>🎁 Lecture 89 — Exclusive Free Goods, Free Goods Limitations, Cost Transfer &amp; Material Determination Introduction</h1>
        <p>
          SAP SD | Exclusive free goods and scales (VBN1/VBN2), where automatic
          free goods work, the gaps in standard free goods, transferring free
          goods cost to the main item, and the first look at Material
          Determination
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 88 built the free goods condition technique and tested
            <strong>inclusive</strong> free goods. Today starts by re-checking
            the inclusive results with clean numbers, then covers
            <strong>exclusive</strong> free goods, scales, the limits of
            standard free goods, and begins <strong>Material
              Determination</strong>.
          </div>
        </div>

        {/* <!-- Section 1: Inclusive re-check --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Re-Check: Inclusive Free Goods with Clean Numbers</h2>
          <p>
            A new material <code>PMAT4</code> was created, stock posted
            (<span className="tcode">MB1C</span>) and a base price of
            <strong>₹1,000</strong> maintained via
            <span className="tcode">VK11</span> (<code>PPR0</code>) so values are
            easy to verify. Free goods condition record via
            <span className="tcode">VBN1</span>: Minimum Qty 100, From Qty 30 BT,
            free goods 4 BT, calculation rule 1, delivery control E. Order
            quantity: <strong>200</strong> (customer used earlier).
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Free Goods Category</th>
                <th>Result in Order</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1</strong> — inclusive with item generation</td>
                <td>
                  Main item <strong>173</strong> qty = ₹1,73,000. Separate
                  free goods line of <strong>27</strong> qty: net value
                  ₹27,000, and <code>R100</code> deducts −₹27,000 (100% of
                  net value) → free goods line value = <strong>zero</strong>.
                </td>
              </tr>
              <tr>
                <td><strong>3</strong> — inclusive without item generation</td>
                <td>
                  No separate free goods line. The main item shows 200 qty
                  (₹2,00,000) and, in Conditions, <code>NRAB</code> works out
                  the value of 27 free goods (₹27,000) and deducts it →
                  net value <strong>₹1,73,000</strong>.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 2: Exclusive free goods --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Exclusive Free Goods</h2>
          <div className="callout orange">
            💡 In exclusive free goods the main item quantity
            <strong>stays the same</strong> and the free goods come
            <strong>on top</strong> — and the free material can be a
            <strong>different material</strong>.
          </div>
          <h3>Setting Up the Condition Record in VBN1</h3>
          <div className="stepper">
            <div className="step">
              Two new materials were created for the demo —
              <code>PMAT5</code> (main material) and <code>PMAT6</code> (the
              free material) — each priced ₹1,000 (<span className="tcode">VK11</span>,
              <code>PPR0</code>) with stock posted (<span className="tcode">MB1C</span>).
            </div>
            <div className="step">
              <span className="tcode">VBN1</span> → condition type
              <code>PA00</code> → mention Sales Organization → click the
              <strong>Exclusive</strong> button. <strong>By default the
                screen is inclusive</strong>; the screen title shows which mode
              you are in.
            </div>
            <div className="step">
              Mention the material <code>PMAT5</code> → Minimum Quantity
              <code>100</code>, From Quantity <code>30</code> BT, Free Goods
              <code>4</code> BT, Calculation Rule <code>1</code>, Free Goods
              Category <code>2</code> (mandatory for exclusive).
            </div>
            <div className="step">
              Mention <code>PMAT6</code> as the <strong>free goods
                material</strong>, Delivery Control <code>E</code> → Save.
            </div>
          </div>
          <h3>Result in the Sales Order</h3>
          <div className="callout green">
            ✅ Order <code>PMAT5</code>, quantity <strong>200</strong>: the
            main item stays at <strong>200</strong>, and an extra line of
            <strong>27</strong> free goods of <code>PMAT6</code> appears. The
            free goods line has <code>R100</code>, so its value is zero.
          </div>
        </div>

        {/* <!-- Section 3: Scales --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Offering Different Free Materials by Quantity — Scales (VBN2)</h2>
          <div className="callout purple">
            💡 Use <span className="tcode">VBN2</span> (change free goods
            condition records) → select the exclusive record for
            <code>PMAT5</code> → go to <strong>Scales</strong>. A different
            free material can be offered depending on the order quantity.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Order Quantity From</th>
                <th>From Qty / Free Goods / Rule / Category</th>
                <th>Free Material Given</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>100</td><td>30 BT / 4 BT / 1 / 2</td><td>PMAT6</td></tr>
              <tr><td>300</td><td>30 BT / 4 BT / 1 / 2</td><td>PMAT1</td></tr>
              <tr><td>500</td><td>30 BT / 4 BT / 1 / 2</td><td>PMAT2</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Test: order 200 → PMAT6 free; 300 → PMAT1 free; 500 → PMAT2
            free.
          </p>
        </div>

        {/* <!-- Section 4: Document category C --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> Where Automatic Free Goods Works — Document Category C</h2>
          <div className="callout gold">
            💡 <strong>Automatic free goods is possible only for sales
              document types whose document category is C.</strong>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Document</th>
                <th>Document Category</th>
                <th>Automatic Free Goods?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Inquiry</td><td>A</td><td>❌ No</td></tr>
              <tr><td>Quotation</td><td>B</td><td>❌ No</td></tr>
              <tr><td>Standard Order (OR)</td><td>C</td><td>✅ Yes</td></tr>
              <tr><td>Rush Order (RO)</td><td>C</td><td>✅ Yes</td></tr>
              <tr><td>Cash Sale (CS)</td><td>C</td><td>✅ Yes</td></tr>
              <tr><td>Consignment Fill-up (CF)</td><td>C</td><td>✅ Yes</td></tr>
              <tr><td>Consignment Issue (CI)</td><td>C</td><td>✅ Yes</td></tr>
              <tr><td>Consignment Pick-up (CP)</td><td>C</td><td>✅ Yes</td></tr>
              <tr><td>Returns</td><td>H</td><td>❌ No</td></tr>
              <tr><td>Consignment Returns</td><td>H</td><td>❌ No</td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            ✍️ <strong>Manual free goods in an inquiry/quotation:</strong>
            enter the free material as a separate line with its quantity and
            mention the <strong>Higher-Level Item</strong> number (e.g. 10) —
            the system then assigns the free goods item category (quotation
            main item <code>AGN</code> → free item gets an extra N; inquiry
            main item <code>AFN</code> → <code>AFNN</code>). It is manual,
            not automatic.
          </div>
        </div>

        {/* <!-- Section 5: Limitations / gaps --> */}
        <div className="card red">
          <h2><span className="badge">5</span> Limitations of Standard Free Goods — "Gaps"</h2>
          <div className="callout red">
            ⚠️ Standard free goods is strictly <strong>one-to-one</strong>:
            for a given main material, only <strong>one</strong> free material
            can be offered.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Client Requirement</th>
                <th>Possible in Standard?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Buy X → get A free <strong>and</strong> B free (multiple free materials)</td><td>❌ Gap</td></tr>
              <tr><td>Buy any two of six materials → get one of the remaining materials free (customer's choice)</td><td>❌ Gap</td></tr>
              <tr><td>Automatic free goods in inquiry/quotation</td><td>❌ Not possible — enter manually</td></tr>
            </tbody>
          </table>
          <div className="callout">
            🛠️ <strong>What is a "gap"?</strong> A requirement SAP standard
            doesn't provide. It is solved by a custom <strong>Z
              development</strong> with an ABAP developer — e.g. a new
            condition record screen and backend Z tables.
          </div>
          <div className="callout blue">
            📚 <strong>Real project example:</strong> a pharma client offered
            several free materials together (e.g. buy 100 cartons of one
            product → 10 cartons of the same product <em>and</em> 10 cartons
            of another free). Standard couldn't do this, so a custom
            <code>ZVBN1</code> condition record screen plus Z tables was
            built — roughly <strong>4–5 months</strong> of work for one SD
            consultant and one ABAP developer. (The audio names the client
            "Alkem"; this course's practice client is Alchem.)
          </div>
          <p className="note-text">
            📌 A user exit alone isn't enough for this; it needs a complete
            new development, including a Z version of the VBN1 screen.
          </p>
        </div>

        {/* <!-- Section 6: Transfer of cost --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> Set Transfer of Cost to Main Item</h2>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Free Goods</span><span className="sep">→</span>
            <span className="node">Control Free Goods Pricing</span><span className="sep">→</span>
            <span className="node">Set Transfer of Cost to Main Item</span>
          </div>
          <div className="stepper">
            <div className="step">Go to change mode → select the combination of Billing Type <code>PPF2</code> and Delivery Type <code>PPLF</code> (the course's custom types).</div>
            <div className="step">Double-click <strong>Item</strong> → select item category <code>TANN</code> (free goods) → Details.</div>
            <div className="step">Check <strong>Cumulate Cost</strong> → Save.</div>
          </div>
          <div className="callout indigo">
            💡 <strong>Result:</strong> with Cumulate Cost checked, the system
            <strong>transfers the cost of the free goods item to the main
              item</strong>.
          </div>
          <h3>Why It Matters — Profit Example (Cost ₹600 per Unit, Price ₹1,000)</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Item</th>
                <th>Without Cost Transfer</th>
                <th>With Cost Transfer</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Main item (200 qty): value ₹2,00,000</td>
                <td>Cost ₹1,20,000 → profit <strong>₹80,000</strong></td>
                <td>Cost ₹1,20,000 + ₹30,000 = ₹1,50,000 → profit <strong>₹50,000</strong></td>
              </tr>
              <tr>
                <td>Free goods item (50 qty): value ₹0</td>
                <td>Cost ₹30,000, but no profit shown (value zero)</td>
                <td>Cost moved to the main item</td>
              </tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Without the transfer, profit is overstated because the free
            goods cost is ignored; the transfer gives the true figure.
          </p>
        </div>

        {/* <!-- Section 7: Material determination --> */}
        <div className="card teal">
          <h2><span className="badge">7</span> Material Determination — Introduction (New Topic)</h2>
          <div className="callout teal">
            💡 <strong>Material Determination</strong> = substituting one
            material in place of another material. (This is a separate
            concept from free goods, which is now complete.)
          </div>
          <h3>When Do We Substitute a Material?</h3>
          <table className="table-reponsive">
            <thead>
              <tr><th>#</th><th>Scenario</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Stock of the requested material is <strong>not available</strong></td></tr>
              <tr><td>2</td><td>The company <strong>stops manufacturing the old product</strong> and brings out the product again with new features</td></tr>
            </tbody>
          </table>
          <h3>Types of Material Determination</h3>
          <div className="flow">
            <div className="flow-step flow-teal">Material Determination</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">Manual / Automatic</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">Auto: Replacement / Sub-item</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-gold">Sub-item: Header / Item Pricing</div>
          </div>
          <table className="table-reponsive">
            <thead>
              <tr><th>Type</th><th>What Happens (X material substituted by Y)</th></tr>
            </thead>
            <tbody>
              <tr><td>Manual</td><td>User chooses the substitute manually</td></tr>
              <tr><td>Automatic — Order replacement</td><td>The user enters X; the system <strong>replaces</strong> it with Y in the order</td></tr>
              <tr><td>Automatic — Substituted item as sub-item</td><td>X stays in the order and Y appears as a <strong>sub-item</strong> under it; this further splits into <strong>Header Pricing</strong> and <strong>Item Pricing</strong></td></tr>
            </tbody>
          </table>
          <h3>Item Category Determination for Sub-Item Scenarios</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Scenario</th>
                <th>Item</th>
                <th>Doc. Type / Item Cat. Group / Usage / Higher-Level</th>
                <th>Item Category</th>
              </tr>
            </thead>
            <tbody>
              <tr><td rowspan="2">Header Pricing</td><td>Main item (X)</td><td>OR / NORM / <code>PSHP</code> / none</td><td><code>TAX</code></td></tr>
              <tr><td>Sub-item (Y)</td><td>OR / NORM / <code>PSEL</code> / <code>TAX</code></td><td><code>TAPS</code></td></tr>
              <tr><td rowspan="2">Item Pricing</td><td>Main item (X)</td><td>OR / NORM / <code>PSA1</code> / none</td><td><code>TAPA</code></td></tr>
              <tr><td>Sub-item (Y)</td><td>OR / NORM / <code>PSA2</code> / <code>TAPA</code></td><td><code>TAN</code></td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The same combinations are repeated for the course's custom
            order type (<code>PPOR</code>-style) with its own higher-level
            item categories. The recording is partly garbled on this table —
            the entries above follow the standard SAP pattern as spoken;
            verify against the system when configuring next class.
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
              <tr><td>How do you create an exclusive free goods condition record in VBN1?</td><td>Mention the sales organization, click the Exclusive button (default is inclusive), then maintain the material, quantities, calculation rule, Free Goods Category 2 and the free goods material</td></tr>
              <tr><td>For an order of 200 with exclusive free goods (27 free), what is the main item quantity?</td><td>Still 200 — the 27 free goods are added as an extra line</td></tr>
              <tr><td>How can a different free material be offered for different order quantities?</td><td>Through scales in VBN2 — e.g. from 100 → PMAT6, from 300 → PMAT1, from 500 → PMAT2</td></tr>
              <tr><td>For which documents is automatic free goods possible?</td><td>Only document types with document category C — standard order, rush order, cash sale, consignment fill-up, consignment issue, consignment pick-up</td></tr>
              <tr><td>Can you get automatic free goods in an inquiry or quotation?</td><td>No (document categories A and B) — the user must enter free goods manually with a higher-level item</td></tr>
              <tr><td>Why don't returns get free goods?</td><td>Returns have document category H, not C</td></tr>
              <tr><td>Can standard SAP give two different materials free for one main material?</td><td>No — standard free goods is one-to-one; multiple free materials need a custom Z development (a gap)</td></tr>
              <tr><td>What is a "gap" in SAP?</td><td>A client requirement that SAP standard does not provide, solved by custom development with an ABAP developer</td></tr>
              <tr><td>What does "Set Transfer of Cost to Main Item" do?</td><td>With Cumulate Cost checked for item category TANN, the free goods item's cost is transferred to the main item</td></tr>
              <tr><td>Why is cost transfer important?</td><td>Free goods lines have zero value, so without it the cost is ignored and profit is overstated (e.g. ₹80,000 shown instead of ₹50,000)</td></tr>
              <tr><td>What is Material Determination?</td><td>Substituting one material in place of another</td></tr>
              <tr><td>When is Material Determination used?</td><td>When stock isn't available, or when an old product is discontinued and replaced by a version with new features</td></tr>
              <tr><td>What are the types of Material Determination?</td><td>Manual and automatic; automatic splits into order replacement and substituted item as sub-item (which in turn is header pricing or item pricing)</td></tr>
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
              <tr><td><span className="tcode">VBN1</span></td><td>Create free goods condition records (inclusive by default; Exclusive button for exclusive)</td></tr>
              <tr><td><span className="tcode">VBN2</span></td><td>Change free goods condition records — used to maintain scales</td></tr>
              <tr><td><span className="tcode">VK11</span></td><td>Maintain base price (PPR0) for the demo materials</td></tr>
              <tr><td><span className="tcode">MB1C</span></td><td>Post stock for the demo materials</td></tr>
              <tr><td><span className="tcode">VA01</span> / <span className="tcode">VA11</span> / <span className="tcode">VA21</span></td><td>Test free goods in an order, inquiry and quotation</td></tr>
              <tr><td>SPRO → SD → Basic Functions → Free Goods → Control Free Goods Pricing → Set Transfer of Cost to Main Item</td><td>Enable Cumulate Cost for item category TANN</td></tr>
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
              <tr><td>Inclusive demo (PMAT4, 200 qty, ₹1,000)</td><td>Cat. 1: main 173 (₹1,73,000) + free 27 zeroed by R100; Cat. 3: NRAB deducts ₹27,000 → ₹1,73,000</td></tr>
              <tr><td>Exclusive record</td><td>PMAT5 → PMAT6; Min 100, From 30 BT, Free 4 BT, rule 1, category 2, delivery control E</td></tr>
              <tr><td>Exclusive result (200 qty)</td><td>Main 200 + extra 27 of PMAT6 (R100 → zero)</td></tr>
              <tr><td>Scales</td><td>From 100 → PMAT6; from 300 → PMAT1; from 500 → PMAT2</td></tr>
              <tr><td>Automatic free goods documents</td><td>Document category C: OR, RO, CS, CF, CI, CP</td></tr>
              <tr><td>No automatic free goods</td><td>Inquiry (A), Quotation (B), Returns and Consignment Returns (H)</td></tr>
              <tr><td>Cost transfer</td><td>Billing type PPF2 + delivery type PPLF → item category TANN → Cumulate Cost checked</td></tr>
              <tr><td>Material determination item categories</td><td>Header pricing: TAX / TAPS; item pricing: TAPA / TAN</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture finished <strong>free goods</strong>. Inclusive
            results were re-verified with ₹1,000 prices — category 1 gives a
            173 main line plus a 27 free line zeroed by <code>R100</code>,
            category 3 keeps one line with <code>NRAB</code> deducting
            ₹27,000. <strong>Exclusive</strong> free goods (Free Goods
            Category 2, set via the Exclusive button in
            <strong>VBN1</strong>) leaves the main quantity untouched and adds
            a free line that can be a different material, and
            <strong>scales in VBN2</strong> allow different free materials at
            different quantities. Automatic free goods works only for
            document category C documents (OR, RO, CS, CF, CI, CP); inquiries,
            quotations and returns need manual entry or give none. Standard
            free goods is strictly one-to-one, so multiple free materials or
            "choose any one of the rest" requirements are <strong>gaps</strong>
            needing Z development. <strong>Set Transfer of Cost to Main
              Item</strong> (Cumulate Cost on <code>TANN</code>) moves the free
            item's cost to the main item so profit is realistic. Finally,
            <strong>Material Determination</strong> was introduced —
            substituting one material for another (no stock, or a replaced
            product) — with manual/automatic types, order replacement versus
            sub-item, and header versus item pricing; its configuration
            follows next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Exclusive</strong> = main quantity unchanged, free goods added on top (same or different material)</li>
            <li><strong>VBN2 scales</strong> let the free material change with the order quantity</li>
            <li><strong>Automatic free goods only for document category C</strong></li>
            <li>Standard free goods is <strong>one-to-one</strong> — anything else is a gap</li>
            <li><strong>Cumulate Cost</strong> on TANN keeps profit figures honest</li>
            <li><strong>Material Determination</strong> = substituting one material for another</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> Configuration of Material
            Determination.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 89 Notes — Exclusive Free Goods, Free Goods Limitations, Cost
        Transfer &amp; Material Determination Introduction 🎓
      </p>
    </div>
  );
};

export default Freegoods89;
