/* =====================================================================
   منصة صيدلة 24 | Pharmacy24 — Community Platform Logic
   Easy-to-edit configuration at the top for group links and news posts.
   ===================================================================== */

(() => {
  "use strict";

  // ====== Official Links (edit here anytime) ======
  const OFFICIAL_LINKS = {
    whatsappCommunity: "https://chat.whatsapp.com/L37r54ssHyFEXHP1XxVR3K",
    telegramPharmacy24: "https://t.me/pharrmacy24",
    telegramPharmTech: "https://t.me/pharmtech24",
    whatsappPharmTech: "https://whatsapp.com/channel/0029VbB10m86GcGC1nlnPJ0P"
  };

  const CHANNELS = [
    {
      id: "wa-community",
      platform: "wa",
      url: OFFICIAL_LINKS.whatsappCommunity,
      ar: { title: "مجتمع صيدلة 24 عبر واتساب", desc: "البوابة الرئيسية للوصول إلى جميع مجموعات الصيادلة المتخصصة.", btn: "انضم عبر واتساب" },
      en: { title: "Pharmacy24 WhatsApp Community", desc: "Main gateway to access all specialized pharmacist groups.", btn: "Join WhatsApp" }
    },
    {
      id: "tg-pharmacy24",
      platform: "tg",
      url: OFFICIAL_LINKS.telegramPharmacy24,
      ar: { title: "منصة صيدلة 24 عبر تليجرام", desc: "أرشيف الإعلانات والدورات والأخبار والتنويهات الصيدلانية.", btn: "افتح تليجرام" },
      en: { title: "Pharmacy24 on Telegram", desc: "Archive of updates, courses, news, and announcements.", btn: "Open Telegram" }
    },
    {
      id: "tg-pharmtech",
      platform: "tg",
      url: OFFICIAL_LINKS.telegramPharmTech,
      ar: { title: "قناة Pharm Tech عبر تليجرام", desc: "محتوى تقني وعلمي وتدريبي متجدد للصيادلة وطلبة الصيدلة.", btn: "متابعة القناة" },
      en: { title: "Pharm Tech Telegram Channel", desc: "Technical, scientific, and training resources for pharmacists.", btn: "Follow Channel" }
    },
    {
      id: "wa-pharmtech",
      platform: "wa",
      url: OFFICIAL_LINKS.whatsappPharmTech,
      ar: { title: "قناة Pharm Tech عبر واتساب", desc: "تحديثات سريعة ومختصرة مباشرة على واتساب.", btn: "تابع على واتساب" },
      en: { title: "Pharm Tech WhatsApp Channel", desc: "Quick curated updates directly on WhatsApp.", btn: "Follow Channel" }
    }
  ];

  // ====== 8 Specialized WhatsApp Groups ======
  // Replace `url` with each sub-group's individual invite link whenever ready.
  const GROUPS = [
    {
      id: "find-item",
      icon: "search",
      posting: "free",
      url: OFFICIAL_LINKS.whatsappCommunity,
      ar: {
        name: "ابحث عن الصنف",
        short: "للبحث السريع عن الأدوية والأصناف المقطوعة أو غير المتوفرة بين الصيادلة.",
        rules: "يُسمح بالنشر المجاني للاستفسار عن توفر الأصناف الدوائية فقط، مع ذكر الاسم العلمي أو التجاري والتركيز والمدينة بوضوح."
      },
      en: {
        name: "Item Locator",
        short: "Quickly locate out-of-stock or hard-to-find medications across pharmacies.",
        rules: "Free posting is allowed for medication availability inquiries only. State brand/generic name, strength, and city clearly."
      }
    },
    {
      id: "drug-offers",
      icon: "tag",
      posting: "free",
      url: OFFICIAL_LINKS.whatsappCommunity,
      ar: {
        name: "عروض الأدوية والشركات",
        short: "متابعة أحدث عروض الأدوية والخصومات والبوانص من الشركات والمستودعات.",
        rules: "النشر المجاني متاح حصرياً لعروض الأدوية الرسمية والخصومات الصادرة عن الشركات والمستودعات المرخصة."
      },
      en: {
        name: "Drug Offers & Deals",
        short: "Latest pharmaceutical offers, bonuses, and discounts from companies & warehouses.",
        rules: "Free posting applies exclusively to official drug offers and warehouse deals."
      }
    },
    {
      id: "licensed-warehouses",
      icon: "building",
      posting: "free",
      url: OFFICIAL_LINKS.whatsappCommunity,
      ar: {
        name: "الصيدليات والمستودعات المرخصة",
        short: "تواصل مهني مباشر وتحديثات التوزيع والتوفر بين الصيدليات والمستودعات المرخصة.",
        rules: "النشر المجاني متاح للجهات المرخصة فقط وبما يخدم العمل الصيدلاني المهني."
      },
      en: {
        name: "Licensed Pharmacies & Warehouses",
        short: "Direct professional coordination between licensed pharmacies and warehouses.",
        rules: "Free posting is reserved for licensed pharmacies and warehouses strictly for professional purposes."
      }
    },
    {
      id: "training",
      icon: "grad",
      posting: "regulated",
      url: OFFICIAL_LINKS.whatsappCommunity,
      ar: {
        name: "التدريب في الصيدلة",
        short: "فرص التدريب العملي والميداني والدورات العلمية والورش لطلبة الصيدلة والخريجين.",
        rules: "يخضع نشر الإعلانات والدورات في هذه المجموعة لرسوم وآلية النشر المعتمدة من إدارة المنصة."
      },
      en: {
        name: "Pharmacy Training",
        short: "Internships, practical training, scientific courses, and workshops for students & graduates.",
        rules: "Posting announcements or courses in this group follows the platform administration's approved fee and publishing mechanism."
      }
    },
    {
      id: "jobs",
      icon: "briefcase",
      posting: "regulated",
      url: OFFICIAL_LINKS.whatsappCommunity,
      ar: {
        name: "إعلانات التوظيف",
        short: "شواغر الصيادلة ومساعدي الصيادلة والمندوبين العلميين في الصيدليات والشركات.",
        rules: "يخضع نشر إعلانات الوظائف لرسوم وآلية النشر المعتمدة عبر إدارة منصة صيدلة 24."
      },
      en: {
        name: "Job Listings",
        short: "Vacancies for pharmacists, pharmacy assistants, and medical representatives.",
        rules: "Job listings follow the administration's approved publishing procedure and fees."
      }
    },
    {
      id: "dialogue",
      icon: "chat",
      posting: "regulated",
      url: OFFICIAL_LINKS.whatsappCommunity,
      ar: {
        name: "الحوار والنقاش الصيدلاني",
        short: "مساحة مهنية لتبادل الخبرات والآراء حول الممارسة الصيدلانية وتحديات المهنة.",
        rules: "الحوار المهني البنّاء مرحّب به ضمن الضوابط، وأي نشر إعلاني يخضع لموافقة وآلية إدارة المنصة."
      },
      en: {
        name: "Pharmacists' Dialogue",
        short: "A professional forum to exchange experiences and views on pharmacy practice.",
        rules: "Respectful professional discussion is welcomed; promotional posts require administration approval."
      }
    },
    {
      id: "skincare",
      icon: "spark",
      posting: "regulated",
      url: OFFICIAL_LINKS.whatsappCommunity,
      ar: {
        name: "التجميل والعناية بالبشرة",
        short: "كل ما يخص مستحضرات التجميل الطبي (Dermocosmetics) وروتين العناية بالبشرة.",
        rules: "يخضع النشر الدعائي لمنتجات التجميل لرسوم وآلية النشر المعتمدة من الإدارة."
      },
      en: {
        name: "Cosmetics & Skincare",
        short: "Discussions and updates covering dermocosmetics and clinical skincare routines.",
        rules: "Promotional skincare posts are subject to the administration's publishing policy."
      }
    },
    {
      id: "rx-reading",
      icon: "rx",
      posting: "regulated",
      url: OFFICIAL_LINKS.whatsappCommunity,
      ar: {
        name: "قراءة الوصفات وتفسيرها",
        short: "تعاون جماعي بين الصيادلة لقراءة الوصفات الطبية ومراجعة التراكيز والبدائل العلمية.",
        rules: "يرجى إخفاء بيانات المريض الشخصية قبل مشاركة صورة الوصفة حفاظاً على الخصوصية."
      },
      en: {
        name: "Prescription Reading",
        short: "Collaborative peer help interpreting prescriptions, strengths, and generic equivalents.",
        rules: "Always redact patient personal identifiers before sharing prescription images."
      }
    }
  ];

  // ====== Community News, Events & Social Updates ======
  const NEWS_ITEMS = [
    {
      id: "n1",
      cat: "training",
      date: "2026-12-28",
      ar: {
        catLabel: "دورات وتدريب",
        title: "انطلاق سلسلة لقاءات Pharm Tech للتدريب العملي",
        excerpt: "متابعة دورية للمحتوى العلمي والتقني والمهارات العملية للصيادلة وطلبة الصيدلة عبر القنوات الرسمية.",
        body: "تواصل منصة صيدلة 24 عبر قناتي Pharm Tech على تليجرام وواتساب تقديم محتوى علمي وتدريبي مبسط يغطي قراءة الوصفات، التعامل مع الحالات الشائعة، ومهارات العمل الصيدلاني اليومي. يمكنكم الانضمام مباشرة من قسم القنوات الرسمية."
      },
      en: {
        catLabel: "Training",
        title: "Pharm Tech Practical Training Series",
        excerpt: "Ongoing scientific, technical, and hands-on learning updates for pharmacists and students.",
        body: "Pharmacy24 continues sharing structured scientific and practical guidance via Pharm Tech channels on Telegram and WhatsApp covering prescription review, daily practice skills, and patient communication."
      }
    },
    {
      id: "n2",
      cat: "announcement",
      date: "2026-12-24",
      ar: {
        catLabel: "إعلان تنظيمي",
        title: "تحديث آلية النشر وتنظيم مجموعات منصة صيدلة 24",
        excerpt: "تأكيد اقتصار النشر المجاني على مجموعات البحث عن الأصناف، عروض الأدوية، والصيدليات والمستودعات المرخصة.",
        body: "حرصاً على جودة المحتوى ومنع التشتيت داخل المجموعات التخصصية، تؤكد إدارة منصة صيدلة 24 أن النشر المجاني متاح حصرياً في: مجموعة البحث عن الأصناف، مجموعة عروض الأدوية، ومجموعة الصيدليات والمستودعات المرخصة. أما بقية المجموعات فيخضع النشر فيها لرسوم وآلية النشر المعتمدة عبر الإدارة."
      },
      en: {
        catLabel: "Announcement",
        title: "Updated Publishing Policy Across Pharmacy24 Groups",
        excerpt: "Free posting remains exclusively in Item Locator, Drug Offers, and Licensed Pharmacies & Warehouses.",
        body: "To keep discussions focused and high-value, free posting is limited to the three designated groups. Promotional and specialized posts in all other groups require coordination with the administration."
      }
    },
    {
      id: "n3",
      cat: "social",
      date: "2026-12-20",
      ar: {
        catLabel: "مناسبات وتهاني",
        title: "ركن الاجتماعيات والتهاني لزملائنا الصيادلة",
        excerpt: "مساحة لمشاركة التهاني بالتخرج، افتتاح الصيدليات الجديدة، المناسبات الاجتماعية، والفعاليات النقابية.",
        body: "انطلاقاً من روح الأخوة والزمالة، تفتح منصة صيدلة 24 هذا القسم لمشاركة أخبار الزملاء ومناسباتهم الاجتماعية وتهاني التخرج وافتتاح الصيدليات الجديدة. أرسلوا الخبر أو المناسبة عبر نموذج التواصل معنا ليتم اعتماده ونشره."
      },
      en: {
        catLabel: "Social & Events",
        title: "Community Social Corner & Congratulations",
        excerpt: "A dedicated space for graduations, new pharmacy openings, social milestones, and community gatherings.",
        body: "To strengthen fellowship across the profession, Pharmacy24 welcomes graduation greetings, new pharmacy announcements, and social updates. Submit your item through the Contact form for review and publishing."
      }
    }
  ];

  const I18N = {
    ar: {
      topbarText: "صيدلة 24 | مجتمع مهني.. معرفة تتجدد.. ومهنة تتطور.",
      brandName: "منصة صيدلة 24",
      brandSub: "تعليم • تدريب • دعم",
      navHome: "الرئيسية",
      navChannels: "القنوات الرسمية",
      navGroups: "مجموعات واتساب",
      navPolicy: "سياسة النشر",
      navNews: "الأخبار والمناسبات",
      navContact: "تواصل معنا",
      joinCommunityBtn: "انضم للمجتمع",
      heroTitlePart1: "منصة",
      heroTitleAccent: "صيدلة 24",
      heroDesc: "مساحة مهنية وتعليمية تجمع الصيادلة وطلبة الصيدلة، وتهدف إلى تطوير المعرفة والمهارات والارتقاء بالممارسة الصيدلانية عبر مجتمعات متخصصة على واتساب وتليجرام.",
      p1: "دورات علمية وتدريبية",
      p2: "وصفات ومعلومات دوائية",
      p3: "تدريبات عملية ومهنية",
      p4: "فرص عمل وإعلانات صيدلانية",
      p5: "البحث عن الأصناف وعروض الأدوية",
      p6: "أخبار واجتماعيات الصيادلة",
      heroWaCta: "انضم لمجتمع واتساب",
      heroGroupsCta: "استكشف المجموعات",
      heroTgCta: "قناة تليجرام",
      emblemSlogan: "تعليم | تدريب | دعم",
      emblemSub: "مجتمع مهني.. معرفة تتجدد.. ومهنة تتطور.",
      stat1N: "8 مجموعات",
      stat1L: "واتساب متخصصة ومنظمة",
      stat2N: "4 قنوات رسمية",
      stat2L: "صيدلة 24 و Pharm Tech",
      stat3N: "3 مجموعات مجانية",
      stat3L: "للأصناف والعروض والمستودعات",
      stat4N: "تطوير مستمر",
      stat4L: "للصيادلة وطلبة الصيدلة",
      channelsTitle: "القنوات الرسمية لمنصة صيدلة 24",
      channelsSub: "تابع وانضم مباشرة عبر روابطنا الرسمية الموثقة على واتساب وتليجرام",
      groupsTitle: "مجموعات مجتمع صيدلة 24",
      groupsSub: "اختر المجموعة التي تناسب احتياجك واطلع على هدفها وضوابط النشر قبل الانضمام",
      groupSearchPh: "ابحث عن مجموعة...",
      filterAll: "الكل",
      filterFree: "نشر مجاني",
      filterReg: "نشر منظم عبر الإدارة",
      joinBtn: "انضم الآن",
      detailsBtn: "التفاصيل",
      copyLink: "نسخ الرابط",
      copied: "تم نسخ الرابط بنجاح",
      policyTitle: "تنويه تنظيمي بشأن النشر",
      policySub: "حرصاً على جودة المحتوى وتنظيم المجموعات، يلتزم الجميع بآلية النشر المعتمدة",
      requestPostBtn: "طلب نشر إعلان أو عرض",
      freeBadge: "نشر مجاني متاح",
      freeTitle: "النشر المجاني متاح حصرياً في:",
      freeDesc: "يمكن للصيادلة والشركات والمستودعات المرخصة المشاركة مباشرة في هذه المجموعات الثلاث:",
      freeG1: "مجموعة البحث عن الأصناف",
      freeG2: "مجموعة عروض الأدوية",
      freeG3: "مجموعة الصيدليات والمستودعات المرخصة",
      regBadge: "نشر منظم عبر الإدارة",
      regTitle: "بقية المجموعات التخصصية",
      regDesc: "أما بقية المجموعات، فيخضع النشر فيها لرسوم وآلية النشر المعتمدة من إدارة المنصة حفاظاً على المهنية وعدم التشتيت.",
      regNote1: "التدريب، التوظيف، الحوار، التجميل، وقراءة الوصفات",
      regNote2: "تنسيق الإعلانات والشراكات والدورات عبر إدارة المنصة",
      regNote3: "نؤمن بأن نجاح المجتمع يقوم على المعرفة واحترام التنظيم",
      newsTitle: "أخبار واجتماعيات الصيادلة والمناسبات",
      newsSub: "آخر أخبار المجتمع، الدورات العلمية، الفعاليات، التهاني، والمناسبات الاجتماعية",
      newsAll: "الكل",
      newsTraining: "دورات وتدريب",
      newsAnnouncement: "إعلانات تنظيمية",
      newsSocial: "مناسبات وتهاني",
      readMore: "اقرأ التفاصيل",
      contactTitle: "تواصل معنا وإدارة المنصة",
      contactSub: "للاستفسارات، طلبات النشر والإعلان، مشاركة أخبار ومناسبات، أو الانضمام للشراكات",
      cName: "الاسم / الصيدلية / الشركة",
      cPhone: "رقم الواتساب أو الهاتف",
      cTopic: "نوع الطلب",
      tJoin: "استفسار عن الانضمام للمجموعات",
      tAd: "طلب نشر إعلان أو عرض مدفوع",
      tJob: "نشر فرصة عمل أو تدريب",
      tNews: "إرسال خبر أو مناسبة اجتماعية",
      tPartner: "شراكة مع شركة أو مستودع",
      cMsg: "تفاصيل الرسالة",
      cSubmit: "إرسال الطلب",
      directChannels: "روابط الوصول المباشر",
      directDesc: "انضم مباشرة إلى قنواتنا الرسمية أو تواصل مع فريق إدارة صيدلة 24.",
      shareEventTitle: "هل لديك مناسبة أو خبر صيدلاني؟",
      shareEventDesc: "أرسل تفاصيل التهنئة أو الفعالية أو إعلان الورشة عبر النموذج لمراجعتها ونشرها ضمن أخبار المنصة.",
      footerAbout: "صيدلة 24 | مجتمع مهني.. معرفة تتجدد.. ومهنة تتطور. مساحة تجمع الصيادلة وطلبة الصيدلة لتبادل المعرفة والعروض والفرص المهنية.",
      footerLinks: "أقسام المنصة",
      footerOfficial: "روابط رسمية",
      footerContact: "التنظيم والتواصل",
      footerPillars: "تعليم • تدريب • دعم",
      ch1Short: "مجتمع واتساب صيدلة 24",
      ch2Short: "تليجرام صيدلة 24",
      copyright: "© 2026 منصة صيدلة 24 | Pharmacy24. جميع الحقوق محفوظة."
    },
    en: {
      topbarText: "Pharmacy24 | A professional community.. renewed knowledge.. an evolving profession.",
      brandName: "Pharmacy24",
      brandSub: "Education • Training • Support",
      navHome: "Home",
      navChannels: "Official Channels",
      navGroups: "WhatsApp Groups",
      navPolicy: "Publishing Policy",
      navNews: "News & Events",
      navContact: "Contact",
      joinCommunityBtn: "Join Community",
      heroTitlePart1: "",
      heroTitleAccent: "Pharmacy24",
      heroDesc: "A professional and educational platform uniting pharmacists and pharmacy students to develop knowledge, skills, and pharmacy practice through specialized WhatsApp and Telegram communities.",
      p1: "Scientific & training courses",
      p2: "Prescriptions & drug info",
      p3: "Practical & career training",
      p4: "Jobs & pharma announcements",
      p5: "Item locator & drug offers",
      p6: "Pharmacists' news & events",
      heroWaCta: "Join WhatsApp Community",
      heroGroupsCta: "Explore Groups",
      heroTgCta: "Telegram Channel",
      emblemSlogan: "Education | Training | Support",
      emblemSub: "A professional community.. renewed knowledge.. an evolving profession.",
      stat1N: "8 Groups",
      stat1L: "Specialized WhatsApp hubs",
      stat2N: "4 Official Channels",
      stat2L: "Pharmacy24 & Pharm Tech",
      stat3N: "3 Free-Post Groups",
      stat3L: "Items, offers & warehouses",
      stat4N: "Continuous Growth",
      stat4L: "For pharmacists & students",
      channelsTitle: "Official Pharmacy24 Channels",
      channelsSub: "Join directly via our verified official WhatsApp and Telegram links",
      groupsTitle: "Pharmacy24 Community Groups",
      groupsSub: "Choose the group that fits your need and review posting rules before joining",
      groupSearchPh: "Search groups...",
      filterAll: "All",
      filterFree: "Free Posting",
      filterReg: "Admin-Regulated",
      joinBtn: "Join Now",
      detailsBtn: "Details",
      copyLink: "Copy Link",
      copied: "Link copied!",
      policyTitle: "Publishing Policy Notice",
      policySub: "To preserve content quality and organization, everyone follows the approved posting policy",
      requestPostBtn: "Request Ad / Post",
      freeBadge: "Free Posting",
      freeTitle: "Free posting is available exclusively in:",
      freeDesc: "Pharmacists and licensed companies/warehouses may post directly in these three groups:",
      freeG1: "Item Locator Group",
      freeG2: "Drug Offers Group",
      freeG3: "Licensed Pharmacies & Warehouses Group",
      regBadge: "Admin-Regulated",
      regTitle: "All Other Specialized Groups",
      regDesc: "Posting in remaining groups is subject to the administration's approved fee and publishing workflow.",
      regNote1: "Training, Jobs, Dialogue, Skincare, and Prescription Reading",
      regNote2: "Coordinate ads, partnerships, and courses with platform management",
      regNote3: "Professionalism and organization drive community success",
      newsTitle: "Pharmacists' News & Social Events",
      newsSub: "Latest community updates, courses, events, congratulations, and social announcements",
      newsAll: "All",
      newsTraining: "Training",
      newsAnnouncement: "Announcements",
      newsSocial: "Social & Events",
      readMore: "Read more",
      contactTitle: "Contact Us & Administration",
      contactSub: "For inquiries, paid ads, sharing news or social occasions, and partnerships",
      cName: "Name / Pharmacy / Company",
      cPhone: "WhatsApp or Phone Number",
      cTopic: "Request Type",
      tJoin: "Group membership inquiry",
      tAd: "Paid ad or offer request",
      tJob: "Post a job or training opportunity",
      tNews: "Submit news or social event",
      tPartner: "Company or warehouse partnership",
      cMsg: "Message Details",
      cSubmit: "Send Request",
      directChannels: "Direct Official Links",
      directDesc: "Jump directly into our official channels or contact the Pharmacy24 team.",
      shareEventTitle: "Have a milestone or pharmacy event?",
      shareEventDesc: "Submit congratulations, workshops, or announcements via the form for review and publishing.",
      footerAbout: "Pharmacy24 | A professional community uniting pharmacists and pharmacy students to share knowledge, offers, and opportunities.",
      footerLinks: "Sections",
      footerOfficial: "Official Links",
      footerContact: "Coordination",
      footerPillars: "Education • Training • Support",
      ch1Short: "Pharmacy24 WhatsApp",
      ch2Short: "Pharmacy24 Telegram",
      copyright: "© 2026 Pharmacy24. All rights reserved."
    }
  };

  const state = {
    lang: localStorage.getItem("p24_lang") === "en" ? "en" : "ar",
    theme: localStorage.getItem("p24_theme") || "",
    groupFilter: "all",
    groupSearch: "",
    newsFilter: "all"
  };

  const t = (k) => I18N[state.lang][k] || k;

  function iconSvg(name) {
    const map = {
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      tag: '<path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/>',
      building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01"/>',
      grad: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
      briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
      chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
      spark: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
      rx: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h4a2 2 0 0 1 0 4H9V9Zm4 4 3 3"/>',
      wa: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
      tg: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>'
    };
    return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${map[name] || map.chat}</svg>`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function applyTheme() {
    if (state.theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.getElementById("lang-toggle").textContent = state.lang === "ar" ? "EN" : "AR";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
    });
  }

  function renderChannels() {
    const html = CHANNELS.map((ch) => {
      const d = ch[state.lang];
      const btnCls = ch.platform === "wa" ? "btn-wa" : "btn-tg";
      return `
        <article class="channel-card">
          <div class="channel-icon ${ch.platform}">${iconSvg(ch.platform)}</div>
          <div style="flex:1;">
            <h3 class="channel-title">${d.title}</h3>
            <p class="channel-desc">${d.desc}</p>
          </div>
          <div class="channel-actions">
            <a href="${ch.url}" target="_blank" rel="noopener noreferrer" class="btn ${btnCls} btn-sm" style="flex:1;">${d.btn}</a>
            <button type="button" class="icon-btn" data-copy="${ch.url}" title="${t("copyLink")}" aria-label="${t("copyLink")}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            </button>
          </div>
        </article>
      `;
    }).join("");
    document.getElementById("channels-grid").innerHTML = html;

    document.getElementById("direct-links-list").innerHTML = CHANNELS.map((ch) => `
      <a href="${ch.url}" target="_blank" rel="noopener noreferrer" class="contact-link-row">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;">
          <span class="channel-icon ${ch.platform}" style="width:36px;height:36px;border-radius:10px;">${iconSvg(ch.platform)}</span>
          <span style="font-size:0.88rem;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${ch[state.lang].title}</span>
        </div>
        <span style="font-size:0.78rem;color:var(--text-muted);flex-shrink:0;">↗</span>
      </a>
    `).join("");
  }

  function renderGroups() {
    const filters = [
      { id: "all", label: t("filterAll") },
      { id: "free", label: t("filterFree") },
      { id: "regulated", label: t("filterReg") }
    ];
    document.getElementById("group-filters").innerHTML = filters.map((f) => `
      <button type="button" class="pill ${state.groupFilter === f.id ? "active" : ""}" data-gfilter="${f.id}">${f.label}</button>
    `).join("");

    const q = state.groupSearch.trim().toLowerCase();
    const list = GROUPS.filter((g) => {
      if (state.groupFilter !== "all" && g.posting !== state.groupFilter) return false;
      if (!q) return true;
      return (
        g.ar.name.toLowerCase().includes(q) ||
        g.en.name.toLowerCase().includes(q) ||
        g.ar.short.toLowerCase().includes(q) ||
        g.en.short.toLowerCase().includes(q)
      );
    });

    const grid = document.getElementById("groups-grid");
    if (!list.length) {
      grid.innerHTML = `<div class="panel" style="grid-column:1/-1;text-align:center;color:var(--text-muted);">${state.lang === "ar" ? "لا توجد مجموعات مطابقة." : "No matching groups found."}</div>`;
      return;
    }

    grid.innerHTML = list.map((g) => {
      const d = g[state.lang];
      const badgeCls = g.posting === "free" ? "badge-free" : "badge-regulated";
      const badgeTxt = g.posting === "free" ? t("filterFree") : (state.lang === "ar" ? "نشر منظم" : "Regulated");
      return `
        <article class="group-card">
          <div class="group-top">
            <span class="group-icon">${iconSvg(g.icon)}</span>
            <span class="badge ${badgeCls}">${badgeTxt}</span>
          </div>
          <h3 class="group-title">${d.name}</h3>
          <p class="group-desc">${d.short}</p>
          <div class="group-actions">
            <a href="${g.url}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-sm" style="flex:1;">${t("joinBtn")}</a>
            <button type="button" class="btn btn-outline btn-sm" data-open-group="${g.id}">${t("detailsBtn")}</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderNews() {
    const filters = [
      { id: "all", label: t("newsAll") },
      { id: "training", label: t("newsTraining") },
      { id: "announcement", label: t("newsAnnouncement") },
      { id: "social", label: t("newsSocial") }
    ];
    document.getElementById("news-filters").innerHTML = filters.map((f) => `
      <button type="button" class="pill ${state.newsFilter === f.id ? "active" : ""}" data-nfilter="${f.id}">${f.label}</button>
    `).join("");

    const list = NEWS_ITEMS.filter((n) => state.newsFilter === "all" || n.cat === state.newsFilter);
    document.getElementById("news-grid").innerHTML = list.map((n) => {
      const d = n[state.lang];
      return `
        <article class="news-card">
          <div class="news-meta">
            <span class="badge badge-cat">${d.catLabel}</span>
            <span dir="ltr">${n.date}</span>
          </div>
          <h3 class="news-title">${d.title}</h3>
          <p class="news-excerpt">${d.excerpt}</p>
          <div>
            <button type="button" class="btn btn-outline btn-sm" data-open-news="${n.id}">${t("readMore")}</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function openModal(html) {
    const m = document.getElementById("detail-modal");
    m.innerHTML = html;
    m.classList.add("open");
    document.getElementById("backdrop").classList.add("open");
    const closeBtn = m.querySelector("[data-close-modal]");
    if (closeBtn) closeBtn.onclick = closeModal;
  }

  function closeModal() {
    document.getElementById("detail-modal").classList.remove("open");
    document.getElementById("backdrop").classList.remove("open");
  }

  function openGroupModal(id) {
    const g = GROUPS.find((x) => x.id === id);
    if (!g) return;
    const d = g[state.lang];
    const badgeCls = g.posting === "free" ? "badge-free" : "badge-regulated";
    const badgeTxt = g.posting === "free" ? t("freeBadge") : t("regBadge");
    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="group-icon">${iconSvg(g.icon)}</span>
          <div>
            <h3 style="margin:0;font-size:1.2rem;">${d.name}</h3>
            <span class="badge ${badgeCls}" style="margin-top:6px;">${badgeTxt}</span>
          </div>
        </div>
        <button type="button" class="icon-btn" data-close-modal>✕</button>
      </div>
      <p style="margin:0 0 14px;color:var(--text-secondary);">${d.short}</p>
      <div style="padding:14px;border-radius:12px;background:var(--bg);border:1px solid var(--border);margin-bottom:18px;font-size:0.9rem;">
        <strong style="display:block;margin-bottom:4px;">${state.lang === "ar" ? "ضوابط النشر والانضمام" : "Posting Rules"}</strong>
        <span style="color:var(--text-secondary);">${d.rules}</span>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <a href="${g.url}" target="_blank" rel="noopener noreferrer" class="btn btn-wa" style="flex:1;">${t("joinBtn")}</a>
        ${g.posting === "regulated" ? `<a href="#contact" class="btn btn-primary" data-close-modal>${t("requestPostBtn")}</a>` : ""}
      </div>
    `);
  }

  function openNewsModal(id) {
    const n = NEWS_ITEMS.find((x) => x.id === id);
    if (!n) return;
    const d = n[state.lang];
    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;">
        <div>
          <span class="badge badge-cat">${d.catLabel}</span>
          <h3 style="margin:8px 0 4px;font-size:1.2rem;">${d.title}</h3>
          <div style="font-size:0.8rem;color:var(--text-muted);" dir="ltr">${n.date}</div>
        </div>
        <button type="button" class="icon-btn" data-close-modal>✕</button>
      </div>
      <p style="margin:0 0 20px;color:var(--text-secondary);line-height:1.8;">${d.body}</p>
      <button type="button" class="btn btn-outline btn-block" data-close-modal>${state.lang === "ar" ? "إغلاق" : "Close"}</button>
    `);
  }

  function renderAll() {
    applyTheme();
    applyI18n();
    renderChannels();
    renderGroups();
    renderNews();
  }

  // Global Click Delegation
  document.addEventListener("click", (e) => {
    const gf = e.target.closest("[data-gfilter]");
    if (gf) { state.groupFilter = gf.getAttribute("data-gfilter"); renderGroups(); return; }
    const nf = e.target.closest("[data-nfilter]");
    if (nf) { state.newsFilter = nf.getAttribute("data-nfilter"); renderNews(); return; }
    const og = e.target.closest("[data-open-group]");
    if (og) { openGroupModal(og.getAttribute("data-open-group")); return; }
    const on = e.target.closest("[data-open-news]");
    if (on) { openNewsModal(on.getAttribute("data-open-news")); return; }
    const cp = e.target.closest("[data-copy]");
    if (cp) {
      const url = cp.getAttribute("data-copy");
      if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
      showToast(t("copied"));
      return;
    }
    if (e.target.closest(".main-nav a")) {
      document.getElementById("main-nav").classList.remove("open");
    }
  });

  document.getElementById("backdrop").onclick = closeModal;
  document.getElementById("lang-toggle").onclick = () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    localStorage.setItem("p24_lang", state.lang);
    renderAll();
  };
  document.getElementById("theme-toggle").onclick = () => {
    state.theme = state.theme === "dark" ? "" : "dark";
    localStorage.setItem("p24_theme", state.theme);
    applyTheme();
  };
  document.getElementById("mobile-menu-btn").onclick = () => {
    document.getElementById("main-nav").classList.toggle("open");
  };
  document.getElementById("group-search").oninput = (e) => {
    state.groupSearch = e.target.value;
    renderGroups();
  };

  document.getElementById("contact-form").onsubmit = (e) => {
    e.preventDefault();
    const ref = `P24-${Math.floor(1000 + Math.random() * 9000)}`;
    const saved = JSON.parse(localStorage.getItem("p24_inquiries") || "[]");
    saved.unshift({
      ref,
      name: document.getElementById("c-name").value.trim(),
      phone: document.getElementById("c-phone").value.trim(),
      topic: document.getElementById("c-topic").value,
      msg: document.getElementById("c-msg").value.trim(),
      createdAt: new Date().toISOString()
    });
    localStorage.setItem("p24_inquiries", JSON.stringify(saved));
    e.target.reset();
    showToast(state.lang === "ar" ? `تم حفظ طلبك برقم مرجعي: ${ref}` : `Request saved: ${ref}`);
  };

  renderAll();
})();
