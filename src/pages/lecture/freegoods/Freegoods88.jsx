const Freegoods88 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-gold">
        <h1>🎁 Lecture 88 — Free Goods Condition Technique: Tables, Access Sequence, Condition Records &amp; Calculation Rules</h1>
        <p>
          SAP SD | Building the free goods determination setup (NA00 → PA00),
          maintaining free goods condition records (VBN1), the three
          calculation rules, and testing inclusive free goods
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Recap --> */}
        <div className="card">
          <h2><span className="badge">↩️</span> Where We Left Off</h2>
          <div className="callout blue">
            💡 Lecture 87 introduced Free Goods (inclusive vs. exclusive, with
            vs. without item generation), the <code>TANN</code> item category
            and the placement of <code>R100</code> and <code>NRAB</code> in the
            pricing procedure. Today builds the
            <strong>Free Goods condition technique</strong> that actually
            <em>determines</em> the free goods material in a sales document.
          </div>
          <div className="callout">
            🧩 <strong>The five building blocks</strong> of the free goods
            condition technique: condition tables → access sequence →
            condition type (standard <code>NA00</code>) → free goods
            procedure → free goods procedure determination.
          </div>
          <div className="flow">
            <div className="flow-step flow-teal">Condition Table 510</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-orange">Access Sequence PA00</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-purple">Condition Type PA00</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-gold">Free Goods Procedure PA0001</div>
            <div className="arrow">➜</div>
            <div className="flow-step flow-red">Determination per Sales Area</div>
          </div>
        </div>

        {/* <!-- Section 1: Condition table --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> Step 1 — Create the Condition Table</h2>
          <div className="path">
            <span className="node">SPRO</span><span className="sep">→</span>
            <span className="node">Sales and Distribution</span><span className="sep">→</span>
            <span className="node">Basic Functions</span><span className="sep">→</span>
            <span className="node">Free Goods</span><span className="sep">→</span>
            <span className="node">Condition Technique for Free Goods</span><span className="sep">→</span>
            <span className="node">Maintain Condition Tables</span>
          </div>
          <div className="stepper">
            <div className="step">Create a condition table with the field combination <strong>Sales Organization + Material</strong>.</div>
            <div className="step">Click <strong>Generate</strong> → confirm Yes → mention the Package.</div>
            <div className="step">Table number used: <code>510</code> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 2: Access sequence --> */}
        <div className="card orange">
          <h2><span className="badge">2</span> Step 2 — Maintain the Access Sequence</h2>
          <div className="callout orange">
            💡 Standard access sequence for free goods: <code>NA00</code>. A
            custom one, <code>PA00</code>, is created.
          </div>
          <div className="stepper">
            <div className="step">Go to <strong>Maintain Access Sequences</strong> → New Entries → <code>PA00</code> (with a description).</div>
            <div className="step">Select it → double-click <strong>Accesses</strong> → New Entries → Sequence <code>10</code>, Table <code>510</code> → Enter.</div>
            <div className="step">Select the row → double-click <strong>Fields</strong> to confirm the field assignment → Save.</div>
          </div>
        </div>

        {/* <!-- Section 3: Condition type --> */}
        <div className="card purple">
          <h2><span className="badge">3</span> Step 3 — Maintain the Condition Type</h2>
          <div className="callout purple">
            💡 Standard free goods condition type: <code>NA00</code>. Custom:
            <code>PA00</code>, with access sequence <code>PA00</code>.
          </div>
          <div className="stepper">
            <div className="step">Go to <strong>Maintain Condition Types</strong> → New Entries → <code>PA00</code> → assign Access Sequence <code>PA00</code> → Save.</div>
          </div>
          <div className="callout blue">
            ❓ <strong>Why not copy from NA00?</strong> Pricing condition types
            (e.g. copied from <code>PR00</code>/<code>MWST</code>) carry many
            internal controls, so we copy them. A free goods condition type has
            <strong>no such controls inside</strong> — simply go to New Entries
            and define it.
          </div>
        </div>

        {/* <!-- Section 4: Free goods procedure --> */}
        <div className="card gold">
          <h2><span className="badge">4</span> Step 4 — Maintain the Free Goods Procedure</h2>
          <div className="callout gold">
            💡 Standard free goods procedure: <code>NA0001</code>. Custom:
            <code>PA0001</code>.
          </div>
          <div className="stepper">
            <div className="step">Go to <strong>Maintain Free Goods Procedure</strong> → New Entries → <code>PA0001</code>, description "Free Goods Procedure".</div>
            <div className="step">Select it → double-click <strong>Control Data</strong> → New Entries → Step <code>10</code>, Condition Type <code>PA00</code> → Save.</div>
          </div>
        </div>

        {/* <!-- Section 5: Determination --> */}
        <div className="card red">
          <h2><span className="badge">5</span> Step 5 — Activate Free Goods Determination (Procedure Determination)</h2>
          <div className="stepper">
            <div className="step">
              Maintain the entry <strong>per sales area</strong>: Sales Area
              <code>P100 / P1 / P1</code>, Document Pricing Procedure
              <code>A</code>, Customer Pricing Procedure <code>1</code>,
              Free Goods Procedure <code>PA0001</code> → Save.
            </div>
          </div>
          <p className="note-text">
            📌 Only this one sales area was maintained in class; in a real
            project every sales area that uses free goods needs its own entry.
          </p>
          <div className="callout green">
            ✅ <strong>Purpose of the whole technique:</strong> it helps
            <strong>determine the free goods material</strong> in the sales
            document (sales order).
          </div>
        </div>

        {/* <!-- Section 6: Condition records --> */}
        <div className="card indigo">
          <h2><span className="badge">6</span> Step 6 — Maintain Free Goods Condition Records (VBN1)</h2>
          <div className="callout indigo">
            💡 T-code <span className="tcode">VBN1</span> → Condition Type
            <code>PA00</code> → Enter → Sales Organization <code>P100</code>
            and Material (e.g. Vaccine 1500) → maintain the fields below.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Field</th>
                <th>Meaning</th>
                <th>Class Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Minimum Quantity</td>
                <td>The order quantity the customer must place to be <strong>eligible</strong> for free goods — below it, no free goods</td>
                <td>100</td>
              </tr>
              <tr>
                <td>From Quantity</td>
                <td>The <strong>base quantity</strong> used to calculate the free goods quantity</td>
                <td>30 (example)</td>
              </tr>
              <tr>
                <td>Unit of Measure</td>
                <td>Unit of the From Quantity</td>
                <td>BT</td>
              </tr>
              <tr>
                <td>Free Goods quantity (audio: "R. Free Goods")</td>
                <td>The <strong>actual free goods quantity</strong> given in relation to From Quantity</td>
                <td>4 (i.e. 4 free for every 30)</td>
              </tr>
              <tr>
                <td>Additional Unit of Measure</td>
                <td>Unit of the free goods quantity</td>
                <td>BT</td>
              </tr>
              <tr>
                <td>Calculation Rule</td>
                <td>How the free goods quantity is calculated (see below)</td>
                <td>1 / 2 / 3</td>
              </tr>
              <tr>
                <td>Free Goods Category</td>
                <td>Inclusive/exclusive, with/without item generation (see below)</td>
                <td>1, then 3</td>
              </tr>
              <tr>
                <td>Free Goods Delivery Control</td>
                <td>How the free goods quantity is delivered</td>
                <td>E</td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔍 The 30 : 4 figures are only an <strong>example ratio</strong> —
            "for every 30 ordered, 4 are free." The actual free goods quantity
            is always recalculated from whatever quantity the order carries.
          </div>
          <div className="callout">
            🚚 <strong>Free Goods Delivery Control = <code>E</code></strong>
            means the free goods are delivered <strong>proportionate to the
              quantity in the main item</strong> (normally maintained as E).
          </div>
        </div>

        {/* <!-- Section 7: Calculation rules --> */}
        <div className="card teal">
          <h2><span className="badge">7</span> The 3 Calculation Rules</h2>
          <p>
            Worked example throughout: <strong>From Quantity 30 → 4 free
              goods</strong>, <strong>order quantity 200</strong>.
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Rule</th>
                <th>Name</th>
                <th>How It Works</th>
                <th>Result for 200</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Pro-rata</td>
                <td>Free goods calculated <strong>in proportion</strong> to From Quantity and order quantity: 200 ÷ 30 × 4 = 26.66, rounded off</td>
                <td><strong>27</strong> free goods</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Unit Reference</td>
                <td>From Quantity is treated as <strong>one unit</strong>; the system counts the number of whole units in the order (200 ÷ 30 = 6.66 → <strong>6</strong>, units can't be decimals) and gives 4 free per unit: 6 × 4</td>
                <td><strong>24</strong> free goods</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Whole Unit</td>
                <td>Free goods proposed <strong>only if the order quantity is exactly divisible</strong> by From Quantity</td>
                <td><strong>0</strong> free goods (200 is not divisible by 30)</td>
              </tr>
            </tbody>
          </table>
          <div className="callout green">
            ✅ <strong>Whole Unit check:</strong> with order quantity
            <strong>210</strong>, 210 ÷ 30 = 7 units → 7 × 4 =
            <strong>28</strong> free goods.
          </div>
        </div>

        {/* <!-- Section 8: Free goods category --> */}
        <div className="card orange">
          <h2><span className="badge">8</span> Free Goods Category</h2>
          <div className="callout orange">
            💡 Controls whether the system uses <strong>inclusive</strong> or
            <strong>exclusive</strong> free goods, and — for inclusive —
            <strong>with</strong> or <strong>without item generation</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr><th>Value</th><th>Meaning</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Inclusive with item generation</td></tr>
              <tr><td>2</td><td>Exclusive</td></tr>
              <tr><td>3</td><td>Inclusive without item generation</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Recall from Lecture 87: requirement 59 on <code>NRAB</code>
            checks that this field is <code>3</code>.
          </p>
        </div>

        {/* <!-- Section 9: Testing --> */}
        <div className="card purple">
          <h2><span className="badge">9</span> Testing in the Sales Order (VA01)</h2>
          <p className="note-text">
            📌 Order type: the audio said "POR" — taken as the course's custom
            standard order type <code>PPOR</code> used in earlier lectures
            (sales area P100 / P1 / P1, material Vaccine 1500, quantity 200).
          </p>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Test</th>
                <th>Setting</th>
                <th>Result in the Order</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Rule 1 (Pro-rata), Category 1 (inclusive with item generation)</td>
                <td>Main item drops to <strong>173</strong>; separate free goods line of <strong>27</strong> (173 + 27 = 200). On the free goods line, <code>R100</code> appears under Conditions and makes the <strong>net value zero</strong></td>
              </tr>
              <tr>
                <td>2</td>
                <td>Rule 2 (Unit Reference)</td>
                <td>Main item <strong>176</strong>, free goods <strong>24</strong>; net value of the free goods line again zero</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Rule 3 (Whole Unit)</td>
                <td>Quantity 200 → <strong>0</strong> free goods; quantity 210 → <strong>28</strong> free goods</td>
              </tr>
              <tr>
                <td>4</td>
                <td>Rule 1 again, Category <strong>3</strong> (inclusive without item generation)</td>
                <td><strong>No separate free goods line</strong>. Under the main item's Conditions, <code>NRAB</code> appears and deducts the value of the free goods from the main item's value</td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔁 To switch scenarios, change the condition record (calculation
            rule / free goods category) and re-create the order — the earlier
            order is not affected.
          </div>
          <div className="callout red">
            ⚠️ <strong>Minimum Quantity check:</strong> with Minimum Quantity
            100, an order below 100 gets no free goods at all.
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
              <tr><td>What are the building blocks of the free goods condition technique?</td><td>Condition tables, access sequence, condition type (standard NA00), free goods procedure (standard NA0001), and free goods procedure determination per sales area</td></tr>
              <tr><td>What is the purpose of the free goods condition technique?</td><td>To determine the free goods material in the sales document</td></tr>
              <tr><td>What are the standard access sequence, condition type and procedure for free goods?</td><td>Access sequence NA00, condition type NA00, free goods procedure NA0001</td></tr>
              <tr><td>Why do we create the free goods condition type with New Entries instead of copying NA00?</td><td>It has no internal controls to carry over (unlike pricing condition types), so it can be defined directly</td></tr>
              <tr><td>Which T-code maintains free goods condition records?</td><td>VBN1</td></tr>
              <tr><td>What is Minimum Quantity?</td><td>The quantity the customer must order to become eligible for free goods</td></tr>
              <tr><td>What is From Quantity?</td><td>The base quantity used to calculate the free goods quantity (e.g. for every 30, 4 free)</td></tr>
              <tr><td>What are the three calculation rules?</td><td>1 Pro-rata, 2 Unit Reference, 3 Whole Unit</td></tr>
              <tr><td>From Quantity 30, free 4, order 200 — what free goods under each rule?</td><td>Pro-rata 27, Unit Reference 24, Whole Unit 0 (and 28 for an order of 210)</td></tr>
              <tr><td>What does Free Goods Category control, and what are its values?</td><td>Inclusive vs. exclusive and with vs. without item generation: 1 = inclusive with item generation, 2 = exclusive, 3 = inclusive without item generation</td></tr>
              <tr><td>What does Free Goods Delivery Control "E" mean?</td><td>Delivery is proportionate to the quantity in the main item</td></tr>
              <tr><td>In an inclusive free goods order of 200 (pro-rata), what do the main item and free goods item show?</td><td>Main item 173 and free goods 27 — the free goods are included within the ordered 200</td></tr>
              <tr><td>Which condition type makes the free goods line's value zero, and which deducts value from the main item?</td><td>R100 (with item generation) and NRAB (without item generation)</td></tr>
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
              <tr><td>SPRO → Sales and Distribution → Basic Functions → Free Goods → Condition Technique for Free Goods</td><td>Maintain condition tables, access sequences, condition types, free goods procedure and determination</td></tr>
              <tr><td><span className="tcode">VBN1</span></td><td>Create free goods condition records (condition type PA00)</td></tr>
              <tr><td><span className="tcode">VA01</span></td><td>Create the sales order to test free goods determination</td></tr>
              <tr><td><span className="tcode">VA02</span></td><td>Change mode of an order/record when re-testing</td></tr>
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
              <tr><td>Condition table</td><td>510 — Sales Organization + Material</td></tr>
              <tr><td>Access sequence</td><td>PA00 (standard NA00), sequence 10 → table 510</td></tr>
              <tr><td>Condition type</td><td>PA00 (standard NA00), access sequence PA00</td></tr>
              <tr><td>Free goods procedure</td><td>PA0001 (standard NA0001), step 10 → PA00</td></tr>
              <tr><td>Determination entry</td><td>Sales area P100/P1/P1, doc. pricing procedure A, customer pricing procedure 1 → PA0001</td></tr>
              <tr><td>Condition record values</td><td>Minimum Qty 100; From Qty 30 BT; free goods 4 BT; delivery control E</td></tr>
              <tr><td>Calculation rules (order 200)</td><td>1 Pro-rata = 27; 2 Unit Reference = 24; 3 Whole Unit = 0 (210 → 28)</td></tr>
              <tr><td>Free Goods Category</td><td>1 inclusive with item generation; 2 exclusive; 3 inclusive without item generation</td></tr>
              <tr><td>Test result (category 1, rule 1)</td><td>Main 173 + free goods 27; R100 zeroes the free goods line</td></tr>
              <tr><td>Test result (category 3)</td><td>No separate line; NRAB deducts free goods value from the main item</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This lecture built the <strong>Free Goods condition
              technique</strong> end to end: a condition table (<code>510</code>
            — Sales Organization + Material), the access sequence
            <code>PA00</code>, condition type <code>PA00</code> (created fresh
            because free goods condition types have no internal controls to
            copy), free goods procedure <code>PA0001</code> with
            <code>PA00</code> at step 10, and the per-sales-area activation
            of that procedure. Free goods condition records were then created
            via <strong>VBN1</strong> with Minimum Quantity, From Quantity,
            the free goods quantity, <strong>Calculation Rule</strong>
            (1 Pro-rata → 27, 2 Unit Reference → 24, 3 Whole Unit → 0 for an
            order of 200), <strong>Free Goods Category</strong> (1 inclusive
            with item generation, 2 exclusive, 3 inclusive without item
            generation) and Delivery Control <code>E</code>. Testing in
            <strong>VA01</strong> confirmed the behaviour — a 200 order
            splitting into 173 + 27 with <code>R100</code> zeroing the free
            line, and with category 3 no separate line but <code>NRAB</code>
            deducting the free goods value from the main item. Exclusive free
            goods are left for the next class.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li>
              Free goods uses the <strong>same condition technique pattern</strong>
              as pricing — table → access sequence → condition type →
              procedure → determination
            </li>
            <li>
              <strong>Pro-rata</strong> rounds the proportionate result;
              <strong>Unit Reference</strong> counts whole units only;
              <strong>Whole Unit</strong> needs exact divisibility
            </li>
            <li>
              <strong>Category 1</strong> shows free goods as a separate
              line (R100 zeroes it); <strong>category 3</strong> keeps it
              inside the main item (NRAB deducts it)
            </li>
            <li>
              <strong>Minimum Quantity</strong> decides eligibility;
              <strong>From Quantity</strong> decides how much
            </li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> Exclusive free goods
            (Free Goods Category 2) and continuation of free goods.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture 88 Notes — Free Goods Condition Technique: Tables, Access
        Sequence, Condition Records &amp; Calculation Rules 🎓
      </p>
    </div>
  );
};

export default Freegoods88;
