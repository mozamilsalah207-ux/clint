const root = document.getElementById("root");

const createElement = (tag, props = {}, ...children) => {
    const el = document.createElement(tag);
    Object.entries(props).forEach(([key, value]) => {
        if (key === "className") {
            el.className = value;
        } else if (key === "html") {
            el.innerHTML = value;
        } else if (key.startsWith("on") && typeof value === "function") {
            const eventName = key.slice(2).toLowerCase();
            el.addEventListener(eventName, value);
        } else {
            el.setAttribute(key, value);
        }
    });
    children.flat().forEach((child) => {
        if (child instanceof Node) {
            el.appendChild(child);
        } else {
            el.appendChild(document.createTextNode(child));
        }
    });
    return el;
};

const Header = () => {
    const button = createElement(
        "button",
        { className: "btn-primary", onClick: () => document.getElementById("appointment").scrollIntoView({ behavior: "smooth" }) },
        "احجز موعد الآن"
    );

    const heroCard = createElement(
        "div",
        { className: "hero-image-card" },
        createElement("img", {
            className: "hero-image",
        }),
        createElement("div", { className: "hero-badge" }, "أفضل رعاية طبية في المدينة")
    );

    const heroStats = createElement(
        "div",
        { className: "hero-stats" },
        createElement("div", { className: "hero-stat" }, createElement("strong", {}, "20+"), createElement("span", {}, "سنة خبرة")),
        createElement("div", { className: "hero-stat" }, createElement("strong", {}, "10k+"), createElement("span", {}, "مريض راضي")),
        createElement("div", { className: "hero-stat" }, createElement("strong", {}, "98%"), createElement("span", {}, "تقييم 5 نجوم"))
    );

    return createElement(
        "section",
        { className: "header" },
        createElement(
            "div",
            { className: "header-info" },
            createElement("h1", {}, "عيادة الدكتور"),
            createElement("p", {}, "استشارات طبية متكاملة، فريق متخصص، وخدمة سريعة في بيئة محترفة ومريحة."),
            heroStats,
            button
        ),
        createElement("div", { className: "header-visual" }, heroCard)
    );
};

const servicesData = [
    { title: "استشارات طبية عامة", description: "متابعة دقيقة للحالات الصحية وتقديم خطة علاجية واضحة وسريعة." },
    { title: "تحاليل مخبرية", description: "أحدث الأجهزة لتحاليل سريعة ودقيقة مع متابعة النتائج مباشرة." },
    { title: "رعاية خاصة", description: "برامج علاجية فردية للأطفال، البالغين وكبار السن." },
    { title: "طب الأسرة", description: "خدمات طبية كاملة للعائلة من فحص أولي إلى متابعة مستمرة." },
];

const Services = () => {
    const cards = servicesData.map((service) =>
        createElement(
            "article",
            { className: "service-card" },
            createElement("h3", {}, service.title),
            createElement("p", {}, service.description)
        )
    );

    return createElement(
        "section",
        {},
        createElement(
            "div",
            { className: "section-title" },
            createElement("h2", {}, "خدماتنا"),
            createElement("span", {}, "رعاية شاملة")
        ),
        createElement("div", { className: "cards" }, cards)
    );
};

const doctorsData = [
    { name: "د. سارة العلي", specialty: "طبيبة عامة", image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=900&q=80" },
   
    { name: "د. ريم الشامي", specialty: "طبيبة أطفال", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80" },
    { name: "د. يوسف الشخمي", specialty: "استشاري جراحة", image: "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?auto=format&fit=crop&w=900&q=80" },
];

const Doctors = () => {
    const cards = doctorsData.map((doctor) =>
        createElement(
            "article",
            { className: "doctor-card" },
            createElement("img", { src: doctor.image, alt: doctor.name }),
            createElement(
                "div",
                { className: "doctor-details" },
                createElement("h3", {}, doctor.name),
                createElement("p", {}, doctor.specialty),
                createElement("p", {}, "خبرة في علاج الحالات المعقدة وتوفير رعاية شخصية لكل مريض.")
            )
        )
    );

    return createElement(
        "section",
        {},
        createElement(
            "div",
            { className: "section-title" },
            createElement("h2", {}, "فريق الأطباء"),
            createElement("span", {}, "خبرة متخصصة")
        ),
        createElement("div", { className: "doctor-grid" }, cards)
    );
};

const testimonialsData = [
    { name: "ليلى محمد", comment: "خدمة رائعة وطاقم متعاون. شعرت بالراحة والاطمئنان من أول لحظة.", role: "مريضة" },
    { name: "عمر خالد", comment: "حجز سريع واستجابة فورية. العيادة منظمة ونظيفة جداً.", role: "مريض" },
];

const Testimonials = () => {
    const cards = testimonialsData.map((item) =>
        createElement(
            "article",
            { className: "testimonial-card" },
            createElement("h3", {}, item.name),
            createElement("p", {}, item.comment),
            createElement("small", {}, item.role)
        )
    );

    return createElement(
        "section",
        {},
        createElement(
            "div",
            { className: "section-title" },
            createElement("h2", {}, "آراء المرضى"),
            createElement("span", {}, "ثقة كاملة")
        ),
        createElement("div", { className: "testimonial-grid" }, cards)
    );
};

const ContactSection = () => {
    const form = createElement(
        "form",
        { className: "contact-form", id: "appointment", onSubmit: handleSubmit },
        createElement("label", { for: "name" }, "الاسم"),
        createElement("input", { type: "text", id: "name", name: "name", placeholder: "اكتب اسمك", required: true }),
        createElement("label", { for: "phone" }, "رقم الهاتف"),
        createElement("input", { type: "tel", id: "phone", name: "phone", placeholder: "05xxxxxxxx", required: true }),
        createElement("label", { for: "service" }, "الخدمة المطلوبة"),
        createElement(
            "select",
            { id: "service", name: "service", required: true },
            createElement("option", { value: "" }, "اختر خدمة"),
            createElement("option", { value: "general" }, "استشارة عامة"),
            createElement("option", { value: "cardio" }, "عيادة قلب"),
            createElement("option", { value: "pediatrics" }, "عيادة أطفال"),
            createElement("option", { value: "laboratory" }, "تحاليل مخبرية")
        ),
        createElement("label", { for: "message" }, "تفاصيل إضافية"),
        createElement("textarea", { id: "message", name: "message", placeholder: "اكتب هنا أي معلومات إضافية" }),
        createElement("button", { type: "submit" }, "إرسال الطلب")
    );

    const infoBoxes = [
        { title: "العنوان", text: "الرياض، حي العليا" },
        { title: "ساعات العمل", text: "السبت - الخميس: 9 صباحاً - 9 مساءً" },
        { title: "التواصل", text: "050 123 4567" },
    ];

    const infoElements = infoBoxes.map((item) =>
        createElement(
            "div",
            {},
            createElement("h3", {}, item.title),
            createElement("p", {}, item.text)
        )
    );

    return createElement(
        "section",
        {},
        createElement(
            "div",
            { className: "section-title" },
            createElement("h2", {}, "حجز موعد"),
            createElement("span", {}, "اتصل بنا")
        ),
        createElement(
            "div",
            { className: "contact-grid" },
            createElement("div", { className: "contact-info" }, infoElements),
            form
        )
    );
};

function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const values = {
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        service: form.service.value,
        message: form.message.value.trim(),
    };

    if (!values.name || !values.phone || !values.service) {
        alert("يرجى ملء الحقول المطلوبة.");
        return;
    }

    alert(`تم إرسال طلب الموعد بنجاح!\nالاسم: ${values.name}\nالخدمة: ${form.service.options[form.service.selectedIndex].text}`);
    form.reset();
}

const Footer = () =>
    createElement(
        "footer",
        { className: "footer" },
        createElement("p", {}, "حقوق الطبع والنشر © 2026 عيادة الدكتور. جميع الحقوق محفوظة.")
    );

const App = () =>
    createElement(
        "main",
        {},
        Header(),
        Services(),
        Doctors(),
        Testimonials(),
        ContactSection(),
        Footer()
    );

root.appendChild(App());
