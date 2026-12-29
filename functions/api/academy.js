const examples=[["Browser request", "TCP segments", "IP packets", "Link frames", "A school timetable returns a 404. The request reached a web service, so check the path and correct publication folder first. A disconnected cable would prevent the response itself. Compare the symptom with a device that has no link indicator."], ["192.168.8.78", "/26 prefix", "Block 64–127", "62 hosts", "Divide 78 by 64 and discard the fraction. Multiply 1 by 64 to get the lower boundary 64. The next block begins at 128, so 127 is broadcast. Reserving the first and last addresses leaves 65–126."], ["Student PC", "Switch", "Router", "Internet", "When all PCs can reach a shared local printer but none can reach the internet, start with the shared gateway and upstream service. Changing printer drivers would not account for the pattern. Compare one wired and one wireless device before drawing a conclusion."], ["File request", "Check role", "Grant access", "Log review", "A class teacher needs to enter marks while a parent only needs an individual report. Use separate views. Check permissions with test accounts and confirm that removing access stops future visits. Keep an independent recovery copy."], ["Fault report", "Observation", "One change", "Retest", "An external screen works but the laptop screen is blank. This narrows the fault to a display setting, backlight or internal display path. Check settings before recommending parts. Record the exact test and avoid quoting a part as faulty without confirmation."], ["Invitation", "Cost sheet", "Briefing", "Shared folder", "A workshop costs 130000 for 20 places. Divide the total by the planned attendance to obtain 6500 per person. Link the budget to the presentation and check that the figures on the slide still agree after editing the spreadsheet."], ["Search result", "Service page", "Quote form", "Confirmation", "A visitor on a phone should see the service and location before scrolling. Put a labelled quote button near the price. After submission, show a reference only if the server saved the request. Test what the visitor sees if the connection drops."], ["Save work", "Back up", "Update", "Verify", "Before an operating system change, open a restored file on another device. Record the applications and settings needed afterwards. After updating, test sign-in, printing and file access. A successful reboot alone does not confirm that work can resume."], ["Students", "Student ID", "Enrolments", "Class list", "Student 12 has two enrolments and student 13 has one. An inner join returns three rows even though there are only two people. Use COUNT(DISTINCT StudentID) for the count of enrolled people. A student without a match requires a left join to remain visible."], ["Examples", "Features", "Prediction", "Review", "A rule flags 12 messages and 9 are genuine enquiries. Its precision is 9 divided by 12, or 75 percent. If there were 15 genuine enquiries in total, recall is 9 divided by 15, or 60 percent. Check both before relying on the rule."], ["Keyboard", "Processor", "Screen", "Saved file", "A typed letter is visible before you save. Close an unsaved practice document and compare it with a saved copy after reopening the app. Automatic saving varies by app, so check the folder and modification time instead of assuming that the work is safe."], ["Source rows", "Clean data", "Group totals", "Reconcile", "A report shows 70000 for East and 45000 for West. The source total is 120000. Check for a blank branch or an active filter accounting for the missing 5000. Avoid adjusting the displayed total without correcting the source."], ["Headline", "Benefit", "Class date", "Contact", "Reduce a poster to phone size. If the logo dominates and the date disappears, enlarge the date and move the logo into the margin. Compare both versions at the same scale. Ask someone to report the date and next step without reading prompts."], ["Quantity", "Unit price", "Multiply", "Receipt", "For quantities [2, 1] and prices [3000, 500], line totals are 6000 and 500. Initialise the running total once before the loop. Resetting it inside the loop would leave only 500. Write a test expecting 6500."], ["Input field", "Read value", "Check range", "Show quote", "With a rate of 5000, two units should display 10000. Use Number.isInteger(q) and q > 0 to reject 1.5 and negative quantities. Keep the displayed currency separate from the numeric calculation. Use textContent when rendering the result."], ["Test camera", "PoE switch", "Recorder", "Playback", "One 2 Mbps camera produces 0.25 MB each second. Multiply by 86400 seconds for 21600 MB per day. Two identical cameras require approximately 43.2 GB daily. Allow for overhead and confirm the actual recorded duration in a controlled lab."], ["Requirements", "Board layout", "Parts list", "Bench test", "A board with two slots already holding two 4 GB modules cannot accept two extra sticks. For a 16 GB target, confirm support for two compatible 8 GB modules. Check the memory type and board limits before ordering."], ["Invoice 90k", "Receipt 60k", "Balance 30k", "Reconcile", "A second payment of 30000 completes the sale. The customer balance should be zero and total receipts should equal 90000. Compare the invoice, both receipts and bank deposits. Do not count an invoice and its settlement as separate sales."], ["200 visits", "40 samples", "10 requests", "4 sales", "Four sales from 200 visitors gives a visit-to-sale rate of 2 percent. Four sales from 40 sample users gives 10 percent. Define the denominator before comparing channels. Examine the step with the largest loss before changing the offer."], ["Task brief", "Draft", "Fact check", "Final edit", "A fictional brief includes a date and place but no fee. If a generated flyer invents a price, remove it and request a placeholder. Compare the second draft against a list of supplied facts and count unsupported details before accepting it."], ["Collect marks", "Enter data", "Calculate", "Present", "Four scores totalling 260 give an average of 65. Replacing 80 with zero changes the mean to 45. Clearing that cell gives 60 because only three numbers remain. Distinguish absence from a true zero before presenting a chart."], ["PC A · .11", "Switch", "PC B · .12", "Reply", "Both hosts see 192.168.10.0 as local with a /24 prefix. Changing the second address to 192.168.20.12 makes it remote. Without a gateway, delivery fails. Restore the original value and verify that the same test now succeeds."]]
const catalog=[
 [
  "Complete OSI Model",
  20000,
  "Ilk7UXzV_Qc",
  "Networks",
  [
   [
    "Physical layer",
    "A network cable carries signals. An unlit link indicator can point to a disconnected cable, a disabled port or a power problem. Establish a working link before changing IP settings.",
    "Draw the path from a laptop to its switch. Mark a place where a loose plug could interrupt it.",
    "Where would you investigate lost electrical signals?"
   ],
   [
    "Data link layer",
    "Frames carry traffic across one local link. A switch learns which port leads to each source MAC address. The next router builds a new frame for the following link.",
    "Sketch two PCs and a switch. Trace a frame and label its local destination.",
    "Which layer handles local frames and MAC addressing?"
   ],
   [
    "Network layer",
    "IP packets cross networks. A router compares the destination to its routes, choosing the most specific matching prefix. Local delivery and routing are different jobs.",
    "Add a router and a second network. Trace where the destination MAC changes while the remote IP stays the same.",
    "Which layer chooses a route between networks?"
   ],
   [
    "Transport layer",
    "TCP uses ports, ordering and retransmission. Above transport, the session layer coordinates conversations, presentation describes representation and application includes HTTP. A 404 response means a web service replied.",
    "Make a seven-row guide. For each layer give a job and example, then explain why replacing a cable is unlikely to fix a 404.",
    "Where does TCP reorder arriving segments?"
   ]
  ]
 ],
 [
  "IP Addressing and Subnetting",
  35000,
  "6Q0wi6emR5k",
  "Networks",
  [
   [
    "IPv4 address",
    "Four octets written in decimal represent 32 bits. Each octet runs from 0 to 255. A device also needs a prefix to decide which destinations are local.",
    "Write 192.168.8.12 as four octets and explain why 192.168.8.300 is invalid.",
    "What identifies an IPv4 interface with four octets?"
   ],
   [
    "Subnet mask",
    "A /26 prefix reserves 26 network bits and leaves six host bits. Its mask is 255.255.255.192. Subtract the last mask octet from 256 to find a block size of 64.",
    "List the /26 boundaries within a /24. Check for 0, 64, 128 and 192.",
    "What separates network bits from host bits?"
   ],
   [
    "Network address",
    "Host bits all zero identify the subnet. For 192.168.8.78/26 the block runs from .64 to .127. The usual host range is .65 through .126 because .127 is broadcast.",
    "Find the block for .142/26. Verify .128 through .191 and 62 ordinary hosts.",
    "Which address has every host bit set to zero?"
   ],
   [
    "Default gateway",
    "When no more specific route matches, a host sends off-subnet traffic to a router on its own link. Its address must be reachable locally.",
    "Plan four /26 labs and allocate each first usable address to its router. Check for duplicate assignments and overlapping blocks.",
    "What is the usual next hop for an unfamiliar remote network?"
   ]
  ]
 ],
 [
  "Computer Networking",
  80000,
  "IPvYjXCsTg8",
  "Networks",
  [
   [
    "Switch",
    "A switch connects wired devices on a local network. Its forwarding table associates learned MAC addresses with ports. A local printer can work even when the internet is down.",
    "Draw a school office with three PCs and a printer. Count the ports including the router uplink.",
    "Which device forwards local frames between wired ports?"
   ],
   [
    "Router",
    "A router connects IP networks. Two labs can use separate subnets while sharing one upstream connection. A route describes where to forward a matching destination.",
    "Add another lab and label the gateway for each subnet.",
    "Which device forwards packets across subnet boundaries?"
   ],
   [
    "DHCP",
    "A lease supplies an address for a limited time. It can also supply a gateway and DNS server. Keep static printer addresses outside the dynamic pool or reserve them.",
    "Plan a pool from .50 to .99. Count 50 leases and reserve .10 for a printer.",
    "Which service automatically leases IP settings?"
   ],
   [
    "DNS",
    "A resolver finds records for names. If an approved service works by address but name lookup fails, inspect resolver settings. An HTTP error is evidence that a server answered.",
    "Create a troubleshooting chart for no link, no lease, no name resolution and a missing page. Include one check at each step.",
    "Which service maps host names to address records?"
   ]
  ]
 ],
 [
  "Cybersecurity Fundamentals",
  80000,
  "spMYZHepjko",
  "Security",
  [
   [
    "Confidentiality",
    "Limit records to people who need them. A school register shared with anyone who has a link can expose every pupil. Restrict access to named staff and review sharing regularly.",
    "Using imaginary records, list who should see marks and who only needs attendance.",
    "Which goal prevents unauthorised reading?"
   ],
   [
    "Integrity",
    "A correct record remains trustworthy when changes are authorised and traceable. Version history can identify an accidental edit and help restore the intended value.",
    "Edit a fictional mark and record the reason, date and reviewer.",
    "Which goal concerns unauthorised changes?"
   ],
   [
    "Availability",
    "A backup helps only if restoration works. Keep a separate copy and practise restoring to a different location. Compare a few known records with the original.",
    "Write a recovery checklist for a lost laptop using fictional data.",
    "Which goal concerns restoring access after an outage?"
   ],
   [
    "Multi-factor authentication",
    "A stolen password alone should not grant access. A second factor such as a security key adds another check. Deny unexpected prompts and report suspicious messages through a known channel.",
    "Prepare a staff briefing covering suspicious links, sign-in prompts, reporting and recovery. Use no real passwords.",
    "Which control requires a second form of evidence at sign-in?"
   ]
  ]
 ],
 [
  "Computer Repair and Maintenance",
  120000,
  "_RpBzt3uocE",
  "Hardware",
  [
   [
    "Intake record",
    "A symptom is what the user observes. A cause is an explanation to test. Record the exact symptom, recent changes and permission to handle files before repair.",
    "Write a ticket for a laptop that starts but has a blank screen. Separate observations from guesses.",
    "What documents the original fault and consent?"
   ],
   [
    "External check",
    "Start with non-invasive checks. A missing image may be a monitor input mismatch or loose cable. Stop if there is burning, liquid damage or a swollen battery. Leave power supply repairs to trained technicians.",
    "List the external display and power indicators you would inspect without opening the case.",
    "Which step checks connectors before disassembly?"
   ],
   [
    "Isolation test",
    "Change one variable at a time. A known-good compatible display can separate a panel symptom from a system problem. Record results before trying another change.",
    "Compare a working external display with a blank internal one. List two remaining possible causes.",
    "Which test changes a single factor to narrow the cause?"
   ],
   [
    "Handover report",
    "Repeat the original task after repair. Record the action, test result, limitations and any backup advice. Remove temporary access and return the device securely.",
    "Build a one-page service report for the ticket. Include the customer acceptance check.",
    "Which document summarises repair results for the owner?"
   ]
  ]
 ],
 [
  "Microsoft Office 365",
  85000,
  "prA75mu3arc",
  "Office",
  [
   [
    "Word",
    "Styles distinguish headings from paragraphs and make long documents easier to reorganise. A PDF preserves the layout for a reader while the editable original remains available.",
    "Create an invitation with a date, venue and heading. Export it and check the page break.",
    "Which application is suited to a formatted invitation?"
   ],
   [
    "Excel",
    "A formula recalculates when input cells change. Put quantities and unit costs in separate numeric columns, multiply each row and sum the totals.",
    "Budget 20 pens at UGX 500 each. Change the quantity to 25 and check for UGX 12,500.",
    "Which application recalculates a budget from cell references?"
   ],
   [
    "PowerPoint",
    "Build one argument per slide. A readable chart communicates a comparison faster than a dense table. Put explanatory detail in speaker notes.",
    "Create slides for a workshop objective, costs and a decision. Test at phone size.",
    "Which application prepares a slide presentation?"
   ],
   [
    "OneDrive",
    "A shared link can point to one current file. View permission prevents ordinary edits while edit permission supports collaboration. Review recipients before distributing a link.",
    "Complete the workshop activities below and assemble the final files in one folder. Check permissions.",
    "Which service hosts shared files in the cloud?"
   ]
  ]
 ],
 [
  "Website Development",
  125000,
  "dX8396ZmSPk",
  "Programming",
  [
   [
    "Site map",
    "Each page should help a visitor complete a task. Organise a small service website around the offer, evidence and one clear enquiry path.",
    "Draw a home page, service page and contact page. Mark the shortest path to a quote.",
    "What shows the relationship between pages?"
   ],
   [
    "Wireframe",
    "A low-detail layout tests order before styling. Put the service, location and primary action first. Keep secondary links visually quieter.",
    "Sketch a phone layout and ask someone to find the booking button within five seconds.",
    "What tests page layout without detailed artwork?"
   ],
   [
    "Semantic markup",
    "A heading describes the page, a link goes somewhere and a button performs an action. Correct elements help keyboard and screen-reader navigation.",
    "Build a local page with main, h1, paragraph and a labelled contact link. Navigate by Tab.",
    "What gives page elements structural meaning?"
   ],
   [
    "Launch checklist",
    "Test narrow screens, links, spelling and contact details. Verify that the published version matches the approved draft and keep a recoverable copy.",
    "Prepare a three-page portfolio and document the result of five checks including an intentional broken link you repaired.",
    "What records final checks before publication?"
   ]
  ]
 ],
 [
  "Windows 10 and 11",
  50000,
  "lRyjLmP4OAs",
  "Office",
  [
   [
    "File Explorer",
    "A folder path identifies where a file lives. File extensions identify formats. Renaming an extension alone does not convert a document.",
    "Create a Practice folder with Draft and Final subfolders. Copy a text document and display its extension.",
    "Which tool lets you browse folders and file paths?"
   ],
   [
    "Task Manager",
    "CPU, memory and disk readings show different kinds of pressure. High memory use can cause slow switching. Save work before closing an unresponsive application.",
    "Observe a document opening and record which resource rises briefly. Avoid stopping system processes.",
    "Which tool shows live resource use per application?"
   ],
   [
    "Windows Update",
    "Check update status and plan a restart after saving work. A system needs a supported release or applicable extended support to keep receiving security fixes.",
    "Record the edition and build on a practice device. Find its last successful update.",
    "Where do you review operating system update history?"
   ],
   [
    "Backup",
    "A second independent copy protects against deletion and drive failure. Synchronisation can propagate a deletion. Restore a sample file before relying on your plan.",
    "Write a migration checklist and restore one practice document to a new folder. Compare its contents.",
    "What lets you recover a separate copy after data loss?"
   ]
  ]
 ],
 [
  "Database Management",
  85000,
  "HXV3zeQKqGY",
  "Programming",
  [
   [
    "Primary key",
    "A table needs a stable identifier for each row. People can share a name, so assign each fictional student a different StudentID.",
    "Make a Students table with two identical names and distinct IDs.",
    "What uniquely identifies a row in its own table?"
   ],
   [
    "Foreign key",
    "A reference ties one table to another. An enrolment row can store StudentID instead of repeating the name. A constraint prevents references to missing students.",
    "Draw three enrolments for two students. Point each ID to its parent row.",
    "What links an enrolment to an existing student?"
   ],
   [
    "SELECT",
    "A query returns chosen columns. SELECT name FROM Students WHERE class = 'S2' returns matching names without changing the table.",
    "Write a query for S3 and predict its output using four test rows.",
    "Which SQL keyword begins a basic retrieval query?"
   ],
   [
    "JOIN",
    "Combine matching rows on an identifier, not a display name. A student with two enrolments appears twice in an inner join of students and enrolments.",
    "Create a paper report with student name and course. Check that duplicate names have not mixed records.",
    "Which SQL operation combines related rows across tables?"
   ]
  ]
 ],
 [
  "Introduction to Artificial Intelligence",
  55000,
  "U5zQzSqywEY",
  "AI",
  [
   [
    "Training set",
    "A model learns patterns from examples. If every example comes from one school, performance elsewhere is uncertain. Choose inputs that would exist at prediction time.",
    "Invent ten messages labelled enquiry or other. Keep two aside before choosing any rules.",
    "Which data is used to learn patterns?"
   ],
   [
    "Feature",
    "An input variable describes an example. Message length or the presence of a question can be features. The true outcome must not be included as an input.",
    "Build a table with message length, question present and label. Identify the two inputs.",
    "What is an input variable used by a model?"
   ],
   [
    "Test set",
    "Unseen examples help estimate performance on new cases. Repeatedly changing a model to fit the test examples weakens that estimate.",
    "Apply your rule to held-out messages and count correct predictions. Explain why two examples are insufficient.",
    "Which data should remain separate for final evaluation?"
   ],
   [
    "False positive",
    "An incorrect positive prediction may waste staff time. A missed real enquiry is a false negative. The two mistakes often have different costs.",
    "Prepare a four-cell table of predicted and actual results. Recommend when a person should review uncertain cases.",
    "What is an ordinary message incorrectly marked as an enquiry?"
   ]
  ]
 ],
 [
  "Computer Basics for Beginners",
  30000,
  "y2kg3MOk1sY",
  "Office",
  [
   [
    "Input",
    "A computer accepts instructions through devices such as a keyboard, touch screen or microphone. A single tap selects an item while typing inserts text into the active field.",
    "Open a text editor. Type a shopping list, move the cursor and correct one word without deleting the rest.",
    "What stage receives a typed command?"
   ],
   [
    "Processing",
    "The processor executes instructions. A calculator turns typed numbers into a result using the selected operation. RAM keeps working information temporarily.",
    "Use a calculator to multiply 4 by 750. Explain what changed when you selected addition instead.",
    "Which stage performs the requested calculation?"
   ],
   [
    "Output",
    "A monitor displays information and a printer makes a physical copy. Print preview lets you inspect layout without using paper.",
    "Preview your list and adjust its title so it fits on one page.",
    "What stage displays a result to the user?"
   ],
   [
    "Storage",
    "Saving writes a file to a lasting location. A clear name and folder make it easier to retrieve. A separate backup protects the copy you need.",
    "Save the list as Shopping-v1, close it, reopen it and save a second version. Locate both copies.",
    "What keeps a saved file after power is off?"
   ]
  ]
 ],
 [
  "Advanced Microsoft Excel",
  90000,
  "RkQl2wVpQAo",
  "Office",
  [
   [
    "Absolute reference",
    "Copying =B2*C2 down a row changes both row numbers. In =B2*$F$1 the dollar signs hold the rate fixed. Keep shared assumptions in labelled cells.",
    "Put 0.1 in F1 and amounts 20000 and 40000 in B2:B3. Copy the formula down. Expect 2000 and 4000.",
    "What keeps a shared rate fixed when a formula is copied?"
   ],
   [
    "SUMIFS",
    "Add only rows meeting all criteria. With branch in A, amount in B and status in C, use =SUMIFS(B2:B9,A2:A9,\"East\",C2:C9,\"Paid\"). Each range must cover corresponding rows.",
    "Create eight sales and compare the result to the visible East and Paid rows after filtering.",
    "Which function totals amounts matching multiple conditions?"
   ],
   [
    "XLOOKUP",
    "A lookup matches an identifier to a result. =XLOOKUP(E2,A2:A9,B2:B9,\"Missing\") retrieves the first matching value. Check for duplicate IDs before trusting it.",
    "Build a product price list and try a missing code. Confirm you see Missing instead of a misleading zero.",
    "Which function searches one range and returns from a corresponding range?"
   ],
   [
    "PivotTable",
    "A pivot groups many rows into totals without rewriting the source. Clean headings and numeric amounts matter. Refresh after changing inputs and reconcile the grand total.",
    "Build a branch report and chart. Add a sale to the source table, refresh and check the difference.",
    "What interactive summary groups transactions into rows and values?"
   ]
  ]
 ],
 [
  "Graphic Design and Canva",
  75000,
  "Llnmf5BXLBA",
  "Design",
  [
   [
    "Visual hierarchy",
    "The largest, clearest element should communicate the main offer. A viewer scanning a phone needs a headline, one benefit and a clear action before secondary details.",
    "Sketch a square poster for a computer class. Pick the first three things a viewer should notice.",
    "Which design principle controls reading order?"
   ],
   [
    "Alignment",
    "A shared edge connects related elements. Canva guides and consistent margins reduce accidental misalignment. Equal spacing helps readers recognise repeated information.",
    "Place three course names and prices in two columns. Align the names left and the prices right.",
    "What puts related elements on a shared edge?"
   ],
   [
    "Contrast",
    "Lightness difference matters more than colour alone. Small pale letters on a photo disappear. A solid background behind text can increase legibility.",
    "Make two poster versions, view them in greyscale and compare at thumbnail size.",
    "What helps text stand out against its background?"
   ],
   [
    "Export",
    "PNG keeps sharp edges for digital graphics. A print PDF can preserve page layout for a printer. Use your own or appropriately licensed assets and check the final dimensions.",
    "Deliver a mobile graphic and a print-ready document. Verify the phone number and inspect the margins.",
    "Which step produces the finished distribution file?"
   ]
  ]
 ],
 [
  "Python Programming",
  125000,
  "rfscVS0vtbw",
  "Programming",
  [
   [
    "Variable",
    "A name refers to a value. In Python, units = 3 and price = 2500 let you compute print(units * price). Strings need conversion before numeric arithmetic.",
    "Run the example. Change units to 5 and check that the result becomes 12500.",
    "What gives a value a reusable name?"
   ],
   [
    "Conditional",
    "An if statement chooses a branch. Use if units >= 5: followed by an indented print(\"Bulk\") on the next line. An else branch handles smaller orders.",
    "Try 4, 5 and 6. Explain why the boundary case belongs in the bulk group.",
    "What selects different actions according to a test?"
   ],
   [
    "Loop",
    "A for statement visits each value. Start total = 0, then write for amount in [500,800,700]: and indent total += amount underneath. Print total outside the loop.",
    "Check for 2000. Repeat with an empty list and explain the starting value.",
    "What repeats a block for each item?"
   ],
   [
    "Function",
    "A function packages behaviour. Write def cost(q, price): and indent return q * price. Returning a number lets another calculation use it.",
    "Create a receipt script using cost for each item and a loop for the total. Test an empty order and reject negative quantities.",
    "What makes a reusable block with parameters and a return value?"
   ]
  ]
 ],
 [
  "HTML, CSS and JavaScript",
  120000,
  "a_iQb1lnAEQ",
  "Programming",
  [
   [
    "HTML",
    "Markup describes content. A label connected by for to an input id helps visitors understand a field. Buttons provide keyboard interaction without extra scripting.",
    "Create a local page with a heading, a labelled quantity field and a button. Move through it using Tab.",
    "Which language describes the document structure?"
   ],
   [
    "CSS",
    "Rules control presentation. A container with max-width: 48rem and margin: auto remains readable on wide screens. Flexible widths prevent narrow screens from clipping fields.",
    "Style the page with contrasting colours and a visible focus indicator. Check at a width of 360 pixels.",
    "Which language controls spacing and colour?"
   ],
   [
    "JavaScript",
    "An event listener runs a function when an event occurs. Read a field value, convert it with Number and write plain text with textContent. Never treat input as markup.",
    "Connect the button to calculate a quote from quantity times 5000. Display the result below it.",
    "Which language runs the browser event handler?"
   ],
   [
    "Validation",
    "A blank string converted to a number can appear as zero. Check for empty input first, then require a positive integer. A production server must repeat important checks.",
    "Test blank, zero, decimal, negative and valid quantities. Record each expected and observed result.",
    "Which step checks whether a submitted value is acceptable?"
   ]
  ]
 ],
 [
  "CCTV Installation and Maintenance",
  135000,
  "qOFZtiXm6Lk",
  "Hardware",
  [
   [
    "Coverage plan",
    "Begin with the authorised purpose and draw only the necessary field of view. Avoid private areas, neighbouring windows and unnecessary audio. Use a mock room for practice.",
    "Sketch a training room entrance. Mark the target area and two areas that should stay out of view.",
    "What defines which areas should be visible before installation?"
   ],
   [
    "PoE budget",
    "A compatible switch can supply power and data through Ethernet. Add the maximum rated demand of all cameras and compare both port limits and the total budget. Leave mains work to qualified installers.",
    "Four 8 W cameras need 32 W before reserve. Compare this with a 60 W switch and check each port rating.",
    "What checks whether the switch can power all cameras?"
   ],
   [
    "Retention estimate",
    "Recording time depends on bitrate and usable capacity. A continuous 2 megabit per second stream uses roughly 21.6 decimal GB per day before overhead. Variable bitrate changes actual use.",
    "Estimate seven days for four cameras. Check for about 604.8 GB before overhead and document storage limits.",
    "What calculation predicts how long recordings fit on disk?"
   ],
   [
    "Playback test",
    "A live view does not prove the recorder saved footage. On an authorised test system, review a known event, check timestamps and confirm only intended accounts have access.",
    "Create a maintenance sheet covering time, storage health, recorded playback and a follow-up date. Use a test object instead of people.",
    "Which check demonstrates that an earlier event was recorded?"
   ]
  ]
 ],
 [
  "Computer Hardware Engineering",
  150000,
  "CGDryR8fdHo",
  "Hardware",
  [
   [
    "CPU",
    "A processor runs instructions. A matching socket alone does not guarantee compatibility. Check the board support list, firmware version and cooling requirements before choosing parts.",
    "Compare two fictional processors against a board specification and list what remains unknown.",
    "Which component executes program instructions?"
   ],
   [
    "RAM",
    "Working memory holds active programs. Capacity affects how much can stay open. Memory generation, form factor and supported size must suit the board.",
    "Compare two 8 GB modules with one 16 GB module. Record slot use and future expansion options.",
    "Which component holds temporary working data?"
   ],
   [
    "SSD",
    "Persistent solid-state storage retains saved files without power. M.2 describes a form factor and does not alone tell you whether a drive uses SATA or PCIe.",
    "Produce a compatibility table with size, interface, free slot and capacity. Plan a backup before migration.",
    "Which component stores files without moving disks?"
   ],
   [
    "Power supply",
    "A power supply provides the computer with regulated outputs. Compare connectors, rated capacity and manufacturer recommendations. Never open a power supply. Use paper specifications for this lab.",
    "Create a compatible parts list for an office workstation. Justify the board, memory, drive and power choices and describe a safe acceptance test.",
    "What provides regulated power to internal components?"
   ]
  ]
 ],
 [
  "QuickBooks Accounting",
  110000,
  "RsvS7JMgsxE",
  "Office",
  [
   [
    "Chart of accounts",
    "A consistent list of accounts groups transactions for reporting. In a practice company, separate sales income, office expenses and the bank balance. Avoid duplicate categories.",
    "Set up a paper ledger for a fictional repair shop and classify a service sale, stationery and a bank deposit.",
    "What organises the categories used by the ledger?"
   ],
   [
    "Invoice",
    "An invoice records a customer charge awaiting settlement. Enter the customer, service, date, amount and due date. A later receipt should be linked to the same invoice.",
    "In a demo file create a UGX 90000 repair invoice. Confirm its outstanding balance before recording payment.",
    "What records an amount billed to a customer on credit?"
   ],
   [
    "Receive payment",
    "Apply money received to the open invoice. Recording a second sale would duplicate income. A partial payment leaves the difference outstanding.",
    "Apply UGX 60000 to the invoice. Check that UGX 30000 remains and explain why no second invoice is needed.",
    "Which action settles part of an existing customer invoice?"
   ],
   [
    "Reconciliation",
    "Compare the ledger with a statement for the same period. Match known transactions, investigate timing differences and avoid forcing a balance with unexplained entries.",
    "Use a fictional statement with one missing fee. Prepare a reconciliation and a list of items for review. Use training data only.",
    "Which process compares the bank statement with the books?"
   ]
  ]
 ],
 [
  "Digital Marketing",
  85000,
  "nU-IIXBWlS4",
  "Design",
  [
   [
    "Audience",
    "A useful campaign identifies who needs help and why. A school administrator organising term records has a different need from a student seeking revision lessons.",
    "Write two one-sentence profiles. Identify one problem and a suitable offer for each.",
    "What describes the intended group of customers?"
   ],
   [
    "Value proposition",
    "Explain the outcome, how it is delivered and why it is useful. Specific deliverables are more credible than promises of guaranteed success.",
    "Write two headlines for an Excel class. Replace a vague claim with a concrete budget exercise.",
    "What explains the benefit a customer can expect?"
   ],
   [
    "Call to action",
    "A single next step reduces ambiguity. Send visitors to a relevant sample with a clear enrolment path. Avoid asking for payment before they see the fee.",
    "Draft a mobile post with a sample link. Ask a reader to name the next step without prompting.",
    "Which element asks the reader to take a specific next step?"
   ],
   [
    "Conversion rate",
    "Divide completed actions by visits and multiply by 100. Always identify the denominator. A high click count alone does not demonstrate enrolment.",
    "Compare 8 enrolments from 200 visits with 6 from 100. Explain why 4% brings more enrolments here than 6%.",
    "Which metric measures the share of visitors who complete a goal?"
   ]
  ]
 ],
 [
  "Artificial Intelligence and ChatGPT",
  75000,
  "poM2n8fBcag",
  "AI",
  [
   [
    "Prompt",
    "Describe the task, audience, constraints and expected output. A specific instruction such as drafting a 60-word reminder for adult learners is easier to evaluate than a vague request.",
    "Write a prompt using an imaginary workshop date and fee. Ask for a subject and short reminder.",
    "What instruction tells the model what to produce?"
   ],
   [
    "Context",
    "Supply only the facts needed for the task. Substituting fictional names and removing account numbers protects private records. Distinguish supplied facts from assumptions.",
    "Give the model a short invented timetable. Ask it to list only confirmed dates and mark gaps.",
    "What background information helps ground a response?"
   ],
   [
    "Verification",
    "Fluent output may contain invented facts. Compare names, dates, calculations and references against independent evidence. Recalculate totals yourself.",
    "Ask for a summary of three fictional fees. Recompute the total and flag any unsupported statement.",
    "What checks an answer against reliable evidence?"
   ],
   [
    "Iteration",
    "Change one instruction at a time and compare results against a fixed rubric. Keep the version that meets the requirements after human review.",
    "Produce two versions of a lesson plan, score clarity and factual accuracy and explain your final edits.",
    "What improves a draft through repeated feedback?"
   ]
  ]
 ],
 [
  "ICT for Secondary School Students",
  45000,
  "i8Qd-g7OWYU",
  "Office",
  [
   [
    "Hardware",
    "Physical devices include the keyboard, monitor and storage drive. A touch screen combines input with output, so classification depends on the task.",
    "Label five classroom devices. Describe the information entering and leaving each one.",
    "What term covers physical computer components?"
   ],
   [
    "Software",
    "Programs give the computer instructions. The operating system manages resources while applications help users complete tasks such as writing a report.",
    "Sort a browser, operating system and word processor by role. Give an example task for each.",
    "What term covers programs rather than devices?"
   ],
   [
    "Spreadsheet",
    "Rows hold records and columns describe attributes. A formula such as =AVERAGE(B2:B5) calculates a mean. A blank cell and a recorded zero have different meanings.",
    "Enter four fictional scores of 50, 60, 70 and 80. Check for a mean of 65.",
    "Which tool uses cells and formulas to calculate marks?"
   ],
   [
    "Digital citizenship",
    "Respect other people online. Credit sources, ask before sharing photos and use a trusted adult or school reporting channel for worrying messages.",
    "Make a one-page classroom ICT guide with a small chart, a source acknowledgement and two privacy rules.",
    "What describes responsible participation online?"
   ]
  ]
 ],
 [
  "Computer Networking Practicals",
  120000,
  "tOJEUrk12Wc",
  "Networks",
  [
   [
    "Topology",
    "A network drawing shows devices and their connections. In a simulator create two PCs connected to a switch. Label each endpoint and port before configuring addresses.",
    "Draw PC-A and PC-B on separate switch ports and save the initial simulation.",
    "What represents the arrangement of network links?"
   ],
   [
    "Address plan",
    "Assign unique addresses in the same subnet for local tests. In an isolated simulation use 192.168.10.11 and .12 with mask 255.255.255.0. Local traffic needs no router.",
    "Record the two IP addresses and masks. Explain why .0 and .255 are reserved in this /24.",
    "What documents the intended IP settings before configuration?"
   ],
   [
    "Connectivity test",
    "In the lab simulator use a ping between the two PCs to check for replies. An initial delay can occur during local address resolution. A missing reply alone does not identify the fault.",
    "Test both directions and record the normal result. Keep all exercises inside your isolated simulation.",
    "What checks whether the two simulated hosts can exchange replies?"
   ],
   [
    "Fault isolation",
    "Compare an observed setting with the working baseline. Changing one variable at a time makes the cause easier to identify. Restore the original setting and repeat the test.",
    "In your simulator move PC-B to 192.168.20.12/24 with no gateway. Predict the result, test, restore and document recovery.",
    "What process narrows a problem by changing one factor at a time?"
   ]
  ]
 ]
]
const oldPrices=[5000,10000,30000,30000,50000,30000,50000,20000,30000,20000]
const workshop=[
 [
  "OneDrive",
  "prA75mu3arc",
  "Set up a shared workspace",
  "Create a Workshop folder with Drafts and Final subfolders. Upload a test file, rename it and open it from the web. Inspect Manage access before sharing.",
  "Only the intended reviewer should have view access. Remove the link after testing."
 ],
 [
  "Word",
  "5Im87VPQZ_0",
  "Write a workshop invitation",
  "Create a one-page invitation for a computer skills workshop in Nansana. Use a title style, a heading and a table for date, time and venue. Add a footer and export a PDF.",
  "Open the PDF and check that the table fits on one page and the date is unambiguous."
 ],
 [
  "Excel",
  "LgXzzu68j7M",
  "Build a budget in UGX",
  "Enter Item, Category, Quantity, Unit cost and Total in A1:E1. Enter 20 notebooks at 2,000 each and 20 pens at 500 each under Supplies, then one room at 80,000 under Venue. In E2 type =C2*D2 and fill down. Use =SUM(E2:E4) below the totals.",
  "Expect 130,000. Change the pen quantity to 30 and check for 135,000. Restore 20 before continuing."
 ],
 [
  "Excel",
  "DZEPA9UhLBw",
  "Look up supplier prices",
  "Copy item names and unit costs to G2:H4. Replace D2 with =XLOOKUP(A2,$G$2:$G$4,$H$2:$H$4,\"Check item\") and fill down. For older Excel use =VLOOKUP(A2,$G$2:$H$4,2,FALSE).",
  "The room costs 80,000. Try a misspelling and check that you can detect the missing match before restoring it."
 ],
 [
  "Excel",
  "m0wI61ahfLc",
  "Summarise costs by category",
  "Select A1:E4 without the grand total. Insert a PivotTable on a new sheet. Drag Category into Rows and Total into Values. Choose Sum. Create a column chart.",
  "Supplies should be 50,000 and Venue 80,000. Refresh the pivot after editing source data."
 ],
 [
  "Word",
  "_Efb_oMgxEs",
  "Personalise invitations",
  "Make a separate spreadsheet with FirstName and Group headers and three fictional participants. In desktop Word use Mailings, Start Mail Merge, Letters. Select the spreadsheet, insert both fields and preview each record.",
  "Merge to a new document. Check for three distinct greetings and no blank fields. Do not send the practice letters."
 ],
 [
  "PowerPoint",
  "l5Ij7nUy9UQ",
  "Present a funding request",
  "Build three slides covering the workshop goal, the budget chart and a decision request. Use one theme and add speaker notes. Rehearse in slideshow mode.",
  "The chart must match the Excel totals. Ask a viewer to identify the amount needed without your help."
 ],
 [
  "Outlook",
  "4e_ghbyXcJ0",
  "Coordinate by email and calendar",
  "Draft a message with the date and action in the subject. Attach the PDF and add a view-only link to the slides. Create a calendar appointment with a reminder in East Africa Time.",
  "Check recipients, attachment and link permissions. Keep the practice message in Drafts."
 ],
 [
  "Teams",
  "OxfukizkyCA",
  "Run a remote briefing",
  "Prepare a meeting agenda, check your microphone and practise sharing only the presentation window in a private test meeting. Stop sharing before opening email.",
  "Confirm that private windows stay hidden. Record one action, an owner and a deadline."
 ],
 [
  "OneNote",
  "gO5Hk3hNrkU",
  "Keep meeting records",
  "Create a Workshop notebook with Planning and Follow-up sections. Add a dated meeting page and mark actions with To Do tags. Link the budget file.",
  "Find the page again by searching for the venue. Check that each action has a deadline."
 ],
 [
  "Forms",
  "ouFKWHQMxtQ",
  "Collect feedback and report results",
  "Create a feedback form with a rating, a multiple-choice topic and an optional comment. Preview on mobile and submit three fictional responses. Open the results in Excel.",
  "Compare the response count with the spreadsheet. Remove test entries before using a form with real participants."
 ]
]
const extension=[
 [
  "Advanced Cybersecurity Fundamentals",
  80000,
  "spMYZHepjko",
  "Security",
  [
   [
    "Access reviews",
    "List each role, its business purpose and the least access needed. A receptionist can register visitors without viewing payroll. Review group memberships as well as individual grants.",
    "Map three school roles to read, edit and approve permissions.",
    "Which control identifies unnecessary privileges?"
   ],
   [
    "Incident triage",
    "Record what was observed and when. Separate confirmed impact from suspicion. Escalate to the designated lead and preserve original records before restoring services.",
    "Write an incident note about an unexpected account change.",
    "Where are initial observations prioritised?"
   ],
   [
    "Recovery targets",
    "Recovery time is how long a service can be unavailable. Recovery point describes how much recent work could be lost. A daily copy alone cannot meet a one-hour loss target.",
    "Compare daily and hourly backups for a fictional clinic.",
    "What defines acceptable downtime and data loss?"
   ],
   [
    "Restore exercises",
    "Restore a sample into an isolated practice space. Check file counts, access permissions and whether the application can open the records. Record elapsed time and gaps.",
    "Produce a signed-off practice checklist with one failed check and a retest.",
    "What tests whether backups are usable?"
   ]
  ]
 ],
 [
  "Artificial Intelligence for Business",
  55000,
  "poM2n8fBcag",
  "AI",
  [
   [
    "Task selection",
    "Choose a repetitive task with measurable results. Drafting stock replies allows human review. Making a financial commitment for a customer requires the owner.",
    "Rank three shop tasks by frequency and consequence of error.",
    "Which step decides what to automate?"
   ],
   [
    "Private inputs",
    "Replace names and account details with invented examples. Supply only the product facts needed to draft a reply. Keep the customer record outside the prompt.",
    "Create an entirely fictional stock enquiry and a list of allowed facts.",
    "What prevents unnecessary disclosure in a prompt?"
   ],
   [
    "Output evaluation",
    "Check every price, location and deadline against the brief. Count factual errors separately from writing preferences. Treat missing information as a reason to ask a human.",
    "Compare two answers against a five-point rubric.",
    "How do you measure factual reliability?"
   ],
   [
    "Pilot economics",
    "Subtract review time and tool costs from the estimated benefit. Compare equal volumes before and after a trial. Include time spent correcting errors.",
    "Calculate net weekly minutes saved after review for a small shop.",
    "Which analysis accounts for review costs?"
   ]
  ]
 ],
 [
  "Android Application Development",
  125000,
  "",
  "Programming",
  [
   [
    "Project setup",
    "Create an Empty Activity in Android Studio with Kotlin. Select a test emulator and run the unchanged app first so build issues can be separated from later edits.",
    "Record the target device and replace the welcome text with a business name.",
    "Where do you verify the initial build?"
   ],
   [
    "Compose layout",
    "A Column stacks elements vertically. Give each input a label, place the action after the fields and allow space for larger font sizes. Preview a narrow screen.",
    "Sketch and implement a labelled quantity field and total in a Column.",
    "Which topic covers arranging controls on screen?"
   ],
   [
    "State and validation",
    "Keep input text in rememberSaveable state. Convert with toIntOrNull() and reject missing or non-positive quantities. Derive the total from valid input instead of maintaining two totals.",
    "Test an empty field, a negative number and two units at UGX 5000.",
    "What keeps input across rotation and rejects invalid numbers?"
   ],
   [
    "Device testing",
    "Run the same task on small and large devices. Rotate during entry, close the keyboard and check that the action stays reachable. Document the steps to reproduce failures.",
    "Submit expected and observed results for four device tests.",
    "Where do you compare behaviour across screens?"
   ]
  ]
 ],
 [
  "Graphic Design and Photoshop",
  75000,
  "",
  "Design",
  [
   [
    "Document setup",
    "Start with the final dimensions. A square social image might use 1080 by 1080 pixels. For a print job confirm physical size, bleed and colour profile with the printer.",
    "Prepare a square artboard and a separate print brief.",
    "What determines canvas dimensions?"
   ],
   [
    "Layers and masks",
    "Put text and photos on separate layers. A black area of a layer mask hides pixels while white restores them. Save a layered PSD before export.",
    "Hide part of a photo you own, then restore it with a white brush on the mask.",
    "What lets you hide pixels without deleting them?"
   ],
   [
    "Type hierarchy",
    "Give the event name first priority, the date second and the contact line third. Read the design at phone width to detect low contrast or clipped lettering.",
    "Design a training invitation and test whether another person can identify the date.",
    "What makes the most important words stand out?"
   ],
   [
    "Delivery formats",
    "Retain the layered source. Export a compressed JPEG for a photo or a transparent PNG for an isolated logo. Open the exported file and verify edges and dimensions.",
    "Compare the file size and visual quality of two exports.",
    "Which step produces a shareable copy?"
   ]
  ]
 ],
 [
  "Cloud Computing",
  20000,
  "",
  "Networks",
  [
   [
    "Service models",
    "Hosted software supplies a finished application. A managed platform runs your code. A virtual machine gives you operating system control and more maintenance duties.",
    "Compare a hosted mailbox, an app platform and a virtual server.",
    "What distinguishes software, platform and infrastructure offerings?"
   ],
   [
    "Storage choices",
    "Use object storage for large files and relational tables for records that need joins and constraints. Keep the file identifier in the table to link them.",
    "Design a lesson record and a location for its recording.",
    "Which decision separates media files from enrolment rows?"
   ],
   [
    "Identity boundaries",
    "Give each service a dedicated identity and limit its permissions to the resources it uses. Separate public downloads from private records and test with dummy accounts.",
    "Write a permission matrix for learner, teacher and visitor.",
    "What controls which users can read resources?"
   ],
   [
    "Usage budgets",
    "Estimate storage, requests and outgoing traffic separately. A 20 MB file downloaded 100 times transfers about 2 GB. Alerts warn of growth but may not stop billing.",
    "Calculate traffic for 250 downloads and choose a review threshold.",
    "Which topic forecasts transfer costs?"
   ]
  ]
 ],
 [
  "Professional Video Editing",
  75000,
  "",
  "Design",
  [
   [
    "Media organisation",
    "Keep original files intact. Sort footage, narration and music into bins, record usage rights and mark strong takes. Use proxy copies if playback stutters.",
    "Make a shot list and label six clips you own.",
    "What keeps source clips and rights records organised?"
   ],
   [
    "Timeline editing",
    "Mark the first useful frame and the last needed action. Trim dead time, then cover a cut with a close-up while keeping the narration continuous.",
    "Cut a one-minute demonstration to 30 seconds without losing a step.",
    "Where do you choose in and out points?"
   ],
   [
    "Audio and captions",
    "Balance speech before adding music. Lower music under narration and listen on phone speakers. Correct names in captions and keep lines clear of interface buttons.",
    "Caption a short demonstration, then verify it with sound muted.",
    "What improves comprehension with muted playback?"
   ],
   [
    "Export review",
    "Match the aspect ratio to the destination. Export an MP4 with H.264 video and AAC audio, then inspect the first and last frames, sound sync and text on the target device.",
    "Compare a vertical phone export with a landscape version.",
    "What checks the final encoded file?"
   ]
  ]
 ],
 [
  "Freelancing and Online Business",
  85000,
  "nU-IIXBWlS4",
  "Office",
  [
   [
    "Offer design",
    "Name a specific buyer and a deliverable they can inspect. A one-page menu for a restaurant is easier to assess than a general promise of online growth.",
    "Write an offer for a local business with a measurable outcome.",
    "What defines the buyer and deliverable?"
   ],
   [
    "Portfolio evidence",
    "Show the starting problem, work completed and evidence of the result. Obtain permission for client examples and label practice projects honestly.",
    "Prepare a case study using fictional data and one screenshot you own.",
    "Where do you demonstrate previous work?"
   ],
   [
    "Scope and quotation",
    "State deliverables, exclusions, revision limits and acceptance criteria. Separate recurring expenses from labour. Record any agreed change before expanding the project.",
    "Quote a three-page website and list two exclusions.",
    "What documents a revision limit?"
   ],
   [
    "Handover and support",
    "Demonstrate the agreed features, record acceptance and explain how support requests work. Transfer access using account invitations and confirm ownership with the client.",
    "Prepare a handover checklist with a follow-up date.",
    "What completes delivery and explains aftercare?"
   ]
  ]
 ]
]
examples.push(...[["Access reviews", "Incident triage", "Recovery targets", "Restore exercises", "A school closes the account of a departing teacher but leaves a shared folder open. Test both the account and the sharing link with fictional files before signing off."], ["Task selection", "Private inputs", "Output evaluation", "Pilot economics", "A shop handles 40 enquiries per day. Saving two minutes per enquiry frees 80 minutes. If review takes 30 minutes, the net saving is 50 minutes."], ["Project setup", "Compose layout", "State and validation", "Device testing", "A booking screen loses its date when rotated. Store the selected date as restorable state and test rotation before moving the value into long-term storage."], ["Document setup", "Layers and masks", "Type hierarchy", "Delivery formats", "A print poster and a square social graphic share one portrait. Keep the portrait in a smart object and mask the crop separately so the original remains editable."], ["Service models", "Storage choices", "Identity boundaries", "Usage budgets", "A training site serves public course pages and private submissions. Cache the public pages separately and verify a signed-out browser cannot read any submission."], ["Media organisation", "Timeline editing", "Audio and captions", "Export review", "A 30-second teaching clip starts with a six-second logo. Move the result to the opening shot, cut to the steps and put the branding at the end. Compare both edits with a viewer."], ["Offer design", "Portfolio evidence", "Scope and quotation", "Handover and support", "A quotation of UGX 400000 includes five pages and one revision. A booking system is a separate request. Describe the extra work, fee and delivery change before starting."]])
catalog.push(...extension)

const livePrefix='Live online · ',livePrice=200000
const defaultPasses={'Weekly pass':20000,'Monthly pass':60000,'Term pass':150000,'Annual pass':480000}
const shuffle=src=>{
 const a=[...src]
 for(let i=a.length-1;i;i--){const j=crypto.getRandomValues(new Uint32Array(1))[0]%(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
async function prepareAcademy(db){
 const sql=(s,...v)=>v.length?db.prepare(s).bind(...v):db.prepare(s)
 try{if(await sql("SELECT k FROM academy_settings WHERE k='version2'").first())return}catch(e){if(!String(e).includes('no such table'))throw e}
 const ddl=[
 'CREATE TABLE IF NOT EXISTS academy_settings(k TEXT PRIMARY KEY,v TEXT)',
 'CREATE TABLE IF NOT EXISTS academy_people(student TEXT PRIMARY KEY,name TEXT,goal TEXT)',
 'CREATE TABLE IF NOT EXISTS academy_progress(student TEXT,course TEXT,chapter INTEGER,done INTEGER,seen INTEGER,PRIMARY KEY(student,course,chapter))',
 'CREATE TABLE IF NOT EXISTS academy_tests(student TEXT,course TEXT,attempt TEXT PRIMARY KEY,deadline INTEGER,paper TEXT,score INTEGER,ended INTEGER)',
 'CREATE TABLE IF NOT EXISTS academy_names(serial TEXT PRIMARY KEY,name TEXT)',
 ].map(s=>sql(s))
 await db.batch(ddl)
 const statements=[sql('CREATE INDEX IF NOT EXISTS academy_tests_user ON academy_tests(student,course,deadline)')]
 for(const [i,[title,price,,,parts]] of catalog.entries()){
 if(i<10)statements.push(sql("UPDATE mtfa_courses SET price=? WHERE id=? AND price=? AND NOT EXISTS(SELECT 1 FROM academy_settings WHERE k='version2')",price,title,oldPrices[i]))
 else statements.push(sql("INSERT OR IGNORE INTO mtfa_courses(id,price,notes,live) VALUES(?,?,?,1)",title,price,parts.map(([t,n,x])=>t+'\n'+n+'\nPractice · '+x).join('\n\n')))
 }
 statements.push(sql("INSERT OR IGNORE INTO academy_settings VALUES('version2','ready')"))
 await db.batch(statements)
}
async function notify(env,kind){
 if(!env.RESEND_API_KEY)return
 const res=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:env.ACADEMY_FROM||'MosesTechFix Academy <academy@mosestechfixsolution.com>',to:['mwesigwamoses859@gmail.com'],subject:kind==='vacancy'?'Uganda Jobs · Vacancy awaiting review':kind==='test'?'Academy delivery test':kind==='enquiry'?'Service enquiry received':'Academy · MTN payment awaiting review',text:kind==='vacancy'?'Check Uganda Jobs in https://mosestechfixsolution.com/academy-office':kind?'Open https://mosestechfixsolution.com/academy-office to check your service desk. This message does not verify payment.':'A student submitted a payment reference. Check your merchant statement before approval. Open https://mosestechfixsolution.com/academy-office'})})
 if(!res.ok)throw Error('Email provider rejected alert')
}
const enc=new TextEncoder(),hex=a=>Array.from(new Uint8Array(a),v=>v.toString(16).padStart(2,'0')).join(''),random=()=>hex(crypto.getRandomValues(new Uint8Array(32))),hash=s=>crypto.subtle.digest('SHA-256',enc.encode(s)).then(hex)
async function derive(p,s){
let k=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveBits'])
return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(s),iterations:100000},k,256))}
export async function onRequest({request:r,env,waitUntil}){
let headers={'content-type':'application/json','cache-control':'private,no-store','X-Content-Type-Options':'nosniff'}
const reply=(data,status=200)=>new Response(JSON.stringify(data),{headers,status}),check=(ok,msg='Access denied')=>{if(!ok)throw new Error(msg,{cause:'validation'})}
let step='request'
try{
const keySize=env.ACADEMY_ADMIN_KEY?.length||0
const issue=!env.ACADEMY?.prepare?'Database connection unavailable.':!keySize?'Office key missing.':keySize<32||keySize>128?'Office key must be 32 to 128 characters.':''
if(issue)return reply({error:issue+' Please do not pay.'},503)
const db=env.ACADEMY
if(!['GET','POST'].includes(r.method))return reply({error:'Invalid method'},405)
if(r.method==='POST'&&(r.headers.get('origin')!==new URL(r.url).origin||r.headers.get('content-type')!=='application/json'))return reply({error:'Invalid request'},403)
step='class setup'
await prepareAcademy(db)
await expand(db)
await prepareCampus(db)
await prepareJobFeatures(db)
const settings=Object.fromEntries((await db.prepare('SELECT k,v FROM academy_settings').all()).results.map(x=>[x.k,x.v]))
const passOnly=extension.map(x=>x[0]).filter(x=>!settings["individual:"+x])
const passes=Object.fromEntries(Object.entries(defaultPasses).map(([k,v])=>[k,Number(settings[k]||v)]))
const open=env.ACADEMY_OPEN==='yes',announcement=settings.announcement||''
if(r.method==='GET'){
 if(new URL(r.url).searchParams.has('jobs')){
 const jobs=(await db.prepare("SELECT j.ref,company,role,area,category,kind,pay,details,apply,closes,l.entry,EXISTS(SELECT 1 FROM ug_featured f WHERE f.ref=j.ref AND f.revoked=0 AND f.expires>unixepoch('now')) featured FROM ug_jobs j LEFT JOIN ug_links l ON l.ref=j.ref WHERE status='Open' AND closes>=date('now','+3 hours') ORDER BY featured DESC,created DESC LIMIT 500").all()).results
 const stories=(await db.prepare("SELECT body FROM ug_feedback WHERE status='Public' AND result='Hired' AND share=1 ORDER BY created DESC LIMIT 12").all()).results
 return reply({jobs,stories})
 }
 if(new URL(r.url).searchParams.has('notice'))return reply({announcement})
 if(new URL(r.url).searchParams.has('reviews'))return reply({reviews:(await db.prepare('SELECT comment FROM campus_reviews WHERE approved=1 LIMIT 8').all()).results})
 const url=new URL(r.url),serial=url.searchParams.get('verify')
 // Read-only notification feed. No student, payment, or approval data leaves the office.
 if(url.searchParams.has('watch')){
 if(await hash(url.searchParams.get('watch'))!=='1d930d64021d26e8a301281ef23cea69d9ce949055c664c107692df3de99b578')return reply({error:'Unavailable'},404)
 if(!settings.alertSalt)await db.prepare("INSERT OR IGNORE INTO academy_settings(k,v) VALUES('alertSalt',?)").bind(random()).run()
 const salt=settings.alertSalt||(await db.prepare("SELECT v FROM academy_settings WHERE k='alertSalt'").first()).v
 const {results}=await db.prepare("SELECT tx FROM mtfa_pay WHERE state='Pending' ORDER BY submitted DESC").all()
 const alerts=await Promise.all(results.map(async x=>(await hash(salt+':'+x.tx)).slice(0,20)))
 return reply({alerts,checkedAt:Date.now()})
 }
 if(serial){
 const record=await db.prepare("SELECT a.serial,a.completed,a.course,a.score,n.name FROM mtfa_awards a LEFT JOIN academy_names n ON a.serial=n.serial WHERE a.serial=?").bind(serial.toUpperCase()).first()
 if(!record)return reply({error:'No matching certificate.'},404)
 const name=record.name?.split(/\s+/).map(w=>w[0]+'.').join(' ')
 return reply({...record,name:name||'Legacy certificate'})
 }
 const rows=(await db.prepare('SELECT id,price,length(trim(notes)) AS size FROM mtfa_courses WHERE live=1').all()).results
 const courses=catalog.flatMap(([id,,video,group,parts])=>{
 const row=rows.find(x=>x.id===id)
 return row?[{id,passOnly:passOnly.includes(id),price:row.price,livePrice,group,sample:parts[0],outline:parts.map(x=>x[0]),notes:row.size>=100,exam:parts.length>=4,video:!!video}]:[]
 })
 return reply({mailReady:!!env.RESEND_API_KEY,payments:open,passes,announcement,courses})
}
step='request'
check(Number(r.headers.get('content-length')||0)<500000)
const b=await r.json(),a=b.action,now=Math.floor(Date.now()/1000),q=(sql,...v)=>v.length?db.prepare(sql).bind(...v):db.prepare(sql),one=(...v)=>q(...v).first(),all=async(...v)=>(await q(...v).all()).results,run=async(...v)=>(await q(...v).run()).meta.changes
const token=r.headers.get('cookie')?.match(/(?:^|; *)__Host-academy=([0-9a-f]{64})(?:;|$)/)?.[1]||'',sid=await hash(token),cookie=t=>headers['Set-Cookie']='__Host-academy='+t+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+(t?28800:0)
const admin='@office'
const clean=(v,max,min=1)=>{
 check(typeof v==='string'&&v.trim().length>=min&&v.length<=max,'Check the required fields and length.')
 return v.trim()
}
const limit=async(group,n)=>{
 const k=await hash(group+':'+(r.headers.get('cf-connecting-ip')||'local')+':'+Math.floor(now/3600))
 await run('DELETE FROM desk_limits WHERE expires<?',now)
 check((await one('INSERT INTO desk_limits VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=n+1 RETURNING n',k,now+3600)).n<=n,'Please try again later.')
}
if(a==='view'){
 check(typeof b.page==='string'&&/^\/[a-z0-9-]{0,80}$/.test(b.page))
 await run("INSERT INTO campus_metrics VALUES(date(?,'unixepoch','+3 hours'),?,1) ON CONFLICT(day,page) DO UPDATE SET views=views+1",now,b.page)
 return reply({ok:true})
}
if(['vacancy','outcome','flagJob'].includes(a)){
 check(!b.website,'Please try again.')
 await limit('jobs',10)
 const ref='JOB-'+random().slice(0,14).toUpperCase()
 if(a==='vacancy'){
 const close=clean(b.closes,10)
 const end=Date.parse(close+'T23:59:59+03:00')
 check(Number.isFinite(end)&&new Date(end).toISOString().slice(0,10)===close&&end>now*1000&&end<(now+86400*91)*1000,'Choose a valid closing date within 90 days.')
 check(b.confirm==='yes'&&['Full time','Part time','Temporary','Contract','Internship','Casual'].includes(b.kind),'Confirm your authority and the work type.')
 const contact=clean(b.contact,140,7),apply=clean(b.apply,180,7)
 const reachable=x=>/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(x)||/^(?:0|\+?256)[237]\d{8}$/.test(x.replace(/[ -]/g,''))
 check(reachable(contact)&&reachable(apply),'Enter a valid email or Ugandan phone number in both contact fields.')
 let poster=null
 const work=r.headers.get('cookie')?.match(/(?:^|; *)__Host-work=([0-9a-f]{64})(?:;|$)/)?.[1]
 if(work)poster=await one("SELECT uid FROM work_people WHERE kind='Employer' AND sid=? AND expiry>?",await hash(work),now)
 const entry=['No degree required','School leavers welcome','Apprenticeship'].includes(b.entry)?b.entry:''
 await db.batch([q("INSERT INTO ug_jobs(ref,company,role,area,category,kind,pay,details,apply,contact,closes,created) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",ref,clean(b.company,90,2),clean(b.role,90,3),clean(b.area,90,2),clean(b.category,60),b.kind,clean(b.pay,90),clean(b.details,1800,30),apply,contact,close,now),q("INSERT INTO ug_links VALUES(?,?,?)",ref,poster?.uid||null,entry)])
 if(env.RESEND_API_KEY)await laterJob()
 async function laterJob(){
 const job=notify(env,'vacancy').catch(()=>null)
 if(waitUntil)waitUntil(job);else await job
 }
 }else{
 const type=a==='flagJob'?'Concern':b.result
 check(['Hired','Interview','Filled','Concern','Other'].includes(type))
 const vacancy=clean(b.vacancy||'',90,0)
 if(a==='flagJob')check(await one('SELECT ref FROM ug_jobs WHERE ref=?',vacancy))
 await run('INSERT INTO ug_feedback VALUES(?,?,?,?,?,?,?)',ref,vacancy,type,clean(b.body,700,6),type==='Hired'&&b.share==='yes'?1:0,'Pending',now)
 }
 return reply({ref})
}
if(a==='enquire'){
 check(!b.website,'Please retry.')
 check(!/[\r\n]/.test(b.contact)&&!/^https?:/i.test(b.contact),'Enter a contact number or email.')
 const contact=clean(b.contact,110,6),brief=clean(b.brief,1100,8)
 check(/^[a-f0-9]{48}$/.test(b.secret)&&/^MTF-[A-F0-9]{10}$/.test(b.ref),'Refresh the page and try again.')
 await limit('desk',12)
 const secret=await hash(b.secret)
 const changed=await run('INSERT OR IGNORE INTO desk(ref,secret,contact,brief,created) VALUES(?,?,?,?,?)',b.ref,secret,contact,brief,now)
 check(changed||await one('SELECT ref FROM desk WHERE ref=? AND secret=? AND contact=? AND brief=?',b.ref,secret,contact,brief),'Request changed. Reload to start a new request.')
 if(changed&&env.RESEND_API_KEY){
 const task=notify(env,'enquiry').catch(()=>null)
 if(waitUntil)waitUntil(task);else await task
 }
 return reply({ref:b.ref})
}
if(['register','login','office'].includes(a)){
const id=a==='office'?admin:String(b.id||'').trim().toLowerCase()
check(a==='office'||/^[a-z0-9_]{5,30}$/.test(id),'Choose 5–30 letters, digits or underscores.')
check(typeof b.password==='string'&&b.password.length>=12&&b.password.length<=128,'Use 12–128 characters.')
if(a==='office'&&await hash(b.password)===await hash(env.ACADEMY_ADMIN_KEY)){
// Academy schema is provisioned separately from authentication.
step='office setup'
await run('INSERT OR IGNORE INTO mtfa_users(id) VALUES(?)',admin)
}else{
check(a!=='office')
const k=await hash((r.headers.get('cf-connecting-ip')||'unknown')+':'+Math.floor(now/600))
check((await one('INSERT INTO mtfa_login VALUES(?,1) ON CONFLICT(k) DO UPDATE SET n=n+1 RETURNING n',k)).n<=15,'Try again in ten minutes.')
if(a==='register'){
const salt=random()
check(await run('INSERT OR IGNORE INTO mtfa_users(id,salt,pw) VALUES(?,?,?)',id,salt,await derive(b.password,salt)),'Choose another student ID.')
}else{
let u=await one('SELECT * FROM mtfa_users WHERE id=?',id)
check(await derive(b.password,u?.salt||random())===u?.pw&&!u.blocked,'Check your login or contact Moses.')
}}
step='session'
const key=random()
await run('UPDATE mtfa_users SET session=?,until_at=? WHERE id=? AND blocked=0',await hash(key),now+28800,id)
cookie(key);return reply({ok:true})
}
const u=await one('SELECT id,until_at FROM mtfa_users WHERE session=? AND until_at>? AND blocked=0',sid,now)
check(u,'Sign in to continue.')
const id=u.id,owner=id===admin,c=b.course,tx=String(b.tx||'').trim().toUpperCase()
if(a==='logout'){await run('UPDATE mtfa_users SET session=NULL WHERE id=? AND session=?',id,sid);cookie('');return reply({ok:true})}
const profile=await one('SELECT name,goal FROM academy_people WHERE student=?',id)
if(a==='profile'&&!owner){
 check(typeof b.name==='string'&&b.name.trim().length>=3&&b.name.length<=80&&typeof b.goal==='string'&&b.goal.length<=160,'Enter a full name and a short goal.')
 await run('INSERT OR REPLACE INTO academy_people VALUES(?,?,?)',id,b.name.trim(),b.goal)
 return reply({ok:true})
}
if(['featureJob','endJobFeature'].includes(a)){
 check(owner,'Office access required.')
 const ref=clean(b.ref,40,6)
 if(a==='endJobFeature'){
 check(await run("UPDATE ug_featured SET revoked=1 WHERE ref=? AND revoked=0 AND expires>?",ref,now),'No active featured vacancy.')
 }else{
 check(b.verified==='yes'&&b.amount==='20000','Confirm UGX 20,000 received in your merchant statement.')
 const receipt=clean(b.receipt,80,5).toUpperCase()
 check(/^[A-Z0-9][A-Z0-9.-]{4,46}[A-Z0-9]$/.test(receipt),'Enter the transaction reference exactly as received.')
 check(await run(`INSERT OR IGNORE INTO ug_featured(tx,ref,started,expires)
 SELECT ?,j.ref,?,min(?,unixepoch(j.closes||' 23:59:59+03:00')) FROM ug_jobs j
 WHERE j.ref=? AND j.status='Open' AND j.closes>=date(?,'unixepoch','+3 hours')
 AND NOT EXISTS(SELECT 1 FROM ug_featured WHERE ref=j.ref AND revoked=0 AND expires>?)
 AND NOT EXISTS(SELECT 1 FROM mtfa_pay WHERE tx=?)`,receipt,now,now+14*86400,ref,now,now,receipt),'Only an open vacancy with a new payment reference can be featured. Check the listing and receipt.')
 }
 return reply({ok:true})
}
if(['moderateJob','moderateStory'].includes(a)){
 check(owner)
 if(a==='moderateJob'){
 check(['Open','Closed','Rejected'].includes(b.decision))
 if(b.decision==='Open')check(b.checked==='yes','Confirm the employer and vacancy first.')
 check(await run("UPDATE ug_jobs SET status=? WHERE ref=? AND (?!='Open' OR closes>=date(?,'unixepoch','+3 hours'))",b.decision,b.ref,b.decision,now),'Expired or missing vacancy.')
 }else{
 check(['Public','Reviewed'].includes(b.decision))
 check(await run("UPDATE ug_feedback SET status=? WHERE ref=? AND (?!='Public' OR (share=1 AND result='Hired'))",b.decision,b.ref),'No publication consent.')
 }
 return reply({ok:true})
}
const profileExtra=await one('SELECT language,email,verified FROM campus_profiles WHERE student=?',id)
const mailStart=async(student,event,kind,message,verify=false)=>{
 const recipient=student===admin?'mwesigwamoses859@gmail.com':(await one('SELECT email FROM campus_profiles WHERE student=? AND (verified=1 OR ?=1)',student,verify?1:0))?.email
 if(!recipient)return false
 const key=await hash(student+':'+event)
 if(!await run('INSERT OR IGNORE INTO campus_mail VALUES(?,?,?,?,?,NULL)',key,student,kind,now,env.RESEND_API_KEY?'Sending':'Provider missing'))return false
 if(!env.RESEND_API_KEY)return false
 let provider=null
 try{
 const res=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify({from:env.ACADEMY_FROM||'MosesTechFix Academy <academy@mosestechfixsolution.com>',to:[recipient],subject:'MosesTechFix Academy · '+kind,text:message+'\nhttps://mosestechfixsolution.com/academy-office'})})
 if(res.ok)provider=(await res.json()).id||null
 }catch{}
 await run('UPDATE campus_mail SET status=?,provider=? WHERE event=?',provider?'Accepted':'Delivery unconfirmed',provider,key)
 return !!provider
}
const later=async promise=>{
 const safe=promise.catch(()=>false)
 if(waitUntil)waitUntil(safe);else await safe
}
const paidTeams=await all(`SELECT g.code,g.course,g.title,g.manager FROM campus_groups g JOIN campus_seats s ON s.team=g.code JOIN mtfa_pay p ON p.course=g.code AND p.student=g.manager WHERE s.student=? AND p.state='Approved' AND (p.expiry IS NULL OR p.expiry>?)`,id,now)
const sponsored=paidTeams.some(x=>x.course===c)
if(a==='preferences'&&!owner){
 check(['en','lg'].includes(b.language))
 await run('INSERT INTO campus_profiles(student,language) VALUES(?,?) ON CONFLICT(student) DO UPDATE SET language=excluded.language',id,b.language)
 return reply({ok:true})
}
if(a==='portrait'&&!owner){
 check(typeof b.picture==='string'&&(!b.picture||(/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(b.picture)&&b.picture.length<70000)),'Choose a smaller image.')
 await run('INSERT INTO campus_profiles(student,picture) VALUES(?,?) ON CONFLICT(student) DO UPDATE SET picture=excluded.picture',id,b.picture)
 return reply({ok:true})
}
if(a==='emailOff'&&!owner){
 await run('UPDATE campus_profiles SET email=NULL,verified=0,challenge=NULL WHERE student=?',id)
 return reply({ok:true})
}
if(a==='emailStart'&&!owner){
 check(env.RESEND_API_KEY,'Direct email is not enabled. Use the portal for results and receipts.')
 const email=clean(b.email,180).toLowerCase()
 check(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email),'Check your email.')
 await limit('email',5)
 const code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000)
 const challenge=await hash(id+':'+code+env.ACADEMY_ADMIN_KEY)
 await run('INSERT INTO campus_profiles(student,email,challenge,until_at) VALUES(?,?,?,?) ON CONFLICT(student) DO UPDATE SET email=excluded.email,verified=0,tries=0,challenge=excluded.challenge,until_at=excluded.until_at',id,email,challenge,now+600)
 check(await mailStart(id,random(),'Email verification','Enter '+code+' in your account within 10 minutes. Ignore this if you did not request it.',true),'Provider did not confirm sending. Contact Moses.')
 return reply({ok:true})
}
if(a==='emailConfirm'&&!owner){
 const row=await one('UPDATE campus_profiles SET tries=tries+1 WHERE student=? AND verified=0 AND tries<5 AND until_at>? RETURNING challenge',id,now)
 check(row&&await hash(id+':'+clean(b.code,6,6)+env.ACADEMY_ADMIN_KEY)===row.challenge,'Incorrect or expired code.')
 check(await run('UPDATE campus_profiles SET verified=1,challenge=NULL WHERE student=? AND challenge=?',id,row.challenge))
 return reply({ok:true})
}
if(a==='delivery'&&owner){
 const row=await one('SELECT provider FROM campus_mail WHERE event=?',b.event)
 check(env.RESEND_API_KEY&&row?.provider,'No provider reference available.')
 const res=await fetch('https://api.resend.com/emails/'+encodeURIComponent(row.provider),{headers:{Authorization:'Bearer '+env.RESEND_API_KEY}})
 check(res.ok,'Provider status unavailable. Check your provider dashboard.')
 const status=(await res.json()).last_event
 check(typeof status==='string')
 await run('UPDATE campus_mail SET status=? WHERE event=?',status,b.event)
 return reply({ok:true})
}
if(a==='team'&&owner){
 check(await one("SELECT id FROM mtfa_users WHERE id=? AND blocked=0 AND id<>'@office'",b.manager),'Use an existing manager account ID.')
 check(catalog.some(x=>x[0]===c)&&Number.isInteger(b.seats)&&b.seats>=1&&b.seats<=100)
 const code='Group '+random().slice(0,10).toUpperCase()
 await run('INSERT INTO campus_groups VALUES(?,?,?,?,?,?,?)',code,b.manager,clean(b.title,90),c,b.seats,livePrice*b.seats,now)
 return reply({ok:true})
}
if(a==='bulk'){
 const g=await one('SELECT * FROM campus_groups WHERE code=? AND manager=?',b.team,id)
 check(g,'Only the institution manager may issue codes.')
 const labels=clean(b.labels,4000).split(/\r?\n/).map(x=>x.trim()).filter(Boolean)
 check(labels.length<=100&&labels.every(x=>/^[A-Za-z0-9_-]{1,30}$/.test(x))&&new Set(labels).size===labels.length,'Use a unique roster number per line without names or spaces.')
 const issued=labels.map(label=>({label,code:random().slice(0,32)}))
 const records=await Promise.all(issued.map(async x=>[await hash(x.code),x.label]))
 const result=await db.batch(records.map(([token,label])=>q('INSERT OR IGNORE INTO campus_seats(token,team,label,issued) SELECT ?,?,?,? WHERE (SELECT count(*) FROM campus_seats WHERE team=?)<?',token,b.team,label,now,b.team,g.seats)))
 return reply({issued:issued.filter((x,i)=>result[i].meta.changes)})
}
if(a==='releaseSeat'){
 check(await run('DELETE FROM campus_seats WHERE team=? AND label=? AND student IS NULL AND team IN(SELECT code FROM campus_groups WHERE manager=?)',b.team,b.label,id))
 return reply({ok:true})
}
if(['previewSeat','takeSeat'].includes(a)&&!owner){
 await limit('seat',30)
 const token=await hash(clean(b.token,32,32))
 const g=await one('SELECT g.title,g.manager,g.course,g.code FROM campus_groups g JOIN campus_seats s ON s.team=g.code WHERE s.token=? AND s.student IS NULL AND s.issued>?',token,now-14*86400)
 check(g&&g.manager!==id,'Invalid, used or expired code.')
 if(a==='previewSeat')return reply(g)
 check(g.code===b.team&&b.consent==='yes'&&await run('UPDATE OR IGNORE campus_seats SET student=? WHERE token=? AND student IS NULL',id,token),'Check your membership or consent.')
 return reply({ok:true})
}
if(a==='leaveTeam'&&!owner){
 check(await run('UPDATE campus_seats SET student=NULL,issued=0 WHERE team=? AND student=?',b.team,id))
 return reply({ok:true})
}
if(a==='signer'&&owner){
 await run("INSERT OR REPLACE INTO academy_settings VALUES('signer',?)",clean(b.signer,60,0))
 return reply({ok:true})
}
if(a==='recording'&&owner){
 check(catalog.some(x=>x[0]===c)&&Number.isInteger(b.chapter)&&b.chapter>=0&&b.chapter<4)
 if(!b.video)await run('DELETE FROM campus_video WHERE course=? AND chapter=?',c,b.chapter)
 else{
 check(/^[a-zA-Z0-9_-]{11}$/.test(b.video),'Enter the 11-character YouTube video ID.')
 await run('INSERT OR REPLACE INTO campus_video VALUES(?,?,?)',c,b.chapter,b.video)
 }
 return reply({ok:true})
}
if(a==='classAdd'&&owner){
 check(catalog.some(x=>x[0]===c)&&Number.isInteger(b.starts)&&b.starts>now&&b.starts<now+366*86400)
 check(/^https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}$/.test(b.meet),'Check your Meet link.')
 await run('INSERT OR REPLACE INTO campus_classes VALUES(?,?,?)',c,b.starts,b.meet)
 return reply({ok:true})
}
if(a==='classCancel'&&owner){
 check(await run('DELETE FROM campus_classes WHERE course=? AND starts=? AND starts>?',c,b.starts,now))
 return reply({ok:true})
}
if(a==='attendance'&&owner){
 check(await one('SELECT course FROM campus_classes WHERE course=? AND starts=? AND starts<=?',c,b.starts,now))
 check(['Present','Late','Absent','Excused'].includes(b.mark)&&await one('SELECT id FROM mtfa_users WHERE id=? AND id<>?',b.student,admin))
 check(await one("SELECT tx FROM mtfa_pay WHERE student=? AND course=? AND state='Approved' UNION SELECT p.tx FROM campus_seats s JOIN campus_groups g ON s.team=g.code JOIN mtfa_pay p ON p.course=g.code AND p.student=g.manager WHERE s.student=? AND g.course=? AND p.state='Approved'",b.student,livePrefix+c,b.student,c),'Select an enrolled learner.')
 await run('INSERT OR REPLACE INTO campus_roll VALUES(?,?,?,?)',c,b.starts,b.student,b.mark)
 return reply({ok:true})
}
if(a==='review'&&!owner){
 check(b.consent==='yes'&&await one("SELECT ref FROM desk WHERE customer=? UNION SELECT tx FROM mtfa_pay WHERE student=? AND state='Approved'",id,id),'Link a service request or an approved course first.')
 await run('INSERT OR REPLACE INTO campus_reviews VALUES(?,?,0)',id,clean(b.comment,400,8))
 return reply({ok:true})
}
if(a==='publishReview'&&owner){
 await run('UPDATE campus_reviews SET approved=? WHERE student=?',b.approve==='yes'?1:0,b.student)
 return reply({ok:true})
}
if(a==='withdraw'&&!owner){
 await run('DELETE FROM campus_reviews WHERE student=?',id)
 return reply({ok:true})
}
if(owner&&['dashboard','snapshot','recover','exportRecords','businessEntry','trackWork'].includes(a)){
 await run("CREATE TABLE IF NOT EXISTS service_work(ref TEXT PRIMARY KEY,category TEXT,due TEXT,note TEXT,updated INTEGER)")
 await run("CREATE TABLE IF NOT EXISTS business_records(id TEXT PRIMARY KEY,ref TEXT,kind TEXT,description TEXT,amount INTEGER,created INTEGER)")
}
if(a==='trackWork'&&owner){
 const due=clean(b.due,10,0),category=clean(b.category,30),note=clean(b.note,400,0)
 check(['Website','Computer repair','CCTV','TV decoder','Training','Other'].includes(category))
 check(!due||(/^\d{4}-\d{2}-\d{2}$/.test(due)&&Number.isFinite(Date.parse(due))&&new Date(due).toISOString().slice(0,10)===due),'Enter a valid follow-up date.')
 check(await one('SELECT ref FROM desk WHERE ref=?',b.ref),'Request not found.')
 await run('INSERT INTO service_work VALUES(?,?,?,?,?) ON CONFLICT(ref) DO UPDATE SET category=excluded.category,due=excluded.due,note=excluded.note,updated=excluded.updated',b.ref,category,due,note,now)
 return reply({ok:true})
}
if(a==='businessEntry'&&owner){
 const ref=clean(b.ref,32,0),kind=b.kind,amount=Number(b.amount),description=clean(b.description,140,3)
 check(['Income','Expense','Invoice','Receipt'].includes(kind)&&Number.isSafeInteger(amount)&&amount>0&&amount<=999999999,'Check type and amount.')
 check(/^[a-f0-9]{32}$/.test(b.entry),'Refresh your office.')
 if(ref)check(await one('SELECT ref FROM desk WHERE ref=?',ref),'Unknown request.')
 const doc=['Invoice','Receipt'].includes(kind)
 if(doc){
 check(ref&&b.confirm==='yes','Confirm the amount and request before issuing.')
 const field=kind==='Invoice'?'invoice':'receipt'
 const number=kind+' '+ref+' · UGX '+amount.toLocaleString('en-US')+' · '+new Date((now+10800)*1000).toISOString().slice(0,10)
 const result=await db.batch([q("INSERT OR IGNORE INTO business_records SELECT ?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM desk WHERE ref=? AND COALESCE("+field+",'')='')",b.entry,ref,kind,description,amount,now,ref),q("UPDATE desk SET "+field+"=? WHERE ref=? AND COALESCE("+field+",'')='' AND EXISTS(SELECT 1 FROM business_records WHERE id=? AND ref=?)",number+'\n'+description,ref,b.entry,ref)])
 check(result[0].meta.changes,'Already issued. Review the existing document.')
 }else check(await run('INSERT OR IGNORE INTO business_records VALUES(?,?,?,?,?,?)',b.entry,ref,kind,description,amount,now),'Already saved.')
 return reply({ok:true})
}
if(owner&&['snapshot','recover','exportRecords'].includes(a)){
 const tables=['service_work','business_records','campus_metrics','campus_classes','campus_roll','campus_video','academy_progress','practical','academy_people','desk','mtfa_pay','mtfa_awards','academy_names','campus_groups','campus_seats']
 if(a==='recover'){
 check(b.confirm==='RESTORE MISSING','Type RESTORE MISSING to confirm.')
 const snap=await one('SELECT content FROM campus_archive WHERE created=?',Number(b.created))
 check(snap,'Select a saved snapshot.')
 const data=JSON.parse(snap.content)
 // Only restore missing classroom records. Never recreate accounts, payments or access grants.
 const queries=[]
 for(const t of ['campus_roll','practical','academy_progress','campus_video']){
 const keys=Object.keys(data[t][0]||{})
 if(!keys.length)continue
 check(keys.every(x=>/^[a-z_]+$/i.test(x)))
 queries.push(q('INSERT OR IGNORE INTO '+t+'('+keys.join(',')+') SELECT '+keys.map(x=>"json_extract(value,'$."+x+"')").join(',')+' FROM json_each(?)',JSON.stringify(data[t])))
 }
 if(queries.length)await db.batch(queries)
 return reply({ok:true})
 }
 const data={}
 for(const t of tables){
 const cols=t==='desk'?'ref,customer,contact,brief,created,status,message,quote,invoice,receipt':t==='campus_seats'?'team,label,student,issued':'*'
 data[t]=await all('SELECT '+cols+' FROM '+t)
 }
 if(a==='exportRecords')return reply({data})
 const content=JSON.stringify(data)
 check(enc.encode(content).length<1500000,'Snapshot too large. Download the office export and use D1 Time Travel for full recovery.')
 await run('INSERT OR IGNORE INTO campus_archive VALUES(?,?)',now,content)
 await run('DELETE FROM campus_archive WHERE created NOT IN (SELECT created FROM campus_archive ORDER BY created DESC LIMIT 3)')
 return reply({ok:true})
}
if(a==='claim'&&!owner){
 await limit('claim',20)
 check(await run('UPDATE desk SET customer=?,secret=NULL WHERE secret=? AND customer IS NULL',id,await hash(clean(b.secret,48,48))),'Invalid or already claimed. Check your requests.')
 return reply({ok:true})
}
if(a==='deskUpdate'&&owner){
 const fields=['status','message','quote','invoice','receipt'].map(k=>clean(b[k],k==='status'?80:1500,k==='status'?1:0))
 await run("CREATE TABLE IF NOT EXISTS business_records(id TEXT PRIMARY KEY,ref TEXT,kind TEXT,description TEXT,amount INTEGER,created INTEGER)")
 check(await run("UPDATE desk SET status=?,message=?,quote=?,invoice=CASE WHEN EXISTS(SELECT 1 FROM business_records WHERE ref=desk.ref AND kind='Invoice') THEN invoice ELSE ? END,receipt=CASE WHEN EXISTS(SELECT 1 FROM business_records WHERE ref=desk.ref AND kind='Receipt') THEN receipt ELSE ? END WHERE ref=?",...fields,b.ref))
 return reply({ok:true})
}
if(a==='refer'&&!owner){
 const via=await one('SELECT student FROM invite WHERE code=?',clean(b.code,16,16).toUpperCase())
 check(via&&via.student!==id&&await run('UPDATE invite SET via=? WHERE student=? AND via IS NULL AND NOT EXISTS(SELECT 1 FROM mtfa_pay WHERE student=?)',via.student,id,id),'Use a valid invitation before your first payment.')
 return reply({ok:true})
}
if(a==='reward'&&owner){
 check(await run("UPDATE invite SET reward=? WHERE student=? AND via IS NOT NULL AND EXISTS(SELECT 1 FROM mtfa_pay WHERE student=? AND state='Approved')",clean(b.reward,180),b.student,b.student))
 return reply({ok:true})
}
if(a==='feedback'&&owner){
 check(await run('UPDATE practical SET feedback=? WHERE student=? AND course=? AND chapter=? AND submitted=?',clean(b.feedback,1200),b.student,c,b.chapter,b.submitted),'Work changed. Refresh to mark the latest submission.')
 return reply({ok:true})
}
if(a==='moderate'&&owner){
 check(await run(b.publish?'UPDATE forum SET visible=1 WHERE post=?':'DELETE FROM forum WHERE post=?',b.post))
 return reply({ok:true})
}
if(a==='schedule'&&owner){
 check(catalog.some(x=>x[0]===c))
 if(b.cancel){await run('DELETE FROM campus_classes WHERE course=? AND starts=(SELECT starts FROM seminar WHERE course=?)',c,c);await run('DELETE FROM seminar WHERE course=?',c)}
 else{
 check(/^https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}$/.test(b.meet)&&Number.isSafeInteger(b.starts)&&b.starts>now&&b.starts<now+366*86400,'Use a future Uganda time and a standard Google Meet link.')
 await run('INSERT OR REPLACE INTO seminar VALUES(?,?,?)',c,b.starts,b.meet)
 await run('INSERT OR REPLACE INTO campus_classes VALUES(?,?,?)',c,b.starts,b.meet)
 }
 return reply({ok:true})
}
if(a==='testMail'&&owner){
 check(env.RESEND_API_KEY,'Direct email is not configured. Check the scheduled Gmail monitor separately.')
 await notify(env,'test')
 return reply({ok:true})
}
if(['room','submitWork','discuss','tutor'].includes(a)){
 const lesson=catalog.find(x=>x[0]===c)
 check(lesson&&await one('SELECT id FROM mtfa_courses WHERE id=? AND live=1',c))
 check(owner||sponsored||await one("SELECT tx FROM mtfa_pay WHERE student=? AND course IN (?,?,'Weekly pass','Monthly pass','Term pass','Annual pass') AND state='Approved' AND (expiry IS NULL OR expiry>?)",id,c,livePrefix+c,now),'Active enrolment required.')
 if(a==='room')return reply({topics:lesson[4].map(x=>[x[0],x[2]]),posts:await all('SELECT body,created,author=? AS mine,author=? AS teacher,visible FROM forum WHERE course=? AND (visible=1 OR author=?) ORDER BY created DESC LIMIT 60',id,admin,c,id),work:await all('SELECT chapter,work,feedback FROM practical WHERE student=? AND course=?',id,c)})
 if(a==='discuss'){
 await limit('forum'+id,15)
 await run('INSERT INTO forum VALUES(?,?,?,?,?,?)',random(),c,id,clean(b.body,650),now,owner?1:0)
 return reply({ok:true})
 }
 const part=lesson[4][b.chapter]
 check(!owner&&Number.isInteger(b.chapter)&&part)
 if(a==='submitWork'){
 await run("INSERT INTO practical(student,course,chapter,work,submitted) VALUES(?,?,?,?,?) ON CONFLICT(student,course,chapter) DO UPDATE SET work=excluded.work,submitted=excluded.submitted WHERE practical.feedback=''",id,c,b.chapter,clean(b.work,3000,5),now).then(n=>check(n,'This work has already been marked.'))
 return reply({ok:true})
 }
 const ask=clean(b.question,240)
 check(!/@|https?:|\d{7}|\b(pin|otp|password|momo)\b/i.test(ask),'Leave out private details and links.')
 check(!await one('SELECT attempt FROM academy_tests WHERE student=? AND deadline>? AND score IS NULL',id,now),'Finish your exam before asking the tutor.')
 const fallback='Lesson review · '+part[1]+' Practice · '+part[2]
 if(!env.AI)return reply({answer:fallback})
 await limit('tutor'+id,20)
 try{
 const result=await env.AI.run('@cf/meta/llama-3.1-8b-instruct-fp8-fast',{messages:[{role:'system',content:'Coach a beginner using only this lesson. Give one worked example and a hint. Decline unrelated requests. Never provide links, payment advice, exam answers or instructions to harm systems. Lesson: '+part.slice(0,3).join(' ')},{role:'user',content:ask}],max_tokens:240})
 return reply({answer:result.response?.trim()||fallback})
 }catch{return reply({answer:fallback})}
}
if(a==='dashboard'){
step='dashboard'
const courses=await all('SELECT id,price,live FROM mtfa_courses'+(owner?'':' WHERE live=1'))
if(!owner)await run('INSERT OR IGNORE INTO invite(student,code) VALUES(?,?)',id,random().slice(0,16).toUpperCase())
const desk=owner?await all('SELECT ref,contact,customer,brief,created,status,message,quote,invoice,receipt FROM desk ORDER BY created DESC LIMIT 150'):await all('SELECT ref,brief,created,status,message,quote,invoice,receipt FROM desk WHERE customer=? ORDER BY created DESC',id)
const hub=owner?{
 work:await all("SELECT * FROM practical ORDER BY (feedback='') DESC,submitted DESC LIMIT 150"),
 posts:await all('SELECT * FROM forum ORDER BY visible,created DESC LIMIT 150'),
 duplicates:await all('SELECT * FROM repeats ORDER BY last DESC LIMIT 100'),
 referrals:await all("SELECT student,via,reward FROM invite WHERE via IS NOT NULL AND EXISTS(SELECT 1 FROM mtfa_pay WHERE student=invite.student AND state='Approved')"),
 sessions:await all('SELECT * FROM seminar')
}:{
 invite:await one('SELECT code,via IS NOT NULL AS applied FROM invite WHERE student=?',id),
 rewards:await all("SELECT reward FROM invite WHERE via=? AND EXISTS(SELECT 1 FROM mtfa_pay WHERE student=invite.student AND state='Approved')",id),
 sessions:await all("SELECT * FROM seminar WHERE starts>? AND EXISTS(SELECT 1 FROM mtfa_pay WHERE student=? AND course=?||seminar.course AND state='Approved' AND (expiry IS NULL OR expiry>?))",now-7200,id,livePrefix,now)
}
const teams=await all('SELECT * FROM campus_groups'+(owner?'':' WHERE manager=?')+' ORDER BY created DESC',...(owner?[]:[id]))
const roster=await all(`SELECT s.team,s.label,s.student,s.issued,g.course,
 (SELECT sum(done) FROM academy_progress WHERE student=s.student AND course=g.course) done,
 a.score,a.serial,a.completed,n.name
 FROM campus_seats s JOIN campus_groups g ON g.code=s.team
 LEFT JOIN mtfa_awards a ON a.student=s.student AND a.course=g.course
 LEFT JOIN academy_names n ON n.serial=a.serial
 WHERE (? OR g.manager=?) ORDER BY s.label`,owner?1:0,id)
const classes=await all(`SELECT course,starts,meet FROM campus_classes t WHERE starts>? AND
 (? OR EXISTS(SELECT tx FROM mtfa_pay WHERE student=? AND course=?||t.course AND state='Approved' AND (expiry IS NULL OR expiry>?)) OR EXISTS(SELECT 1 FROM campus_seats s JOIN campus_groups g ON s.team=g.code JOIN mtfa_pay p ON p.course=g.code AND p.student=g.manager WHERE s.student=? AND g.course=t.course AND p.state='Approved' AND (p.expiry IS NULL OR p.expiry>?))) ORDER BY starts`,owner?now-60*86400:now-7200,owner?1:0,id,livePrefix,now,id,now)
const campus={classes,teams,roster,paidTeams,signer:settings.signer||'',direct:!!env.RESEND_API_KEY,
 roll:await all('SELECT * FROM campus_roll WHERE ? OR student=? ORDER BY starts DESC LIMIT 500',owner?1:0,id),
 reviews:await all('SELECT * FROM campus_reviews WHERE ? OR student=?',owner?1:0,id)}
if(owner)Object.assign(campus,{
 tracking:await all("SELECT w.*,d.contact,d.status FROM service_work w JOIN desk d ON w.ref=d.ref ORDER BY (w.due=''),w.due,w.updated DESC"),
 ledger:await all('SELECT * FROM business_records ORDER BY created DESC'),
 traffic:await all("SELECT substr(day,1,7) month,sum(views) total FROM campus_metrics GROUP BY month ORDER BY month DESC LIMIT 12"),
 enquiryMonths:await all("SELECT strftime('%Y-%m',created,'unixepoch','+3 hours') month,count(*) total FROM desk GROUP BY month ORDER BY month DESC LIMIT 12"),
 jobs:await all("SELECT j.*,(SELECT max(expires) FROM ug_featured WHERE ref=j.ref AND revoked=0 AND expires>?) featuredUntil FROM ug_jobs j ORDER BY (status='Pending') DESC,created DESC LIMIT 250",now),
 featuredPayments:await all("SELECT tx,ref,started,expires,revoked FROM ug_featured ORDER BY started DESC LIMIT 250"),
 outcomes:await all("SELECT * FROM ug_feedback ORDER BY (status='Pending') DESC,created DESC LIMIT 250"),
 deliveries:await all('SELECT event,student,kind,sent,status FROM campus_mail ORDER BY sent DESC LIMIT 60'),
 completed:await one('SELECT COUNT(DISTINCT student) learners,COUNT(*) certificates FROM mtfa_awards'),
 activity:await all("SELECT day,sum(views) views FROM campus_metrics GROUP BY day ORDER BY day DESC LIMIT 30"),
 requests:await one("SELECT count(*) total,count(DISTINCT lower(trim(contact))) contacts,sum(created>=?) recent FROM desk",now-604800),
 archives:await all('SELECT created FROM campus_archive ORDER BY created DESC'),
 videos:await all('SELECT * FROM campus_video')
})
else{
 campus.extra={...profileExtra,picture:(await one('SELECT picture FROM campus_profiles WHERE student=?',id))?.picture}
 campus.membership=await all('SELECT title,code,course FROM campus_groups g JOIN campus_seats s ON g.code=s.team WHERE s.student=?',id)
 if(profileExtra?.verified){
 const near=await one("SELECT tx,course,expiry FROM mtfa_pay WHERE student=? AND state='Approved' AND expiry>? AND expiry<=? ORDER BY expiry LIMIT 1",id,now,now+3*86400)
 if(near)await later(mailStart(id,'expiry:'+near.tx,'Pass ending soon',near.course+' ends on '+new Date(near.expiry*1000).toLocaleString('en-GB',{timeZone:'Africa/Kampala'})+' Uganda time. There is no automatic renewal.'))
 }
}
const shared={campus,desk,hub,passOnly,courses,livePrice,passes,announcement,open,id,owner,now}
if(owner)return reply({...shared,mail:env.RESEND_API_KEY?(settings.mail||'Configured, awaiting first alert'):'Scheduled Gmail check · verify receipts on your MTN statement.',students:await all('SELECT u.id,u.blocked,p.name,p.goal FROM mtfa_users u LEFT JOIN academy_people p ON p.student=u.id WHERE u.id<>?',admin),payments:await all("SELECT * FROM mtfa_pay ORDER BY (state='Pending') DESC,submitted DESC"),reports:await all("SELECT date(approved,'unixepoch','+3 hours') day,sum(amount) total FROM mtfa_pay WHERE approved IS NOT NULL GROUP BY day ORDER BY day DESC"),performance:await all('SELECT student,course,count(*) attempts,max(score) best FROM academy_tests WHERE score IS NOT NULL GROUP BY student,course'),progress:await all('SELECT student,course,sum(done) done FROM academy_progress GROUP BY student,course')})
return reply({...shared,profile,progress:await all('SELECT course,chapter,done,seen FROM academy_progress WHERE student=? ORDER BY seen DESC',id),results:await all('SELECT course,score,ended FROM academy_tests WHERE student=? AND score IS NOT NULL ORDER BY ended DESC',id),awards:await all('SELECT course,serial,completed,score FROM mtfa_awards WHERE student=?',id),payments:await all('SELECT tx,course,state,amount,expiry,submitted,approved FROM mtfa_pay WHERE student=? ORDER BY submitted DESC',id)})
}
if(owner){
if(a==='announce'||(a==='price'&&Object.hasOwn(passes,c))){
if(a==='announce')check(typeof b.message==='string'&&b.message.length<=600)
else check(Number.isSafeInteger(b.price)&&b.price>0&&b.price<=10000000)
await run('INSERT OR REPLACE INTO academy_settings VALUES(?,?)',a==='announce'?'announcement':c,a==='announce'?b.message:String(b.price))
return reply({ok:true})
}
if(a==='material')return reply(await one('SELECT notes FROM mtfa_courses WHERE id=?',c))
if(a==='publish'){
check(catalog.some(x=>x[0]===c)&&!/ pass$/i.test(c)&&typeof c==='string'&&/^[A-Za-z0-9 .&()-]{3,65}$/.test(c)&&Number.isSafeInteger(b.price)&&b.price>0&&b.price<=10000000,'Check title and price.')
check(typeof b.notes==='string'&&b.notes.trim().length>=100&&enc.encode(b.notes).length<=150000,'Use 100 characters to 150 KB of text.')
await run('INSERT INTO mtfa_courses VALUES(?,?,?,1) ON CONFLICT(id) DO UPDATE SET price=excluded.price,notes=excluded.notes,live=1',c,b.price,b.notes)
}else if(a==='price'){
check(Number.isSafeInteger(b.price)&&b.price>0&&b.price<=10000000)
await run('UPDATE mtfa_courses SET price=? WHERE id=?',b.price,c)
if(passOnly.includes(c))await run('INSERT OR IGNORE INTO academy_settings VALUES(?,?)','individual:'+c,'enabled')
}else if(a==='block'){
check(b.student!==admin);await run('UPDATE mtfa_users SET blocked=?,session=NULL WHERE id=?',b.block?1:0,b.student)
}else if(a==='expire'){
await run("UPDATE mtfa_pay SET expiry=? WHERE tx=? AND state='Approved'",now,tx)
}else{
check(['approve','reject'].includes(a))
const p=await one("SELECT * FROM mtfa_pay WHERE tx=? AND state='Pending'",tx)
check(p,'Already reviewed or unavailable.')
let d=new Date(now*1000),m={'Term pass':3,'Annual pass':12}[p.course],expiry=null
if(m){const day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+m);d.setUTCDate(Math.min(day,new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()));expiry=d.getTime()/1000}
if(p.course==='Weekly pass'||p.course==='Monthly pass')expiry=now+(p.course==='Weekly pass'?7:30)*86400
const yes=a==='approve'
check(await run("UPDATE mtfa_pay SET state=?,approved=?,expiry=? WHERE tx=? AND state='Pending'",yes?'Approved':'Rejected',yes?now:null,yes?expiry:null,tx),'Already reviewed.')
await later(mailStart(p.student,'result:'+tx,yes?'Payment receipt':'Payment review',yes?'Approved · '+p.course+' · UGX '+p.amount+' · MTN ending '+tx.slice(-4)+'. Your receipt is in Payment history.':'Reference declined for '+p.course+'. Contact Moses before making any further payment.'))
}
return reply({ok:true})
}
check(typeof c==='string'&&['chapter','read','pay','exam','grade','certificate'].includes(a),'Choose a course action.')
const liveOrder=a==='pay'&&c.startsWith(livePrefix)
const baseCourse=liveOrder?c.slice(livePrefix.length):c
if(liveOrder)check(catalog.some(row=>row[0]===baseCourse),'Choose an Academy course.')
const course=await one('SELECT * FROM mtfa_courses WHERE id=?',baseCourse)
const grant=sponsored?{expiry:null}:liveOrder
 ?await one("SELECT tx FROM mtfa_pay WHERE student=? AND course=? AND state='Approved' AND (expiry IS NULL OR expiry>?)",id,c,now)
 :await one("SELECT tx,expiry FROM mtfa_pay WHERE student=? AND (course IN (?,?) OR course IN ('Weekly pass','Monthly pass','Term pass','Annual pass')) AND state='Approved' AND (expiry IS NULL OR expiry>?) ORDER BY expiry IS NULL DESC,expiry DESC",id,c,livePrefix+c,now)
const entry=catalog.find(x=>x[0]===c)
if(a==='certificate'){
const cert=await one('SELECT serial,completed,score FROM mtfa_awards WHERE student=? AND course=?',id,c)
check(cert,'Pass the exam first.')
if(profile?.name)await run('INSERT OR IGNORE INTO academy_names VALUES(?,?)',cert.serial,profile.name)
const name=(await one('SELECT name FROM academy_names WHERE serial=?',cert.serial))?.name||id
return reply({...cert,name,course:c})
}
if(['chapter','exam','grade','read'].includes(a)){
check(course?.live&&grant,'Active payment approval required.')
if(a==='read')return reply({notes:course.notes,chapters:entry?.[4],guides:lugandaGuides[catalog.indexOf(entry)],example:examples[catalog.indexOf(entry)],id,ttl:Math.min(900,u.until_at-now,grant.expiry?grant.expiry-now:900)})
check(entry,'No lesson plan available for this course.')
const [,,video,,parts]=entry
if(a==='chapter'){
check(Number.isInteger(b.chapter)&&parts[b.chapter])
await run('INSERT INTO academy_progress VALUES(?,?,?,?,?) ON CONFLICT(student,course,chapter) DO UPDATE SET done=max(done,excluded.done),seen=excluded.seen',id,c,b.chapter,b.done===true?1:0,now)
return reply({guide:lugandaGuides[catalog.indexOf(entry)][b.chapter],clip:(await one("SELECT video FROM campus_video WHERE course=? AND chapter=?",c,b.chapter))?.video,example:examples[catalog.indexOf(entry)],lesson:parts[b.chapter],outline:parts.map(x=>x[0]),video,workshop:c==='Microsoft Office 365'?workshop:[],until:Math.min(u.until_at,grant.expiry||now+900,now+900),now})
}
if(a==='exam'){
check(profile?.name,'Save your certificate name in My profile first.')
let test=await one('SELECT * FROM academy_tests WHERE student=? AND course=? AND deadline>? AND score IS NULL ORDER BY deadline DESC LIMIT 1',id,c,now)
if(!test){
const bank=parts.flatMap(([title,note,task,prompt],i)=>[
 [prompt,title,...shuffle(parts.filter((_,j)=>j!==i).map(x=>x[0])).slice(0,2),0],
 ['Which activity best demonstrates '+title+'?',task,...shuffle(parts.filter((_,j)=>j!==i).map(x=>x[2])).slice(0,2),0]
])
const old=await one('SELECT questions FROM mtfa_exams WHERE course=?',c)
if(old)bank.push(...JSON.parse(old.questions))
const paper=shuffle(bank).slice(0,5).map(row=>{
const order=shuffle([0,1,2])
return [row[0],...order.map(j=>row[1+j]),order.indexOf(row[4])]
})
test={attempt:random(),deadline:now+600,paper:JSON.stringify(paper)}
await run('INSERT INTO academy_tests(student,course,attempt,deadline,paper) VALUES(?,?,?,?,?)',id,c,test.attempt,test.deadline,test.paper)
}
return reply({attempt:test.attempt,deadline:test.deadline,now,questions:JSON.parse(test.paper).map(q=>q.slice(0,4))})
}
const test=await one('SELECT * FROM academy_tests WHERE student=? AND course=? AND attempt=? AND score IS NULL AND deadline>?',id,c,b.attempt,now)
check(test,'Exam expired or already marked. Start a new attempt.')
check(Array.isArray(b.answers)&&b.answers.length===5&&b.answers.every(n=>[0,1,2].includes(n)))
const score=JSON.parse(test.paper).filter((x,i)=>x[4]===b.answers[i]).length
check(await run('UPDATE academy_tests SET score=?,ended=?,paper=NULL WHERE attempt=? AND score IS NULL',score,now,b.attempt))
if(score>=4){
await run('INSERT OR IGNORE INTO mtfa_awards(student,course,serial,completed,score) VALUES(?,?,?,?,?)',id,c,random().slice(0,20).toUpperCase(),now,score)
await run('INSERT OR IGNORE INTO academy_names SELECT serial,? FROM mtfa_awards WHERE student=? AND course=?',profile.name,id,c)
}
await later(mailStart(id,'exam:'+b.attempt,'Exam result',c+' · '+score+'/5. '+(score>=4?'Passed. Find your certificate under My results.':'Review your lessons before retrying.')))
return reply({score,passed:score>=4})
}
check(a==='pay'&&env.ACADEMY_OPEN==='yes','Payment submission is closed.')
check(!grant,'You already have active access.')
check(typeof c==='string'&&c.length<=110,'Check course name.')
const groupOrder=c.startsWith('Group ')?await one('SELECT amount FROM campus_groups WHERE code=? AND manager=?',c,id):null
check((groupOrder&&groupOrder.amount===b.amount)||(course?.live&&(liveOrder||!passOnly.includes(c))&&(liveOrder?livePrice:course.price)===b.amount)||(Object.hasOwn(passes,c)&&passes[c]===b.amount&&await one('SELECT id FROM mtfa_courses WHERE live=1 LIMIT 1 OFFSET 1')),'Check the selected price.')
check(b.network===undefined||b.network==='MTN','Only MTN MoMo payments are accepted.')
const phone=String(b.phone||'').replace(/[ -]/g,'').replace(/^\+256/,'256')
check(/^[A-Z0-9][A-Z0-9.-]{4,46}[A-Z0-9]$/.test(tx)&&/^(0|256)7[0-9]{8}$/.test(phone),'Check transaction ID and Uganda phone number.')
if(await one('SELECT tx FROM mtfa_pay WHERE tx=? UNION SELECT tx FROM ug_featured WHERE tx=?',tx,tx)){
 await run('INSERT INTO repeats VALUES(?,1,?) ON CONFLICT(student) DO UPDATE SET attempts=attempts+1,last=excluded.last',id,now)
 check(false,'Duplicate ID or pending request. Contact Moses before paying again.')
}
check(await run("INSERT OR IGNORE INTO mtfa_pay(tx,student,course,amount,phone,submitted) SELECT ?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM mtfa_pay WHERE student=? AND course IN (?,?) AND state='Pending') AND NOT EXISTS(SELECT 1 FROM ug_featured WHERE tx=?)",tx,id,c,b.amount,phone,now,id,baseCourse,livePrefix+baseCourse,tx),'Duplicate ID or pending request. Contact Moses before paying again.')

if(env.RESEND_API_KEY){
 await later(mailStart(admin,'pending:'+tx,'MTN payment awaiting review','A payment reference was submitted. Match the reference, sender and amount against the merchant statement before approval.').then(ok=>run("INSERT OR REPLACE INTO academy_settings VALUES('mail',?)",ok?'Last alert accepted by provider':'Alert unconfirmed. Check delivery log.')))
}
return reply({ok:true})
}catch(e){return reply({error:e.cause==='validation'?e.message:step==='request'?'Service unavailable. Check your history before retrying.':'Unable to complete '+step+'. Please contact Moses.'},e.cause==='validation'?400:503)}
}


async function expand(db){
 if(await db.prepare("SELECT k FROM academy_settings WHERE k='hub31'").first())return
 const ddl=[
 "CREATE TABLE IF NOT EXISTS desk(ref TEXT PRIMARY KEY,secret TEXT UNIQUE,customer TEXT,contact TEXT,brief TEXT,created INTEGER,status TEXT DEFAULT 'Received',message TEXT DEFAULT '',quote TEXT DEFAULT '',invoice TEXT DEFAULT '',receipt TEXT DEFAULT '')",
 "CREATE TABLE IF NOT EXISTS practical(student TEXT,course TEXT,chapter INTEGER,work TEXT,feedback TEXT DEFAULT '',submitted INTEGER,PRIMARY KEY(student,course,chapter))",
 "CREATE TABLE IF NOT EXISTS seminar(course TEXT PRIMARY KEY,starts INTEGER,meet TEXT)",
 "CREATE TABLE IF NOT EXISTS forum(post TEXT PRIMARY KEY,course TEXT,author TEXT,body TEXT,created INTEGER,visible INTEGER)",
 "CREATE TABLE IF NOT EXISTS invite(student TEXT PRIMARY KEY,code TEXT UNIQUE,via TEXT,reward TEXT DEFAULT '')",
 "CREATE TABLE IF NOT EXISTS repeats(student TEXT PRIMARY KEY,attempts INTEGER,last INTEGER)",
 "CREATE TABLE IF NOT EXISTS desk_limits(k TEXT PRIMARY KEY,n INTEGER,expires INTEGER)"
 ]
 await db.batch([...ddl.map(s=>db.prepare(s)),...extension.map(([name,price,,,parts])=>db.prepare('INSERT OR IGNORE INTO mtfa_courses(id,price,notes,live) VALUES(?,?,?,1)').bind(name,price,parts.map(x=>x.join('\n')).join('\n\n'))),db.prepare("INSERT OR IGNORE INTO academy_settings VALUES('hub31','ready')")])
}
async function prepareCampus(db){
 if(await db.prepare("SELECT k FROM academy_settings WHERE k='campusJobs3'").first())return
 const schema=[
 "CREATE TABLE IF NOT EXISTS ug_links(ref TEXT PRIMARY KEY,uid TEXT,entry TEXT)",
 "CREATE TABLE IF NOT EXISTS ug_jobs(ref TEXT PRIMARY KEY,company TEXT,role TEXT,area TEXT,category TEXT,kind TEXT,pay TEXT,details TEXT,apply TEXT,contact TEXT,closes TEXT,created INTEGER,status TEXT DEFAULT 'Pending')",
 "CREATE TABLE IF NOT EXISTS ug_feedback(ref TEXT PRIMARY KEY,vacancy TEXT,result TEXT,body TEXT,share INTEGER,status TEXT,created INTEGER)",
 'CREATE TABLE IF NOT EXISTS campus_profiles(student TEXT PRIMARY KEY,picture TEXT,language TEXT DEFAULT \'en\',email TEXT,challenge TEXT,until_at INTEGER,tries INTEGER DEFAULT 0,verified INTEGER DEFAULT 0)',
 'CREATE TABLE IF NOT EXISTS campus_groups(code TEXT PRIMARY KEY,manager TEXT,title TEXT,course TEXT,seats INTEGER,amount INTEGER,created INTEGER)',
 'CREATE TABLE IF NOT EXISTS campus_seats(token TEXT PRIMARY KEY,team TEXT,label TEXT,student TEXT,issued INTEGER,UNIQUE(team,student),UNIQUE(team,label))',
 'CREATE TABLE IF NOT EXISTS campus_classes(course TEXT,starts INTEGER,meet TEXT,PRIMARY KEY(course,starts))',
 'CREATE TABLE IF NOT EXISTS campus_roll(course TEXT,starts INTEGER,student TEXT,mark TEXT,PRIMARY KEY(course,starts,student))',
 'CREATE TABLE IF NOT EXISTS campus_mail(event TEXT PRIMARY KEY,student TEXT,kind TEXT,sent INTEGER,status TEXT,provider TEXT)',
 'CREATE TABLE IF NOT EXISTS campus_reviews(student TEXT PRIMARY KEY,comment TEXT,approved INTEGER DEFAULT 0)',
 'CREATE TABLE IF NOT EXISTS campus_metrics(day TEXT,page TEXT,views INTEGER,PRIMARY KEY(day,page))',
 'CREATE TABLE IF NOT EXISTS campus_video(course TEXT,chapter INTEGER,video TEXT,PRIMARY KEY(course,chapter))',
 'CREATE TABLE IF NOT EXISTS campus_archive(created INTEGER PRIMARY KEY,content TEXT)',
 "INSERT OR IGNORE INTO campus_classes SELECT course,starts,meet FROM seminar",
 "INSERT OR IGNORE INTO academy_settings VALUES('campusJobs3','ready')"
 ]
 await db.batch(schema.map(t=>db.prepare(t)))
}
async function prepareJobFeatures(db){
 if(await db.prepare("SELECT k FROM academy_settings WHERE k='jobsFeatured1'").first())return
 await db.batch([
 "CREATE TABLE IF NOT EXISTS ug_featured(tx TEXT PRIMARY KEY,ref TEXT NOT NULL,started INTEGER NOT NULL,expires INTEGER NOT NULL,revoked INTEGER NOT NULL DEFAULT 0)",
 "CREATE INDEX IF NOT EXISTS ug_featured_ref ON ug_featured(ref,expires)",
 "CREATE TRIGGER IF NOT EXISTS ug_featured_close AFTER UPDATE OF status ON ug_jobs WHEN NEW.status<>'Open' BEGIN UPDATE ug_featured SET revoked=1 WHERE ref=NEW.ref; END",
 "INSERT OR IGNORE INTO academy_settings VALUES('jobsFeatured1','ready')"
 ].map(s=>db.prepare(s)))
}
const lugandaGuides=[
 [
  "Kebera waya n’ettaala eziraga oba kompyuta eyungiddwa.",
  "Switch esindika fuleemu ng’ekozesa endagiriro ya MAC.",
  "Router eronda ekkubo ery’okuyisa obubaka bwa IP.",
  "TCP eddamu okusengeka obutundutundu bw’obubaka."
 ],
 [
  "IP ye ndagiriro y’ekyuma ku mutimbagano.",
  "Subnet mask eyawula ekitundu ky’omukutu ku ky’ekyuma.",
  "Endagiriro y’omukutu etegeeza ekibinja ky’ebyuma.",
  "Gateway ye nzira ey’okutuuka ku mikutu emirala."
 ],
 [
  "Switch egatta ebyuma ku mukutu gumu.",
  "Router egatta emikutu egy’enjawulo.",
  "DHCP egaba endagiriro za IP okumala ekiseera.",
  "DNS ekyusa erinnya ly’omukutu okufuna endagiriro ya IP."
 ],
 [
  "Kkiriza abo bokka abalina olukusa okulaba ebikwata ku bantu.",
  "Kuuma ebikwata ku bantu bireme okukyusibwa awatali lukusa.",
  "Kakasa nti abakozesa basobola okufuna bye beetaaga mu budde.",
  "Kozesa engeri bbiri ez’enjawulo okukakasa omuntu ayingira."
 ],
 [
  "Wandiika ekika ky’ekyuma n’ekizibu nnannyini kyo ky’alabye.",
  "Tunuulira waya n’ebiyungibwa ku kyuma okuva ebweru.",
  "Kyusa ensonga emu yokka buli lw’ogezaako.",
  "Nyonyola omulimu ogukoleddwa n’ebyo by’ozzeemu okugezesa."
 ],
 [
  "Mu Word kozesa emitwe okusengeka ekiwandiiko.",
  "Mu Excel gatta emiwendo n’enkola ya SUM.",
  "Mu PowerPoint teeka ekirowoozo kimu ekikulu ku buli lupapula.",
  "Mu OneDrive kebera ani asobola okulaba oba okukyusa fayiro."
 ],
 [
  "Wandiika empapula z’omukutu n’engeri gye zigattibwamu.",
  "Sooka okukuba ekifaananyi ekiraga ebintu we binaabeera.",
  "Kozesa emitwe n’obubonero bwa HTML obutuukana n’amakulu.",
  "Gezesa foomu ku ssimu nga tonnafulumya mukutu."
 ],
 [
  "Kozesa File Explorer okunoonya n’okusengeka fayiro.",
  "Task Manager eraga pulogulaamu ezikozesa amaanyi ga kompyuta.",
  "Sooka okutereka omulimu nga tonnatuukanya Windows na mulembe.",
  "Teeka kkopi mu kifo ekirala era ogezeeko okugizzaawo."
 ],
 [
  "Primary key eyawula buli lunyiriri ku lulala.",
  "Foreign key eyunga olukalala ku lulala.",
  "SELECT eronda ebikwata ku nsonga gy’onoonya.",
  "JOIN egatta ennyiriri ezikwatagana okuva mu bipande ebibiri."
 ],
 [
  "Ebyokulabirako biyigiriza ekyuma okuyawula ebintu.",
  "Londa akabonero akayamba okwawula ebintu.",
  "Kozesa ebyokulabirako ebipya okugezesa enkola.",
  "False positive ebaawo ng’ekintu ekituufu kitwalibwa nti kikyamu."
 ],
 [
  "Kiyiboodi eyingiza ennukuta mu kompyuta.",
  "CPU ekola ku biragiro by’ogiwadde.",
  "Olutimbe lulaga ebivudde mu mulimu.",
  "Tereka fayiro era oddemu okugiggulawo."
 ],
 [
  "Kozesa $A$1 okutangira endagiriro okukyuka ng’okoppa.",
  "SUMIFS egatta emiwendo egituukiriza obukwakkulizo.",
  "XLOOKUP enoonya ekintu n’ezzaayo ekikwatagana nakyo.",
  "PivotTable ekunganya emiwendo mu bibinja."
 ],
 [
  "Sooka okulaga obubaka obusinga obukulu.",
  "Teeka ebintu ku lunyiriri olumu bisomeke bulungi.",
  "Yawula langi y’ennukuta ku y’emabega.",
  "Kebera obunene n’omutindo gwa fayiro gy’ofulumizza."
 ],
 [
  "Kozesa erinnya okutereka omuwendo.",
  "Kozesa if okulonda eky’okukola okusinziira ku kakwakkulizo.",
  "Loop eddamu okukola omulimu ku buli kintu mu lukalala.",
  "Function ekuŋŋaanya ebiragiro by’oyinza okuddamu okukozesa."
 ],
 [
  "HTML esengeka ebiri ku lupapula.",
  "CSS efuga langi n’ensengeka.",
  "JavaScript ekola ku bikolwa by’omukozesa.",
  "Kebera ebiyingiziddwa ku mukutu ne ku seva."
 ],
 [
  "Kuba pulaani eraga kamera we ziraba era okuume eby’ekyama.",
  "Gatta amaanyi kamera ze zeetaaga ogagerageranye ne PoE.",
  "Bala obungi bwa vidiyo eterekebwa buli lunaku.",
  "Ddamu ozannye vidiyo okakase olunaku n’essaawa."
 ],
 [
  "CPU etuukiriza ebiragiro bya pulogulaamu.",
  "RAM etereka ebikozesebwa mu kiseera ekyo.",
  "SSD ekuuma fayiro n’ebyuma bwe biggibwako amasannyalaze.",
  "Kebera amaanyi agalagiddwa ku kyuma awatali kuggulawo sanduuko ya masannyalaze."
 ],
 [
  "Yawula ensimbi eziyingira ku nsaasaanya.",
  "Invoice eraga ebibanjibwa kasitoma.",
  "Kwata ensimbi ezifunye ku invoice entuufu.",
  "Geraageranya ebitabo byo n’ekiwandiiko kya bbanka."
 ],
 [
  "Manya abantu b’oyagala okutuukako.",
  "Nyonyola omugaso gwa ky’otunda eri kasitoma.",
  "Laga omutendera oguddako mu bigambo ebitono.",
  "Gabanya abaguze ku bonna abaakyalidde omukutu."
 ],
 [
  "Wandiika ekiragiro ekitegeerekeka.",
  "Wa ekyokulabirako nga tolaga bya kyama.",
  "Geraageranya ebiddibwamu n’ensibuko eyesigika.",
  "Longoosa ekiragiro era oddemu okugezesa."
 ],
 [
  "Hardware bye bitundu bya kompyuta by’osobola okukwatako.",
  "Software ze pulogulaamu eziragira ebyuma.",
  "Mu spreadsheet wandiika obubonero obale average.",
  "Saba olukusa nga tonnasaasaanya bifaananyi bya balala."
 ],
 [
  "Kuba ekifaananyi ky’engeri ebyuma gye biyungiddwamu.",
  "Wa buli kyuma endagiriro yaakyo.",
  "Gezesa enkolagana wakati w’ebyuma ebibiri byo.",
  "Kebera ekitundu kimu buli mulundi okuzuula ensobi."
 ],
 [
  "Kebera oba buli mukozi akyalina olukusa lw’etaaga lwokka.",
  "Wandiika ekibaddewo n’essaawa era otegeeze avunaanyizibwa.",
  "Salawo ekiseera omulimu kye guyinza okumala nga guyimiridde.",
  "Gezesa okuzzaawo kkopi mu kifo eky’enjawulo."
 ],
 [
  "Londa omulimu ogw’okuwoomereza ogusobola okupimibwa.",
  "Ggyamu amannya n’ebikwata ku bakasitoma nga tonnabaako ky’oweereza.",
  "Kebera buli muwendo n’olunaku ebiddibwamu.",
  "Ggyako obudde bw’okukebera ku budde bw’owonye."
 ],
 [
  "Tandika pulojekiti empya mu Android Studio ogigezese.",
  "Column esengeka ebintu okuva waggulu okudda wansi.",
  "Kebera oba omuwendo mutuufu era okuume ebiyingiziddwa.",
  "Gezesa pulogulaamu ku ntimbe ez’obunene obw’enjawulo."
 ],
 [
  "Salawo obunene bw’ekifaananyi nga tonnatandika.",
  "Mask ekweka ekitundu ky’ekifaananyi awatali kukisangula.",
  "Laga omutwe, olunaku n’engeri y’okutuukirira omuteesiteesi.",
  "Tereka PSD ey’okukyusa n’ekifaananyi eky’okugabana."
 ],
 [
  "Yawula pulogulaamu etegekeddwa ku seva gye weesalirawo.",
  "Tereka vidiyo n’ebikwata ku bayizi mu bifo eby’enjawulo.",
  "Buli mukozesa afune olukusa lw’etaaga lwokka.",
  "Bala obungi bwa data ekozesebwa buli mwezi."
 ],
 [
  "Sengeka vidiyo, amaloboozi n’ennyimba mu bifo eby’enjawulo.",
  "Sala ebiseera ebitayamba kulaga mulimu.",
  "Kendeeza oluyimba amaloboozi gawulirwe bulungi.",
  "Kebera vidiyo ku ssimu ng’omaze okugifulumya."
 ],
 [
  "Nyonyola omuntu gw’oyamba n’omulimu gw’omuziimbira.",
  "Laga omulimu gwe wakola ng’ofunye olukusa.",
  "Wandiika ebinaakolebwa, omuwendo n’ebitali mu ndagaano.",
  "Laga kasitoma enkozesa y’omulimu era okakase nti agukkirizza."
 ]
]
