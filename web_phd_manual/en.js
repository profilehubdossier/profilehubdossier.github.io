// en.js: ALL the manual text lives here, none is typed inside the page layout.
//
// Block types used below:
//    sub (small heading), p (paragraph), steps (numbered), list (bullets), note (tinted box),
//    pair (two side by side), files (file names), icons (icon row with screenshot popups),
//    accordion (a row that opens and closes)
//
// In an icons item, mark is the red square on the picture. One box: mark: { x, y, w, h }.
// Several boxes: mark: [ { x, y, w, h }, { x, y, w, h } ]. All four numbers are percentages of the picture.
//
// A steps item can be a plain text, or { label: "Add Cosmetic:", text: "..." } (the label shows in purple).
//
// A section can have intro (one text, or a list of texts = one line each) and inline (small tappable icons
// written inside the sentences). Put {icon:name} in a sentence where the icon should sit, and describe
// that icon under inline: { name: { icon, label, title, image, alt, caption, mark } }.

window.MANUAL_TEXT = {
  lang: "en",
  homeUrl: "https://profilehubdossier.com/",

  page: {
    docTitle: "User manual | Profile Hub Dossier",
    brand: "Profile Hub Dossier",
    title: "User manual",
        lede: "Everything you need to use PHD on the web, step by step."
  },

  // Tutorial video, shown first, above the General section
   tutorial: {
    title: "Watch the tutorial videos",
    note: "Demo recorded in the web app. We skip the payment step to keep this demo safe.",
    fallback: "Your browser can't play this video.",
    open: "Open the video",
    videos: [
      {
        title: "Full tutorial",
        text: "A quick tour of the web app from start to finish. Recorded on the Business plan, it shows about 90% of the features and functions.",
        src: "https://profilehubdossier.com/videos/full-tutorial.mp4",
           poster: "https://profilehubdossier.com/videos/full-tutorial.webp"
       },
      {
        title: "Export / Import / Transfer Cosmetic style",
        text: "Business plan only. See how Cosmetic Style file and records transfer between users, team members and friends.",
        src: "https://profilehubdossier.com/videos/ex-import-transfer.mp4",
         poster: "https://profilehubdossier.com/videos/ex-import-transfer.webp"
      }
    ]
  },

  // The 3 buttons that stay at the top. target = the id of the section it scrolls to.
  nav: {
    label: "Manual sections",
    profiles: { text: "Profiles", icon: "badge", target: "profiles" },
    home: { text: "Homepage", icon: "home" },
    features: { text: "Features", icon: "widgets", target: "features" }
  },

  ui: {
    iconHint: "Tap an icon to see where it is in the app.",
    close: "Close",
    tapOutside: "Tap outside the picture to close it.",
    screenshotSoon: "Screenshot coming soon",
    homeSoon: "The app link will be added soon.",
    guideSoon: "This guide is coming soon.",
    advWarnTitle: "Advanced use",
    advWarnText: "This section is for experienced users with excellent computer skills who are comfortable managing files on different devices. If your files get mixed up, we will do our best to help, but we cannot guarantee we can recover your data. Please continue at your own risk.", // new
    advCancel: "Cancel",
    advConfirm: "I understand"
  },

  footer: {
    support: "Support:",
    email: "support@profilehubdossier.com",
    copy: "© 2026 Profile Hub Dossier"
  },

  sections: [
    // ───────────────────────── 1. GENERAL ─────────────────────────
    {
      id: "general",
      icon: "info",
      title: "General",
      blocks: [
        { type: "sub", text: "First time here" },
        {
          type: "steps",
          items: [
            "Enter your email. We send you a sign-in link, so there is no password to remember.",
            "Pick your plan and complete checkout on the next page.",
            "Tap Start with a new file if you are new to PHD.",
            "A popup asks if you want a password for your database file. Type it in both boxes and tap Set password, or tap Skip. Then you land on the home page.", // new
            "Before anything else, add a contact (tap the person setting icon, then add contact or import). Import only accepts contact files, such as .vcf files."
          ]
        },

        {
          type: "icons",
          items: [
            {
              id: "person",
              icon: "manage_accounts",
              label: "Person setting",
              title: "Person setting",
              image: "img/general-person-x.webp",
              alt: "The home page with the person setting icon above the New bar, on the right",
              caption: "Person setting is the icon at the right end, just above the New bar. Tap it to add or import a contact.",
              mark: { x: 87.3, y: 85.9, w: 8, h: 4.9 }
            },
            {
              id: "contact",
              icon: "person",
              label: "Contact",
              title: "Contact",
              image: "img/general-contact.webp",
              alt: "The contact menu with the Add and Import icons",
              caption: "Tap the person setting icon, then Contact. Pick Add to create a contact, or Import to bring in contacts from a .vcf file.",
              mark: [
                { x: 7.2, y: 89.4, w: 8.5, h: 5.9 },
                { x: 31.5, y: 89.4, w: 9.5, h: 5.9 }
              ]
            },
            {
              id: "close",
              icon: "close",
              label: "X",
              title: "The X icon",
              image: "img/general-person-x.webp",
              alt: "The home page with the X icon above the New bar, on the left",
              caption: "Tap X when you are done, then pick Confirm (download and stay) or Finish & Sign Out (download and leave).",
              mark: { x: 5.2, y: 85.9, w: 8, h: 4.9 }
            },
            {
              id: "new",
              icon: "queue_play_next",
              label: "New",
              title: "The New button",
              image: "img/general-new.webp",
              alt: "The New menu with the Action, Profile and Contact rows",
              caption: "Tap New at the bottom of the home page to open this menu. Pick an action, a profile and a contact, then tap Date.",
              mark: { x: 13, y: 54.3, w: 73.5, h: 9.3 }
            }
          ]
        },

        { type: "sub", text: "Everyday use" },
        {
          type: "steps",
          items: [
            "Sign in if needed, then tap Choose file and pick your newest file.",
            "If your file has a password, type it and tap Unlock. If it has none, a popup asks if you want to set one: tap Set password, or tap Skip. Tick Don't ask me again on this device to stop the popup.", // new
            "Tap New, then pick one of these actions based on what you want to do: Add, Edit, Summary, Manage, Appointment or Report. Appointment and Report are for the Business plan only.",
            "Pick a profile, such as Cosmetic, Education or Moneyflow.",
            "Pick a contact.",
            "Tap Date. Add and Appointment take a single date. Edit, Summary, Manage and Report use the date range from the calendar at the top of the home page.",
            "Do your work, tap X, then finish as described below."
          ]
        },

        { type: "sub", text: "When you are done" },
        {
          type: "pair",
          items: [
            {
              icon: "close",
              title: "Tap X, then Confirm",
              text: "You stay in the app. Your changes download as files."
            },
            {
              icon: "logout",
              title: "Tap X, then Finish & Sign Out",
              text: "Your files download and you go back to the email login page."
            }
          ]
        },
        { type: "p", text: "Cancel closes the message and you stay in the app." },
        { type: "p", text: "Please save your changes before you reload the browser page. In some cases, reloading the page shows the file choose page again, and unsaved changes are lost." },

        { type: "sub", text: "Your files" },
        {
          type: "p",
          text: "Every file name has the date and time it was made: year, month, day, then hour, minute and second. For example, 20261010_170833 means 2026-10-10 at 17:08:33."
        },
        {
          type: "files",
          items: [
            {
              name: "20261010_170833_phdweb.db",
              text: "Your database file with all your records. It downloads when you change records."
            },
            {
              name: "20261010_170833.ics",
              text: "Your appointments. It downloads when you add an appointment. Open it to add the events to your calendar, then delete it."
            },
            {
              name: "Aisha_Jackson_20261114_221727_invoice.pdf",
              text: "Your invoice (Business plan). After you tap Confirm on the preview, it is saved on your device first, then it downloads when you tap X. The name is the contact name, then the date and time it was made, then invoice."
            },
            {
              name: "20261010_170833.phdcos",
              text: "A cosmetic style you exported with Style Transfer (Business plan). Import it to bring the style into another contact."
            }
          ]
        },

        { type: "sub", text: "Good to know" },
        {
          type: "list",
          items: [
            "A message that asks you to choose disappears by itself after 3 to 5 seconds.",
            "The calendar at the top of the home page sets the date range for Edit, Summary, Manage and Report.",
            "A file password only protects your main database file. Your calendar (.ics) and invoice (.pdf) files are not protected.", // new
            "You cannot change or remove the password in this version, so choose one you will remember.", // new
            "We cannot recover a forgotten password, and the file cannot be opened without it." // new
          ]
        },

        {
          type: "note",
          icon: "lock",
          text: "We work hard to protect your privacy. Your records live in a file on your own device, not on our servers. That is why there are a few extra steps: download your file, keep your newest file, and delete the ics files after you add them to your calendar."
        },

        {
          type: "accordion",
          icon: "tune",
          title: "Advanced use",
          sub: "Moving files and using more than one device",
          gate: true, // new: shows the warning popup before it opens
          blocks: [
            {
              type: "list",
              items: [
                "You can copy your main database file to another device. But there must always be only **ONE** newest main database file.",
                "Before you use any device, check the date and time in the file name (for example 20261010_170833) and the modified date in your folder. Open the newest one.",
                "After you make changes on the second device, copy the file back to the original device before you use the original device again.",
                "Never use two devices at the same time, and never open an older copy. Changes in the newer file will be lost, and two files cannot be combined.",
                "If your files get mixed up, we will do our best to help, but we cannot guarantee we can recover your data. Your data lives only on your own devices, not on our servers."
              ]
            }
          ]
        }
      ]
    },

    // ───────────────────────── 2. PROFILES ─────────────────────────
    {
      id: "profiles",
      icon: "badge",
      title: "Profiles",
      intro: [
        "Tap a profile to open its guide. Edit, Manage, Summary and Report use the records inside the date range you pick on the calendar.",
        "Edit and Manage can find more than one result. All of them show on the selection page {icon:selection}, so tap the one you want.",
        "Save is gray? Tap the info icon {icon:info} to see what is missing. Tap it again to hide the message."
      ],
      inline: {
        selection: {
          icon: "list_alt",
          label: "Selection page",
          title: "The selection page",
          image: "img/profiles-selection.webp",
          alt: "The selection page with a list of styles, the first one marked",
          caption: "Edit and Manage show every match here. Tap the one you want.",
          mark: { x: 9.4, y: 16.4, w: 81.3, h: 19 }
        },
        info: {
          icon: "info",
          label: "Info icon",
          title: "The info icon",
          image: "img/profiles-info.webp",
          alt: "The gray Save button with the info icon at the top right",
          caption: "If Save is gray, tap the info icon to see what is missing. Tap it again to hide the message.",
          mark: { x: 89.9, y: 40.9, w: 5.3, h: 14.5 }
        }
      },
      blocks: [
        {
          type: "accordion",
          accent: "cosmetic",
          icon: "self_care",
          title: "Cosmetic",
          sub: "Style profiles, items and appointments",
          blocks: [
            {
              type: "icons",
              hint: "Tap an icon to see the **COSMETIC** screen.",
              items: [
                {
                  id: "cosAdd",
                  icon: "create_new_folder",
                  label: "Add",
                  title: "Add Cosmetic",
                  image: "img/cosmetic-add.webp",
                  alt: "The Add Cosmetic form with the contact name marked at the top",
                  caption: "Each record belongs to a contact, such as yourself, a loved one, a friend or a client. Fill in the info, then tap Save. When you are done, tap X to download your file(s).",
                  mark: { x: 9.1, y: 5.3, w: 40.5, h: 6.3 }
                },
                {
                  id: "cosManage",
                  icon: "database_search",
                  label: "Manage",
                  title: "Manage Cosmetic",
                  image: "img/cosmetic-manage.webp",
                  alt: "The Manage Cosmetic search box with item name, style name and appointment status",
                  caption: "Enter your search info to find your records. The more boxes you fill in, the narrower the list. Then tap Search."
                },
                {
                  id: "cosAppt",
                  icon: "calendar_clock",
                  label: "Appointment",
                  title: "Appointment",
                  image: "img/cosmetic-appt.webp",
                  alt: "The Appointment form",
                  caption: "Fill in the appointment info, then tap Save. Business plan only."
                }
              ]
            },
            {
              type: "steps",
              items: [
                {
                  label: "Add Cosmetic:",
                  text: "Pick a single date on the calendar at the top of the home page. This is the entry date of the purchase record for yourself, a loved one, a friend or a client, and you can see it in the top right corner of the page header. Fill in the info, then tap Save. When you are done, tap X to download your file."
                },
                {
                  label: "Edit Cosmetic:",
                  text: "Pick a date range on the calendar at the top of the home page. The date range must include the date you entered when you added the record. Forgot it? Pick a wide range, like the whole month. If there is more than one result in that range, tap the one you want on the selection page. Change the info, then tap Save. When you are done, tap X to download your changes."
                },
                {
                  label: "Summary:",
                  text: "Pick a date range on the calendar at the top of the home page. Summary uses every record whose entry date is inside that range. It shows your top 3 most expensive styles, top 3 most frequent items and top 3 most expensive items, plus each style with its items and a pie chart of the costs."
                },
                {
                  label: "Manage Cosmetic:",
                  text: "Pick a date range on the calendar at the top of the home page.\n\nTo search by item name or style name, the date range must include the entry date of the record.\n\nTo search by appointment status, the date range must include the date and time of the appointment, NOT the entry date.\n\nThen enter your search info (the more boxes you fill in, the narrower the list), tap Search, tap a result, change the info, then tap Save."
                },
                {
                  label: "Appointment (Business plan):",
                  text: "Pick one date on the calendar to log the record. This is NOT the appointment date. Fill in the appointment info, then tap the Date Time box and pick the real appointment date and time from the popup calendar. Tap Save. When you are done, tap X to download. If you changed records and added an appointment, two files download (see Your files in the General section)."
                },
                {
                  label: "Invoice and Artist (Business plan):",
                  text: "On the Appointment/Booking page, once you’ve locked in the date and time, tap Invoice next to Save. The Artist pop-up will appear. Tap the empty field to view your Pro Roster (your most-booked artists will appear at the top; clients are excluded from this list). Select your artist and tap Confirm, review the invoice preview, and tap Confirm again. Be sure to tap Save to link the artist to the booking. Whenever you pull up the invoice later, that assigned artist will remain attached. Tap X to download the invoice PDF."
                },
                {
                  label: "Appointment Report (Business plan):",
                  text: "Pick a date range on the calendar at the top of the home page, then tap Report. The Appointment Report uses every appointment whose date and time are inside that range, NOT the entry date. At the top, a summary shows your appointment activity (appointments, hours, service fees), reservation status (paid, pending, booked) and fees and balance (travel fee, deposit, balance due). Under the summary, there is a card for each appointment."
                }
              ]
            },
            { type: "sub", text: "Appointment Report cards", indent: true },
            {
              type: "list",
              indent: true,
              items: [
                "**Report for All contacts:** each card shows the client name (bold) on the left, the date and time in the middle, and \"Artist: name\" on the right when there is one. Under it you see Status, Deposit, Total Fees and Balance Due, then the style panel (name, items, cost and an arrow to open the items). Cards are sorted by client name A-Z, then newest first.",
                "**Report for one contact:** the same card without the client name. The date and time are on the left and the artist is on the right.",
                "**Deposit:** Please update the Deposit whenever a client pays in multiple installments over time (such as an initial retainer, 1st payment, 2nd payment, etc.). Logging each partial payment ensures your Deposit, Balance Due, and business records stay completely accurate.",
                "**Cancelled:** cancelled appointments stay in the list, dimmed, under a Cancelled header. The Status card in the summary still counts them. If you pick only Cancelled in the Status filter, the Cancelled header is hidden, because it would repeat.",
                "**Show more:** with more than 5 appointments, only 5 show and a button says \"Show more (n) +\". Tap it to see all of them. It then becomes \"Show less -\"."
              ]
            },
            { type: "sub", text: "Filter & Sort", indent: true },
            {
              type: "list",
              indent: true,
              items: [
                "Tap the Filter & Sort button above the cards. A popup opens with Business Type, Status, Artist (the artists used, plus No Artist) and Sort.",
                "Tap chips to pick one or several. Tap Done to apply, or Reset to clear everything. Tapping outside the popup closes it with no change.",
                "The summary at the top never changes. When a filter is on, a line shows \"Showing X of Y\" with a Reset button.",
                "Sort options: Date (newest first), Contact (A-Z, All report only), Total Fees, Balance Due and Deposit (high to low).",
                "Tap the picked Sort chip again to reverse it. A small hint tells you which way it goes. Empty values always go last."
              ]
            }
          ]
        },
        {
          type: "accordion",
          accent: "money",
          icon: "money_bag",
          title: "Moneyflow",
          sub: "Spending by person, store and category",
          blocks: [
            {
              type: "icons",
              hint: "Tap an icon to see the **MONEYFLOW** screen.",
              items: [
                {
                  id: "monAdd",
                  icon: "create_new_folder",
                  label: "Add",
                  title: "Add Moneyflow",
                  image: "img/moneyflow-add.webp",
                  alt: "The Add Moneyflow form with the contact name marked at the top",
                  caption: "Track spending records for your loved ones, family, friends, clients, company and more. Fill in the info, then tap Save. When you finish everything, tap X on the app home page to download your file(s).",
                  mark: { x: 9.2, y: 5.4, w: 41, h: 6.2 }
                },
                {
                  id: "monEdit",
                  icon: "bookmark_manager",
                  label: "Edit",
                  title: "Edit Moneyflow",
                  image: "img/moneyflow-edit.webp",
                  alt: "The selection page with a list of stores",
                  caption: "If there is more than one result in your date range, they all show here. Tap the one you want to edit."
                },
                {
                  id: "monManage",
                  icon: "database_search",
                  label: "Manage",
                  title: "Manage Moneyflow",
                  image: "img/moneyflow-manage.webp",
                  alt: "The Manage Moneyflow search box with a store name and a category list",
                  caption: "Enter your search info to find your records. The more boxes you fill in, the narrower the list. Then tap Search."
                }
              ]
            },
            {
              type: "steps",
              items: [
                {
                  label: "Add Moneyflow:",
                  text: "Pick a single date on the calendar at the top of the home page. This is the entry date of the spending record, and you can see it in the top right corner of the page header. Fill in the info to track spending for yourself, your loved ones, family, friends, clients, company and more, then tap Save. When you are done, tap X to download your file."
                },
                {
                  label: "Edit Moneyflow:",
                  text: "Pick a date range on the calendar at the top of the home page. The date range must include the date you entered when you added the record. Forgot it? Pick a wide range, like the whole month. If there is more than one result in that range, tap the one you want on the selection page. Change the info, then tap Save. When you are done, tap X to download your changes."
                },
                {
                  label: "Summary:",
                  text: "Pick a date range on the calendar at the top of the home page. Summary uses every record whose entry date is inside that range. It shows your top 3 highest spending stores and top 3 most expensive items, plus each store with its categories and a pie chart of the costs."
                },
                {
                  label: "Manage Moneyflow:",
                  text: "Pick a date range on the calendar at the top of the home page. The date range must include the entry date of the record. Forgot it? Pick a wide range, like the whole month. Then enter your search info, such as the store or the category (the more boxes you fill in, the narrower the list), tap Search, tap a result, change the info, then tap Save."
                }
              ]
            }
          ]
        },
        {
          type: "accordion",
          accent: "edu",
          icon: "school",
          title: "Education",
          sub: "Tuition, books, supplies and other school costs",
          blocks: [
            {
              type: "icons",
              hint: "Tap an icon to see the **EDUCATION** screen.",
              items: [
                {
                  id: "eduAdd",
                  icon: "create_new_folder",
                  label: "Add",
                  title: "Add Education",
                  image: "img/education-add.webp",
                  alt: "The Add Education form with the contact name and the 3 dots marked",
                  caption: "Fill in the info, then tap Save. Tap the 3 dots in the date and time box to add the event to your device memory. When you finish everything, tap X on the app home page to download your file(s).",
                  mark: [
                    { x: 9.1, y: 5.5, w: 43, h: 6.3 },
                    { x: 26.6, y: 44.9, w: 5.4, h: 3.6 }
                  ]
                },
                {
                  id: "eduEdit",
                  icon: "bookmark_manager",
                  label: "Edit",
                  title: "Edit Education",
                  image: "img/education-edit.webp",
                  alt: "The selection page with a list of schools",
                  caption: "If there is more than one result in your date range, they all show here. Tap the one you want to edit."
                },
                {
                  id: "eduManage",
                  icon: "database_search",
                  label: "Manage",
                  title: "Manage Education",
                  image: "img/education-manage.webp",
                  alt: "The Manage Education search box with school and learning objectives",
                  caption: "Enter your search info to find your records. The more boxes you fill in, the narrower the list. Then tap Search."
                }
              ]
            },
            {
              type: "steps",
              items: [
                {
                  label: "Add Education:",
                  text: "Pick a single date on the calendar at the top of the home page. This is the entry date of the record, NOT the schedule date, and you can see it in the top right corner of the page header. Fill in the info. Tap the date and time box and pick the schedule date and time from the popup calendar (Save stays gray until you do). Then tap Save. To add the schedule to your calendar, tap the 3 dots next to the date and time. This puts the event in the device memory. When you are done with everything, tap X to download your files. If you changed records and added an event, two files download (see Your files in the General section)."
                },
                {
                  label: "Edit Education:",
                  text: "Pick a date range on the calendar at the top of the home page. The date range must include the schedule date and time from the date and time box, NOT the entry date. Forgot it? Pick a wide range, like the whole year. If there is more than one result in that range, tap the one you want on the selection page. Change the info, then tap Save. When you are done, tap X to download your changes."
                },
                {
                  label: "Summary:",
                  text: "Pick a date range on the calendar at the top of the home page. Summary uses every record whose schedule date and time are inside that range, NOT the entry date. It shows your highest spending schools and most expensive learning objectives, plus each school with its learning objectives and a pie chart of the costs."
                },
                {
                  label: "Manage Education:",
                  text: "Pick a date range on the calendar at the top of the home page. The date range must include the schedule date and time from the date and time box, NOT the entry date. Forgot it? Pick a wide range, like the whole year. Then enter your search info, such as the school or the learning objective (the more boxes you fill in, the narrower the list), tap Search, tap a result, change the info, then tap Save."
                }
              ]
            }
          ]
        }
      ]
    },

    // ───────────────────────── 3. FEATURES ─────────────────────────
    {
      id: "features",
      icon: "widgets",
      title: "Features",
      intro: "Extra tools for your file and your plan.",
      inline: {
        person: {
          icon: "manage_accounts",
          label: "Person setting",
          title: "Person setting",
          image: "img/general-person-x.webp",
          alt: "The home page with the person setting icon above the New bar, on the right",
          caption: "Person setting is the icon at the right end, just above the New bar.",
          mark: { x: 87.3, y: 85.9, w: 8, h: 4.9 }
        },
        exportImport: {
          icon: "modeling",
          label: "Export / Import Data",
          title: "Export / Import Data",
          image: "img/ex-import-feature.webp",
          alt: "The person setting bar with Contact, Export / Import Data and Admin",
          caption: "Tap Export / Import Data to open the page. Business plan only.",
          mark: { x: 40.5, y: 20, w: 20, h: 50 }
        },
        exportBtn: {
          label: "Export",
          title: "Export a style",
          image: "img/export-feature.webp",
          alt: "The Export / Import Data page with a contact and a style picked",
          caption: "Pick the contact in From, pick the Style, then tap Export."
        },
        transferBtn: {
          label: "Transfer",
          title: "Transfer a style",
          image: "img/transfer-feature.webp",
          alt: "The Export / Import Data page with Transfer selected",
          caption: "Pick the contact in From, pick the Style, then tap Transfer and pick the contact in To."
        },
        importBtn: {
          label: "Select Backup File",
          title: "Import a style",
          image: "img/import-feature.webp",
          alt: "The Import part of the page with a file picked, To and Password",
          caption: "Pick the .phdcos file, pick the contact in To, type the password, then tap Confirm."
        },
        admin: {
          icon: "settings_alert",
          label: "Admin",
          title: "Admin",
          image: "img/ex-import-feature.webp",
          alt: "The person setting bar with Contact, Export / Import Data and Admin",
          caption: "Tap Admin to open the account page.",
          mark: { x: 85, y: 20, w: 8, h: 50 }
        },
        manageSub: {
          icon: "theater_comedy",
          label: "Manage subscription",
          title: "Manage subscription",
          image: "img/feature-manage-subscription.webp",
          alt: "The Manage subscription button with the plan status under the title",
          caption: "Tap Manage subscription to open your plan page."
        },
        subStatus: {
          label: "subscription status",
          title: "Subscription status",
          image: "img/feature-manage-subscription.webp",
          alt: "The Manage subscription button with the plan status marked",
          caption: "Your plan status shows under the title, for example when your plan ends.",
          mark: { x: 32, y: 52, w: 37, h: 11 }
        },
        cardPay: {
          label: "pay with a card",
          title: "Pay with a card",
          image: "img/feature-stripe-pay.webp",
          alt: "The Stripe page with the Card payment option marked",
          caption: "Pick Card, then fill in your card details.",
          mark: { x: 59, y: 53, w: 37, h: 7 }
        }
      },
      blocks: [
        {
          type: "accordion",
          icon: "modeling",
          title: "Export and Import",
          sub: "Share a cosmetic style with another device or contact",
          blocks: [
            { type: "p", text: "Tap the person setting icon {icon:person}, then tap Export / Import Data {icon:exportImport}." },
            { type: "sub", text: "Export" },
            {
              type: "steps",
              items: [
                "In the From box, tap and type the contact name, then pick the contact from the list. Do the same in the Style box to pick the style.",
                "Tap {link:exportBtn}, create a password, then tap Confirm.",
                "A .phdcos file downloads. Use it to import the style on another device."
              ]
            },
            { type: "sub", text: "Transfer" },
            {
              type: "steps",
              items: [
                "In From, pick the contact. Then pick the Style name.",
                "Tap {link:transferBtn}, pick the contact who receives the style in To, then tap Confirm. No password needed.",
                "Transfer copies the latest item details to that contact. All quantities are set to 1, so review and update the details after the transfer."
              ]
            },
            { type: "sub", text: "Import" },
            {
              type: "steps",
              items: [
                "Tap {link:importBtn} and pick the .phdcos file.",
                "In To, pick the contact who receives the style.",
                "Type the password you made when you exported, then tap Confirm."
              ]
            },
            {
              type: "note",
              icon: "lock",
              text: "Your data is AES-256 encrypted before export. Keep your backup file and password safe, you need both to restore."
            }
          ]
        },
        {
          type: "accordion",
          icon: "theater_comedy",
          title: "Admin > Manage subscription",
          sub: "Plan, free trial and cancel",
          blocks: [
            {
              type: "steps",
              items: [
                "Tap the person setting icon {icon:person}, then tap Admin {icon:admin}, then tap Manage subscription {icon:manageSub}.",
                "Under the title, you can see your {link:subStatus}, such as when your trial or plan ends.",
                "You are taken to a Stripe page. This can take a moment, depending on your connection, so please wait.",
                "On the Stripe page you can see your invoices, update your payment method, switch your plan or cancel."
              ]
            },
            { type: "sub", text: "Plans and free trial" },
            {
              type: "list",
              items: [
                "There are two plans, Base and Business. Business adds appointments, the Appointment Report and Export / Import.",
                "Both plans start with a 14-day free trial. You add a card to start it, but nothing is charged during the trial. The first charge happens when the trial ends.",
                "Each account gets one free trial. If you cancel and come back later, you pay from the start.",
                "At checkout, pick Apple Pay or Google Pay if your device offers it, or {link:cardPay}.",
                "When your trial or plan ends, you can still use Summary for every profile. Everything else comes back when you subscribe again."
              ]
            },
            { type: "sub", text: "Change or cancel" },
            {
              type: "list",
              items: [
                "Switch from Base to Business: it starts right away, and you pay a prorated amount for the rest of the month.",
                "Switch from Business to Base: it starts at the end of the month you paid for. You keep the Business features until then.",
                "Cancel: your plan keeps working until the end of the month you paid for, then only Summary is available.",
                "We do not refund a month that is already paid.",
                "If a payment fails, a popup shows when you sign in. Tap Confirm to fix your card on the Stripe page, or tap Cancel to continue with Summary only. After about 2 weeks without a successful payment, your plan ends."
              ]
            }
          ]
        }
      ]
    }
  ]
};
