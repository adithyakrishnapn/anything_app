export const services = [
    {
        slug: 'custom-software-development',
        title: 'Custom Software Development',
        seoTitle: 'Custom Software Development for Indian Business Teams',
        description:
            'Replace disconnected spreadsheets and manual handoffs with custom business software designed around your team, processes, and day-to-day work.',
        summary:
            'Software should fit the way your business operates. We work with your team to map the work, identify the friction, and build a practical system around it.',
        sections: [
            {
                heading: 'Start with the work, not a feature list',
                paragraphs: [
                    'A custom software project begins by understanding how work moves through your business today. We map the people, information, approvals, exceptions, and handoffs involved in a process. That may include a sales enquiry becoming a quotation, a production order moving through a workshop, or a service request being assigned to a field team. The aim is to see the whole workflow before choosing screens or technology.',
                    'From that map, we separate essential requirements from preferences and identify where a small first release can remove the most repeated effort. This keeps the initial scope focused and gives your team a concrete way to review progress. If an existing tool already solves part of the problem, we can plan an integration instead of rebuilding it without a reason.'
                ]
            },
            {
                heading: 'Build a system your team can use',
                paragraphs: [
                    'The application can bring records, tasks, statuses, and reporting into one place. Depending on the use case, that may mean role-based access, searchable customer records, approval queues, audit history, notifications, or dashboards. We design the workflow around the staff who will use it, including the less common cases that spreadsheets often hide. Clear labels, helpful validation, and sensible defaults matter as much as the database design.',
                    'We plan for the environment in which the software will be used. Teams working on phones, shared desktops, or unreliable connections may need a different interface and operational approach. Accessibility, data export, backups, and support needs are discussed as part of the scope rather than treated as last-minute additions.'
                ]
            },
            {
                heading: 'Integrations, security, and ownership',
                paragraphs: [
                    'Business software rarely exists alone. It may need to exchange information with accounting, email, payment, inventory, or identity services. We document the source of truth for each type of data and define what should happen when a service is unavailable or information does not match. Integrations are selected for a defined business need and are tested against realistic workflows.',
                    'Access should follow responsibilities. We identify the records and actions each role needs, then implement server-side authorization rather than relying on hidden buttons. We also discuss data retention, backups, monitoring, and a handover plan so your business knows how to operate the system after launch.'
                ]
            },
            {
                heading: 'A practical delivery process',
                paragraphs: [
                    'Work is delivered in reviewed increments: discovery and process mapping, a scoped first release, implementation, acceptance testing, deployment, and follow-up improvements. You see the working software as it develops and can raise mismatches before they become expensive. Acceptance criteria describe the user actions that must work, not just the screens that must exist.',
                    'After launch, priorities can change as staff use the system. We can plan maintenance and further development around real usage and new requirements. The result is not a promise that software will solve every operational problem; it is a maintainable tool built to address the workflows agreed with your team.'
                ]
            }
        ],
        faqs: [
            {
                question: 'When is custom software a better fit than a subscription tool?',
                answer:
                    'It can be a fit when important workflows do not map well to available products, when teams rely on repeated manual transfers, or when integrations and permissions need to follow specific operating rules. We compare the cost and maintenance of building with the cost and limitations of existing tools before recommending a direction.'
            },
            {
                question: 'How do you decide what belongs in the first release?',
                answer:
                    'We map the core workflow, identify its highest-friction steps, and define the smallest complete version that staff can use safely. Later ideas are recorded and prioritized rather than quietly expanding the initial scope.'
            },
            {
                question: 'Can the software connect to our existing tools?',
                answer:
                    'Often, if the existing product provides a supported API or export method. Integration feasibility depends on access, data quality, licensing, and the behavior of the other system; we verify those details during discovery.'
            }
        ]
    },
    {
        slug: 'saas-development',
        title: 'SaaS Product Development',
        seoTitle: 'SaaS Product Development for Founders and Startup Teams',
        description:
            'Plan and build a SaaS MVP with clear product scope, secure accounts, tenant boundaries, subscription flows, and a foundation that can evolve.',
        summary:
            'Turn a product idea into a usable first release. We help founders make the early product decisions visible, test assumptions, and build a SaaS foundation that can grow.',
        sections: [
            {
                heading: 'Shape the product before scaling it',
                paragraphs: [
                    'A SaaS MVP is not simply a smaller version of every feature on a roadmap. It is the shortest useful product journey that lets a specific group of users solve a real problem and give meaningful feedback. We work with founders to identify the first user, their trigger for using the product, the task they need to complete, and what evidence would change the next product decision.',
                    'We turn those assumptions into a scoped release with user stories, acceptance criteria, and a small set of measurable product events. Features that do not support the core journey are deferred. This helps protect time for usability, onboarding, error states, and operational work that is easy to overlook when attention is focused only on the happy path.'
                ]
            },
            {
                heading: 'Plan multi-tenant access deliberately',
                paragraphs: [
                    'In a multi-tenant product, data belonging to one customer must remain isolated from another customer. Tenant identity needs to be established and checked on the server for every relevant operation, not inferred from a client-controlled field. We design account and membership relationships, roles, invitations, and resource ownership before building the full feature set.',
                    'The right model depends on the product: a user may belong to one workspace or several, and workspace members may have different capabilities. We define those rules with you, then test both allowed and denied access paths. Account recovery, session expiry, audit history, and support access are considered alongside the sign-in screen.'
                ]
            },
            {
                heading: 'Subscriptions and billing flows',
                paragraphs: [
                    'Recurring billing affects product access, upgrades, downgrades, cancellation, failed payments, taxes, and customer communication. We map those states before connecting a payment provider. The application should respond to verified billing events on the server and keep a clear record of the subscription state it uses to authorize paid features.',
                    'We avoid treating a successful checkout redirect as the only source of truth. Webhook delivery can be delayed or repeated, and customers can change plans outside the application. Testing includes renewals, payment failures, cancellations, and recovery so the product behaves predictably when billing is not a single happy-path event.'
                ]
            },
            {
                heading: 'A foundation that can change',
                paragraphs: [
                    'Early products learn from use. We keep the architecture understandable, separate product rules from presentation, and make data changes deliberate. Logging, backups, basic monitoring, and a deployment checklist help the team understand what is happening after launch. We select infrastructure based on the product constraints rather than claiming that a particular cloud provider guarantees scale.',
                    'The delivery process includes a working prototype or early release, founder review, testing with realistic account scenarios, and a prioritized follow-up list. We can continue with iterations after launch, but no forecast of adoption or revenue is implied by the build. Product outcomes depend on the market, distribution, and decisions made after real users respond.'
                ]
            }
        ],
        faqs: [
            {
                question: 'What should an MVP include?',
                answer:
                    'It should support one complete and valuable user journey for a clearly defined first audience. Authentication, onboarding, billing, and admin tools should be included only to the level needed for that journey to work safely and be evaluated.'
            },
            {
                question: 'Do SaaS products need multi-tenancy from day one?',
                answer:
                    'If customers must keep their data and administration separate, tenant boundaries need to be designed from the beginning. The implementation can be simple at first, but authorization and data ownership should not be postponed.'
            },
            {
                question: 'Can you help with subscription billing?',
                answer:
                    'We can scope and implement subscription flows using a suitable payment provider. Provider availability, fees, tax handling, and compliance obligations vary by market and must be confirmed for your business before launch.'
            }
        ]
    },
    {
        slug: 'crm-development',
        title: 'CRM Development',
        seoTitle: 'CRM Development for Sales and Service Teams | India',
        description:
            'Create a CRM around your customer lifecycle, with shared records, follow-ups, approvals, reporting, and integrations that match how your team works.',
        summary:
            'A useful CRM gives a team a reliable view of customer conversations and next steps. We build customer-management workflows around your sales and service process.',
        sections: [
            {
                heading: 'Map your customer lifecycle',
                paragraphs: [
                    'Customer work often spans enquiries, qualification, quotations, decisions, onboarding, service, and renewals. If each stage is tracked differently, important context can disappear when a colleague is away or a conversation moves channels. We document the lifecycle your team actually follows and agree what information needs to be captured at each stage.',
                    'The CRM can provide a shared record of people, organizations, interactions, tasks, and ownership. We define the relationship between those records, which fields are required, and how duplicate or incomplete information should be handled. The goal is to make the next useful action clear without forcing staff to fill in fields that do not support a real decision.'
                ]
            },
            {
                heading: 'Follow-ups and handoffs that do not get lost',
                paragraphs: [
                    'A CRM can assign owners, due dates, reminders, and escalation rules for work that needs attention. We design those rules with the team so reminders are timely and meaningful rather than a stream of noise. Where a lead changes hands, the system can preserve notes and show who is responsible for the next step.',
                    'Managers may need a pipeline view, workload summary, or a report on overdue follow-ups. We define the underlying status rules first so reports use consistent data. If a team uses email, forms, or another business system, we investigate whether those events can be connected safely and reliably.'
                ]
            },
            {
                heading: 'Permissions and practical reporting',
                paragraphs: [
                    'Not every user needs access to every customer record or administrative action. We map team roles to required actions and enforce permissions on the server. An interface may hide actions a role cannot use, but the API also checks the role before returning or changing protected information.',
                    'Reports are designed around decisions your team needs to make: what needs follow-up, where enquiries are waiting, or how workload is distributed. We avoid implying that a dashboard can predict revenue by itself. A report is only as useful as the definitions and data quality behind it, so we agree on those before presenting totals.'
                ]
            },
            {
                heading: 'Adoption, migration, and next steps',
                paragraphs: [
                    'Moving from spreadsheets or an older CRM requires more than copying rows. We inspect fields, duplicates, ownership, and historical notes, then agree what should be migrated and how staff will verify it. A staged import and a short training guide can reduce disruption when teams switch their daily process.',
                    'The first release focuses on a usable customer workflow, clear ownership, and the reports needed to manage it. After launch, the team can identify where the process still needs adjustment. We document configuration and access so the system can be maintained as roles and customer journeys change.'
                ]
            }
        ],
        faqs: [
            {
                question: 'Can you migrate customer data from spreadsheets?',
                answer:
                    'Yes, after reviewing the data structure and quality. We identify duplicates, missing fields, and relationships, agree a mapping, and test the import with a sample before migrating the full dataset.'
            },
            {
                question: 'Can CRM users have different permissions?',
                answer:
                    'Yes. Roles can be mapped to server-enforced actions and record access. The exact model depends on how your teams share accounts and what information each role needs.'
            },
            {
                question: 'Will a custom CRM replace our email or accounting software?',
                answer:
                    'Not necessarily. We first identify which tool should own each kind of data. If a supported integration is available, a CRM can coordinate workflows while leaving specialist systems in place.'
            }
        ]
    },
    {
        slug: 'inventory-management-software',
        title: 'Inventory Management Software',
        seoTitle: 'Inventory Management Software for Business Teams in India',
        description:
            'Track stock movement, purchasing, locations, and replenishment with inventory software designed around your products and operating procedures.',
        summary:
            'Get a clearer view of what is available, where it is stored, and what needs attention. We design inventory workflows for the way your business receives and moves stock.',
        sections: [
            {
                heading: 'Understand how stock moves',
                paragraphs: [
                    'Inventory accuracy depends on recording movement consistently. We map how products are ordered, received, checked, stored, reserved, transferred, picked, returned, and adjusted. A stock balance is meaningful only when teams agree what counts as available and when an item changes state.',
                    'We define the core records: products, variants, locations, suppliers, purchase orders, receipts, and stock movements. The first release might cover one site and a focused group of items, or it may need to represent multiple warehouses from the start. We use these constraints to decide how locations, units, and identifiers should be modeled.'
                ]
            },
            {
                heading: 'Make exceptions visible',
                paragraphs: [
                    'Real operations include partial deliveries, damaged goods, incorrect counts, substitutions, and returns. We design clear steps for recording exceptions and showing who made an adjustment and why. This makes it easier to investigate a mismatch without silently overwriting the previous quantity.',
                    'Reorder thresholds and low-stock notifications can help a team decide what to purchase, but they depend on trustworthy movement data and agreed policies. We can model supplier lead times, safety stock, or approval requirements where the business needs them, while keeping the first release straightforward enough for staff to use.'
                ]
            },
            {
                heading: 'Connect stock to orders and teams',
                paragraphs: [
                    'Inventory may need to connect to quotations, sales orders, billing, production, or field jobs. We identify which system owns each record and how changes should propagate. If an integration is not available, we document a safe manual handoff rather than promising a connection that cannot be supported.',
                    'For teams working across counters, warehouses, or mobile devices, we consider the interface and network conditions. Search, scanning, batch actions, and permissions can be added when they fit the real workflow. Each action that changes stock should be understandable and traceable to an order, receipt, count, or approved adjustment.'
                ]
            },
            {
                heading: 'Reporting and rollout',
                paragraphs: [
                    'Useful inventory reporting answers operational questions such as what is below its agreed threshold, what is waiting to be received, or which movements need review. We confirm the definitions before building reports. Forecasting or valuation depends on more data and accounting rules, so it is scoped separately when required.',
                    'A rollout includes sample data, staff review, a reconciliation plan, and guidance for receiving and adjusting stock. We can begin with a limited product range or location, compare system counts with a physical count, and refine the process before expanding. No software can make unreliable source data accurate without a process for maintaining it.'
                ]
            }
        ],
        faqs: [
            {
                question: 'Can inventory software handle more than one warehouse?',
                answer:
                    'Yes, if locations and transfers are included in the data model. We confirm how your team records stock in transit, receiving, and location-level counts before selecting the first release scope.'
            },
            {
                question: 'Can you connect inventory to billing or sales orders?',
                answer:
                    'That depends on the systems and available integration interfaces. We review what data can be exchanged, which application owns it, and how to handle failures before confirming the integration scope.'
            },
            {
                question: 'How do we improve stock accuracy after launch?',
                answer:
                    'Agree on consistent receiving, transfer, return, and adjustment procedures, then make those steps easy to record. A reconciliation routine helps teams compare system records with physical counts and investigate differences.'
            }
        ]
    },
    {
        slug: 'web-application-development',
        title: 'Web Application Development',
        seoTitle: 'Web Application Development for Modern Business Teams',
        description:
            'Build browser-based applications with clear workflows, responsive interfaces, secure APIs, and maintainable foundations for business or product teams.',
        summary:
            'A web application can give staff, customers, or partners a shared way to complete work. We build responsive browser experiences backed by APIs and data models designed for the product.',
        sections: [
            {
                heading: 'Design the complete user journey',
                paragraphs: [
                    'We begin by identifying who will use the application, what they need to accomplish, and what information is available at each step. A workflow map includes successful actions, validation errors, empty states, permissions, and recovery paths. This makes it easier to review the product as a working system rather than a collection of screens.',
                    'Interface decisions reflect the device and context of use. A customer portal, internal dashboard, and field-work application have different needs for navigation, data density, and input. We use responsive layouts and semantic controls so the experience works with different viewport sizes and assistive technologies.'
                ]
            },
            {
                heading: 'Connect the interface to dependable services',
                paragraphs: [
                    'A web application typically combines a browser interface, server-side business rules, APIs, and persistent data. We define the boundary between those parts and keep important decisions on the server. Authentication, authorization, input validation, and error handling are applied where data is received, not assumed from the user interface.',
                    'Where an application needs outside services, we check supported APIs, authentication methods, rate limits, and failure behavior. Integrations are designed so a temporary outage does not create duplicate or inconsistent actions. We document what the application depends on and how the team can monitor critical operations.'
                ]
            },
            {
                heading: 'Accessibility, performance, and quality',
                paragraphs: [
                    'Accessible web applications need more than a responsive layout. We use a sensible heading structure, labelled form controls, visible keyboard focus, readable contrast, and clear error messages. Important tasks should not depend on color or pointer-only interaction.',
                    'Performance work starts with measuring the actual user experience and choosing an appropriate rendering and data-loading strategy. We avoid loading unnecessary scripts and large assets. Testing covers expected user journeys and edge cases, while deployment checks confirm the application can start and communicate with its services.'
                ]
            },
            {
                heading: 'Release, support, and ownership',
                paragraphs: [
                    'We plan a release around the users who need to review it, the data it depends on, and any operational changes required. A staged release can help teams validate permissions and workflows before wider access. We agree on what must be monitored and how defects or support requests will be reported.',
                    'After handover, your team should understand the application structure, deployment process, environment variables, and key integrations. Further work can be prioritized from user feedback. We aim for code that can be read and maintained rather than a one-off implementation that only the original developer understands.'
                ]
            }
        ],
        faqs: [
            {
                question: 'Is a web application different from a website?',
                answer:
                    'A website primarily presents information, while a web application usually lets people sign in, manage records, complete workflows, or interact with business data. A project can combine both public pages and authenticated application features.'
            },
            {
                question: 'Can the application work on phones and desktops?',
                answer:
                    'Yes. We plan layouts around the tasks people perform on each device and test responsive behavior. If users need offline operation or specialized device features, those requirements need to be scoped separately.'
            },
            {
                question: 'How do you protect application data?',
                answer:
                    'We define access rules, validate inputs on the server, protect sessions and credentials, and consider backups and monitoring. The controls required depend on the information handled and the regulatory responsibilities of the business.'
            }
        ]
    },
    {
        slug: 'website-development',
        title: 'Website Development',
        seoTitle: 'Website Development for Clear Business Goals | India',
        description:
            'Plan and build a fast, accessible business website that explains your services, answers customer questions, and makes the next step clear for teams.',
        summary:
            'Websites remain useful when customers need to understand an offer, compare options, or contact a business. We treat website development as a focused service alongside our software work.',
        sections: [
            {
                heading: 'Start with what visitors need to know',
                paragraphs: [
                    'A business website should help a visitor understand who you serve, what you do, and how to take the next step. We organize the pages around real customer questions instead of adding sections because they are common in a template. This includes clear service descriptions, relevant evidence that the business can substantiate, and a contact path that works on mobile.',
                    'We review the current site, available content, and audience before settling on a structure. If important facts are missing, we mark them for the business to confirm rather than inventing testimonials, statistics, or guarantees. The writing and layout should make the offer easier to understand without overstating what the business can deliver.'
                ]
            },
            {
                heading: 'A maintainable and accessible build',
                paragraphs: [
                    'The implementation can use React and Next.js where server rendering, reusable components, and structured metadata support the site requirements. We pay attention to page weight, responsive images, keyboard navigation, headings, link names, and readable contrast. Those basics improve usability for people and make the site easier for teams to maintain.',
                    'If the website needs a content management workflow, we define which sections should be editable and who will maintain them. Not every brochure site needs a complex CMS. The correct choice depends on how often content changes, who publishes it, and whether approvals or scheduled releases matter.'
                ]
            },
            {
                heading: 'Search foundations and useful content',
                paragraphs: [
                    'Search optimization begins with pages that answer a clear question, descriptive titles and summaries, stable URLs, useful internal links, and crawlable content. We build those foundations into page templates so the team can keep them consistent. Rankings cannot be guaranteed; search visibility also depends on competition, authority, relevance, and ongoing content quality.',
                    'We plan analytics and Search Console verification through environment-based configuration when the business supplies the relevant IDs. Tracking should respect the site’s privacy choices and should not delay the main content. We can also add a sitemap, robots rules, and structured data where they accurately describe the page.'
                ]
            },
            {
                heading: 'Launch and ongoing care',
                paragraphs: [
                    'Before launch, we review the site at common viewport sizes, check links and forms, confirm redirects and canonical URLs, and inspect metadata. A launch plan includes the domain, HTTPS, environment configuration, content owner, and rollback steps. If an existing site is being replaced, we inventory its valuable URLs and map relevant redirects.',
                    'After release, changes to services, staff, and customer questions may require updates. We can help plan maintenance or content improvements, but no fixed traffic or conversion result is implied. The work is a clear, maintainable website designed to support the goals agreed with the business.'
                ]
            }
        ],
        faqs: [
            {
                question: 'Is website development still a service you offer?',
                answer:
                    'Yes. It remains available for businesses that need a clear, accessible website. The company’s primary focus is custom software for businesses and SaaS or MVP development for founders.'
            },
            {
                question: 'Will the website be search-engine friendly?',
                answer:
                    'We can implement crawlable pages, metadata, canonical URLs, semantic headings, structured data where appropriate, and a sitemap. These are technical foundations, not a guarantee of search rankings.'
            },
            {
                question: 'Can our team update website content?',
                answer:
                    'We can scope an editable content workflow when updates are frequent or need approvals. For a small site that rarely changes, a simpler approach may be easier to maintain.'
            }
        ]
    }
];

export const serviceDeliverySections = [
    {
        heading: 'How we work with your team',
        paragraphs: [
            'We begin with a conversation about the problem, the people affected, and how success will be judged. We ask for examples of current work, existing tools, and exceptions that staff handle manually. Where appropriate, we speak with the people who will use the system, not only the person approving the project. This helps distinguish a process problem from a screen request and makes the initial scope more useful.',
            'We then document a proposed first release, open questions, dependencies, and acceptance criteria. The proposal should make trade-offs visible: what is included, what is not, what depends on a third-party service, and what the team needs to provide. Estimates are based on that scope and may change if new requirements or technical constraints are discovered.'
        ]
    },
    {
        heading: 'Technology choices and responsible delivery',
        paragraphs: [
            'Our implementation options include React, Next.js, Node.js, MongoDB, Firebase, and Google Cloud Platform (GCP). We select tools based on the product requirements, existing systems, team skills, deployment constraints, and operating costs. A project does not need every technology in this list, and we will not describe a provider as part of the delivered system unless it is actually used.',
            'We plan for permissions, input validation, backups, error visibility, and a handover appropriate to the system. Testing focuses on the important journeys and the cases where data or external services can fail. The team receives documentation for how to run and deploy the project and which environment variables must be configured.'
        ]
    },
    {
        heading: 'Scope, cost, and continued development',
        paragraphs: [
            'Project cost depends on workflow complexity, integrations, data migration, access rules, and the level of support required after launch. We discuss priorities and constraints before recommending a phased plan. A smaller release can reduce initial scope, but it still needs enough testing and operational preparation to be safe for its intended users.',
            'After the first release, the next priorities should come from real usage, support questions, and business changes. We can help maintain and extend the system, or hand over the code and operational documentation to your team. Ownership, hosting, support hours, and third-party fees are agreed before work begins rather than assumed.'
        ]
    }
];
