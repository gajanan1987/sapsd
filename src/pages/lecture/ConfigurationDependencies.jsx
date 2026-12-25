import { useMemo, useState } from "react";

// Each step is [activity, transaction / IMG search, dependency or input, expected result].
// Standard study examples, not a transport sequence or release-specific configuration guide.
const flows = [
  { title: "Enterprise structure", group: "Foundation", version: "ECC / S/4HANA", test: "Create a sales order for sales area T100 / T1 / T1. Verify permitted plant T100.", steps: [
    ["Define company code", "OX02", "Company details and country", "Accounting organizational unit"],
    ["Define sales organization, channel and division", "OVX5 / SPRO", "Organizational design", "Sales organization, distribution channel, division"],
    ["Maintain organizational assignments", "SPRO — Sales and Distribution assignments", "Sales organization → company code; channel and division → sales organization", "Valid sales area"],
    ["Define plant and storage location", "OX10 / OX09", "Logistics organizational design", "Plant and storage location"],
    ["Assign plant", "SPRO — Assign plant to company code; Assign sales organization / distribution channel / plant", "Company code, plant, selling organization and channel", "Permitted delivering plant"],
    ["Configure shipping points", "SPRO — Define shipping point; Assign shipping point to plant", "Plant and shipping organization", "Shipping point available for determination"]
  ]},
  { title: "Customer / Business Partner", group: "Master Data", version: "Version-specific", test: "Create customer with sales area data, payer and company-code data; verify partner and payment terms in VA01.", steps: [
    ["Define customer account groups", "OBD2", "Customer types and required fields", "Account group and field selection"],
    ["Set number ranges", "XDN1 / SPRO", "Account group and numbering policy", "Customer number range assignment"],
    ["Configure BP integration (S/4HANA)", "SPRO — Customer/Vendor Integration", "BP grouping, role and account group mapping; compatible number ranges", "Customer/BP synchronization"],
    ["Configure partner determination", "VOPA", "Partner functions and assigned procedure", "Partner functions available in customer and sales documents"],
    ["Maintain master data", "BP (S/4HANA) / XD01 (classic ECC)", "General, company code and sales area data", "Customer ready for sales and billing"]
  ]},
  { title: "Material master", group: "Master Data", version: "ECC / S/4HANA", test: "Extend a material to plant T100 and sales organization T100/channel T1; validate order item and shipping data.", steps: [
    ["Define material type", "OMS2", "Material type and quantity/value update", "Material controls"],
    ["Set numbering", "MMNR", "Material type and number range", "Material number"],
    ["Maintain material", "MM01 / MM02", "Sales views, plant data, MRP views and accounting data", "Sales and logistics master data"],
    ["Maintain relevant logistics fields", "MM02", "Item category group, loading group, transportation group, checking group", "Inputs for item, shipping, route and ATP determination"],
    ["Optional customer-material info", "VD51", "Customer, sales area and material", "Customer-specific product data / plant proposal"]
  ]},
  { title: "Sales document and item category", group: "Sales", version: "ECC / S/4HANA", test: "Create OR with material item category group NORM. In standard setup, verify TAN.", steps: [
    ["Define sales document type", "VOV8", "Business process, number range, document controls", "Sales document behavior"],
    ["Define item category", "VOV7", "Pricing, billing relevance and schedule-line permissions", "Item behavior"],
    ["Maintain material item category group", "MM02", "Sales organization data", "Item category group"],
    ["Assign item categories", "VOV4", "Sales document type + item category group + usage + higher-level item category", "Default / permitted item category"],
    ["Test determination", "VA01 / VA03", "Order type and material", "Item category in order"]
  ]},
  { title: "Schedule line category", group: "Sales", version: "ECC / S/4HANA", test: "Create OR/TAN with a relevant MRP material and verify schedule line category, delivery relevance and confirmed quantity.", steps: [
    ["Define item category", "VOV7", "Schedule lines permitted", "Schedule line processing enabled"],
    ["Define schedule line category", "VOV6", "Movement type, delivery relevance, ATP, requirements and procurement controls", "Schedule line behavior"],
    ["Maintain MRP type", "MM02 — MRP 1", "Plant-specific planning design", "Material MRP type"],
    ["Assign schedule line categories", "VOV5", "Item category + MRP type (or configured fallback)", "Proposed schedule line category"],
    ["Test", "VA01 / VA03", "Order item and schedule lines", "Confirmed date / quantity and expected delivery or procurement behavior"]
  ]},
  { title: "Pricing and pricing procedure determination", group: "Pricing", version: "ECC / S/4HANA", test: "Set a valid customer/material price of 100; order quantity 10 should give base value 1,000 before other conditions.", steps: [
    ["Create condition tables", "V/03", "Business key fields", "Condition-record key combinations"],
    ["Define access sequences", "V/07", "Condition tables and search order", "Condition record search logic"],
    ["Define condition types", "V/06", "Access sequence, calculation type and condition class", "Price / discount / surcharge controls"],
    ["Define pricing procedure", "V/08", "Condition types, steps, counters, requirements and account keys", "Calculation sequence"],
    ["Maintain determination", "OVKK", "Sales area + customer pricing procedure + document pricing procedure", "Pricing procedure"],
    ["Maintain records (master data)", "VK11 / VK12", "Key combination, amount, validity and scales", "Valid price / discount"],
    ["Test pricing", "VA01 — Conditions / Analysis", "Order customer, material, date and quantity", "Net value and explanation of condition access"]
  ]},
  { title: "Tax determination", group: "Pricing", version: "Country / release-specific", test: "Compare two correctly configured tax classifications and verify condition analysis plus accounting tax code in billing.", steps: [
    ["Agree country tax design", "SPRO — Taxes / Basic Functions", "Departure/destination country and localization requirements", "Applicable tax procedure and classification design"],
    ["Maintain tax codes (FI)", "FTXP", "Country and tax procedure", "Valid tax code"],
    ["Maintain customer/material classification", "BP / XD02 / MM02", "Tax category and relevant tax classifications", "Tax inputs"],
    ["Maintain pricing tax condition and record", "V/06 / V/08 / VK11", "Tax condition, access and valid tax record", "Applicable tax rate / code"],
    ["Test", "VA01 / VF01 / VF03", "Order and bill", "Validated tax and accounting result"]
  ]},
  { title: "Partner and text determination", group: "Sales", version: "ECC / S/4HANA", test: "Assign a different ship-to and a customer delivery instruction; check the sales order and delivery.", steps: [
    ["Define partner functions and procedures", "VOPA", "Required partner roles, source and rules", "Partner procedure"],
    ["Assign procedure", "VOPA", "Relevant account group or document category/type setting", "Applicable partner determination"],
    ["Maintain partner relationships", "BP / XD02", "Sold-to, ship-to, payer and bill-to", "Partner master relationships"],
    ["Configure text procedure", "VOTXN", "Text types, access sequence and document assignment", "Text source and procedure"],
    ["Test", "VA01 / VA03 / VL03N", "Customer and reference document", "Partners and copied/proposed text"]
  ]},
  { title: "Plant, shipping point and picking location", group: "Shipping", version: "ECC / S/4HANA", test: "Enter an item with plant T100 and verify shipping point in the order and proposed storage location in delivery.", steps: [
    ["Maintain plant proposal data", "VD51 / BP / MM02", "Customer-material record, ship-to or material master (classic priority)", "Delivering plant"],
    ["Maintain shipping condition", "BP / VOV8", "Customer/partner proposal or order-type override", "Shipping condition"],
    ["Maintain loading group", "MM02", "Plant logistics data", "Loading group"],
    ["Assign shipping point", "OVL2", "Plant + shipping condition + loading group", "Shipping point"],
    ["Configure picking-location determination", "SPRO — Determine picking location", "Applicable rule, commonly shipping point + plant + storage condition", "Picking storage location"],
    ["Test", "VA01 / VL01N / VL03N", "Sales order and delivery", "Correct shipping point and picking location"]
  ]},
  { title: "Route and delivery scheduling", group: "Shipping", version: "ECC / S/4HANA", test: "Compare requested delivery date with material availability, loading, goods issue and confirmed delivery dates.", steps: [
    ["Define transportation zones and routes", "SPRO — Define routes", "Departure and destination zones, transit and transport lead times", "Route definition"],
    ["Maintain route determination", "SPRO — Maintain route determination", "Departure/destination country and zone + shipping condition + transportation group", "Proposed order route"],
    ["Maintain scheduling times and calendars", "SPRO — Delivery scheduling", "Pick/pack, loading, transit, transportation planning and working calendars", "Scheduling parameters"],
    ["Test dates", "VA01 / VA03 — Schedule lines", "Requested delivery date and ATP result", "Scheduled and confirmed dates"]
  ]},
  { title: "Transfer of Requirements (TOR)", group: "Planning", version: "ECC / S/4HANA", test: "Create a stock order and check whether the sales requirement appears in MD04 as expected.", steps: [
    ["Define requirements class and type", "SPRO — Define requirements classes/types", "Planning and account assignment strategy", "Requirements type linked to requirements class"],
    ["Maintain planning strategy / MRP data", "MM02 — MRP views", "Strategy group, MRP type and individual/collective requirements as applicable", "Requirements type determination inputs"],
    ["Maintain fallback determination", "SPRO — Determination of requirements types using transaction", "Item category and MRP type where applicable", "Requirements type"],
    ["Enable transfer where required", "VOV6 / SPRO", "Schedule line and requirements-class controls", "Requirements transfer"],
    ["Test", "VA01 / MD04", "Saved sales order", "Expected planning requirement"]
  ]},
  { title: "Availability check (ATP)", group: "Planning", version: "Classic ATP; aATP differs", test: "With 100 available and an order of 500, inspect confirmation using the configured scope, receipts and replenishment lead time; do not assume 100 is the only possible confirmation.", steps: [
    ["Maintain checking group", "MM02 — MRP 3", "Material/plant availability check", "Checking group"],
    ["Configure scope", "OVZ9", "Checking group + checking rule", "Included stock, receipts, issues and replenishment settings"],
    ["Check sales controls", "VOV6 / SPRO", "Schedule line and requirements class", "Availability check eligibility"],
    ["Inspect stock and receipts", "MMBE / MD04 / CO09", "Material and plant", "Stock and ATP supply/demand situation"],
    ["Test", "VA01 / VA02 — Availability", "Quantity, dates and scope", "Confirmed quantity/date"]
  ]},
  { title: "Delivery and goods issue", group: "Shipping", version: "ECC / S/4HANA", test: "Create and pick a delivery; post goods issue; confirm document flow and inventory change.", steps: [
    ["Define delivery types", "OVLK", "Header delivery controls", "Delivery type"],
    ["Define delivery item categories", "OVLP", "Picking, movement and delivery item controls", "Delivery item behavior"],
    ["Set sales-to-delivery copy control", "VTLA", "Source order, target delivery, item requirements", "Delivery copy logic"],
    ["Review movement and FI/MM setup", "VOV6 / OBYC", "Movement type, material valuation and account settings", "Goods issue posting prerequisites"],
    ["Execute", "VL01N / VL02N / VL03N", "Due order, picking and stock", "Delivery and material document"]
  ]},
  { title: "Billing and copy control", group: "Billing & FI", version: "ECC / S/4HANA", test: "Compare delivery-related billing before/after PGI with order-related billing; confirm that the selected process permits the expected invoice.", steps: [
    ["Set item billing relevance", "VOV7", "Order-related or delivery-related process", "Billing basis"],
    ["Define billing type", "VOFA", "Billing category, cancellation type and posting controls", "Billing type"],
    ["Maintain copy control", "VTFA / VTFL", "Source/target type, item category, billing requirement, pricing type and billing quantity", "Billable copy logic"],
    ["Review revenue account determination", "VKOA", "Account keys, account assignment groups and chart of accounts", "G/L proposal"],
    ["Test", "VF01 / VF04 / VF03", "Eligible order or delivery", "Billing document and expected accounting status"]
  ]},
  { title: "Revenue account determination", group: "Billing & FI", version: "ECC / S/4HANA", test: "Use practice G/L 500001 for revenue only if FI has created and approved it. Verify the invoice accounting document.", steps: [
    ["Configure account keys", "SPRO — Define account keys / V/08", "Pricing condition and posting purpose", "Account key assigned to condition"],
    ["Maintain customer assignment group", "BP / XD02", "Customer sales area billing data", "Customer account assignment group"],
    ["Maintain material assignment group", "MM02", "Material sales data", "Material account assignment group"],
    ["Maintain G/L and determination", "FS00 / VKOA", "Chart of accounts + sales organization + applicable assignment groups + account key", "Revenue/deduction G/L based on configured access"],
    ["Test billing", "VF01 / VF03 — Accounting", "Billing document and pricing conditions", "Accounting document or diagnostic for missing account"]
  ]},
  { title: "Free goods", group: "Advanced", version: "Classic SD", test: "Maintain an example buy 10/get 1 free record and verify inclusive vs exclusive behavior as configured.", steps: [
    ["Configure free goods condition technique", "SPRO — Free goods", "Tables, access, condition type and procedure", "Free goods search logic"],
    ["Assign procedure", "SPRO — Activate free goods determination", "Applicable sales area and pricing procedure indicators", "Free goods determination active"],
    ["Check free item controls", "VOV4 / VOV7", "Free goods item category and billing/pricing behavior", "Free item processing"],
    ["Maintain free goods record", "VBN1 / VBN2", "Qualifying quantity, free quantity and validity", "Free goods entitlement"],
    ["Test", "VA01", "Material and qualifying order quantity", "Free goods item / quantity"]
  ]},
  { title: "Material determination", group: "Advanced", version: "Classic SD", test: "Enter material A; check configured substitution to material B and any selection rules.", steps: [
    ["Configure material determination", "SPRO — Material determination", "Condition tables, accesses and types", "Search technique"],
    ["Set procedure and substitution reason", "SPRO — Material determination", "Document-type assignment and substitution rules", "Applicable procedure and behavior"],
    ["Maintain substitution", "VB11 / VB12", "Entered material, substitute and validity", "Material determination record"],
    ["Test", "VA01", "Original material and valid record", "Proposed or selected substitute"]
  ]},
  { title: "Output determination", group: "Advanced", version: "Classic or S/4HANA output control", test: "Create an order confirmation and verify output type, receiver, channel and processing status in the chosen framework.", steps: [
    ["Select supported output framework", "SPRO", "Release, application and existing setup", "Classic condition technique or SAP S/4HANA output control"],
    ["Classic setup (if applicable)", "NACE", "Application, output type, access and procedure assignment", "Classic output determination rules"],
    ["Classic records (if applicable)", "VV11 / VV21 / VV31", "Sales / delivery / billing application keys", "Valid output condition record"],
    ["S/4HANA output control (if applicable)", "OPD / relevant Fiori configuration", "Output type, receiver, channel, form and application rules", "Output parameter determination"],
    ["Test applicable framework", "VA03 / VL03N / VF03 — Output", "Saved document and output processing", "Output status and document delivery"]
  ]},
  { title: "Credit management", group: "Advanced", version: "Version-specific", test: "In a practice client only, set a small credit limit and create an order exceeding it. Verify credit status and authorized release process.", steps: [
    ["Select credit framework", "SPRO", "Classic ECC or SAP Credit Management", "Appropriate configuration scope"],
    ["Classic configuration (ECC)", "SPRO / OVA8", "Credit control area, risk category and credit group", "Automatic credit check"],
    ["Classic master (ECC)", "FD32", "Credit control area and customer limit", "Credit master data"],
    ["SAP Credit Management (S/4HANA)", "SPRO / BP — UKM000", "Credit segment, risk class, check rule and credit limit", "Credit management profile and segment data"],
    ["Test", "VA01 / VA03; release using applicable credit workflow", "Order value and credit exposure", "Credit check result / block if configured"]
  ]},
  { title: "Third-party sales / Individual purchase order", group: "Special Processes", version: "ECC / S/4HANA", test: "Third-party: vendor ships to customer; IPO: receive into own stock (often sales-order stock) then deliver. Compare document flows.", steps: [
    ["Define item and schedule categories", "VOV7 / VOV6", "Procurement, delivery and billing controls (e.g. TAS/CS for standard third-party)", "Process-specific item/schedule behavior"],
    ["Maintain category determination", "VOV4 / VOV5", "Order type, item category group, MRP type", "Automatic category proposal"],
    ["Check purchasing prerequisites", "SPRO / BP / MM02", "Supplier, purchasing organization, procurement and account assignment", "Purchasing integration"],
    ["Create order and procurement", "VA01 / ME53N / ME21N", "Sales order and generated purchase requisition where configured", "Purchase order"],
    ["Execute receipt/invoice and billing", "MIGO / MIRO / VL01N / VF01 (as applicable)", "Third-party vs IPO variant and billing relevance", "Expected logistics and billing document flow"]
  ]},
  { title: "Make-to-order, STO and intercompany", group: "Special Processes", version: "Variant / release-specific", test: "Test each separately: MTO production for a sales order; STO stock transfer; intercompany customer sale with intercompany billing.", steps: [
    ["MTO planning setup", "SPRO / MM02 / VOV6", "Planning strategy, requirements class and sales-order stock design", "Order-specific requirements"],
    ["MTO execution", "VA01 / MD04 / production or procurement transactions", "Sales order and planning", "Order-specific supply"],
    ["STO setup", "SPRO — Set up stock transport order", "Supplying/receiving plants, purchasing and delivery settings", "Permitted stock transfer"],
    ["Intercompany sales setup", "SPRO — Intercompany billing", "Cross-company supplying plant, internal customer, pricing and billing", "Internal billing process"],
    ["Test relevant variant", "ME21N / VA01 / VL02N / VF01 (as applicable)", "Configured process and documents", "Correct stock / customer / intercompany document flow"]
  ]},
  { title: "Consignment", group: "Special Processes", version: "Classic SD examples", test: "Execute fill-up, issue, return and pickup; verify stock ownership, special stock and billing for each.", steps: [
    ["Define order types", "VOV8", "Fill-up, issue, return and pickup (standard KB/KE/KR/KA examples)", "Process-specific order types"],
    ["Define and assign categories", "VOV7 / VOV4 / VOV6 / VOV5", "Billing, delivery, movement and requirements controls", "Item and schedule line determination"],
    ["Configure copy control", "VTLA / VTFL / VTFA as applicable", "Reference and billing eligibility", "Document transitions"],
    ["Execute process", "VA01 / VL01N / VL02N / VF01 as applicable", "Customer and material", "Customer consignment stock and applicable billing"],
    ["Verify special stock", "MMBE / VA03 / VF03", "Material, stock and document flow", "Expected ownership and billing"]
  ]},
  { title: "ALE / IDoc / EDI", group: "Integration", version: "Landscape-specific", test: "In a test client, send a permitted test message and inspect IDoc status and payload; reprocess only after resolving the error.", steps: [
    ["Define logical systems and interfaces", "BD54 / SPRO", "Approved sender/receiver landscape and message design", "Logical system identifiers"],
    ["Configure distribution model if ALE requires it", "BD64", "Sender, receiver and message type", "Distribution model"],
    ["Configure port and partner profile", "WE21 / WE20", "Technical destination, message type and process codes", "Partner communication rules"],
    ["Test and monitor", "WE19 / WE02 / WE05", "Authorized test IDoc", "IDoc and status"],
    ["Resolve and reprocess", "BD87", "Diagnosed error and corrected prerequisite", "Reprocessing result"]
  ]}
];

export default function ConfigurationDependencies() {
  const [group, setGroup] = useState("All modules");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(flows[0].title);
  const groups = ["All modules", ...new Set(flows.map(f => f.group))];
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return flows.filter(f => (group === "All modules" || f.group === group) &&
      (!term || [f.title, f.version, f.group, f.test, ...f.steps.flat()].join(" ").toLowerCase().includes(term)));
  }, [group, query]);
  const active = filtered.find(f => f.title === selected) || filtered[0];

  return (
    <section className="sd-dependencies" aria-label="Configuration dependency mapping">
      <style>{styles}</style>
      <div className="sd-dep-heading">
        <div><h2>Configuration Dependency Mapping</h2>
          <p>Follow the prerequisites, determination inputs, controls and test transaction for each SAP SD topic.</p></div>
        <strong>{flows.length} maps</strong>
      </div>
      <div className="sd-dep-filters">
        <input type="search" aria-label="Search configuration dependencies" placeholder="Search topic, T-code, input or scenario..." value={query} onChange={e => setQuery(e.target.value)} />
        <select aria-label="Filter by module" value={group} onChange={e => setGroup(e.target.value)}>
          {groups.map(g => <option key={g}>{g}</option>)}
        </select>
        <button type="button" onClick={() => {setQuery(""); setGroup("All modules"); setSelected(flows[0].title);}}>Reset</button>
      </div>
      <div className="sd-dep-layout">
        <nav className="sd-dep-sidebar" aria-label="Configuration topics">
          <p>{filtered.length} topics</p>
          {filtered.map(f => <button type="button" key={f.title} aria-pressed={active?.title === f.title} onClick={() => setSelected(f.title)}><span>{f.title}</span><small>{f.group}</small></button>)}
        </nav>
        {active ? <article className="sd-dep-detail">
          <header><span className="sd-dep-badge">{active.version}</span><h3>{active.title}</h3></header>
          <div className="sd-dep-process">
            {active.steps.map(([title, code, input, output], i) => <div className="sd-dep-step" key={title}>
              <span className="sd-dep-number">{i + 1}</span>
              <div className="sd-dep-body">
                <h4>{title}</h4><code>{code}</code>
                <dl><div><dt>Prerequisite / input</dt><dd>{input}</dd></div><div><dt>Expected result</dt><dd>{output}</dd></div></dl>
              </div>
            </div>)}
          </div>
          <div className="sd-dep-test"><h4>Practice scenario</h4><p>{active.test}</p></div>
          <p className="sd-dep-note">Standard study sequence, not a mandatory technical execution order. IMG search terms, standard values and transaction availability vary by release and process. Validate in your own practice system; coordinate FI/MM/Basis settings with the responsible team.</p>
        </article> : <p>No matching dependency maps. Try a different keyword.</p>}
      </div>
    </section>
  );
}

const styles = `
.sd-dependencies{margin:24px 0;color:#20333b;background:#fff;border:1px solid #dbe6e4;border-radius:12px;padding:20px;text-align:left;font-family:inherit;box-sizing:border-box}
.sd-dependencies *{box-sizing:border-box}
.sd-dep-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}
.sd-dep-heading h2{margin:0;font-size:24px;color:#16675e}
.sd-dep-heading p,.sd-dep-sidebar p{font-size:14px;color:#60747c;margin:8px 0 14px}
.sd-dep-heading strong,.sd-dep-badge{background:#e5f5eb;color:#16675e;border-radius:6px;padding:6px 10px;font-size:12px}
.sd-dep-filters{display:flex;gap:8px;flex-wrap:wrap;margin:4px 0 18px}
.sd-dep-filters input,.sd-dep-filters select,.sd-dep-filters button{border:1px solid #c3d5d1;border-radius:7px;padding:10px;font:inherit;min-width:0;background:#fff;color:#20333b}
.sd-dep-filters input{flex:1 1 260px}
.sd-dep-filters button{background:#16675e;color:white;cursor:pointer}
.sd-dep-layout{display:grid;grid-template-columns:minmax(210px,280px) minmax(0,1fr);gap:18px}
.sd-dep-sidebar{border:1px solid #dbe6e4;border-radius:8px;max-height:620px;overflow:auto;padding:10px;align-self:start}
.sd-dep-sidebar p{margin:2px 6px 9px}
.sd-dep-sidebar button{display:block;text-align:left;background:#fff;border:1px solid transparent;border-bottom-color:#e8efed;width:100%;padding:10px;border-radius:5px;color:#20333b;cursor:pointer;font:inherit}
.sd-dep-sidebar button span,.sd-dep-sidebar button small{display:block}
.sd-dep-sidebar button small{font-size:11px;margin-top:3px;color:#60747c}
.sd-dep-sidebar button[aria-pressed=true]{background:#e4f4ef;border-color:#8abbb0;color:#125f57;font-weight:700}
.sd-dep-detail{min-width:0;background:#f8fbfa;border:1px solid #dbe6e4;border-radius:8px;padding:18px}
.sd-dep-detail h3{font-size:20px;margin:12px 0 18px;color:#155d55}
.sd-dep-process{display:grid;gap:13px}
.sd-dep-step{display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;position:relative}
.sd-dep-step:not(:last-child):before{content:"";position:absolute;left:16px;top:34px;bottom:-13px;width:2px;background:#b5d7ce}
.sd-dep-number{position:relative;background:#16675e;color:#fff;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:700}
.sd-dep-body{background:#fff;border:1px solid #dbe6e4;border-radius:8px;padding:12px;min-width:0}
.sd-dep-body h4,.sd-dep-test h4{margin:0 0 8px;font-size:15px;color:#20333b}
.sd-dep-body code{display:inline-block;background:#e5f5eb;color:#166534;padding:4px 7px;border-radius:4px;font-size:12px;white-space:normal;overflow-wrap:anywhere}
.sd-dep-body dl{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 0;font-size:13px}
.sd-dep-body dt{font-weight:700;color:#16675e;margin-bottom:4px}
.sd-dep-body dd{margin:0;line-height:1.5;overflow-wrap:anywhere}
.sd-dep-test{background:#fff8e5;border:1px solid #eee0b2;border-radius:8px;padding:13px;margin-top:18px}
.sd-dep-test p,.sd-dep-note{font-size:13px;line-height:1.6;margin:0}
.sd-dep-note{color:#60747c;margin-top:12px}
@media(max-width:760px){.sd-dependencies{padding:12px}.sd-dep-layout{grid-template-columns:1fr}.sd-dep-sidebar{max-height:250px}.sd-dep-detail{padding:12px}.sd-dep-body dl{grid-template-columns:1fr}}
`;
