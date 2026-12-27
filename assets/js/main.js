(() => {

  // Lightweight reveal-on-scroll and staggered card entrance.
  const revealTargets = document.querySelectorAll(
    '.section .kicker, .section h2, .section .sub, ' +
    '.section .problem-grid > *, .section .feature-grid > *, .section .steps > *, ' +
    '.section .solution-grid > *, .section .journey-grid > *, .section .audience-grid > *, ' +
    '.section .split > *, .section .cta, .section .faq, .metrics'
  );
  revealTargets.forEach((el, index) => {
    el.classList.add('aivora-reveal');
    const siblings = el.parentElement ? [...el.parentElement.children] : [];
    const position = siblings.indexOf(el);
    if (position >= 0) el.dataset.revealDelay = String(Math.min(position, 3));
  });
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aivora-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach(el => revealObserver.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('aivora-visible'));
  }

  const html = document.documentElement;
  const langButton = document.getElementById('langToggle');
  const menuButton = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const form = document.getElementById('leadForm');
  const message = document.getElementById('formMsg');
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxosK26lu6wVJGg4lfQWOAN8-QGgRViCmJKwh0wCIXyYDO7E-ZvYv8lJwwl_uX3cQ0/exec';
  document.getElementById('year').textContent = new Date().getFullYear();

  const extraTranslations = new Map([
    ["مشكلتك في المحتوى مش نقص أفكار وبس… المشكلة في الرحلة كلها.", "Your content challenge is not just a lack of ideas — it is the entire workflow."],
    ["AI VORA بيربط فهم البراند بالأفكار والسكريبتات والتخطيط والمراجعة، عشان بدل ما تبدأ من الصفر كل مرة يبقى عندك مسار واضح تقدر تتحكم فيه.", "AI VORA connects brand understanding, ideas, scripts, planning, and review in one clear workflow you control."],
    ["مش عارف تنشر إيه", "Not sure what to post"], ["بتقعد تفكر في موضوع جديد ومش عارف إيه اللي يناسب جمهورك أو يخدم هدفك.", "You keep searching for a topic that fits your audience and supports your goals."],
    ["بيولّد أفكار مرتبطة بنشاطك وجمهورك، مع Hook ومحور وصيغة ومنصة مقترحة.", "It generates ideas based on your business and audience, with a hook, angle, format, and suggested platform."],
    ["كل مرة بتشرح البراند من الأول", "Repeating your brand story"], ["الأدوات العامة مش دايمًا فاكرة طبيعة نشاطك وطريقة كلامك وتفضيلاتك.", "Generic tools do not always retain your business context, voice, and preferences."],
    ["بيكوّن ملف هوية للعلامة التجارية Brand DNA، وبعد اعتمادك له بيستخدمه في مراحل صناعة المحتوى.", "It builds a Brand DNA profile and uses it across content creation after you approve it."],
    ["الفكرة موجودة لكن مش عارف تكتبها", "You have an idea, but not the script"], ["بتكون عارف عايز تقول إيه، لكن تحويل الفكرة لسكريبت جذاب بياخد وقت.", "You know what you want to say, but turning it into an engaging script takes time."],
    ["بيحوّل الفكرة المعتمدة لسكريبت يشمل البداية والمحتوى والدعوة لاتخاذ إجراء وملاحظات التصوير.", "It turns approved ideas into scripts with an opening, body, call to action, and filming notes."],
    ["المحتوى مش مناسب لكل منصة", "One format does not fit every platform"], ["نشر نفس النص بنفس الشكل على كل منصة ممكن يقلل ملاءمته لطبيعة الجمهور والصيغة.", "Posting the same copy everywhere may not fit each platform's audience or format."],
    ["بيراعي المنصة والصيغة المختارة عند اقتراح الأفكار والسكريبتات وخطة النشر.", "It adapts ideas, scripts, and the publishing plan to your selected platform and format."],
    ["مش عارف تنظم مواعيد النشر", "Publishing feels unorganized"], ["الأفكار والسكريبتات بتتراكم من غير جدول واضح يساعدك تتابعها.", "Ideas and scripts pile up without a clear schedule to keep everything on track."],
    ["بيرتب السكريبتات المعتمدة في خطة نشر مقترحة فيها التاريخ والتوقيت والمنصة والهاشتاجات.", "It organizes approved scripts into a proposed calendar with dates, times, platforms, and hashtags."],
    ["مش عارف تتعلم من أداء محتواك", "Not learning from content performance"], ["بتنشر، لكن مش دايمًا بتعرف الموضوعات والافتتاحيات ومواعيد النشر اللي أداؤها أفضل.", "You publish, but it is not always clear which topics, hooks, and posting times perform best."],
    ["عند ربط حساب إنستجرام احترافي اختياريًا، بيستفيد من بيانات محتواك أنت لتكوين Content DNA وتحسين الاقتراحات.", "Optionally connect a professional Instagram account so it can use your available content data to build Content DNA and improve suggestions."],
    ["كل خطوة في صناعة المحتوى ليها أداة ومساعدة واضحة.", "A clear tool and assistant for every step of content creation."], ["AI VORA مش مجرد مولّد نصوص؛ هو مسار عمل للمحتوى يبدأ من فهم علامتك وينتهي بخطة تقدر تراجعها وتنفذها.", "AI VORA is more than a text generator: it is a content workflow that starts with understanding your brand and ends with a plan you can review and execute."],
    ["ملف هوية العلامة التجارية (Brand DNA)", "Brand identity profile (Brand DNA)"], ["محادثة تعريفية عن نشاطك ومنتجاتك وجمهورك وأهدافك ونبرة التواصل والمنصات. تراجع الملخص وتعتمده قبل استخدامه.", "A guided conversation about your business, products, audience, goals, voice, and platforms. Review and approve the summary before it is used."],
    ["توليد أفكار المحتوى", "Content idea generation"], ["اطلب أفكارًا حسب هدفك والمنصة والصيغة والمدة والمناسبة. هتستلم عناوين وافتتاحيات جذابة ومحاور وصيغ مقترحة.", "Request ideas by goal, platform, format, duration, or occasion. Get titles, engaging hooks, angles, and suggested formats."],
    ["كتابة سكريبتات متكاملة", "Complete script writing"], ["حوّل الأفكار اللي وافقت عليها لسكريبت فيه Hook ومتن ومراحل المحتوى وCTA وملاحظات تصوير ومدة تقريبية وفكرة للغلاف.", "Turn approved ideas into scripts with a hook, body, content beats, CTA, filming notes, estimated duration, and cover concept."],
    ["خطة نشر شهرية مقترحة", "Suggested monthly content calendar"], ["رتّب السكريبتات المعتمدة في جدول حسب المنصة والتاريخ والتوقيت المقترح وسبب اختيار التوقيت والهاشتاجات.", "Organize approved scripts by platform, date, suggested time, timing rationale, and hashtags."],
    ["تحليل أداء محتواك على إنستجرام", "Instagram content performance insights"], ["اربط حسابك الاحترافي اختياريًا عشان يستفيد من منشوراتك وبياناتها المتاحة ويستخرج الموضوعات والافتتاحيات ومواعيد النشر الأفضل.", "Optionally connect your professional account to learn from your posts and available data, identifying stronger topics, hooks, and posting times."],
    ["Content DNA وتطوير الاقتراحات", "Content DNA and smarter suggestions"], ["لو ربطت إنستجرام، تتكوّن صورة عن أنماط المحتوى في حسابك وتُستخدم لتحسين الأفكار والسكريبتات والخطة، مع توضيح مستوى الثقة في المؤشرات.", "If you connect Instagram, patterns from your account can help improve ideas, scripts, and planning, with confidence levels shown for insights."],
    ["مراجعة واعتماد في كل مرحلة", "Review and approve every stage"], ["وافق أو ارفض أو اطلب تعديل لكل فكرة أو سكريبت. ملاحظاتك بتدخل في عملية المراجعة بدل ما ينتقل المحتوى تلقائيًا من غير تحكمك.", "Approve, reject, or request edits to each idea or script. Your feedback guides revisions instead of content moving forward without your control."],
    ["مساعد للتعديل والاستفسار", "Chat assistant for edits and questions"], ["استخدم المحادثة لطرح أسئلة عن بيانات علامتك أو طلب تعديلها، مع مراجعة واعتماد أي نسخة جديدة من هوية البراند.", "Ask questions about your brand details or request edits through chat, then review and approve any updated brand profile."],
    ["لوحة متابعة مركزية", "Central progress dashboard"], ["تابع العناصر اللي مستنية موافقتك، وخطط النشر القادمة، وحالة ربط إنستجرام ومراحل سير العمل من مكان واحد.", "Track items awaiting approval, upcoming content plans, Instagram connection status, and workflow stages in one place."],
    ["مهم: تحليل المنافسين، والنشر التلقائي، وربط تيك توك ويوتيوب، وإدارة فرق العمل مش مميزات متاحة في النموذج الحالي.", "Note: competitor analysis, auto-publishing, TikTok and YouTube connections, and team management are not available in the current version."],
    ["من أول تسجيلك… لحد ما تكون حملتك جاهزة للنشر.", "From sign-up to a campaign ready for publishing."], ["رحلة متدرجة فيها نقاط مراجعة واضحة. أنت صاحب القرار في اعتماد هوية البراند والأفكار والسكريبتات والخطة.", "A guided journey with clear review points. You decide when to approve your brand identity, ideas, scripts, and plan."],
    ["إنشاء الحساب", "Create your account"], ["تسجّل بالبريد الإلكتروني أو اسم المستخدم وكلمة المرور، ويتجهز لك مساحة عمل خاصة بيك.", "Sign up with your email or a username and password to set up your own workspace."],
    ["التعرّف على نشاطك", "Tell us about your business"], ["تجاوب في محادثة قصيرة عن نشاطك ومنتجاتك وجمهورك وأهدافك ونبرة علامتك والمنصات اللي بتستخدمها.", "Answer a few questions about your business, products, audience, goals, brand voice, and platforms."],
    ["مراجعة هوية البراند", "Review your brand identity"], ["AI VORA يلخّص إجاباتك في Brand DNA. تراجع الملخص وتوافق عليه أو تطلب تعديله قبل ما يبقى المرجع الأساسي للمحتوى.", "AI VORA summarizes your answers into Brand DNA. Review, approve, or request edits before it becomes the content reference."],
    ["طلب أفكار المحتوى", "Request content ideas"], ["تحدد المنصة والصيغ وعدد الأفكار والمدة والمناسبات أو تكتب طلبك بطريقتك، ويُطلب منك توضيح التفاصيل المهمة الناقصة فقط.", "Choose the platform, formats, number of ideas, duration, and occasion — or describe what you need in your own words."],
    ["مراجعة الأفكار", "Review the ideas"], ["تراجع كل فكرة على حدة: توافق عليها أو ترفضها أو تطلب تعديلها. الأفكار المعتمدة هي اللي تنتقل لمرحلة كتابة السكريبت.", "Review each idea individually: approve it, reject it, or request changes. Only approved ideas move to scripting."],
    ["استوديو السكريبتات", "Script studio"], ["تستلم سكريبتات للأفكار المعتمدة، وتراجع الـHook والمحتوى والـCTA وملاحظات التصوير والمدة وفكرة الغلاف، وتقدر تنسخ النص أو تطلب تعديله.", "Receive scripts for approved ideas and review the hook, body, CTA, filming notes, duration, and cover concept. Copy the text or request edits."],
    ["اربط إنستجرام — اختياري", "Connect Instagram — optional"], ["لو عندك حساب Instagram احترافي، تقدر تربطه بموافقتك لتحليل محتواك وبيانات الأداء المتاحة وبناء Content DNA يساعد في تحسين الاقتراحات.", "If you have a professional Instagram account, you can optionally connect it with your permission to analyze available content and performance data."],
    ["مصمم لأصحاب البراندات والمشروعات اللي محتاجين يسوّقوا باستمرار.", "Built for brands and businesses that need consistent marketing."], ["الجمهور الأساسي هو العلامات التجارية الناشئة والشركات الصغيرة والمتوسطة في مصر، خصوصًا الأنشطة اللي عندها منتج أو خدمة وعايزة حضورًا منتظمًا على السوشيال ميديا.", "Our primary audience is startups and small-to-medium businesses in Egypt that have a product or service and want a consistent social media presence."],
    ["أصحاب المشروعات الصغيرة", "Small business owners"], ["بتدير مشروعك بنفسك ومش عندك فريق تسويق متكامل؟ AI VORA يساعدك تبدأ من فكرة واضحة وتحوّلها لمحتوى قابل للتنفيذ.", "Running your business without a full marketing team? AI VORA helps turn clear ideas into content you can put into action."],
    ["العلامات التجارية الناشئة", "Emerging brands"], ["لسه بتبني حضور البراند؟ كوّن هوية محتوى واضحة وخلي الأفكار والسكريبتات مرتبطة بصوت علامتك.", "Building your brand presence? Create a clear content identity and keep ideas and scripts aligned with your voice."],
    ["فرق التسويق الصغيرة", "Small marketing teams"], ["عندك فريق محدود واحتياج مستمر للأفكار والكتابة؟ اجمع مراحل التخطيط والسكريبتات وجدول النشر في مسار واحد.", "Need a steady flow of ideas and copy with a small team? Bring planning, scripts, and scheduling into one workflow."],
    ["صنّاع المحتوى المستقلون", "Independent content creators"], ["بتدير محتوى براند أو نشاط تجاري؟ استخدم سياق العلامة لصناعة أفكار وسكريبتات أكثر اتساقًا.", "Creating content for a brand or business? Use brand context to make ideas and scripts more consistent."],
    ["ارجع للوحة المتابعة لمراجعة العناصر المعلقة والخطط القادمة. ومع تحديث بيانات البراند أو إضافة ملاحظاتك، تقدر تطوّر المحتوى في الدورات التالية.", "Return to the dashboard to review pending items and upcoming plans. Update your brand details or feedback to improve future content cycles."],
    ["بعد اعتماد السكريبتات، AI VORA يقترح جدولًا بمواعيد النشر والمنصات وأسباب التوقيت والهاشتاجات، وتراجع الخطة قبل التنفيذ.", "After scripts are approved, AI VORA suggests a calendar with publishing times, platforms, timing rationale, and hashtags for your review."]
  ]);
  function setLanguage(language) {
    const lang = language === 'en' ? 'en' : 'ar';
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.dir = html.dir;
    const phoneCountry = document.querySelector('#leadForm [name="countryCode"]');
    if (phoneCountry) phoneCountry.dir = html.dir;

    document.querySelectorAll('[data-ar][data-en]').forEach(el => {
      el.innerHTML = lang === 'ar' ? el.dataset.ar : el.dataset.en;
    });
    document.querySelectorAll('[data-ar-placeholder][data-en-placeholder]').forEach(el => {
      el.placeholder = lang === 'ar' ? el.dataset.arPlaceholder : el.dataset.enPlaceholder;
      el.setAttribute('aria-label', el.placeholder);
    });

    // Translate every remaining text node across the whole page, not only elements
    // that already carry data-ar/data-en attributes.
    const extraText = new Map([
      ['من المشكلة للحل','From problem to solution'],
      ['إمكانيات تساعدك في كل مرحلة','Tools to support every stage'],
      ['رحلة العميل داخل AI VORA','The customer journey inside AI VORA'],
      ['خطة النشر','Publishing plan'],
      ['تابع وطوّر','Track and improve'],
      ['النهاية:','The outcome:'],
      ['سكريبتات متوافقة مع هوية علامتك + خطة نشر مقترحة جاهزة للمراجعة والتنفيذ.','Scripts aligned with your brand identity + a proposed publishing plan ready for review and execution.'],
      ['النشر الفعلي على حساباتك بيتم بواسطتك، مش تلقائيًا من AI VORA.','You publish to your own accounts. AI VORA does not publish automatically.'],
      ['مين يستفيد من AI VORA؟','Who can benefit from AI VORA?'],
      ['العميل الأنسب:','Best-fit customer:'],
      ['نشاط تجاري أو علامة تجارية صغيرة/متوسطة، من 1 إلى 50 موظفًا، لديها منتج أو خدمة واضحة وتحتاج إلى تنظيم التسويق بالمحتوى.','A small or medium business or brand with 1–50 employees, a clear product or service, and a need for organized content marketing.'],
      ['النموذج الحالي يعمل بمساحة عمل واحدة لكل حساب، وليس بإدارة أدوار وفرق متعددة.','The current version provides one workspace per account and does not include multi-role or team management.'],
      ['فكرتك الجاية تبدأ من هنا','Your next content idea starts here'],
      ['بطل حيرة. وابدأ تكتب.','Stop staring. Start scripting.'],
      ['إجابات على أسئلة مهمة.','Answers to important questions.'],
      ['هل AI VORA بينشر المحتوى تلقائيًا؟','Does AI VORA publish content automatically?'],
      ['لأ. AI VORA بيجهز خطة نشر مقترحة، لكن أنت اللي بتراجع وبتنشر المحتوى بنفسك.','No. AI VORA prepares a proposed publishing plan, but you review and publish the content yourself.'],
      ['هل لازم أربط حساب إنستجرام؟','Do I need to connect Instagram?'],
      ['لأ، الربط اختياري. لو ربطت حسابًا احترافيًا، يقدر AI VORA يستفيد من البيانات المتاحة لمحتواك لتحسين الاقتراحات.','No, connecting is optional. If you connect a professional account, AI VORA can use available content data to improve its suggestions.'],
      ['هل أقدر أراجع الأفكار والسكريبتات قبل اعتمادها؟','Can I review ideas and scripts before approving them?'],
      ['أيوه. تقدر توافق أو ترفض أو تطلب تعديل في المراحل الأساسية من رحلة المحتوى.','Yes. You can approve, reject, or request changes at the key stages of the content journey.'],
      ['هل AI VORA بيصمم بوستات أو بيدير إعلانات؟','Does AI VORA design posts or manage ads?'],
      ['تركيز AI VORA على استراتيجية المحتوى والأفكار والسكريبتات والتخطيط. التصميم الجرافيكي والإعلانات المدفوعة مش خدمات أساسية للمنتج.','AI VORA focuses on content strategy, ideas, scripts, and planning. Graphic design and paid advertising are not core services.'],
      ['جميع الحقوق محفوظة.','All rights reserved.'],
      ['المشكلة','The challenge'],
      ['↓ الحل مع AI VORA','↓ The AI VORA solution'],
      ['مصر (+20)','Egypt (+20)'],['السعودية (+966)','Saudi Arabia (+966)'],['الإمارات (+971)','United Arab Emirates (+971)'],
      ['الكويت (+965)','Kuwait (+965)'],['قطر (+974)','Qatar (+974)'],['البحرين (+973)','Bahrain (+973)'],
      ['عُمان (+968)','Oman (+968)'],['الأردن (+962)','Jordan (+962)'],['لبنان (+961)','Lebanon (+961)'],
      ['المغرب (+212)','Morocco (+212)'],['الجزائر (+213)','Algeria (+213)'],['تونس (+216)','Tunisia (+216)'],
      ['السودان (+249)','Sudan (+249)'],['الولايات المتحدة (+1)','United States (+1)'],
      ['المملكة المتحدة (+44)','United Kingdom (+44)'],['ألمانيا (+49)','Germany (+49)']
    ]);
    const translations = new Map([...extraTranslations, ...extraText]);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach(node => {
      const original = node.nodeValue.trim();
      if (!original) return;
      if (!node.__aivoraOriginal) node.__aivoraOriginal = node.nodeValue;
      const translated = translations.get(original);
      if (lang === 'en' && translated) node.nodeValue = node.nodeValue.replace(original, translated);
      else if (lang === 'ar') node.nodeValue = node.__aivoraOriginal;
    });

    document.querySelectorAll('select[name="countryCode"] option').forEach(option => {
      if (!option.dataset.arLabel) option.dataset.arLabel = option.textContent;
      if (lang === 'en') option.textContent = option.dataset.arLabel.replace('مصر','Egypt').replace('السعودية','Saudi Arabia').replace('الإمارات','United Arab Emirates').replace('الكويت','Kuwait').replace('قطر','Qatar').replace('البحرين','Bahrain').replace('عُمان','Oman').replace('الأردن','Jordan').replace('لبنان','Lebanon').replace('المغرب','Morocco').replace('الجزائر','Algeria').replace('تونس','Tunisia').replace('السودان','Sudan').replace('الولايات المتحدة','United States').replace('المملكة المتحدة','United Kingdom').replace('ألمانيا','Germany');
      else option.textContent = option.dataset.arLabel;
    });
    document.querySelectorAll('[aria-label]').forEach(el => {
      if (!el.dataset.arAria) el.dataset.arAria = el.getAttribute('aria-label');
      if (lang === 'en') {
        const ariaMap = {'الصفحة الرئيسية لـ AI VORA':'AI VORA home','فتح القائمة':'Open menu','اسمك':'Your name','بريدك الإلكتروني':'Your email address','كود الدولة':'Country code','رقم الموبايل':'Phone number'};
        if (ariaMap[el.dataset.arAria]) el.setAttribute('aria-label', ariaMap[el.dataset.arAria]);
      } else el.setAttribute('aria-label', el.dataset.arAria);
    });

    langButton.textContent = lang === 'ar' ? 'English' : 'العربية';
    langButton.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    document.title = lang === 'ar' ? 'AI VORA — بطل حيرة المحتوى وابدأ تكتب بذكاء' : 'AI VORA — Stop staring. Start scripting.';
    message.textContent = '';
    try { localStorage.setItem('aivora-language', lang); } catch (_) {}
  }
  let initialLang = 'ar';
  try { initialLang = localStorage.getItem('aivora-language') || 'ar'; } catch (_) {}
  setLanguage(initialLang);
  langButton.addEventListener('click', () => setLanguage(html.lang === 'ar' ? 'en' : 'ar'));

  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    mobileMenu.hidden = expanded;
    menuButton.textContent = expanded ? '☰' : '×';
  });
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mobileMenu.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const phoneNumber = form.elements.phone.value.trim();
    const countryCode = form.elements.countryCode.value;
    const phone = countryCode + phoneNumber.replace(/^0+/, '');
    if (!name || !email || !phone) return;
    if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(SCRIPT_URL)) {
      message.textContent = html.lang === 'ar'
        ? 'النموذج جاهز، ويتبقى ربط رابط Google Sheets بعد إعداد الشيت.'
        : 'The form is ready. Add your deployed Google Sheets connection URL to activate submissions.';
      return;
    }
    submitButton.disabled = true;
    submitButton.textContent = html.lang === 'ar' ? 'جاري الإرسال...' : 'Sending...';
    const payload = new URLSearchParams({name, email, phone});
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: payload,
        redirect: 'follow'
      });
      message.textContent = html.lang === 'ar'
        ? 'تم إرسال طلبك. لو لم تظهر البيانات في الشيت خلال دقيقة، تواصل معنا.'
        : 'Your request was sent. If it does not appear in the sheet within a minute, please contact us.';
      form.reset();
    } catch (error) {
      message.textContent = html.lang === 'ar'
        ? 'حصلت مشكلة أثناء الإرسال. حاول مرة تانية بعد قليل.'
        : 'Something went wrong. Please try again in a moment.';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = html.lang === 'ar' ? 'اطلب الوصول' : 'Request access';
    }
  });
})();
