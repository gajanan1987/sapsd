const Hana1 = () => {
  return (
    <div className="lecture-common">
      <div className="header header-red">
        <h1>🚀 Lecture HANA 1 — Introduction to S/4HANA</h1>
        <p>
          SAP SD on S/4HANA | What S/4HANA means, why SAP built its own HANA
          database, the problems of third-party databases and how HANA
          solves them, brownfield vs. greenfield projects, the SD delta
          changes, and the course plan
        </p>
      </div>
      <div className="container">
        {/* <!-- Section 0: Context --> */}
        <div className="card">
          <h2><span className="badge">📌</span> About This Session</h2>
          <div className="callout blue">
            💡 This is the <strong>first lecture of the S/4HANA series</strong>,
            following the ECC SD course. It is mostly conceptual — there are
            no configuration steps yet — and ends with the course structure,
            timings and what the next class covers.
          </div>
          <div className="callout gold">
            📌 <strong>Terminology note:</strong> in the audio S/4HANA is
            often heard as "S four HANA", "Sperana" or "Esperanza", and the
            mobile-friendly user interface as "theory app" — these are
            <strong>S/4HANA</strong> and <strong>Fiori apps</strong>, and
            the notes use the correct names throughout.
          </div>
        </div>

        {/* <!-- Section 1: What does S/4HANA stand for --> */}
        <div className="card teal">
          <h2><span className="badge">1</span> What Does S/4HANA Stand For?</h2>
          <div className="four-grid">
            <div className="mini-card mc-blue">
              <h4>S</h4>
              <p><strong>Simple</strong> (can also be read as "Suite" — the instructor mentions both)</p>
            </div>
            <div className="mini-card mc-teal">
              <h4>4</h4>
              <p><strong>Fourth generation</strong> of the SAP business suite</p>
            </div>
            <div className="mini-card mc-orange">
              <h4>HANA</h4>
              <p><strong>High-performance analytic(al) appliance</strong></p>
            </div>
          </div>
          <div className="callout teal">
            💡 <strong>HANA is SAP's own database.</strong> Until HANA, SAP
            systems ran on <strong>third-party databases</strong>.
          </div>
          <p className="note-text">
            📌 Examples of third-party databases named in class: Oracle,
            MaxDB, MS SQL Server and IBM DB2 (the audio for this list is
            garbled, so treat the exact names as approximate).
          </p>
        </div>

        {/* <!-- Section 2: Disadvantages of third-party DB --> */}
        <div className="card red">
          <h2><span className="badge">2</span> Disadvantages of Third-Party Databases</h2>
          <div className="callout red">
            💡 <strong>Root cause: limited RAM capacity.</strong> When the
            third-party databases were designed, RAM was scarce, so every
            design decision worked around that limitation. Today there is
            no such limitation — and a database designed around it carries
            problems.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>#</th>
                <th>Disadvantage</th>
                <th>What It Means</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Designed for limited RAM</td>
                <td>The database was built to perform well on computers with limited RAM capacity</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Data stored only on HDDs</td>
                <td>Every read goes to the hard drives, which takes time</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Row-based data storage</td>
                <td>Extracting data for reports is very slow from row-based tables</td>
              </tr>
              <tr>
                <td>4</td>
                <td>Complex data model</td>
                <td>Unnecessary (redundant) tables exist, so the same data is updated in multiple tables — saving takes longer, and extracting means reading from all of them</td>
              </tr>
              <tr>
                <td>5</td>
                <td>Reactive data model</td>
                <td>Some reports and transactions must be run in the background and the result awaited — no live data</td>
              </tr>
            </tbody>
          </table>
          <div className="callout blue">
            📖 <strong>Reactive data model — examples:</strong> the
            <strong>MRP run</strong> has to be run in the background
            (often overnight, with the result seen next morning, depending
            on data volume), and a report for a <strong>full year</strong>
            of data likewise has to be run in the background and waited
            for.
          </div>
          <div className="callout gold">
            ⚠️ <strong>Net effect of all of the above: reporting is slow
              — there is a delay in reporting.</strong>
          </div>
        </div>

        {/* <!-- Section 3: Advantages of HANA --> */}
        <div className="card green">
          <h2><span className="badge">3</span> Advantages of the HANA Database</h2>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Third-Party Database Problem</th>
                <th>HANA Advantage</th>
                <th>Explanation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Limited RAM capacity</td>
                <td>No limitation on RAM capacity</td>
                <td>RAM capacity can equal HDD capacity</td>
              </tr>
              <tr>
                <td>Data only on HDDs</td>
                <td>In-memory processing</td>
                <td>Data is stored in RAM <em>also</em> (temporarily), so it can be extracted directly from RAM — extraction is very fast</td>
              </tr>
              <tr>
                <td>Row-based storage only</td>
                <td>Row-based <em>and</em> column-based storage</td>
                <td>See below</td>
              </tr>
              <tr>
                <td>Complex data model</td>
                <td>Simplified data model</td>
                <td>Unnecessary tables have been eliminated</td>
              </tr>
              <tr>
                <td>Reactive data model</td>
                <td>Proactive data model</td>
                <td>Transactions and reports run <strong>live</strong> — supports OLTP (Online Transactional Processing) and OLAP (Online Analytical Processing)</td>
              </tr>
            </tbody>
          </table>
          <h3>Row-Based and Column-Based Together</h3>
          <div className="compare-grid">
            <div className="compare-col cc-calc">
              <h4>Row-based tables</h4>
              <ul>
                <li>When a transaction or data is saved, the system saves it in row-based tables first</li>
                <li><strong>Faster to save</strong></li>
              </ul>
            </div>
            <div className="compare-col cc-base">
              <h4>Column-based tables</h4>
              <ul>
                <li>In the back end the system also stores the data in column-based tables, in a <strong>compressed mode</strong> (so it doesn't take much more space)</li>
                <li><strong>Faster to extract</strong></li>
              </ul>
            </div>
          </div>
          <div className="callout green">
            ✅ <strong>OLTP</strong> = online (live) transactional
            processing — any transaction can be executed live;
            <strong>OLAP</strong> = online analytical processing — live
            analysis and reporting. HANA supports both.
          </div>
        </div>

        {/* <!-- Section 4: Versions --> */}
        <div className="card orange">
          <h2><span className="badge">4</span> S/4HANA Versions</h2>
          <div className="callout orange">
            💡 A new S/4HANA version is released <strong>roughly every
              year</strong>. The current version at the time of the lecture
            was <strong>2025</strong>, with <strong>2023</strong> mentioned
            as the previous one.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Versions Mentioned (newest to oldest)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>2025 (current), 2023, 2022, 2021, 1909, 1809, 1709, 1610, 1511, 1503</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 The list is as dictated; releases such as 2020 and 2024 were
            not read out, so verify the exact release list against SAP's
            documentation before quoting it in an interview.
          </p>
        </div>

        {/* <!-- Section 5: Types of projects --> */}
        <div className="card purple">
          <h2><span className="badge">5</span> Types of Projects in S/4HANA</h2>
          <div className="compare-grid">
            <div className="compare-col cc-calc">
              <h4>1. Migration / Brownfield</h4>
              <ul>
                <li><strong>Converting existing SAP ECC clients to S/4HANA</strong></li>
                <li>Existing configuration and data are carried over; changes are made on top</li>
                <li>The overwhelming majority of projects (about <strong>90%</strong>)</li>
              </ul>
            </div>
            <div className="compare-col cc-base">
              <h4>2. Greenfield</h4>
              <ul>
                <li><strong>A new implementation in S/4HANA</strong> — from scratch, directly on an S/4HANA server</li>
                <li>Either <strong>non-SAP clients → S/4HANA</strong>, or <strong>existing SAP clients</strong> who want a fresh start and don't want to convert ECC configuration or data</li>
                <li>About <strong>10%</strong> of cases</li>
              </ul>
            </div>
          </div>
          <div className="callout purple">
            ❓ <strong>Why would an existing ECC client choose
              greenfield?</strong> Some clients have run SAP for 20–30 years;
            employees and support partners have changed several times, so
            there is no proper documentation of who changed what, and
            customizing and enhancements have become confusing. They would
            rather implement fresh with new requirements than carry past
            configuration forward.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Term</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Migration</td><td>Converting clients from ECC to S/4HANA</td></tr>
              <tr><td>Upgrade</td><td>A different thing: moving <strong>version to version</strong>, or from one <strong>enhancement package to another</strong> within ECC</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Section 6: Why migration in resume --> */}
        <div className="card gold">
          <h2><span className="badge">6</span> Why a Migration Project Matters for Your Resume</h2>
          <div className="callout gold">
            💡 SAP has announced that it will stop supporting ECC after
            <strong>end of 2027</strong> (the instructor: December 2027,
            with support ending from 2028, possibly with a few months'
            grace). Clients are therefore converting ECC to S/4HANA, and
            migration projects are expected for roughly the next
            <strong>1½ years</strong>.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Advantage of Having a Migration Project on the Resume</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>More interview calls</td><td>Migration skills are in demand right now</td></tr>
              <tr><td>Easier entry into SAP</td><td>Fresh candidates can enter through migration work</td></tr>
              <tr><td>Easier interviews</td><td>Interviewers focus on the migration process and mostly <strong>skip ECC questions</strong></td></tr>
            </tbody>
          </table>
          <div className="callout blue">
            🔁 <strong>During this transition</strong> a consultant needs
            knowledge of <strong>both ECC and S/4HANA</strong>, because
            clients still on ECC are in the process of moving. After 2027
            only S/4HANA clients are expected.
          </div>
          <div className="callout">
            📌 <strong>Accuracy note:</strong> the "no support after 2027"
            wording is the instructor's simplification — SAP's published
            position is that mainstream maintenance for ECC ends in 2027,
            with paid extended maintenance available afterwards. Check
            SAP's current announcements for the exact dates.
          </div>
        </div>

        {/* <!-- Section 7: SD delta changes --> */}
        <div className="card indigo">
          <h2><span className="badge">7</span> SD Delta Changes — ECC to S/4HANA</h2>
          <div className="callout indigo">
            💡 <strong>Delta changes</strong> = what changes in the SD
            module when moving from ECC to S/4HANA. These are the topics
            that will be covered.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>ECC</th>
                <th>S/4HANA</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Customer master (and vendor master)</td>
                <td><strong>Business Partner (BP)</strong></td>
                <td>The way customers are created changes — transaction <span className="tcode">BP</span>. Vendor master, employee master and contacts are also converted to BP</td>
              </tr>
              <tr>
                <td>Credit management</td>
                <td><strong>FSCM Credit Management</strong></td>
                <td>Shifted to FSCM (Finance Supply Chain Management) with additional functionality; integrated with FI–SD</td>
              </tr>
              <tr>
                <td>Rebate management</td>
                <td><strong>Settlement Management</strong></td>
                <td>The rebate concept is converted to settlement management</td>
              </tr>
              <tr>
                <td>Output determination</td>
                <td><strong>BRF (Business Rule Framework)</strong></td>
                <td>Output management is based on BRF</td>
              </tr>
              <tr>
                <td>ATP (Available To Promise)</td>
                <td><strong>Advanced ATP</strong></td>
                <td>Newly introduced</td>
              </tr>
              <tr>
                <td>Returns</td>
                <td><strong>Advanced Returns Management</strong></td>
                <td>Newly introduced</td>
              </tr>
              <tr>
                <td>SAP GUI transactions only</td>
                <td><strong>Fiori apps</strong></td>
                <td>See section 8</td>
              </tr>
              <tr>
                <td>BDC / BAPI data upload</td>
                <td><strong>LTMC / "Migrate Your Data"</strong></td>
                <td>See section 9</td>
              </tr>
              <tr>
                <td>Tables and T-codes</td>
                <td><strong>Table changes and T-code changes</strong></td>
                <td>Covered as normal delta changes</td>
              </tr>
              <tr>
                <td>Pricing</td>
                <td>Changes in tables, plus new fields</td>
                <td>Pricing procedure goes from <strong>16 fields to 18</strong> (as spoken)</td>
              </tr>
            </tbody>
          </table>
          <div className="callout red">
            ⚠️ <strong>Scope rule for greenfield:</strong> only the
            <strong>changes</strong> are discussed — concepts with no
            change (e.g., most of pricing) are not repeated. Topics that
            <em>are</em> covered because they changed: BP, credit
            management, ATP/advanced ATP, BRF, settlement management and
            advanced returns management.
          </div>
        </div>

        {/* <!-- Section 8: Fiori --> */}
        <div className="card cyan">
          <h2><span className="badge">8</span> Fiori Apps</h2>
          <div className="callout cyan">
            💡 <strong>Fiori apps</strong> let users run transactions
            from <strong>any device</strong>, including a <strong>mobile
              phone</strong> — which SAP GUI in ECC could not do.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Benefit</th>
                <th>Explanation</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Device-compatible</td><td>Works on any device; users can create and view transactions from mobile</td></tr>
              <tr><td>User-friendly</td><td>Simpler, more intuitive screens</td></tr>
              <tr><td>Role-based, all in one place</td><td>Every transaction/screen a user is responsible for is provided together — no need to search or remember T-codes</td></tr>
            </tbody>
          </table>
          <p className="note-text">
            📌 Consultants develop and configure the apps for each user
            role.
          </p>
        </div>

        {/* <!-- Section 9: LTMC --> */}
        <div className="card pink">
          <h2><span className="badge">9</span> LTMC — Legacy Transfer Migration Cockpit ("Migrate Your Data")</h2>
          <div className="callout pink">
            💡 In ECC, data was uploaded with <strong>BDC</strong> and
            <strong>BAPI</strong> programs. S/4HANA provides a ready-made,
            user-friendly tool: the <strong>Legacy Transfer Migration
              Cockpit (LTMC)</strong> — predefined for common data, so data
            can be migrated by following steps.
          </div>
          <div className="callout blue">
            ❓ <strong>Student question: is LTMC outdated?</strong> Yes as
            a <em>T-code</em> — <span className="tcode">LTMC</span> is no longer
            used. The <strong>process continues as a Fiori app named
              "Migrate Your Data"</strong> (earlier known as DMC — the Data
            Migration Cockpit), still informally called the legacy transfer
            migration cockpit.
          </div>
          <div className="stepper">
            <div className="step">Open the <strong>Migrate Your Data</strong> app.</div>
            <div className="step">Create a <strong>migration project</strong>.</div>
            <div className="step">Follow the predefined steps — download the <strong>template</strong>, maintain the data in it, upload it and process it.</div>
          </div>
          <div className="callout green">
            ✅ <strong>Not only for consultants:</strong> end users can also
            use it in day-to-day business (for example, to load 100 new
            customers from a template) — a point worth including when
            giving user training.
          </div>
        </div>

        {/* <!-- Section 10: Course plan --> */}
        <div className="card brown">
          <h2><span className="badge">10</span> Course Plan — What Will Be Covered and How</h2>
          <div className="stepper">
            <div className="step"><strong>First: the migration project (brownfield)</strong> — the complete process, start to end, so students can add it to their resume and attend migration-related interviews.</div>
            <div className="step"><strong>Then: greenfield implementation</strong> — delta changes only (BP, credit management, ATP, BRF, settlement management, advanced returns management, Fiori etc.).</div>
          </div>
          <div className="callout brown">
            💡 <strong>Next class:</strong> the migration process and
            <strong>landscape transformation</strong> — an ECC landscape
            can't be reused for S/4HANA, so the client has to purchase a new
            landscape; how the transformation happens is covered next.
          </div>
          <h3>Housekeeping — Batch Logistics</h3>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Days</td><td>Weekend classes — Saturday and Sunday</td></tr>
              <tr><td>Timings (planned)</td><td>Saturday <strong>7–9 AM</strong> (for working people; to be confirmed), Sunday <strong>9–11 AM</strong> (sometimes up to 11:30)</td></tr>
              <tr><td>Duration</td><td>About <strong>3 months</strong>, roughly 12–14 weekends (the exact figure was unclear in the audio); could shorten if sessions are extended to 11:30</td></tr>
              <tr><td>Evening slots</td><td>Not possible; mornings can be pre-poned (e.g., 7–9 or 8–10)</td></tr>
              <tr><td>Festival holidays on a weekend day</td><td>Covered the next day, with slightly longer sessions</td></tr>
              <tr><td>Material</td><td>Notes are provided every day; <strong>recordings are not provided</strong></td></tr>
              <tr><td>Start</td><td>Regular classes begin next weekend, once the migration practice server is ready</td></tr>
              <tr><td>SAP Activate methodology</td><td>Not part of the course; the instructor will try to share notes</td></tr>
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
              <tr><td>What does S/4HANA stand for?</td><td>S = Simple (suite), 4 = fourth generation, HANA = High-performance Analytic Appliance</td></tr>
              <tr><td>What is HANA?</td><td>SAP's own database; before HANA, SAP ran on third-party databases such as Oracle or DB2</td></tr>
              <tr><td>Why did SAP develop its own database?</td><td>To overcome the problems of third-party databases, which were designed around limited RAM capacity</td></tr>
              <tr><td>What are the disadvantages of third-party databases?</td><td>Designed for limited RAM; data only on HDDs; row-based storage (slow extraction); complex data model with unnecessary tables; reactive data model (background runs); result — slow reporting</td></tr>
              <tr><td>What are the advantages of the HANA database?</td><td>No RAM limitation; in-memory processing; row- and column-based storage; simplified data model; proactive data model with live transactions and reporting</td></tr>
              <tr><td>Explain row-based and column-based storage in HANA.</td><td>Data is saved in row-based tables (faster to save) and also stored in compressed column-based tables in the back end (faster to extract)</td></tr>
              <tr><td>What are OLTP and OLAP?</td><td>Online Transactional Processing (live transactions) and Online Analytical Processing (live analysis/reporting); HANA supports both</td></tr>
              <tr><td>Why do MRP runs and yearly reports run in the background in ECC?</td><td>Because the third-party database is reactive — live data isn't available, so results come after the background run</td></tr>
              <tr><td>What are the types of S/4HANA projects?</td><td>Migration (brownfield) — converting ECC clients to S/4HANA; and greenfield — a new implementation</td></tr>
              <tr><td>Why would a client choose greenfield instead of migration?</td><td>Long-running ECC clients with changed staff and support partners, no documentation, and confusing customizing may prefer a fresh implementation without past configuration</td></tr>
              <tr><td>What is the difference between migration and upgrade?</td><td>Migration converts ECC to S/4HANA; upgrade moves version to version or from one enhancement package to another within ECC</td></tr>
              <tr><td>What are the main SD delta changes in S/4HANA?</td><td>Customer/vendor master → BP; credit management → FSCM; rebate → settlement management; output determination → BRF; advanced ATP; advanced returns management; Fiori apps; LTMC/Migrate Your Data; table and T-code changes</td></tr>
              <tr><td>What replaced BDC/BAPI for data upload?</td><td>The Legacy Transfer Migration Cockpit — now the "Migrate Your Data" Fiori app (formerly DMC)</td></tr>
              <tr><td>What are Fiori apps?</td><td>User-friendly, role-based apps usable on any device including mobile, bringing a user's transactions together in one place</td></tr>
              <tr><td>Is the LTMC T-code still used?</td><td>No — the process continues in the "Migrate Your Data" Fiori app</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: T-codes --> */}
        <div className="card teal">
          <h2>
            <span className="badge">🔢</span> Important Transaction Codes &amp;
            Purpose
          </h2>
          <div className="callout teal">
            💡 This session was conceptual; only a couple of transactions
            and apps were named.
          </div>
          <table className="table-reponsive">
            <thead>
              <tr>
                <th>T-Code / App</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><span className="tcode">BP</span></td><td>Business Partner — the S/4HANA way to create customers (and vendors, employees, contacts), replacing separate customer and vendor master transactions</td></tr>
              <tr><td><span className="tcode">LTMC</span></td><td>Legacy Transfer Migration Cockpit — no longer used as a T-code; its process lives on in the Fiori app "Migrate Your Data"</td></tr>
              <tr><td>Fiori app "Migrate Your Data"</td><td>Create migration projects and migrate data from legacy to S/4HANA using templates (earlier DMC)</td></tr>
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
              <tr><td>S/4HANA</td><td>Simple, 4th generation, HANA database</td></tr>
              <tr><td>HANA</td><td>High-performance analytic appliance; SAP-owned database</td></tr>
              <tr><td>Third-party DB problems</td><td>Limited RAM; HDD-only; row-based; complex data model; reactive data model</td></tr>
              <tr><td>HANA benefits</td><td>No RAM limit; in-memory; row + column (compressed); simplified model; proactive (OLTP + OLAP)</td></tr>
              <tr><td>Versions dictated</td><td>2025 (current), 2023, 2022, 2021, 1909, 1809, 1709, 1610, 1511, 1503</td></tr>
              <tr><td>Project types</td><td>Brownfield/migration (~90%), greenfield (~10%)</td></tr>
              <tr><td>ECC end of support</td><td>End of 2027 (per the instructor) — migration projects expected for ~1½ years</td></tr>
              <tr><td>Pricing procedure</td><td>16 fields in ECC → 18 in S/4HANA (as spoken)</td></tr>
              <tr><td>Batch timing</td><td>Saturday 7–9 AM (tentative), Sunday 9–11 AM; ~3 months</td></tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Extra: Summary --> */}
        <div className="card">
          <h2><span className="badge">📝</span> Summary</h2>
          <p>
            This first S/4HANA lecture explained the name — <strong>S</strong>
            for Simple, <strong>4</strong> for fourth generation,
            <strong>HANA</strong> for high-performance analytic appliance,
            SAP's own database. Third-party databases were designed around
            limited RAM, which led to HDD-only storage, row-based tables with
            slow extraction, a complex data model full of redundant tables,
            and a reactive model that forced reports and MRP runs into the
            background — making reporting slow. HANA reverses each point:
            no RAM limit, in-memory processing, row and compressed column
            storage, a simplified data model and a proactive model with live
            OLTP and OLAP. The lecture then listed recent S/4HANA versions
            and the two project types — <strong>migration (brownfield)</strong>,
            converting ECC clients, and <strong>greenfield</strong>, a fresh
            implementation — explaining why migration experience on a
            resume brings more calls, easier entry and easier interviews as
            ECC support ends. The <strong>SD delta changes</strong> were
            previewed: Business Partner, FSCM credit management, settlement
            management, BRF output management, advanced ATP, advanced
            returns, Fiori apps and the Migrate Your Data cockpit. The
            session closed with the course plan — migration in full first,
            then greenfield deltas — and the weekend batch logistics.
          </p>
        </div>

        {/* <!-- Best Practice / Next Class --> */}
        <div className="card">
          <h2><span className="badge">⭐</span> Key Takeaways &amp; Next Class</h2>
          <ul>
            <li><strong>Every HANA advantage answers a third-party database limitation</strong> — RAM, HDD, row storage, redundant tables, background runs</li>
            <li><strong>Save in rows, read from columns</strong> — HANA keeps both, which is why saving and reporting are both fast</li>
            <li><strong>Migration ≠ upgrade</strong> — migration converts ECC to S/4HANA; upgrade is version-to-version within ECC</li>
            <li><strong>~90% migration, ~10% greenfield</strong> — and greenfield is covered by deltas only</li>
            <li><strong>Learn both ECC and S/4HANA</strong> during the transition period</li>
            <li><strong>Memorise the SD delta list</strong>: BP, FSCM credit, settlement management, BRF, advanced ATP, advanced returns, Fiori, Migrate Your Data</li>
          </ul>
          <div className="callout green">
            📅 <strong>Next class:</strong> the migration process and
            landscape transformation (ECC landscape → new S/4HANA
            landscape), starting with regular weekend sessions once the
            migration server is ready.
          </div>
        </div>
      </div>
      <p className="footer-note">
        Lecture HANA 1 Notes — Introduction to S/4HANA 🎓
      </p>
    </div>
  );
};

export default Hana1;
