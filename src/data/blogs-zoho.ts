import type { Blog } from "./blogs";

export const zohoBlogs: Blog[] = [
  {
    "slug": "zoho-crm-setup-checklist-small-sales-team",
    "tag": "CRM",
    "title": "Zoho CRM Setup Checklist for a Small Sales Team",
    "seoTitle": "Zoho CRM Setup Checklist for Small Sales Teams",
    "excerpt": "Set up the first Zoho CRM pipeline, choose useful fields and prove that a small team can assign a lead and follow it up.",
    "image": "/blog/zoho-crm-field-guide.svg",
    "date": "2026-12-19T12:00:00Z",
    "readTime": "3 min read",
    "author": "Aethyl Team",
    "content": [
      {
        "type": "paragraph",
        "text": "Start with one decision: what should happen in the first business day after a promising enquiry arrives? Write down who reads it, who owns it and what a good first reply contains. If the team gives three different answers, fix that handover before adding fields or automations. Zoho CRM can record the process, but it cannot settle who is responsible for it."
      },
      {
        "type": "heading",
        "text": "Draw the pipeline on one page"
      },
      {
        "type": "paragraph",
        "text": "Use the stages your team can point to in real work. New, Qualified, Quote sent and Closed may be enough for a small services team. Define the evidence required to move each stage. For example, Qualified might mean the buyer has a problem you can help with, the right contact is identified and a next conversation is booked. Quote sent should mean an actual quote went out, not that someone started writing it."
      },
      {
        "type": "paragraph",
        "text": "Keep tentative enquiries separate from active deals if that is how your team works. Decide when a lead should become a contact and, if relevant, a deal. Do not use a pipeline stage as a substitute for a next follow-up date. A deal can be Qualified and still be at risk if nobody knows the next step."
      },
      {
        "type": "heading",
        "text": "Start with fields someone will use"
      },
      {
        "type": "paragraph",
        "text": "For the first pass, ask for only the fields that steer a decision: source, service of interest, owner, next action and due date. Make the meaning of Unknown clear, rather than forcing someone to invent a value. Keep optional fields for data you can fill later. Choose who can edit prices, record owners and the outcome of a deal; confirm those permissions with a test account, not an administrator view."
      },
      {
        "type": "paragraph",
        "text": "Build two views for the pilot: open enquiries without an owner and open deals without a next action. Compare them with the inbox or spreadsheet for a few days. One useful view that people check beats a dashboard with every possible figure. Confirm what your edition supports before designing the pilot around limits or features you may not have."
      },
      {
        "type": "heading",
        "text": "Run one full dry run"
      },
      {
        "type": "paragraph",
        "text": "Create sample enquiries for the scenarios you expect, including a duplicate, an unclear request and an enquiry outside business hours. Have the people who would own those leads work them through the process. Check whether each record has the right owner, a due date and a way for a manager to spot a stall. Do not activate customer-facing messages in the test."
      },
      {
        "type": "paragraph",
        "text": "Make the final decision with one week's evidence and only then add more automation. Our [Zoho CRM development and integration service](/services/zoho-crm-development-integration) can help map and test the handover. If the first problem is getting enquiries into the right record, start with [website lead capture](/blog/zoho-crm-website-lead-capture)."
      }
    ],
    "sources": [
      {
        "label": "Compare Zoho CRM editions",
        "url": "https://www.zoho.com/crm/complete-feature-list.html"
      },
      {
        "label": "Set up assignment rules",
        "url": "https://help.zoho.com/portal/en/kb/crm/automate-business-processes/assignment-rules/articles/set-assignment-rules"
      }
    ]
  },
  {
    "slug": "zoho-crm-website-lead-capture",
    "tag": "CRM",
    "title": "How to Send Website Enquiries to Zoho CRM",
    "seoTitle": "Connect Website Forms to Zoho CRM",
    "excerpt": "Choose between a Zoho webform and a connection from your existing website, then test lead routing, fallback owners and form failures.",
    "image": "/blog/zoho-crm-field-guide.svg",
    "date": "2026-12-19T12:00:00Z",
    "readTime": "3 min read",
    "author": "Aethyl Team",
    "content": [
      {
        "type": "paragraph",
        "text": "A successful website form submission is not proof that sales received the enquiry. The test is whether a record exists in Zoho CRM, with the right details and a named owner. Before you change the form, collect three examples: a high-fit enquiry, a request you would decline, and a request that could belong to either of two teams. These are your acceptance tests."
      },
      {
        "type": "heading",
        "text": "Choose a form path that fits the website"
      },
      {
        "type": "paragraph",
        "text": "Zoho CRM webforms can send a submission into a supported CRM module. Start there if the built-in fields and form behaviour fit your site. An existing website form with conditional questions, its own spam checks or a specific consent flow may be better kept in place and connected from the server. In either case, check the Zoho edition, field mappings and permissions before switching real traffic. Preserve your privacy wording and collect only what is needed for a reply."
      },
      {
        "type": "paragraph",
        "text": "Map each form field rather than matching on labels alone. For a services enquiry, name, a reply address, the service of interest and a short description may be enough. Choose how the site identifies the submission so an accidental second click or a retry won't silently create two leads. A repeat message from an existing customer may still be a new enquiry, so don't discard it simply because the email address matches."
      },
      {
        "type": "heading",
        "text": "Set the owner and the fallback"
      },
      {
        "type": "paragraph",
        "text": "Decide how assignment rules should work. A service category can send a clear enquiry to the right team; missing or conflicting information should go to a named fallback owner. Test priority when a record matches more than one rule. Keep original source fields if you report on them, and decide whether later interactions should update a separate field instead of overwriting the first source."
      },
      {
        "type": "paragraph",
        "text": "Give the fallback owner a queue they can review instead of copying the entire team on every message. Check the lead record and the selected owner, not only the notification. Keep alerts actionable: tell the recipient which lead needs attention and what to do next."
      },
      {
        "type": "heading",
        "text": "Test success and failure from the real page"
      },
      {
        "type": "paragraph",
        "text": "Submit harmless dummy records from the live-domain test environment or an approved test page. Try a missing field, a repeat submit and a CRM rejection. Check what the visitor sees as well as the internal result. The website should not promise a successful delivery when the CRM write failed unless a separate, reliable route catches the request. Agree who reviews errors and how quickly they should act."
      },
      {
        "type": "paragraph",
        "text": "Our [Zoho CRM integration service](/services/zoho-crm-development-integration) can help connect a site's existing enquiry flow. If records already arrive but follow-up is inconsistent, read [workflow rules versus Blueprint](/blog/zoho-crm-workflow-rules-vs-blueprint) next."
      }
    ],
    "sources": [
      {
        "label": "Set up Zoho CRM webforms",
        "url": "https://help.zoho.com/portal/en/kb/crm/connect-with-customers/webforms/articles/set-up-web-forms"
      },
      {
        "label": "Set up assignment rules",
        "url": "https://help.zoho.com/portal/en/kb/crm/automate-business-processes/assignment-rules/articles/set-assignment-rules"
      }
    ]
  },
  {
    "slug": "zoho-crm-spreadsheet-migration-checklist",
    "tag": "CRM",
    "title": "Moving Spreadsheets to Zoho CRM: A Migration Checklist",
    "seoTitle": "Zoho CRM Spreadsheet Migration Checklist",
    "excerpt": "Map CRM fields, agree on how to handle duplicates, test linked records and reconcile the final move from your spreadsheets.",
    "image": "/blog/zoho-crm-field-guide.svg",
    "date": "2026-12-19T12:00:00Z",
    "readTime": "3 min read",
    "author": "Aethyl Team",
    "content": [
      {
        "type": "paragraph",
        "text": "Moving spreadsheets into Zoho CRM is an ownership and data-quality exercise before it is a file upload. Keep the original exports, decide which records people will actually work, and agree who can review exceptions. Give the team an explicit cutover date. Otherwise, someone will continue updating the old spreadsheet while somebody else adds the same customer in the new CRM."
      },
      {
        "type": "heading",
        "text": "Pick the record type before mapping fields"
      },
      {
        "type": "paragraph",
        "text": "A tab called Customers can mix prospects, people, companies and sales opportunities. Separate those concepts first. For example, put a business in Accounts and its buyer in Contacts if that matches your CRM setup; an active sales opportunity needs its own Deal and a link to the right records. Decide which older enquiries belong in a read-only archive instead of the active pipeline."
      },
      {
        "type": "paragraph",
        "text": "Write a mapping sheet with original column, target CRM field, data type, example and owner. Check field formats for dates, currencies and values such as stage or status. Keep a stable source ID when you have one. If there is no reliable identifier, treat similar names as a review issue, not a match."
      },
      {
        "type": "heading",
        "text": "Decide what counts as a duplicate"
      },
      {
        "type": "paragraph",
        "text": "A work email may identify one contact in a simple setup. A shared address such as sales@ can represent several people, and one company can use several domains. Choose identifiers separately for Leads, Contacts and Accounts. Zoho documents unique fields and module-import options; check the matching behaviour for the mode you are using instead of assuming that a repeated row will always be skipped or merged."
      },
      {
        "type": "paragraph",
        "text": "If two rows really do represent the same person, agree which fields to keep. The newest spreadsheet row may contain the newest phone number but an older status. Preserve the source IDs in your reconciliation record so a correction can be traced later. Agree who must sign off on uncertain matches."
      },
      {
        "type": "heading",
        "text": "Run a small, reversible pilot"
      },
      {
        "type": "paragraph",
        "text": "Choose a sample with blank owners, a duplicate, a linked deal and a few older records. Import it into an appropriate test environment or a carefully approved subset. Disable customer-facing notifications for the pilot where appropriate. Reconcile three totals: accepted rows, rejected rows and existing rows updated. Then spot-check record owners, fields and at least one relationship from company to contact and deal. Review whether notes, attachments and history transfer the way you expect before scheduling cutover."
      },
      {
        "type": "paragraph",
        "text": "On the day, freeze edits to the old source long enough to capture a final export, then reconcile it against the new system. Assign one person to log failures and communicate when the new records are ready. Aethyl can help with [Zoho CRM migration and setup](/services/zoho-crm-development-integration). If your team still needs to agree what belongs in the system, use the [setup checklist](/blog/zoho-crm-setup-checklist-small-sales-team) first."
      }
    ],
    "sources": [
      {
        "label": "Zoho CRM data migration overview",
        "url": "https://help.zoho.com/portal/en/kb/crm/data-administration/data-migration/articles/data-migration-overview"
      },
      {
        "label": "Import data into a CRM module",
        "url": "https://help.zoho.com/portal/en/kb/crm/data-administration/import-data/articles/import-data-into-a-crm-module"
      },
      {
        "label": "Check duplicate records",
        "url": "https://help.zoho.com/portal/en/kb/crm/manage-crm-data/duplication-management/articles/check-duplicate-records"
      }
    ]
  },
  {
    "slug": "zoho-crm-workflow-rules-vs-blueprint",
    "tag": "CRM",
    "title": "Zoho CRM Workflow Rules vs. Blueprint: Which One Do You Need?",
    "seoTitle": "Zoho CRM Workflow Rules vs. Blueprint",
    "excerpt": "Use a workflow rule for a repeatable response and Blueprint for a controlled sales process. Learn how to test both without doubling follow-up.",
    "image": "/blog/zoho-crm-field-guide.svg",
    "date": "2026-12-19T12:00:00Z",
    "readTime": "3 min read",
    "author": "Aethyl Team",
    "content": [
      {
        "type": "paragraph",
        "text": "A workflow rule and a Blueprint solve different sales problems in Zoho CRM. Use a workflow rule when something happens to a record and the system should respond. Consider Blueprint when a person should move a record through a defined process, with different requirements at each step. The question is not which feature is more powerful. It is whether the system should react to the event or guide a decision before the next stage."
      },
      {
        "type": "heading",
        "text": "Start with a rule for a repeatable response"
      },
      {
        "type": "paragraph",
        "text": "Say a rep sends a quote and sets the stage to Quote sent. A workflow rule can create or schedule a follow-up task based on the trigger and conditions you configure. A simple rule starts with a specific event, such as a qualifying stage change, and one result, such as a task for the current owner. Check whether an edit should run the rule again and what happens if the deal moves stage before a scheduled action is due."
      },
      {
        "type": "paragraph",
        "text": "Write the trigger and the exception next to each other: when a quote goes out, create a follow-up task; if the deal is already closed or a follow-up is already open, do not create another. The exact setup depends on your edition, fields and existing automation. Prove the exception using a test record rather than relying on the rule name."
      },
      {
        "type": "heading",
        "text": "Use Blueprint for a stage that has to mean something"
      },
      {
        "type": "paragraph",
        "text": "Suppose sales should move a deal from Qualified to Quote ready only after recording a buyer contact and a short scope description. A Blueprint can model the states and transitions of that process, with steps or requirements attached to the transition. It is useful when different people do the work, or a closed stage otherwise hides steps that weren't completed."
      },
      {
        "type": "paragraph",
        "text": "Too many required transitions turn a useful CRM into a form people work around. Create a path for common exceptions, such as a quote that goes back for revisions. Make sure somebody can handle a transition when the usual owner is away. Confirm the edition and permissions before making the design depend on Blueprint."
      },
      {
        "type": "heading",
        "text": "Prove that both can live together"
      },
      {
        "type": "paragraph",
        "text": "Use a test deal to move between stages, correct a field, return to an earlier stage and close it before a scheduled action. Inspect tasks and alerts after each test. Test as an actual sales role, not an administrator, and check that the conditions do not produce customer emails while testing. Give every automation a short reason and an owner who can turn it off when the process changes."
      },
      {
        "type": "paragraph",
        "text": "Aethyl helps map and test these handovers in its [Zoho CRM development service](/services/zoho-crm-development-integration). If the hard part is moving information to a different tool, use the [API integration planning guide](/blog/zoho-crm-api-integration-planning)."
      }
    ],
    "sources": [
      {
        "label": "Configure workflow rules",
        "url": "https://help.zoho.com/portal/en/kb/crm/automate-business-processes/workflows/articles/configuring-workflow-rules"
      },
      {
        "label": "Zoho CRM Blueprint example",
        "url": "https://help.zoho.com/portal/en/kb/crm/process-management/blueprint/articles/sample-process-flow-blueprint"
      }
    ]
  },
  {
    "slug": "zoho-crm-api-integration-planning",
    "tag": "CRM",
    "title": "Planning a Zoho CRM API Integration Without a Messy Sync",
    "seoTitle": "Zoho CRM API Integration Planning Guide",
    "excerpt": "Plan field ownership, record matching, OAuth permissions and safe retries before connecting Zoho CRM to the rest of your tools.",
    "image": "/blog/zoho-crm-field-guide.svg",
    "date": "2026-12-19T12:00:00Z",
    "readTime": "3 min read",
    "author": "Aethyl Team",
    "content": [
      {
        "type": "paragraph",
        "text": "A two-way sync sounds useful until both tools try to change the same field. If finance updates a customer's billing name and the CRM sends an older value back an hour later, both systems may say the sync worked. Before choosing a connector or building against the Zoho CRM API, write down which system owns each shared field and what the other tool may do with it."
      },
      {
        "type": "heading",
        "text": "Draw one directional flow first"
      },
      {
        "type": "paragraph",
        "text": "Take a specific event: a website sends an enquiry to Zoho CRM, or a won deal starts a handover to an operations tool. For each side, record the trigger, the required fields, the stable record ID and who handles an error. Decide how quickly a change needs to appear. Many things do not require instant sync, and a scheduled transfer can be easier to check and to replay."
      },
      {
        "type": "paragraph",
        "text": "Start with one reliable identifier. Zoho's current CRM API documents an upsert operation that chooses whether to insert or update based on duplicate-check fields. Use a deliberate matching rule rather than customer name alone. Retries should produce the same business result instead of a second deal or a duplicate task. Keep an error record and a safe replay path for temporary failures."
      },
      {
        "type": "heading",
        "text": "Choose the narrowest connection that works"
      },
      {
        "type": "paragraph",
        "text": "Check the built-in form or supported app connector first. A webhook can notify another tool when a specified event occurs, but it doesn't make a full sync or guarantee that the destination handled the event. A server-side API connection may fit when you need custom field mapping, explicit retries or a system with no connector. Compare the options against permissions, the edition's limits and the team's ability to maintain the integration."
      },
      {
        "type": "paragraph",
        "text": "Use the smallest OAuth permissions that cover the modules and actions involved. Keep credentials and tokens out of browser code, email and shared spreadsheets. Record who owns the connection and how it can be disabled if an employee leaves or the workflow changes. Log a record identifier and error reason without dumping entire customer records into logs."
      },
      {
        "type": "heading",
        "text": "Agree what will pass your test"
      },
      {
        "type": "paragraph",
        "text": "Test creation, repeat delivery, updates with missing fields, a revoked connection and one temporary outage. Check the receiving record, not only the integration log. If a record fails, the team should know where to see it and whether to retry or correct data first. Leave field ownership and recovery steps in a short handover document alongside the final mapping."
      },
      {
        "type": "paragraph",
        "text": "If you're planning a connection from a website, CRM or back-office system, share a high-level flow with [Aethyl's Zoho CRM integration service](/services/zoho-crm-development-integration). Do not attach access details or customer exports to the first enquiry."
      }
    ],
    "sources": [
      {
        "label": "Zoho CRM API: insert or update records",
        "url": "https://www.zoho.com/crm/developer/docs/api/v8/upsert-records.html"
      },
      {
        "label": "Zoho CRM API scopes",
        "url": "https://www.zoho.com/crm/developer/docs/api/v8/scopes.html"
      },
      {
        "label": "Set up workflow webhooks",
        "url": "https://help.zoho.com/portal/en/kb/crm/automate-business-processes/actions/articles/webhooks-workflow"
      }
    ]
  }
];
