// All project content lives here. project.html?p=<key> shows one entry.
// To add a project: copy an entry, change the key, and put its screenshots in img/projects/.
// Facts you can add to any project's "facts" list once confirmed, for example:
//   ['Duration', '8 months'], ['My role', 'Full stack developer'], ['Built with', 'Laravel, Vue']
// Images are 1440 x 900 unless "size" says otherwise.
const PROJECTS = {
    'salesgod-crm': {
        title: 'SalesGod CRM',
        short: 'Messaging, calling and scheduling for high-volume sales teams.',
        url: 'https://salesgodcrm.net/',
        facts: [['Category', 'CRM'], ['Client', 'Enterprise Sales Software Inc.'], ['Platform', 'Web application']],
        cover: {src: 'salesgod-inbox', alt: 'SalesGod CRM messenger with a list of chats, an open conversation and contact details', size: [1600, 761]},
        intro: 'SalesGod CRM is a customer relationship management platform for sales teams that contact a lot of leads. It brings text messaging, voice calls, appointment scheduling and contact records into one web application, so a team can run its outreach without switching between tools.',
        features: [
            {
                title: 'Prospecting and follow-up',
                text: 'The platform contacts opted-in leads automatically, sorts them by how they reply and answers as soon as a message comes in. Qualified conversations can turn into booked appointments through a connected calendar.',
                src: 'salesgod-features', alt: 'Feature overview covering prospecting, follow-up, scheduling, calls and integrations'
            },
            {
                title: 'Message templates',
                text: 'Templates use placeholders such as first name, city and company, which are filled in from each contact record. One template can then go out to a whole campaign and still read as a personal message.',
                src: 'salesgod-templates', alt: 'Help section listing the placeholders available in message templates'
            },
            {
                title: 'Accounts and sign-up',
                text: 'New users register with their contact details, choose templates for their industry and accept the messaging terms. Returning users sign in with an email and password or with Google.',
                src: 'salesgod-register', alt: 'Create your account form on a dark blue background'
            },
            {
                title: 'Knowledge base',
                text: 'A searchable help centre groups articles by topic, including troubleshooting, onboarding, security and general usage, so customers can find an answer before they contact support.',
                src: 'salesgod-knowledge', alt: 'Knowledge base with help articles grouped into cards'
            },
            {
                title: 'Demo requests',
                text: 'Visitors can ask for a personal walkthrough from the landing page. The form collects their contact details, their company and the sales agent they already work with.',
                src: 'salesgod-demo', alt: 'Request a demo form beside an illustration'
            }
        ],
        gallery: [
            {src: 'salesgod-home', alt: 'SalesGod CRM landing page'},
            {src: 'salesgod-login', alt: 'SalesGod CRM sign-in page'},
            {src: 'salesgod-inbox', alt: 'SalesGod CRM messenger', size: [1600, 761]}
        ],
        summary: 'SalesGod CRM covers the path from first message to booked appointment in one place. Automated outreach and templates handle the volume, the messenger keeps every conversation next to its contact record, and the knowledge base supports customers as they learn the system.'
    },

    'scrumad': {
        title: 'ScrumAD',
        short: 'Company website for an Islamabad software house.',
        url: 'https://scrumad.com/',
        facts: [['Category', 'Company website'], ['Client', 'ScrumAD Pvt. Ltd.'], ['Location', 'Islamabad, Pakistan']],
        cover: {src: 'scrumad-services', alt: 'ScrumAD services section listing web design, custom applications, CRM and UI/UX design'},
        intro: 'ScrumAD is a software house in Islamabad that builds websites, CRM and ERP systems and custom applications. Its website presents those services, shows finished projects in detail, lists open jobs and lets potential clients ask for a quote.',
        features: [
            {
                title: 'Project showcase',
                text: 'A projects page introduces each piece of client work with a screenshot and a short description, and links through to a full case study.',
                src: 'scrumad-projects', alt: 'Our Projects page with cards for Real Estate CRM and Golden Eagle Notary'
            },
            {
                title: 'Project case studies',
                text: 'Every project has its own page with the category, duration and client, followed by numbered features, a screenshot for each one, a gallery and a summary.',
                src: 'scrumad-feature-list', alt: 'Numbered project features with alternating screenshots'
            },
            {
                title: 'Working process',
                text: 'The home page explains how a project runs in eight steps, from gathering requirements through design, development and testing to launch and ongoing support.',
                src: 'scrumad-approach', alt: 'Our Approach section with numbered steps'
            },
            {
                title: 'Quote requests',
                text: 'Potential clients describe what they need in a short form and can attach a file. The form is protected against spam with reCAPTCHA.',
                src: 'scrumad-quote', alt: 'Request for quotation form with contact fields and a file upload'
            },
            {
                title: 'Careers',
                text: 'Open roles are listed with their location and contract type, so candidates can see at a glance what the company is hiring for.',
                src: 'scrumad-careers', alt: 'Careers page listing two open roles'
            }
        ],
        gallery: [
            {src: 'scrumad-detail', alt: 'Golden Eagle Notary case study page'},
            {src: 'scrumad-services', alt: 'ScrumAD services section'},
            {src: 'scrumad-projects', alt: 'ScrumAD projects page'}
        ],
        summary: 'The ScrumAD website gives the company one place to explain what it does and prove it. Visitors can move from a service, to a case study, to a quote request, while the careers page serves people who want to join the team.'
    },

    'wycombe-traders': {
        title: 'Wycombe Traders',
        short: 'Product catalogue for a UK supplier of aircraft parts.',
        url: 'https://wycombetrade.co.uk/',
        facts: [['Category', 'Product catalogue'], ['Client', 'Wycombe Traders'], ['Location', 'High Wycombe, United Kingdom']],
        cover: {src: 'wycombe-home', alt: 'Wycombe Traders home page with a helicopter in a hangar'},
        intro: 'Wycombe Traders is an independent trading company in the United Kingdom that supplies aircraft parts, tools and maintenance services. Its website is a searchable catalogue where buyers can find a part, check its details and ask for a quote.',
        features: [
            {
                title: 'Product search',
                text: 'Buyers can search by product name or part number, or filter by category. Results show the price and part number, and several products can be selected for a single quote request.',
                src: 'wycombe-search', alt: 'Product search filtered to aircraft parts with prices and part numbers'
            },
            {
                title: 'Product details',
                text: 'Each product page shows photos, condition, price, part number and stock status, with a specification table for details such as brand, hazardous material status and 8130-3 certification.',
                src: 'wycombe-product', alt: 'Product page for a cable with its price, part number and specification'
            },
            {
                title: 'Product categories',
                text: 'The catalogue is divided into aircraft parts, earth moving equipment, technology and software solutions, and medical equipment, each with its own listing.',
                src: 'wycombe-categories', alt: 'Categories page with an image for each product category'
            },
            {
                title: 'Services',
                text: 'Alongside its products, the company presents its aircraft maintenance and inspection, engine repair and overhaul, lubricants, and ground support equipment.',
                src: 'wycombe-services', alt: 'Our Services section beside a photo of an aircraft engine'
            },
            {
                title: 'Contact',
                text: 'The contact page combines phone, email and address details with a map and a message form, so buyers can reach the sales team in the way that suits them.',
                src: 'wycombe-contact', alt: 'Contact page with a map and a message form'
            }
        ],
        gallery: [
            {src: 'wycombe-explore', alt: 'Products on the Wycombe Traders home page'},
            {src: 'wycombe-trending', alt: 'Trending categories on the home page'},
            {src: 'wycombe-home', alt: 'Wycombe Traders home page'}
        ],
        summary: 'The Wycombe Traders website turns a specialist stock list into a catalogue that buyers can search on their own. Clear categories, detailed product pages and quote requests for several items at once shorten the path from finding a part to ordering it.'
    }
};
