/* PHY261 Biophysics — Experimental Part (Dentistry) */
window.APP_DATA = {
  "experiments": [
    {
      "id": "exp1",
      "num": 1,
      "ar": "الانتشار",
      "en": "Diffusion",
      "goal": "دراسة تأثير تلات حاجات على معدل الانتشار: فرق التركيز [[ΔC|فرق تركيز المادة بين الناحيتين]]، وكتلة الجزيئات [[mass|كتلة الجزيء]]، ودرجة الحرارة [[temperature|درجة حرارة الوسط]]. (Diffusion Simulator)",
      "idea": "ناحية فيها جزيئات كتير وناحية فيها قليل، بينهم حاجز. نشيل الحاجز فالجزيئات تتحرك حركة عشوائية [[Brownian motion|الحركة العشوائية للجزيئات في السائل أو الغاز]] وتنقل من الناحية الأعلى تركيز للناحية الأقل، لحد ما توصل [[dynamic equilibrium|اتزان ديناميكي: الحركة مستمرة لكن عدد الجزيئات اللي بتعدي في الاتجاهين متساوي]].",
      "law": "معدل الانتشار [[diffusion rate|عدد الجزيئات اللي بتعدي وحدة المساحة في وحدة الزمن]] بيتناسب طرديًا مع [[ΔC|فرق التركيز]] ودرجة الحرارة [[T|الحرارة المطلقة]]، وعكسيًا مع كتلة الجزيء. كل ما ΔC زاد، وكل ما الكتلة صغرت، وكل ما الحرارة زادت، الانتشار يبقى أسرع.",
      "measure": "بنقيس عدد الجزيئات في كل ناحية مع الوقت (أو الزمن اللي بياخده النظام للوصول للاتزان) في كل تجربة من التلاتة.",
      "result": "ΔC أكبر ← انتشار أسرع (80/20 أسرع من 50/40). كتلة أصغر ← انتشار أسرع. حرارة أعلى ← انتشار أسرع. بعد الاتزان: [[net flux|صافي عدد الجزيئات العابرة في اتجاه واحد]] = صفر، لكن الحركة العشوائية مستمرة.",
      "note": "في الجسم: الشعيرات الدموية بتشيل الأكسجين المنتشر باستمرار، فالفرق ΔC بين الحويصلات والدم يفضل كبير والانتشار يفضل مستمر."
    },
    {
      "id": "exp2",
      "num": 2,
      "ar": "ترسيب كرات الدم الحمراء",
      "en": "Sedimentation of RBCs",
      "goal": "دراسة تأثير وسط الكرات (تركيز الملح) على سرعة ترسيبها [[ESR|Erythrocyte Sedimentation Rate: سرعة ترسيب كرات الدم الحمراء]].",
      "idea": "الأسموزية [[osmosis|انتشار الماء عبر غشاء شبه منفذ من الناحية الغنية بالماء للناحية الفقيرة بالماء]] هي أساس التجربة. بنجهز 3 محاليل NaCl بتركيز 0.6% و0.9% و1.5%، نضيف لكل واحد 0.1 مل كرات دم حمراء، نسحب الخليط في [[sedimentation pipette|أنبوبة ترسيب (Westergren)]]، وكل 20 دقيقة نسجل المسافة [[x|المسافة اللي قطعتها الكرات في الأنبوبة]].",
      "law": "قانون فانت هوف [[Van't Hoff|π = k·C·T]]: الضغط الأسموزي يتناسب طرديًا مع التركيز والحرارة المطلقة. وسرعة الترسيب [[v = Δx/Δt|المسافة على الزمن]]. الـ 0.9% هو [[isotonic|متساوي التوتر مع سيتوبلازم الخلية]]، و0.6% [[hypotonic|أقل تركيزًا من السيتوبلازم]]، و1.5% [[hypertonic|أعلى تركيزًا من السيتوبلازم]].",
      "measure": "الزمن (كل 20 دقيقة) والمسافة x بالسنتيمتر لكل محلول، ونرسم العلاقة بين الزمن والمسافة، والميل = السرعة.",
      "result": "الترتيب: hypotonic (0.6%) أسرع > isotonic (0.9%) > hypertonic (1.5%). في نتائج المعمل: 12 سم / 8 سم / 4 سم بعد 40 دقيقة.",
      "note": "0.6% ← [[endosmosis|دخول ماء للخلية]] ← الكرة تتورم ← [[rouleaux|تكوّن أعمدة من الكرات المتراصة]] أكبر ← ترسيب أسرع. 1.5% ← [[exosmosis|خروج ماء من الخلية]] ← [[crenation|انكماش الكرة وتجعد سطحها]] ← ترسيب أبطأ. تركيز أقل من كده بكتير (0.1% أو ماء مقطر) ← [[hemolysis|انفجار الكرات وخروج الهيموجلوبين]] ← ESR يبقى غير موثوق."
    },
    {
      "id": "exp3",
      "num": 3,
      "ar": "اتزان دونان",
      "en": "Donnan Equilibrium",
      "goal": "دراسة تأثير البروتينات السالبة غير القابلة للانتشار [[Pr⁻|بروتينات سالبة الشحنة موجودة في ناحية واحدة بس ومش بتعدي الغشاء]] على توزيع الأيونات القابلة للانتشار [[diffusible ions|Na⁺ و Cl⁻ اللي بيعدوا الغشاء بحرية]]، والتحقق من نتائج اتزان دونان.",
      "idea": "بنجهز بيكر مقسوم بغشاء شبه منفذ [[semipermeable membrane|غشاء بيسمح للماء والأيونات الصغيرة بالمرور ويمنع البروتينات]]. نحط البروتين السالب في ناحية واحدة (protein side) وأيونات Na⁺ وCl⁻ في الناحيتين، ونسيب الانتشار يحصل ونشوف النتيجة النهائية.",
      "law": "قاعدة الضرب [[Donnan product rule|[Na⁺]in × [Cl⁻]in = [Na⁺]out × [Cl⁻]out]]. كل ناحية لازم تفضل متعادلة كهربيًا [[electroneutrality|مجموع الشحنات الموجبة = مجموع الشحنات السالبة في كل ناحية]]. وفي الناحية اللي فيها بروتين، مجموع الأيونات القابلة للانتشار أعلى [[ion sum|مجموع (Na⁺ + Cl⁻) في ناحية البروتين أكبر من الناحية التانية]].",
      "measure": "بنقيس تركيزات Na⁺ وCl⁻ في الناحيتين بعد الاتزان، ونتأكد من التعادل الكهربي وقاعدة الضرب والفرق في مجموع الأيونات.",
      "result": "الأرقام القياسية: جوه (protein side) 9 Pr⁻ + 12 Na⁺ + 3 Cl⁻ = 24 أيون؛ بره 6 Na⁺ + 6 Cl⁻ = 12 أيون. تحقق: 12 × 3 = 6 × 6. مجموع الأيونات 15 : 12. الضغط الأسموزي أعلى ناحية البروتين ← الماء يتحرك من ناحية البروتين الفقيرة للماء إلى ناحية البروتين الغنية ← انتفاخ الخلية.",
      "note": "الخلية الحية بتقاوم الانتفاخ بمضخة [[Na⁺/K⁺ ATPase|مضخة بتطلع 3 Na⁺ بره وتدخل 2 K⁺ جوه باستهلاك ATP]] ← بتقلل Na⁺ جوه ← double-Donnan steady state."
    },
    {
      "id": "exp4",
      "num": 4,
      "ar": "قانون هوك",
      "en": "Hooke's Law",
      "goal": "التحقق من قانون هوك، وتعيين معامل يونج [[Young's modulus|E = stress/strain في المنطقة المرنة]] لمادتين مختلفتين.",
      "idea": "سوستة معلقة، بنقيس طولها الأصلي [[l₀|الطول الأصلي للسوستة قبل تعليق أي أوزان]]، بعدين بنعلّق أوزان مختلفة m وبنقيس الطول الجديد l' فتحسب الاستطالة [[l = l' − l₀|الاستطالة = الطول بعد التعليق ناقص الطول الأصلي]].",
      "law": "[[Hooke's law|F = k·l]]: الاستطالة تتناسب طرديًا مع القوة في حدود المرونة. وبما إن F = mg يبقى [[mg = k·l|الوزن = ثابت السوستة × الاستطالة]] ومنها [[l = (g/k)·m|معادلة خط مستقيم ميلها g/k]]. الميل = g/k ← [[k = g/Slope|ثابت السوستة = عجلة الجاذبية ÷ الميل]]. و[[stress|الإجهاد]] و[[strain|الانفعال]] بيدوا معامل يونج E.",
      "measure": "m (جرام) و l (سنتيمتر) لكل مادة، ونرسم l على المحور y و m على المحور x، ونتأكد إنها خط مستقيم بيعدي نقطة الأصل، ونحسب الميل و k.",
      "result": "Material 1: 3.924 سم عند 100 جم ← الميل 0.03924 سم/جم ← k = 981 ÷ 0.03924 ≈ 25000 جم/ث² = 25 N/m. Material 2: 0.981 سم عند 100 جم ← الميل 0.00981 ← k = 100 N/m. يعني المادة 2 أثبت 4 مرات (k₂ = 4k₁).",
      "note": "لو طُلب امتداد لكتلة تانية: طردي، l₂ = l₁ × (m₂/m₁). ولو الرقم بالجرام: k = mg/l بوحدات SI (حوّل l من سم لمتر)."
    },
    {
      "id": "exp5",
      "num": 5,
      "ar": "قانون ستوكس",
      "en": "Stokes' Law",
      "goal": "تعيين معامل لزوجة [[η|اللزوجة: مقاومة السائل الداخلية للسريان، ووحدتها Poise]] سائل لزج (جليسرين).",
      "idea": "كرة صغيرة من الصلب بتسقط في أنبوبة طويلة فيها جليسرين. عليها 3 قوى: الوزن [[W|الوزن لتحت]] لتحت، و[[buoyant force|قوة دفع لأعلى]] [[F_b|قوة أرخميدس]] لأعلى، و[[viscous drag|قوة لزوجة (احتكاك) لأعلى]] [[F_η|قوة ستوكس اللزجة]] لأعلى. لما الكرة توصل [[terminal velocity|سرعة ثابتة (سرعة نهائية)]] يبقى W = F_b + F_η.",
      "law": "[[Stokes' law|F_η = 6πηrv]] وعند الاتزان: [[v = 2g(ρs − ρl)r²/(9η)|سرعة نهائية تتناسب مع مربع نصف القطر]]. يعني الرسم بين v و r² خط مستقيم ميله [[Slope = 2g(ρs − ρl)/(9η)|ميل الخط = 2g(ρs−ρl) / 9η]] ومنه [[η = 2g(ρs − ρl)/(9 × Slope)|اللزوجة من الميل]]. ρs = 7.6 جم/سم³ (الصلب)، ρl = 1.26 جم/سم³ (الجليسرين)، g = 980 سم/ث².",
      "measure": "بنقيس قطر الكرة D بـ[[micrometer|ميكرومتر]] ← r = D/2 ← r²، والزمن t اللي بتاخده بين علامتين A و B ← [[v = AB/t|السرعة = المسافة بين العلامتين ÷ الزمن]]، ونرسم v ضد r².",
      "result": "مثال 1: D = 0.40 سم ← r = 0.20 سم ← r² = 0.04 سم²، و v = 40 ÷ 5 = 8 سم/ث. مثال 2: الميل 150 سم⁻¹·ث⁻¹ ← η = (2 × 980 × 6.34) ÷ (9 × 150) = 9.20 Poise.",
      "note": "بنبدأ نعد الوقت من علامة A تحت سطح السائل مش من السطح، عشان الكرة تكون وصلت السرعة النهائية (الاتزان) وسابت التسارع."
    }
  ],
  "rules": [
    {
      "k": "primary driving force / passive diffusion",
      "a": "ΔC — فرق التركيز بين الناحيتين (مش ATP)",
      "t": "سؤال بيسأل عن المحرك الأساسي للانتشار السلبي ← الإجابة دايمًا <span class=\"en\">ΔC</span> (فرق التركيز). أي اختيار فيه <span class=\"en\">ATP</span> أو <span class=\"en\">active transport</span> في سؤال انتشار سلبي = غلط.",
      "q": [
        1
      ]
    },
    {
      "k": "concentration difference (ΔC)",
      "a": "ΔC أكبر ← معدل انتشار أعلى (طردي)",
      "t": "<span class=\"en\">ΔC</span> زاد ← معدل الانتشار زاد (علاقة طردية). لو السؤال بيقارن بين ناحيتين، احسب <span class=\"en\">ΔC</span> = الفرق بين الناحيتين واللي فرقه أكبر هو الأسرع.",
      "q": [
        2,
        5,
        6
      ]
    },
    {
      "k": "molecular mass",
      "a": "كتلة أصغر ← انتشار أسرع",
      "t": "كتلة الجزيء أصغر ← انتشار أسرع. ولو السؤال «أعلى معدل انتشار» ← <span class=\"en\">ΔC</span> عالي + كتلة صغيرة + حرارة عالية (التلاتة مع بعض).",
      "q": [
        3,
        6,
        8
      ]
    },
    {
      "k": "temperature",
      "a": "حرارة أعلى ← انتشار أسرع",
      "t": "الحرارة زادت ← انتشار أسرع (طاقة حركية أعلى). مفيش اختيار بيقول إن الحرارة بتوقف الحركة.",
      "q": [
        4,
        6,
        8
      ]
    },
    {
      "k": "dynamic equilibrium / net flux",
      "a": "net flux = صفر والحركة مستمرة",
      "t": "«اتزان ديناميكي» ← الحركة مستمرة لكن <span class=\"en\">net flux = 0</span>. الاختيار اللي بيقول «الحركة وقفت» غلط.",
      "q": [
        7
      ]
    },
    {
      "k": "blood flow / perfusion",
      "a": "السريان بيشيل المادة فيفضل ΔC كبير",
      "t": "سؤال عن عضو أو نسيج (رئة، شعيرات، جلد) ← الدوران أو السريان بيشيل المادة المنتشرة فبيحافظ على <span class=\"en\">ΔC</span> كبير.",
      "q": [
        9
      ]
    },
    {
      "k": "osmosis",
      "a": "الماء من الأقل تركيزًا (hypotonic) للأعلى (hypertonic)",
      "t": "الأسموزية: الماء بيتحرك من الناحية الغنية بالماء (ملح قليل) للناحية الفقيرة بالماء (ملح كثير) = من <span class=\"en\">hypotonic</span> لـ <span class=\"en\">hypertonic</span>. ولو السؤال عن الضغط: من الضغط الأسموزي الأقل للأعلى.",
      "q": [
        10,
        21
      ]
    },
    {
      "k": "isotonic / 0.9% NaCl",
      "a": "0.9% NaCl = متساوي التوتر",
      "t": "<span class=\"en\">isotonic</span> = <span class=\"en\">0.9% NaCl</span> (والضغط الأسموزي للدم ≈ 7 atm). <span class=\"en\">hypotonic</span> = 0.6%، <span class=\"en\">hypertonic</span> = 1.5% أو 3%.",
      "q": [
        11,
        14
      ]
    },
    {
      "k": "Van't Hoff",
      "a": "π = k·C·T — التركيز والحرارة مع بعض",
      "t": "قانون فانت هوف <span class=\"en\">π = k·C·T</span> ← الضغط الأسموزي بيتناسب مع التركيز والحرارة المطلقة (الاتنين مع بعض، مش واحد بس).",
      "q": [
        12
      ]
    },
    {
      "k": "hypertonic",
      "a": "خروج ماء (exosmosis) ← crenation",
      "t": "<span class=\"en\">hypertonic</span> ← خروج ماء <span class=\"en\">exosmosis</span> ← الكرة تنكمش وتصبح <span class=\"en\">crenated</span>. <span class=\"en\">hypotonic</span> ← دخول ماء <span class=\"en\">endosmosis</span> ← تورم، ولو شديد جدًا ← <span class=\"en\">hemolysis</span>.",
      "q": [
        13,
        17
      ]
    },
    {
      "k": "ESR / sedimentation",
      "a": "hypotonic > isotonic > hypertonic",
      "t": "سرعة الترسيب <span class=\"en\">ESR</span>: <span class=\"en\">hypotonic</span> أسرع &gt; <span class=\"en\">isotonic</span> &gt; <span class=\"en\">hypertonic</span>. أي سؤال ترتيب ← ابدأ بالـ <span class=\"en\">hypotonic</span>.",
      "q": [
        14,
        16
      ]
    },
    {
      "k": "hemolysis / distilled water",
      "a": "القياس غير موثوق",
      "t": "لو محلول شديد التخفيف (0.1% أو ماء مقطر) ← <span class=\"en\">hemolysis</span> ← القياس غير موثوق. الاختيار اللي بيقول «القياس زي الـ 0.9%» غلط.",
      "q": [
        17
      ]
    },
    {
      "k": "v = Δx/Δt",
      "a": "حوّل الدقايق لثواني (× 60)",
      "t": "سؤال حساب سرعة من جدول: <span class=\"en\">v = Δx/Δt</span>، وخد بالك تحوّل الدقايق لثواني (× 60). والمسافة الأكبر = المحلول الـ <span class=\"en\">hypotonic</span>.",
      "q": [
        16
      ]
    },
    {
      "k": "marine cells / sea water",
      "a": "Na⁺/K⁺ ATPase بتطلع Na⁺ بره",
      "t": "خلايا الكائنات البحرية (أو أي خلية في وسط مالح) ← الحل دايمًا <span class=\"en\">Na⁺/K⁺ ATPase</span> بتطلع <span class=\"en\">Na⁺</span> بره. الاختيارات اللي بتقول جدار خلوي قوي أو درجة حرارة = لخلايا النبات والبكتيريا أو غلط.",
      "q": [
        15,
        26
      ]
    },
    {
      "k": "non-diffusible ions (Pr⁻)",
      "a": "بروتين سالب في ناحية واحدة",
      "t": "سبب اتزان دونان ← وجود أيونات غير قابلة للانتشار (بروتينات سالبة <span class=\"en\">Pr⁻</span>) في ناحية واحدة بس. اللي مش بينفذ هو <span class=\"en\">Pr⁻</span>، أما <span class=\"en\">Na⁺</span> و<span class=\"en\">Cl⁻</span> والماء فبينفذوا.",
      "q": [
        18,
        19
      ]
    },
    {
      "k": "electroneutrality",
      "a": "كل ناحية net charge = صفر",
      "t": "كل ناحية عند الاتزان متعادلة كهربيًا (<span class=\"en\">net charge = 0</span>). أي اختيار بيقول ناحية موجبة وناحية سالبة = غلط.",
      "q": [
        20
      ]
    },
    {
      "k": "Donnan product rule",
      "a": "[Na⁺]×[Cl⁻] متساوية في الناحيتين",
      "t": "قاعدة ضرب دونان: <span class=\"en\">[Na⁺]in × [Cl⁻]in = [Na⁺]out × [Cl⁻]out</span>. الاختيارات اللي فيها جمع أو قسمة = غلط.",
      "q": [
        23,
        27
      ]
    },
    {
      "k": "concentration gradient = electrostatic gradient",
      "a": "net flux للـ Na⁺ = صفر",
      "t": "عند الاتزان: تدرج تركيز <span class=\"en\">Na⁺</span> = الجهد الكهربي، نفس المقدار ومتعاكسين في الاتجاه ← <span class=\"en\">net flux = 0</span>.",
      "q": [
        25
      ]
    },
    {
      "k": "total diffusible ions",
      "a": "أعلى ناحية البروتين (15 : 12)",
      "t": "مجموع الأيونات القابلة للانتشار أعلى ناحية البروتين ← الضغط الأسموزي أعلى ← الماء يدخل ناحية البروتين ← انتفاخ. ولو السؤال عن الأرقام: اجمع <span class=\"en\">Na⁺ + Cl⁻</span> في كل ناحية وقارن.",
      "q": [
        21,
        24
      ]
    },
    {
      "k": "Hooke's law (F = k·l)",
      "a": "الاستطالة طردية مع القوة",
      "t": "<span class=\"en\">Hooke</span>: <span class=\"en\">F = k·l</span> ← الاستطالة طردية مع القوة. حساب الاستطالة <span class=\"en\">l = l' − l₀</span>. الرسم بين <span class=\"en\">l</span> و<span class=\"en\">m</span> لازم يكون خط مستقيم بيعدي نقطة الأصل.",
      "q": [
        28,
        29,
        30
      ]
    },
    {
      "k": "slope of l vs m",
      "a": "k = g / الميل",
      "t": "من الرسم: الميل = <span class=\"en\">g/k</span> ← <span class=\"en\">k = g/Slope</span>. من الجدول: الميل = <span class=\"en\">Δl/Δm</span> = (l₂ − l₁)/(m₂ − m₁).",
      "q": [
        31,
        32
      ]
    },
    {
      "k": "stiffer / spring constant",
      "a": "امتداد أقل = مادة أثبت",
      "t": "نفس الوزن وامتداد أقل ← السوستة/المادة أثبت. ربع الامتداد = 4 أضعاف الصلابة (<span class=\"en\">k₂ = 4k₁</span>).",
      "q": [
        33
      ]
    },
    {
      "k": "l ∝ m",
      "a": "l₂ = l₁ × (m₂ / m₁)",
      "t": "امتداد لكتلة تانية: تناسب طردي <span class=\"en\">l₂ = l₁ × (m₂/m₁)</span>. ولو طُلب <span class=\"en\">k</span> من رقم واحد: <span class=\"en\">k = mg/l</span> مع تحويل سم ← متر.",
      "q": [
        34,
        35
      ]
    },
    {
      "k": "Young's modulus",
      "a": "E = stress / strain",
      "t": "معامل يونج <span class=\"en\">E</span> = <span class=\"en\">stress/strain</span> في المنطقة المرنة = مقياس الصلابة (ميل منحنى الإجهاد والانفعال).",
      "q": [
        36
      ]
    },
    {
      "k": "springs in series",
      "a": "k_eq = k/2 ← امتداد مضاعف",
      "t": "سوستتين متماثلتين على التوالي (<span class=\"en\">series</span>) ← <span class=\"en\">k_eq = k/2</span> ← الامتداد يتضاعف. (على التوازي العكس.)",
      "q": [
        37
      ]
    },
    {
      "k": "viscosity",
      "a": "مقاومة السائل الداخلية للسريان",
      "t": "اللزوجة = مقاومة السائل الداخلية للسريان تحت قوة مماسية. أي تعريف فيه قوة دفع أو انتشار أو مرونة = غلط.",
      "q": [
        38
      ]
    },
    {
      "k": "three forces on a falling sphere",
      "a": "W لتحت، F_b و F_η لفوق",
      "t": "الكرة الساقطة: 3 قوى بس — وزن لتحت، <span class=\"en\">buoyant</span> و<span class=\"en\">viscous</span> لفوق. أي قوة كهربية أو أسموزية في الاختيار = غلط.",
      "q": [
        39
      ]
    },
    {
      "k": "Stokes' law (6πηrv)",
      "a": "F_η = 6πηrv",
      "t": "<span class=\"en\">Stokes</span>: <span class=\"en\">F_η = 6πηrv</span>. والسرعة النهائية <span class=\"en\">v ∝ r²</span>، والرسم <span class=\"en\">v</span> ضد <span class=\"en\">r²</span> خط مستقيم ميله <span class=\"en\">2g(ρs − ρl)/9η</span>.",
      "q": [
        40,
        42,
        43
      ]
    },
    {
      "k": "diameter D / micrometer",
      "a": "الميكرومتر (micrometer)",
      "t": "قياس قطر الكرة الصغيرة ← <span class=\"en\">micrometer</span> (الميكرومتر). الأنبوبة الزجاجية = <span class=\"en\">sedimentation pipette</span>، والزمن = ساعة إيقاف.",
      "q": [
        41
      ]
    },
    {
      "k": "terminal velocity / mark A",
      "a": "بنستنى الاتزان (W = Fb + Fη)",
      "t": "بنشغل الساعة من علامة <span class=\"en\">A</span> تحت سطح السائل عشان الكرة تكون وصلت <span class=\"en\">terminal velocity</span> (اتزان القوى) مش عشان تبرد أو تتأكسد.",
      "q": [
        44
      ]
    },
    {
      "k": "r² = D²/4 / slope",
      "a": "η = 2g(ρs − ρl) / (9 × الميل)",
      "t": "حساب <span class=\"en\">r²</span>: نص القطر <span class=\"en\">r = D/2</span> ← <span class=\"en\">r² = D²/4</span>. والسرعة <span class=\"en\">v = AB/t</span>. واللزوجة <span class=\"en\">η = 2g(ρs − ρl)/(9 × Slope)</span>.",
      "q": [
        45,
        46
      ]
    }
  ],
  "questions": [
    {
      "n": 1,
      "e": "exp1",
      "q": "What is the primary physical driving force behind the passive diffusion of solute particles in a solution?",
      "o": [
        "Difference in particle concentration (ΔC) between two regions",
        "Active ATP hydrolysis by membrane carrier proteins",
        "Gravitational sedimentation of heavy molecules",
        "Electrostatic repulsion between neutral solvent molecules"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">الانتشار السلبي (passive diffusion) معناه إن الجزيئات بتتحرك من الناحية اللي تركيزها عالي للناحية اللي تركيزها قليل، من غير ما الخلية تصرف أي طاقة.</div><div class=\"explain-step\">اللي بيعمل الحركة دي هو فرق التركيز بين الناحيتين، وبنسميه <span class=\"en-in\">ΔC</span>، وهو اللي بيعمل ميل (gradient) الجزيئات بتمشي فيه.</div><div class=\"explain-step\">يعني المحرك الأساسي للانتشار = فرق التركيز <span class=\"en-in\">ΔC</span> وبس.</div><div class=\"explain-step\">الـ <span class=\"en-in\">ATP</span> والـ <span class=\"en-in\">carrier proteins</span> دول بتوع النقل النشط (active transport)، مش الانتشار السلبي.</div><div class=\"explain-step\">والجاذبية تأثيرها مهمل على جزيئات صغيرة مذابة، والجزيئات المتعادلة مفيش بينها تنافر كهربي أصلاً.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>أي سؤال بيسأل عن المحرك أو الـ driving force للانتشار السلبي ← الإجابة دايمًا فرق التركيز ΔC. وأي اختيار فيه ATP أو carrier proteins أو active transport في سؤال انتشار يبقى غلط، لأن ده نقل نشط مش انتشار.</div></div>"
    },
    {
      "n": 2,
      "e": "exp1",
      "q": "In the Diffusion Simulator experiment, how does increasing the concentration difference (ΔC) between the two compartments affect the diffusion rate?",
      "o": [
        "It decreases the diffusion rate proportionally",
        "It increases the diffusion rate",
        "It stops net particle movement completely",
        "It affects only particles with large molecular mass"
      ],
      "a": 1,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">من نتائج محاكاة الانتشار: كل ما فرق التركيز <span class=\"en-in\">ΔC</span> بين الناحيتين زاد، عدد الجزيئات اللي بتعدي الحاجز في وحدة الزمن زاد.</div><div class=\"explain-step\">العلاقة طردية ومباشرة: <span class=\"en-in\">ΔC</span> أكبر ← معدل انتشار أعلى.</div><div class=\"explain-step\">الاختيارات التانية بتقول العكس أو بتوقف الحركة أو بتربطها بالكتلة بس، وكل ده مش اللي بيحصل في التجربة.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>لو السؤال قال «ΔC زاد، بيحصل إيه؟» ← معدل الانتشار يزيد (علاقة طردية). ولو السؤال بيقارن بين ناحيتين، احسب ΔC للاتنين واللي فرقه أكبر هو الأسرع.</div></div>"
    },
    {
      "n": 3,
      "e": "exp1",
      "q": "When comparing two types of particles at the same temperature and concentration gradient, which particles diffuse faster?",
      "o": [
        "Particles with larger molecular mass",
        "Both diffuse at the exact same rate regardless of mass",
        "Particles with smaller molecular mass",
        "Diffusion rate depends solely on particle color"
      ],
      "a": 2,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">عند نفس درجة الحرارة ونفس فرق التركيز، الجزيئات الأخف بتتحرك أسرع من الأثقل.</div><div class=\"explain-step\">السبب: الطاقة الحرارية بتتوزع على الجزيئات، فالجزيء الصغير كتلته أقل وبياخد سرعة أكبر لنفس الطاقة، يعني بيقطع مسافة أطول في نفس الوقت.</div><div class=\"explain-step\">عشان كده الكتلة الجزيئية في علاقة عكسية مع معدل الانتشار.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>كتلة الجزيء أصغر ← انتشار أسرع، وكتلة أكبر ← انتشار أبطأ. الفرق في الحجم أو الكتلة هو اللي بيحدد، مش اللون ولا الشحنة لو الجزيء متعادل.</div></div>"
    },
    {
      "n": 4,
      "e": "exp1",
      "q": "How does raising the container temperature affect the diffusion rate of particles in the simulator?",
      "o": [
        "The diffusion rate decreases",
        "The diffusion rate increases",
        "The diffusion rate remains unchanged",
        "Particles freeze and cease Brownian motion"
      ],
      "a": 1,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">الحرارة معناها طاقة حركية للجزيئات. لما الحرارة تزيد، الحركة العشوائية (Brownian motion) تبقى أسرع.</div><div class=\"explain-step\">حركة أسرع ← تصادمات وانتقال بين الناحيتين أسرع ← معدل الانتشار يزيد.</div><div class=\"explain-step\">مفيش حالة في التجربة الجزيئات بتتجمد فيها أو الحركة بتقف لما الحرارة تزيد.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>حرارة أعلى ← انتشار أسرع دايمًا (طاقة حركية أعلى). أي اختيار بيقول الحرارة بتقلل الانتشار أو مبتأثرش عليه = غلط.</div></div>"
    },
    {
      "n": 5,
      "e": "exp1",
      "q": "Two compartments separated by a permeable barrier initially contain 80 particles on the left and 20 particles on the right (Set X), while a second setup contains 50 particles on the left and 40 particles on the right (Set Y) at the same temperature and particle mass. Which setup exhibits the higher initial net diffusion rate?",
      "o": [
        "Set Y, because the two compartments are closer to equilibrium",
        "Both have the exact same initial diffusion rate because temperature is constant",
        "Set Y, because lower total particle count reduces inter-particle collisions",
        "Set X, because ΔC = 60 particles compared to ΔC = 10 particles in Set Y"
      ],
      "a": 3,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">السؤال بيقارن بين حالتين، فبنحسب فرق التركيز في كل واحدة.</div><div class=\"explain-equation\" dir=\"ltr\">ΔC(Set X) = 80 − 20 = 60 particles</div><div class=\"explain-equation\" dir=\"ltr\">ΔC(Set Y) = 50 − 40 = 10 particles</div><div class=\"explain-step\">Set X فرقه 60 و Set Y فرقه 10، فمعدل الانتشار الابتدائي في Set X أعلى بكتير.</div><div class=\"explain-step\">مجموع الجزيئات مش هو اللي بيهم: Set X فيه 100 جزيء و Set Y فيه 90، والمجموع مش هو اللي بيحدد السرعة، اللي بيهم هو الفرق.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>في أسئلة المقارنة: احسب ΔC = تركيز الناحية العالية − تركيز الناحية القليلة، واللي ΔC بتاعه أكبر هو الأسرع. متجمعش التركيزين، والقرب من الاتزان مش ميزة.</div></div>"
    },
    {
      "n": 6,
      "e": "exp1",
      "q": "Which of the following experimental conditions will yield the HIGHEST rate of diffusion in the Diffusion Simulator?",
      "o": [
        "High ΔC, small particle mass, and high container temperature",
        "Low ΔC, large particle mass, and low container temperature",
        "High ΔC, large particle mass, and low container temperature",
        "Low ΔC, small particle mass, and high container temperature"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">أعلى معدل انتشار بيحتاج التلاتة في اتجاه السرعة في نفس الوقت: <span class=\"en-in\">ΔC</span> عالي، وكتلة جزيء صغيرة، وحرارة عالية.</div><div class=\"explain-step\">أي عامل منهم لو جه في اتجاهه العكسي (ΔC قليل أو كتلة كبيرة أو حرارة قليلة) بينزّل المعدل.</div><div class=\"explain-step\">عشان كده الاختيار الوحيد اللي التلاتة فيه صح هو: ΔC عالي + كتلة صغيرة + حرارة عالية.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>لو السؤال عايز أعلى معدل: اختار الاختيار اللي فيه التلات عوامل في صالح السرعة مع بعض. لو فيه عامل واحد غلط يبقى مش الأعلى.</div></div>"
    },
    {
      "n": 7,
      "e": "exp1",
      "q": "Once dynamic equilibrium is reached in the diffusion simulator after removing the divider, what is true about the particles in both halves of the container?",
      "o": [
        "All particle motion stops completely",
        "Particles continue moving randomly, but net flux between the two sides is zero",
        "Particles move exclusively from the right side to the left side",
        "Temperature drops to absolute zero"
      ],
      "a": 1,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">بعد ما الحاجز يتشال، الجزيئات بتفضل تتحرك حركة عشوائية للأبد، حتى بعد ما التركيز يتساوى في الناحيتين.</div><div class=\"explain-step\">اللي بيحصل عند الاتزان الديناميكي إن عدد الجزيئات اللي بتعدي من الشمال لليمين = عدد اللي بيعدي من اليمين للشمال.</div><div class=\"explain-step\">يعني صافي الحركة <span class=\"en-in\">net flux</span> = صفر، لكن الحركة نفسها مستمرة، والحرارة مش بتنزل لصفر.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>«اتزان ديناميكي» ← الحركة مستمرة لكن net flux = صفر. أي اختيار بيقول الحركة وقفت أو الاتجاه بقى ناحية واحدة = غلط.</div></div>"
    },
    {
      "n": 8,
      "e": "exp1",
      "q": "In a biological tissue, a small drug molecule (mass = 150 Da) is applied topically at high concentration while tissue temperature rises due to mild local inflammation. How do these two simultaneous changes affect drug delivery across the tissue barrier?",
      "o": [
        "Both the steep ΔC and elevated temperature increase the passive diffusion rate into the tissue",
        "Elevated temperature decreases the diffusion coefficient, canceling the effect of high ΔC",
        "High ΔC slows down small molecules due to steric crowding",
        "Neither factor alters passive diffusion without ATP consumption"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">السؤال فيه تغييرين مع بعض: تركيز الدواء عالي على الجلد (ΔC كبير)، والحرارة زادت شوية بسبب الالتهاب.</div><div class=\"explain-step\">ΔC كبير ← الانتشار أسرع. حرارة أعلى ← الانتشار أسرع.</div><div class=\"explain-step\">والدواء كتلته 150 Da يعني جزيء صغير، وده كمان في صالح السرعة.</div><div class=\"explain-step\">يعني التغييرين بيزيدوا الانتشار السلبي مع بعض، ومفيش حاجة منهم بتلغي التانية، ومش محتاجين <span class=\"en-in\">ATP</span> أصلاً.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>في الأسئلة التطبيقية: خد كل عامل لوحده وحدد اتجاهه. ΔC عالي ← أسرع، حرارة أعلى ← أسرع، كتلة أصغر ← أسرع. لو كلهم في اتجاه واحد يبقى الناتج أسرع من غير ما تحتاج طاقة.</div></div>"
    },
    {
      "n": 9,
      "e": "exp1",
      "q": "Which statement best explains why maintaining a continuous blood flow (perfusion) in capillaries maximizes oxygen diffusion from alveoli into blood?",
      "o": [
        "Blood flow lowers local blood temperature to slow down reverse diffusion",
        "Blood flow continuously removes diffused O₂, preserving a large ΔC across the alveolar-capillary membrane",
        "Blood flow increases the molecular mass of O₂ bound to hemoglobin",
        "Blood flow converts passive diffusion into active Na⁺/K⁺ ATPase transport"
      ],
      "a": 1,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">الأكسجين بينتقل من الحويصلات (alveoli) للدم بالانتشار السلبي، والمحرك هو فرق التركيز <span class=\"en-in\">ΔC</span> بين الهوا والدم.</div><div class=\"explain-step\">لو الدم واقف، تركيز الأكسجين فيه بيزيد لحد ما يساوي تركيزه في الحويصلات، فـ <span class=\"en-in\">ΔC</span> بيقرب من صفر والانتشار بيقف.</div><div class=\"explain-step\">السريان (perfusion) بيشيل الأكسجين المنتشر على طول، فتركيزه في الدم يفضل قليل و<span class=\"en-in\">ΔC</span> يفضل كبير، والانتشار يفضل مستمر.</div><div class=\"explain-step\">مفيش هنا أي دور للـ <span class=\"en-in\">Na⁺/K⁺ ATPase</span> ولا لتغيير كتلة الأكسجين، والحرارة مش بتنزل.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>أي سؤال عن عضو أو نسيج (رئة، شعيرات، جلد) ← الدوران أو السريان بيشيل المادة المنتشرة، فالـ ΔC بيفضل كبير والانتشار مستمر. ده سبب إن الأنسجة الحية بتفضل تستقبل المواد.</div></div>"
    },
    {
      "n": 10,
      "e": "exp2",
      "q": "In biological systems, osmosis is defined as the net diffusion of water molecules across a semipermeable membrane from:",
      "o": [
        "A water-poor region (high solute concentration) to a water-rich region (low solute concentration)",
        "A hypertonic solution to a hypotonic solution using ATP",
        "A water-rich region (low solute concentration) to a water-poor region (high solute concentration)",
        "A region of high osmotic pressure to a region of low osmotic pressure"
      ],
      "a": 2,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">الأسموزية (osmosis) هي انتشار الماء بس عبر غشاء شبه منفذ (semipermeable membrane).</div><div class=\"explain-step\">الماء بيتحرك من الناحية الغنية بالماء، يعني اللي المذاب فيها قليل (water-rich / low solute)، للناحية الفقيرة في الماء، يعني اللي المذاب فيها كثير (water-poor / high solute).</div><div class=\"explain-step\">وبنفس الكلام: من المحلول الـ <span class=\"en-in\">hypotonic</span> للمحلول الـ <span class=\"en-in\">hypertonic</span>، ومن الضغط الأسموزي الأقل للأعلى.</div><div class=\"explain-step\">اختيار «من الضغط الأعلى للأقل» مقلوب، والاختيار اللي بيقول <span class=\"en-in\">ATP</span> غلط لأن الأسموزية انتشار سلبي مش نقل نشط.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>في أي سؤال أسموزية: الماء من القليل تركيزًا (hypotonic) للعالي تركيزًا (hypertonic). ولو السؤال اتكلم عن الضغط الأسموزي يبقى الماء بيتحرك من الضغط الأقل للأعلى، فخد بالك من اتجاه السؤال.</div></div>"
    },
    {
      "n": 11,
      "e": "exp2",
      "q": "What is the standard physiological concentration of an isotonic sodium chloride (normal saline) solution relative to human RBC cytoplasm?",
      "o": [
        "0.3% NaCl",
        "0.9% NaCl",
        "3.0% NaCl",
        "5.0% NaCl"
      ],
      "a": 1,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">المحلول المتساوي التوتر (isotonic) هو اللي تركيزه زي سيتوبلازم كرات الدم الحمراء بالظبط، فالماء بيدخل ويخرج بنفس المعدل ومفيش تغير في حجم الكرة.</div><div class=\"explain-step\">المحلول القياسي هو <span class=\"en-in\">0.9% NaCl</span>، وده اللي بنسميه normal saline.</div><div class=\"explain-step\">0.6% أقل من كده فيبقى <span class=\"en-in\">hypotonic</span>، و1.5% أو 3% أعلى فيبقوا <span class=\"en-in\">hypertonic</span>.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>احفظ التلاتة: 0.6% hypotonic، 0.9% isotonic (normal saline)، 1.5% و3% hypertonic. أي سؤال عن المحلول المتساوي مع الدم إجابته 0.9%.</div></div>"
    },
    {
      "n": 12,
      "e": "exp2",
      "q": "According to Van't Hoff's law, osmotic pressure (π) of a dilute solution is directly proportional to:",
      "o": [
        "absolute temperature (T) only",
        "Solute concentration difference (C) only",
        "Solvent viscosity and tube radius",
        "Solute concentration difference (C) and absolute temperature (T)"
      ],
      "a": 3,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">قانون فانت هوف بيقول إن الضغط الأسموزي لمحلول مخفف بيتناسب طرديًا مع تركيز المذاب ومع درجة الحرارة المطلقة (بالكلفن).</div><div class=\"explain-equation\" dir=\"ltr\">π = k · C · T</div><div class=\"explain-step\">يعني الاتنين مع بعض: التركيز والحرارة. مش واحد بس، ومش اللزوجة ولا نصف قطر الأنبوبة.</div><div class=\"explain-step\">عشان كده الاختيار اللي بيقول التركيز والحرارة مع بعض هو الصح، واللي بيقول التركيز بس أو الحرارة بس ناقص عامل.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>فانت هوف: π = k·C·T. الضغط الأسموزي بيتناسب مع التركيز والحرارة المطلقة مع بعض. أي اختيار بيستثني واحد منهم = غلط.</div></div>"
    },
    {
      "n": 13,
      "e": "exp2",
      "q": "What happens to human red blood cells (RBCs) when placed in a hypertonic solution (e.g., 1.5% or 3% NaCl)?",
      "o": [
        "Water enters the cells (endosmosis), causing them to swell and burst",
        "There is no net water movement and cells retain their normal biconcave shape",
        "Cells rapidly form thick rouleaux stacks and settle faster",
        "Water leaves the cells (exosmosis), causing them to shrink and become crenated"
      ],
      "a": 3,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">المحلول الـ <span class=\"en-in\">hypertonic</span> تركيز المذاب فيه أعلى من السيتوبلازم، فالماء بيتحرك من الكرة (اللي فيها ماء أكثر) للخارج.</div><div class=\"explain-step\">خروج الماء ده اسمه <span class=\"en-in\">exosmosis</span>، والكرة بتفقد حجمها وتنكمش.</div><div class=\"explain-step\">والشكل النهائي المتجعد اسمه <span class=\"en-in\">crenated</span>. الانتفاخ والانفجار (hemolysis) بيحصلوا في الـ <span class=\"en-in\">hypotonic</span> مش هنا.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>hypertonic ← الماء يخرج (exosmosis) ← الكرة تنكمش وتتجعد (crenated). hypotonic ← الماء يدخل (endosmosis) ← تورم، ولو شديد ← hemolysis. متخلطش الاتجاهين.</div></div>"
    },
    {
      "n": 14,
      "e": "exp2",
      "q": "In the RBC sedimentation experiment using 0.6%, 0.9%, and 1.5% NaCl solutions (prior to hemolysis), what is the correct descending order of Erythrocyte Sedimentation Rate (ESR)?",
      "o": [
        "Hypotonic (0.6%) > Isotonic (0.9%) > Hypertonic (1.5%)",
        "Hypertonic (1.5%) > Isotonic (0.9%) > Hypotonic (0.6%)",
        "Isotonic (0.9%) > Hypotonic (0.6%) > Hypertonic (1.5%)",
        "Hypotonic (0.6%) = Isotonic (0.9%) = Hypertonic (1.5%)"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">في المحلول الـ <span class=\"en-in\">hypotonic</span> (0.6%): الماء بيدخل الكرات فبتتورم، وحجمها يكبر، فبتكوّن أعمدة <span class=\"en-in\">rouleaux</span> أسرع وترسب أسرع.</div><div class=\"explain-step\">في الـ <span class=\"en-in\">isotonic</span> (0.9%): الحجم ثابت والترسيب متوسط.</div><div class=\"explain-step\">في الـ <span class=\"en-in\">hypertonic</span> (1.5%): الماء بيخرج والكرات بتتجعد (crenated)، فترسيبها أبطأ.</div><div class=\"explain-step\">يعني الترتيب التنازلي للسرعة: hypotonic ثم isotonic ثم hypertonic.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>ترتيب ESR دايمًا: hypotonic (0.6%) > isotonic (0.9%) > hypertonic (1.5%). ابدأ بالـ hypotonic، وأي ترتيب بيبدأ بالـ hypertonic يبقى مقلوب.</div></div>"
    },
    {
      "n": 15,
      "e": "exp2",
      "q": "How do marine animal cells avoid fatal cellular dehydration despite living in hypertonic sea water?",
      "o": [
        "They surround themselves with rigid lignin cell walls impermeable to water",
        "They lower their internal temperature to reduce osmotic pressure to zero",
        "The Na⁺/K⁺ ATPase pump actively extrudes diffused Na⁺ ions out of the cells to maintain osmotic balance",
        "They passively absorb pure water through reverse osmosis without ATP"
      ],
      "a": 2,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">الخلية في ماء البحر (وسط <span class=\"en-in\">hypertonic</span>) معرضة إنها تفقد ماءها وتجف، لأن الماء بيميل يخرج منها.</div><div class=\"explain-step\">الخلية بتقاوم ده بمضخة <span class=\"en-in\">Na⁺/K⁺ ATPase</span> اللي بتطلع أيونات الصوديوم اللي دخلت بره الخلية باستهلاك <span class=\"en-in\">ATP</span>.</div><div class=\"explain-step\">لما الصوديوم يطلع بره، تركيز الأيونات جوه يقل، فالضغط الأسموزي الداخلي يقل والماء ميفضلش يتسحب للداخل ولا يخرج بكثرة.</div><div class=\"explain-step\">الجدار الخلوي الصلب (lignin) للنبات مش للخلايا الحيوانية، وتخفيض الحرارة مش بيصفّر الضغط الأسموزي.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>أي خلية حيوانية في وسط مالح (زي الكائنات البحرية) ← الحل دايمًا مضخة Na⁺/K⁺ ATPase بتطلع الصوديوم بره. الجدار الخلوي للنبات والبكتيريا، والحرارة مش حل.</div></div>"
    },
    {
      "n": 16,
      "e": "exp2",
      "q": "In an RBC sedimentation experiment, a student records the distance traveled (x) over 40 minutes for three unknown NaCl solutions: Solution 1 travels 12 cm, Solution 2 travels 8 cm, and Solution 3 travels 4 cm. Which identification and sedimentation velocity (in cm/s) for Solution 1 is correct?",
      "o": [
        "Solution 1 is Hypotonic (0.6% NaCl), and v = 5.0 × 10⁻³ cm/s",
        "Solution 1 is Hypertonic (1.5% NaCl), and v = 5.0 × 10⁻³ cm/s",
        "Solution 1 is Isotonic (0.9% NaCl), and v = 0.30 cm/s",
        "Solution 1 is Hypotonic (0.6% NaCl), and v = 0.30 cm/s"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">أكبر مسافة في التجربة معناها أسرع ترسيب، والترسيب الأسرع بيحصل في المحلول الـ <span class=\"en-in\">hypotonic</span>، فـ Solution 1 هو 0.6% NaCl.</div><div class=\"explain-step\">السرعة = المسافة ÷ الزمن، والزمن 40 دقيقة لازم يتحول لثواني.</div><div class=\"explain-equation\" dir=\"ltr\">v = Δx / Δt = 12 cm / (40 × 60 s) = 12 / 2400 = 5.0 × 10⁻³ cm/s</div><div class=\"explain-step\">الاختيارات اللي فيها 0.30 cm/s ناتجة عن تقسيم الزمن على المسافة أو استخدام 40 بدل 2400 ثانية.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>سؤال سرعة من جدول: v = المسافة ÷ الزمن، وحوّل الدقايق لثواني (× 60). وأكبر مسافة = المحلول الـ hypotonic، وأقل مسافة = hypertonic.</div></div>"
    },
    {
      "n": "17",
      "e": "exp2",
      "q": "What happens to the reliability of ESR measurements if RBCs are suspended in an extremely hypotonic solution (e.g., 0.1% NaCl or distilled water)?",
      "o": [
        "Hemolysis (rupture of RBCs) occurs, releasing hemoglobin into the fluid and making ESR measurement unreliable",
        "The RBCs crenate completely and settle instantaneously in under 10 seconds",
        "Osmotic pressure becomes negative and pushes the RBCs upward against gravity",
        "The sedimentation rate becomes identical to that of 0.9% isotonic saline"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">المحلول الشديد التخفيف (0.1% أو ماء مقطر) تركيزه أقل بكتير من السيتوبلازم، فالماء بيدخل الكرات بسرعة كبيرة.</div><div class=\"explain-step\">الكرة بتتورم لحد ما الغشاء بيتقطع، والهيموجلوبين بيخرج للسائل، وده اسمه <span class=\"en-in\">hemolysis</span>.</div><div class=\"explain-step\">بعد الانفجار مبقاش فيه كرات سليمة تترسب، فقراءة <span class=\"en-in\">ESR</span> بتبقى غير موثوقة.</div><div class=\"explain-step\">الـ <span class=\"en-in\">crenation</span> بتحصل في الـ hypertonic، والترسيب مش بيبقى زي الـ 0.9% خالص.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>محلول شديد التخفيف (0.1% أو ماء مقطر) ← hemolysis ← قراءة ESR غير موثوقة. خد بالك: crenation في الـ hypertonic، وhemolysis في الـ hypotonic الشديد.</div></div>"
    },
    {
      "n": "17b",
      "e": "exp2",
      "q": "Why does placing RBCs in a moderately hypotonic solution (e.g., 0.6% NaCl) increase their sedimentation velocity in a Westergren/sedimentation pipette?",
      "o": [
        "Exosmosis shrinks the RBCs, reducing fluid drag in the pipette",
        "Endosmosis swells the RBCs, increasing cell size and enhancing rouleaux formation",
        "Hypotonic saline increases the density of the external fluid above that of hemoglobin",
        "Hypotonic saline converts NaCl into insoluble precipitates that drag RBCs down"
      ],
      "a": 1,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">في المحلول الـ <span class=\"en-in\">hypotonic</span> المعتدل (0.6%)، تركيز المذاب بره أقل من جوه، فالماء بيدخل الكرات عن طريق <span class=\"en-in\">endosmosis</span>.</div><div class=\"explain-step\">الكرات بتتورم وحجمها يكبر، وده بيخليها تتلامس وتكوّن أعمدة <span class=\"en-in\">rouleaux</span> أسرع.</div><div class=\"explain-step\">أعمدة أكبر وأثقل مع مقاومة أقل للهبوط ← سرعة ترسيب أعلى في أنبوبة الترسيب.</div><div class=\"explain-step\">الـ <span class=\"en-in\">exosmosis</span> والانكماش دول بتوع الـ hypertonic، فمش هي سبب الزيادة هنا.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>hypotonic معتدل ← endosmosis ← الكرة تتورم ← rouleaux أكبر ← ESR أسرع. hypertonic ← exosmosis ← crenation ← ESR أبطأ.</div></div>",
      "d": true
    },
    {
      "n": 18,
      "e": "exp3",
      "q": "What causes the Donnan equilibrium phenomenon across a biological semipermeable membrane?",
      "o": [
        "The presence of non-diffusible charged macromolecules (such as negatively charged proteins) on only one side of the membrane",
        "Active pumping of chloride ions by ATP-dependent channels",
        "Complete impermeability of the membrane to both water and small ions",
        "A temperature difference of 20°C between the intracellular and extracellular compartments"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">اتزان دونان بيحصل لما يكون فيه غشاء شبه منفذ بيسمح للماء والأيونات الصغيرة بالمرور، ويمنع مرور جزيئات كبيرة زي البروتينات.</div><div class=\"explain-step\">لما نحط بروتين سالب الشحنة (<span class=\"en-in\">Pr⁻</span>) في ناحية واحدة بس، الأيونات الصغيرة (Na⁺ و Cl⁻) بتتوزع بشكل غير متساوي بين الناحيتين عشان تحقق التعادل الكهربي وقاعدة الضرب.</div><div class=\"explain-step\">يعني السبب هو وجود أيونات كبيرة غير قابلة للانتشار على ناحية واحدة، مش مضخة <span class=\"en-in\">ATP</span> ولا فرق حرارة.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>اتزان دونان محتاج حاجتين مع بعض: غشاء شبه منفذ + أيون كبير غير قابل للانتشار (بروتين) في ناحية واحدة. شيل أي واحدة فيهم ومفيش اتزان دونان.</div></div>"
    },
    {
      "n": 19,
      "e": "exp3",
      "q": "In the Donnan Equilibrium experiment, which of the following species is NON-DIFFUSIBLE across the semipermeable membrane?",
      "o": [
        "Sodium ions (Na⁺)",
        "Chloride ions (Cl⁻)",
        "Water molecules (H₂O)",
        "Negatively charged proteins (Pr⁻)"
      ],
      "a": 3,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">الغشاء شبه المنفذ في تجربة دونان بيعدي الماء وأيونات Na⁺ و Cl⁻ الصغيرة.</div><div class=\"explain-step\">البروتينات السالبة (<span class=\"en-in\">Pr⁻</span>) كبيرة الحجم، فالغشاء بيمنعها، وهي اللي بتفضل محبوسة في ناحية واحدة.</div><div class=\"explain-step\">عشان كده هي بس اللي <span class=\"en-in\">non-diffusible</span>، ووجودها هو اللي بيعمل اتزان دونان أصلاً.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>البروتين Pr⁻ هو غير القابل للانتشار. الماء و Na⁺ و Cl⁻ كلهم بيعدوا الغشاء. أي سؤال عن non-diffusible ← البروتين.</div></div>"
    },
    {
      "n": 20,
      "e": "exp3",
      "q": "According to the electroneutrality principle of Donnan Equilibrium, at equilibrium the total positive charges and total negative charges on EACH side of the membrane must be:",
      "o": [
        "Strongly positive inside and strongly negative outside",
        "Equal (net charge = zero on each side)",
        "Twice as negative outside as inside",
        "Unrelated to the valence of the protein"
      ],
      "a": 1,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">مبدأ التعادل الكهربي (electroneutrality) معناه إن كل ناحية لوحدها لازم مجموع شحناتها الموجبة يساوي مجموع شحناتها السالبة.</div><div class=\"explain-step\">يعني صافي الشحنة في كل ناحية = صفر، مش ناحية موجبة وناحية سالبة.</div><div class=\"explain-step\">في تجربة دونان: الناحية اللي فيها بروتين سالب بتكسب أيونات موجبة (Na⁺) أكتر عشان تعادل شحنة البروتين، لكن تفضل متعادلة كهربيًا.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>electroneutrality: في كل ناحية لوحدها مجموع الموجب = مجموع السالب (net = 0). مش ناحية موجبة والتانية سالبة، ومش مربوطة بتكافؤ البروتين.</div></div>"
    },
    {
      "n": 21,
      "e": "exp3",
      "q": "Because the total concentration of osmotically active ions is higher on the protein-containing side at Donnan equilibrium, in which direction does water diffuse?",
      "o": [
        "From the protein side to the non-protein side, causing cell shrinkage",
        "Water does not cross the membrane during Donnan equilibrium",
        "From the non-protein side to the protein side, causing cell swelling",
        "Water moves equally in both directions with zero osmotic difference"
      ],
      "a": 2,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">في ناحية البروتين، مجموع الأيونات القابلة للانتشار أعلى: في المثال القياسي 12 Na⁺ + 3 Cl⁻ = 15، مقابل 6 Na⁺ + 6 Cl⁻ = 12 في الناحية التانية.</div><div class=\"explain-step\">أيونات أكتر معناها ضغط أسموزي أعلى، والماء بيتحرك من الضغط الأسموزي الأقل للأعلى.</div><div class=\"explain-step\">يعني الماء ينتقل من ناحية غير البروتين لناحية البروتين، فالناحية دي بتنتفخ (cell swelling).</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>ناحية البروتين عندها أيونات أكتر ← ضغط أسموزي أعلى ← الماء يدخل عليها ← انتفاخ. أي اختيار بيقول الماء يخرج منها = غلط.</div></div>"
    },
    {
      "n": 22,
      "e": "exp3",
      "q": "In the virtual lab model, at t = 0 the Inside (Protein) compartment contains 9 Pr⁻ and 9 Na⁺, while the Outside (Non-protein) compartment contains 9 Na⁺ and 9 Cl⁻. Why does Cl⁻ initially diffuse from Outside to Inside?",
      "o": [
        "Down its concentration gradient, because [Cl⁻] is initially 9 outside and 0 inside",
        "Up its concentration gradient due to electrostatic attraction to Pr⁻",
        "Because Cl⁻ binds covalently to the semipermeable membrane",
        "Because Na⁺ cannot cross the membrane until Cl⁻ moves first"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">في البداية (t = 0) تركيز Cl⁻ بره = 9 وجوه = صفر، ففيه فرق تركيز كبير.</div><div class=\"explain-step\">كل أيون بيتحرك أول حاجة ناحية تركيزه الأقل، يعني <span class=\"en-in\">down its concentration gradient</span>، فـ Cl⁻ بيدخل من بره لجوه.</div><div class=\"explain-step\">بعد ما Cl⁻ يدخل، الشحنة السالبة جوه بتزيد، فالمجال الكهربي يبدأ يعارض دخول المزيد، وده اللي بيوقف الحركة عند الاتزان.</div><div class=\"explain-step\">الحركة مش بسبب ارتباط كيميائي بالغشاء ولا انتظار لحركة Na⁺ الأول.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>في دونان: كل أيون بيتحرك أول حاجة ناحية تركيزه الأقل (down its gradient)، وبعد كده الكهربية تعدّل التوزيع. البداية دايمًا مع فرق التركيز.</div></div>"
    },
    {
      "n": 23,
      "e": "exp3",
      "q": "Which mathematical relation correctly expresses the Donnan product rule for diffusible monovalent ions (Na⁺ and Cl⁻) at equilibrium?",
      "o": [
        "[Na⁺]inside + [Cl⁻]inside = [Na⁺]outside + [Cl⁻]outside",
        "[Na⁺]inside / [Cl⁻]inside = [Na⁺]outside / [Cl⁻]outside",
        "[Na⁺]inside × [Cl⁻]inside = [Na⁺]outside × [Cl⁻]outside",
        "[Na⁺]inside × [Na⁺]outside = [Cl⁻]inside × [Cl⁻]outside"
      ],
      "a": 2,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">قاعدة الضرب في دونان بتقول إن حاصل ضرب تركيزات الأيونات القابلة للانتشار في ناحية = حاصل ضربهم في الناحية التانية.</div><div class=\"explain-equation\" dir=\"ltr\">[Na⁺]in × [Cl⁻]in = [Na⁺]out × [Cl⁻]out</div><div class=\"explain-step\">في المثال القياسي: 12 × 3 = 36 جوه، و 6 × 6 = 36 بره، فالطرفين متساويين.</div><div class=\"explain-step\">الجمع (option A) والنسبة (option B) مش قاعدة دونان، والاختيار D بيخلط داخل وخارج.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>قاعدة الضرب: اضرب التركيزين في الناحية = اضربهم في الناحية التانية. متجمعش ومتقسمش.</div></div>"
    },
    {
      "n": 24,
      "e": "exp3",
      "q": "In the standard equilibrium state shown in the lab manual (Inside: 9 Pr⁻, 12 Na⁺, 3 Cl⁻; Outside: 6 Na⁺, 6 Cl⁻), what is the ratio of total diffusible ions ([Na⁺ + Cl⁻]) on the protein side to the non-protein side?",
      "o": [
        "15 : 12 (protein side has more diffusible ions than non-protein side)",
        "12 : 15 (non-protein side has more diffusible ions)",
        "12 : 12 (both sides have equal numbers of diffusible ions)",
        "36 : 36 (sum of ions equals product of ions)"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">السؤال بيسأل عن الأيونات القابلة للانتشار بس، يعني Na⁺ و Cl⁻، والبروتين Pr⁻ مش داخل في المجموع.</div><div class=\"explain-equation\" dir=\"ltr\">Inside: 12 Na⁺ + 3 Cl⁻ = 15</div><div class=\"explain-equation\" dir=\"ltr\">Outside: 6 Na⁺ + 6 Cl⁻ = 12</div><div class=\"explain-step\">يعني النسبة 15 : 12، وناحية البروتين فيها أيونات أكتر، وده سبب دخول الماء عليها وانتفاخ الخلية.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>في سؤال نسب الأيونات: اجمع الأيونات القابلة للانتشار فقط (Na⁺ + Cl⁻) في كل ناحية. الفخ الشائع إنك تجمع البروتين كمان فتطلع 24 : 12 وده غلط.</div></div>"
    },
    {
      "n": 25,
      "e": "exp3",
      "q": "At Donnan equilibrium, what is true about the concentration gradient and the electrostatic potential gradient acting on Na⁺ ions across the membrane?",
      "o": [
        "They are equal in magnitude and opposite in direction, yielding zero net flux of Na⁺",
        "Both point from inside to outside, driving continuous Na⁺ efflux",
        "Both are equal to zero because Na⁺ concentrations become equal on both sides",
        "The concentration gradient is twice the electrostatic gradient"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">أيون Na⁺ عنده قوتين دافعتين في اتجاهين متعاكسين: فرق التركيز بيسحبه من الناحية الأعلى تركيزًا، والمجال الكهربي بيدفعه ناحية الشحنة المعاكسة.</div><div class=\"explain-step\">عند اتزان دونان القوتين متساويتين في المقدار ومتعاكستين في الاتجاه.</div><div class=\"explain-step\">يعني صافي حركة Na⁺ = صفر (zero net flux)، رغم إن التركيز مش متساوي في الناحيتين.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>في الاتزان: كل قوة دافعة ليها قوة معاكسة بنفس المقدار، فالصافي صفر. التركيز مش بيتساوى، لكن الحركة الصافية بتقف.</div></div>"
    },
    {
      "n": 26,
      "e": "exp3",
      "q": "In living animal cells, intracellular negatively charged proteins continuously create a Donnan effect that tends to pull Na⁺, Cl⁻, and water into the cell. How do living cells prevent the catastrophic swelling predicted by passive Donnan equilibrium?",
      "o": [
        "By operating the ATP-dependent Na⁺/K⁺ pump to actively extrude Na⁺, creating a 'double-Donnan' steady state",
        "By converting all intracellular proteins into positively charged cations",
        "By making the plasma membrane completely impermeable to water molecules",
        "By equalizing intracellular and extracellular protein concentrations"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">البروتينات السالبة جوه الخلية بتجذب Na⁺ و Cl⁻ والماء معاها، فلو سيبناها على دونان بس، الخلية هتنتفخ وتنفجر.</div><div class=\"explain-step\">الخلية الحية بتحل ده بمضخة <span class=\"en-in\">Na⁺/K⁺ ATPase</span>: بتطلع 3 Na⁺ بره وبتدخل 2 K⁺ جوه باستهلاك <span class=\"en-in\">ATP</span>.</div><div class=\"explain-step\">بكده تركيز Na⁺ جوه يفضل قليل، والضغط الأسموزي الداخلي ميزيدش لحد الانفجار، وده اللي بنسميه <span class=\"en-in\">double-Donnan steady state</span>.</div><div class=\"explain-step\">تحويل البروتينات لموجبة أو منع الماء نهائيًا مش بيحصل في الخلية الحية.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>الخلية بتقاوم انتفاخ دونان بمضخة Na⁺/K⁺ ATPase (3 Na⁺ بره مقابل 2 K⁺ جوه) ← double-Donnan steady state. أي سؤال عن منع الانتفاخ ← المضخة.</div></div>"
    },
    {
      "n": 27,
      "e": "exp3",
      "q": "If the concentration of non-diffusible negatively charged proteins [Pr⁻]in the intracellular compartment is doubled while external NaCl concentration is kept constant, how do the equilibrium ratios [Na⁺]in/[Na⁺]out and [Cl⁻]out/[Cl⁻]in change?",
      "o": [
        "Both ratios increase equally, preserving [Na⁺]in·[Cl⁻]in = [Na⁺]out·[Cl⁻]out",
        "[Na⁺]in/[Na⁺]out decreases while [Cl⁻]out/[Cl⁻]in increases",
        "Both ratios approach 1.0 as protein concentration increases",
        "Only [Na⁺]in increases while [Cl⁻]in remains unaffected"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">لما تركيز البروتين <span class=\"en-in\">Pr⁻</span> يتضاعف، شحنته السالبة تزيد، فلازم أيونات موجبة أكتر (Na⁺) تدخل الناحية دي عشان التعادل الكهربي.</div><div class=\"explain-step\">وكمان Cl⁻ بيتطرد من الناحية دي أكتر بسبب الشحنة السالبة.</div><div class=\"explain-step\">يعني نسبة [Na⁺]in/[Na⁺]out تزيد، ونسبة [Cl⁻]out/[Cl⁻]in تزيد بنفس المقدار، والنسبتين بيفضلوا متساويين.</div><div class=\"explain-step\">والعلاقة بين الأربع تركيزات تفضل محققة قاعدة الضرب، فمفيش ناحية بتنقص والتانية بتزيد.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>البروتين زاد ← النسبة r = [Na⁺]in/[Na⁺]out = [Cl⁻]out/[Cl⁻]in تزيد، والاتنين بيزيدوا مع بعض عشان قاعدة الضرب تفضل صح. النسبة مبتقربش من 1، دي بتبعد عن 1.</div></div>"
    },
    {
      "n": 28,
      "e": "exp4",
      "q": "According to Hooke's Law, within the elastic limit of a spring, the extension (l) produced is:",
      "o": [
        "Directly proportional to the applied stretching force (F)",
        "Inversely proportional to the applied stretching force (F)",
        "Proportional to the square of the suspended mass (m²)",
        "Independent of the material's spring constant (k)"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">قانون هوك بيقول إن الاستطالة في السوستة بتتناسب طرديًا مع القوة اللي بنشدها بيها، طول ما إحنا في حدود المرونة (elastic limit).</div><div class=\"explain-equation\" dir=\"ltr\">F = k · l</div><div class=\"explain-step\">يعني كل ما الوزن زاد، الاستطالة زادت بنفس النسبة، ومش مع مربع الكتلة ولا مستقل عن ثابت السوستة.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>هوك: الاستطالة طردية مع القوة (F = k·l) لحد حد المرونة. بعد الحد ده العلاقة بتتكسر ومش بنستخدمها.</div></div>"
    },
    {
      "n": 29,
      "e": "exp4",
      "q": "In the Hooke's Law experiment, if l₀ is the initial unstretched length of the spring and l' is the stretched length after hanging a mass m, how is the extension (l) calculated?",
      "o": [
        "l = l' − l₀",
        "l = l' + l₀",
        "l = l' / l₀",
        "l = l₀ − l'"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">الطول الأصلي للسوستة قبل تعليق أي وزن اسمه <span class=\"en-in\">l₀</span>، والطول بعد التعليق اسمه <span class=\"en-in\">l'</span>.</div><div class=\"explain-step\">الاستطالة هي الزيادة بس، يعني الجزء اللي اتضاف، مش الطول الكامل.</div><div class=\"explain-equation\" dir=\"ltr\">l = l' − l₀</div><div class=\"explain-step\">لو عكست الطرح هتطلع استطالة سالبة، وده مستحيل فيزيائيًا.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>الاستطالة = الطول بعد التعليق − الطول الأصلي. لو الناتج طلع سالب يبقى الطرح معكوس.</div></div>"
    },
    {
      "n": 30,
      "e": "exp4",
      "q": "When plotting a graph of suspended mass m (on the x-axis) versus spring extension l (on the y-axis), what graphical feature verifies Hooke's Law?",
      "o": [
        "A straight line passing through the origin",
        "A downward-opening parabola",
        "An exponential decay curve",
        "A horizontal line with zero slope"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">من قانون هوك: الوزن = ثابت السوستة × الاستطالة، والوزن = الكتلة × عجلة الجاذبية.</div><div class=\"explain-equation\" dir=\"ltr\">m·g = k·l   ⟹   l = (g/k) · m</div><div class=\"explain-step\">دي معادلة خط مستقيم بيمر بنقطة الأصل، ميله g/k.</div><div class=\"explain-step\">يعني الرسم لازم يطلع خط مستقيم بيعدي نقطة الأصل، مش قطع مكافئ ولا خط أفقي.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>إثبات هوك على الرسم: خط مستقيم بيعدي نقطة الأصل (عند m = 0 يبقى l = 0). الميل ثابت في حدود المرونة.</div></div>"
    },
    {
      "n": 31,
      "e": "exp4",
      "q": "In the Hooke's Law experiment where extension l is plotted on the y-axis and suspended mass m is plotted on the x-axis, how is the spring constant (k) determined from the graph's slope?",
      "o": [
        "k = g / Slope",
        "k = Slope / g",
        "k = Slope × g",
        "k = 1 / (g × Slope)"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">من المعادلة l = (g/k)·m، الميل في الرسم (l على المحور y و m على المحور x) = g/k.</div><div class=\"explain-step\">نعكس المعادلة عشان نطلع الثابت k.</div><div class=\"explain-equation\" dir=\"ltr\">Slope = g / k   ⟹   k = g / Slope</div><div class=\"explain-step\">الاختيارات اللي بتضرب الميل في g أو تقسمه عليها بالعكس غلط، لأن الميل نفسه فيه g في البسط.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>الميل = g/k، فالثابت k = g ÷ الميل. ولتحويل k لـ N/m حوّل l من سنتيمتر لمتر و m من جرام لكيلوجرام.</div></div>"
    },
    {
      "n": 32,
      "e": "exp4",
      "q": "For a conducted Hooke's law experiment, hanging a mass of m = 100 g produces an extension of l = 3.924 cm, and m = 200 g produces l = 7.848 cm. What is the slope (Δl/Δm) of the l vs. m graph for Material 1?",
      "o": [
        "0.03924 cm/g",
        "25.48 g/cm",
        "3.924 cm/g",
        "0.00981 cm/g"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">الميل = تغير الاستطالة ÷ تغير الكتلة، وبنستخدم نقطتين من الجدول عشان نحسبه.</div><div class=\"explain-equation\" dir=\"ltr\">Slope = Δl / Δm = (7.848 − 3.924) / (200 − 100) = 3.924 / 100 = 0.03924 cm/g</div><div class=\"explain-step\">الاختيار اللي فيه 25.48 ناتج من قسمة الكتلة على الاستطالة (العكس)، والاختيار 3.924 هو فرق الاستطالة بس من غير ما نقسم على فرق الكتلة.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>الميل = Δl/Δm (فرق الاستطالة ÷ فرق الكتلة). استخدم نقطتين، ومتقسمش الكتلة على الاستطالة.</div></div>"
    },
    {
      "n": 33,
      "e": "exp4",
      "q": "Comparing Material 1 (l = 3.924 cm at m = 100 g) and Material 2 (l = 0.981 cm at m = 100 g) from the lab results table, which statement is correct?",
      "o": [
        "Material 2 is 4 times stiffer than Material 1 (k₂ = 4 k₁)",
        "Material 1 is 4 times stiffer than Material 2 (k₁ = 4 k₂)",
        "Both materials have identical spring constants",
        "Material 2 violates Hooke's law because its extension is smaller"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">الثابت k = g ÷ الميل، والميل = الاستطالة لكل جرام.</div><div class=\"explain-equation\" dir=\"ltr\">k₁ = 981 / 0.03924 = 25000 g/s²     k₂ = 981 / 0.00981 = 100000 g/s²</div><div class=\"explain-step\">يعني k₂ = 4 k₁، والمادة 2 أصلب 4 مرات من المادة 1.</div><div class=\"explain-step\">استطالة أقل لنفس الوزن معناها مقاومة أعلى، يعني مادة أصلب، ومش مخالفة لقانون هوك.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>استطالة أقل لنفس الكتلة = ثابت أكبر = مادة أصلب. العلاقة بين الاستطالة والثابت عكسية.</div></div>"
    },
    {
      "n": 34,
      "e": "exp4",
      "q": "If a spring obeys Hooke's law and stretches by 4.905 cm when a 500 g mass is attached, what extension will it undergo when a 350 g mass is attached?",
      "o": [
        "3.434 cm",
        "2.453 cm",
        "4.415 cm",
        "7.007 cm"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">في حدود المرونة، الاستطالة طردية مع الكتلة، فنستخدم نسبة مباشرة بين الحالتين.</div><div class=\"explain-equation\" dir=\"ltr\">l₂ = l₁ × (m₂/m₁) = 4.905 × (350/500) = 3.4335 ≈ 3.434 cm</div><div class=\"explain-step\">الكتلة قلت من 500 لـ 350، فالاستطالة لازم تقل بنفس النسبة، مش تزيد.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>في حدود المرونة استخدم النسبة المباشرة l₂ = l₁ × (m₂/m₁). لو الكتلة قلت الاستطالة تقل بنفس النسبة.</div></div>"
    },
    {
      "n": 35,
      "e": "exp4",
      "q": "In conducting Hooke's experiment, applying a load of m = 500 g gives a stretching of l = 4.905 cm, what is the spring constant k? [g = 9.81 m/s²]",
      "o": [
        "100 N/m",
        "25 N/m",
        "50 N/m",
        "10 N/m"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">ثابت السوستة = الوزن ÷ الاستطالة، والوزن = الكتلة × عجلة الجاذبية.</div><div class=\"explain-equation\" dir=\"ltr\">k = m·g / l = (0.500 × 9.81) / 0.04905 = 4.905 / 0.04905 = 100 N/m</div><div class=\"explain-step\">خد بالك من الوحدات: الكتلة بالكيلوجرام (500 g = 0.5 kg) والاستطالة بالمتر (4.905 cm = 0.04905 m) عشان الناتج يطلع N/m.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>k = m·g/l بوحدات SI: m بالكيلوجرام و l بالمتر. نسيان تحويل السنتيمتر للمتر هو الفخ الشائع هنا.</div></div>"
    },
    {
      "n": 36,
      "e": "exp4",
      "q": "In restorative dentistry and orthodontics, how is Young's modulus (E) related to Hooke's law when evaluating dental archwires or restorative materials under occlusal load?",
      "o": [
        "Young's modulus is the ratio of stress to strain within the elastic region, and it measures how stiff a material is",
        "Young's modulus is the product of stress and strain beyond the fracture point",
        "Young's modulus measures only the permanent plastic deformation after removing occlusal force",
        "Young's modulus is inversely proportional to the slope of the stress–strain curve"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">معامل يونج <span class=\"en-in\">E</span> بيوصف صلابة المادة، وبيتحسب من ميل منحنى الإجهاد والانفعال في المنطقة المرنة.</div><div class=\"explain-equation\" dir=\"ltr\">E = stress / strain</div><div class=\"explain-step\">في تقويم الأسنان والأسلاك (archwires) والحشوات، المادة اللي E بتاعها أعلى بتبقى أصلب وبتتشكل أقل تحت نفس الحمل.</div><div class=\"explain-step\">الـ E مش حاصل ضرب الإجهاد في الانفعال، ومش بيتقاس بعد الكسر أو في منطقة التشوه الدائم.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>معامل يونج E = stress/strain في المنطقة المرنة، وهو ميل منحنى stress–strain، وبيقول لنا المادة أصلب قد إيه. مش حاصل ضرب، ومش بيتقاس بعد الكسر.</div></div>"
    },
    {
      "n": 37,
      "e": "exp4",
      "q": "If two identical springs of constant k = 100 N/m are connected in series and subjected to a 200 g mass (g = 9.81 m/s²), what is the total extension of the combined system?",
      "o": [
        "3.924 cm",
        "1.962 cm",
        "0.981 cm",
        "7.848 cm"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">لما نعلّق سوستتين في التوالي، القوة واحدة في الاتنين، لكن كل سوستة بتستطيل لوحدها فالاستطالات بتتجمع.</div><div class=\"explain-equation\" dir=\"ltr\">1/k_eq = 1/k₁ + 1/k₂   ⟹   k_eq = 100 / 2 = 50 N/m</div><div class=\"explain-step\">الوزن اللي معلق = 0.200 × 9.81 = 1.962 N.</div><div class=\"explain-equation\" dir=\"ltr\">x = F / k_eq = 1.962 / 50 = 0.03924 m = 3.924 cm</div><div class=\"explain-step\">في التوازي العكس: k_eq = k₁ + k₂ = 200 N/m والاستطالة تبقى أقل.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>سوستتين في التوالي: k_eq = k/2 (أقل)، وفي التوازي k_eq = 2k (أكبر). بعد كده x = F/k_eq، وحوّل المتر لسنتيمتر.</div></div>"
    },
    {
      "n": 38,
      "e": "exp5",
      "q": "What is the physical definition of viscosity in a fluid?",
      "o": [
        "The upward buoyant force exerted by a fluid on an immersed object",
        "The ability of a fluid to diffuse through a semipermeable membrane",
        "A property of fluids that measures their internal resistance to flow under an applied tangential force",
        "The elastic restoring force of a solid wire under tension"
      ],
      "a": 2,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">اللزوجة (viscosity) هي مقاومة السائل الداخلية للسريان، يعني مقاومة طبقات السائل لبعضها لما تتحرك.</div><div class=\"explain-step\">بتظهر لما نطبق قوة مماسية (tangential force) على السائل، ووحدتها <span class=\"en-in\">Poise</span> في نظام CGS.</div><div class=\"explain-step\">اللزوجة مش قوة دفع أرخميدس، ومش قدرة على الانتشار عبر غشاء، ومش مرونة جسم صلب.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>اللزوجة = المقاومة الداخلية للسائل للسريان تحت قوة مماسية. مش قوة دفع، ومش انتشار، ومش مرونة صلبة.</div></div>"
    },
    {
      "n": 39,
      "e": "exp5",
      "q": "When a small steel sphere falls at constant velocity (v) through a long tube filled with glycerin, what three forces act on the sphere?",
      "o": [
        "Downward viscous force, upward gravitational force, and horizontal magnetic force",
        "Downward buoyant force, upward weight, and outward osmotic pressure",
        "Downward gravitational weight (W), upward buoyant force (F_b), and upward viscous drag force (F_η)",
        "Only downward gravity and upward electrostatic repulsion"
      ],
      "a": 2,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">الكرة بتسقط في الجليسرين، فعليها الوزن <span class=\"en-in\">W</span> لتحت، وقوة الدفع <span class=\"en-in\">F_b</span> لأعلى، وقوة اللزوجة <span class=\"en-in\">F_η</span> لأعلى.</div><div class=\"explain-step\">في أول السقوط الوزن أكبر فالكرة بتتسارع، ولما سرعتها تزيد قوة اللزوجة تزيد معاها.</div><div class=\"explain-step\">لما السرعة توصل للسرعة النهائية <span class=\"en-in\">terminal velocity</span> بيحصل اتزان القوى.</div><div class=\"explain-equation\" dir=\"ltr\">W = F_b + F_η</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>كرة بتسقط في سائل: الوزن W لتحت، وقوة الدفع F_b لأعلى، وقوة اللزوجة F_η لأعلى. عند السرعة النهائية W = F_b + F_η.</div></div>"
    },
    {
      "n": 40,
      "e": "exp5",
      "q": "According to Stokes' Law, what is the expression for the viscous drag force (Fη) acting on a small sphere of radius r moving at velocity v through a fluid of viscosity η?",
      "o": [
        "Fη = k·l",
        "Fη = (4/3)πr³ρg",
        "Fη = 2g(ρs − ρl)r²/9",
        "Fη = 6πηrv"
      ],
      "a": 3,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">قانون ستوكس بيوصف قوة اللزوجة (viscous drag) على كرة صغيرة بتتحرك في سائل لزج.</div><div class=\"explain-equation\" dir=\"ltr\">F_η = 6πηrv</div><div class=\"explain-step\">القوة بتزيد مع اللزوجة η، ونصف القطر r، والسرعة v.</div><div class=\"explain-step\">الاختيار C هو معادلة السرعة النهائية v مش القوة، والاختيار B هو الوزن/قوة الدفع، والاختيار A هو قانون هوك.</div><div class=\"explain-step\">وفي السؤال ده الرمز Fη ملون أخضر في كل الاختيارات، فمتعتمدش على اللون واقرأ المعادلة نفسها.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>قوة ستوكس F_η = 6πηrv. ولو السؤال عايز السرعة النهائية يبقى v = 2g(ρs − ρl)r²/(9η). متخلطش بين القوة والسرعة.</div></div>"
    },
    {
      "n": 41,
      "e": "exp5",
      "q": "Which instrument is used in the Stokes' Law experiment to accurately measure the diameter (D) of the small steel balls?",
      "o": [
        "Westergren pipette",
        "Micrometer",
        "Stopwatch",
        "Ammeter"
      ],
      "a": 1,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">قطر الكرة صغير جدًا (مليمترات)، فمحتاج أداة دقيقة بفتحة قياس متغيرة: الميكرومتر (micrometer).</div><div class=\"explain-step\">الأنبوبة Westergren بتاعت تجربة الترسيب، والساعة (stopwatch) للزمن، والأميتر للتيار الكهربي.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>كل أداة بتقيس حاجة واحدة: micrometer للقطر، stopwatch للزمن، Westergren pipette للترسيب. اقرأ اللي السؤال بيقيسه بالظبط.</div></div>"
    },
    {
      "n": 42,
      "e": "exp5",
      "q": "At terminal equilibrium (W = F_b + F_η), how does the terminal velocity (v) of a falling sphere depend on its radius (r)?",
      "o": [
        "v is directly proportional to r²",
        "v is directly proportional to r",
        "v is inversely proportional to r²",
        "v is independent of r"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">من اتزان القوى (W = F_b + F_η) ومعادلة ستوكس، بنطلع السرعة النهائية.</div><div class=\"explain-equation\" dir=\"ltr\">v = 2g(ρs − ρl)r² / (9η)</div><div class=\"explain-step\">البسط فيه r²، يعني السرعة بتتناسب طرديًا مع مربع نصف القطر، مش مع r نفسه.</div><div class=\"explain-step\">يعني لو نصف القطر اتضاعف، السرعة تبقى 4 أمثال، مش الضعف.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>في ستوكس السرعة النهائية بتتناسب مع مربع نصف القطر r² مش مع r. الفخ الشائع هنا: خلط r مع r².</div></div>"
    },
    {
      "n": 43,
      "e": "exp5",
      "q": "In the Stokes' Law experiment, when plotting terminal velocity v (y-axis, in cm/s) against the square of the sphere's radius r² (x-axis, in cm²), what is the slope of the resulting straight line?",
      "o": [
        "Slope = 2g(ρs − ρl)/(9η)",
        "Slope = 9η/[2g(ρs − ρl)]",
        "Slope = 6πη/g",
        "Slope = (4/3)π(ρs − ρl)"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">بنرسم v على المحور y و r² على المحور x، وده من معادلة السرعة النهائية.</div><div class=\"explain-equation\" dir=\"ltr\">v = [2g(ρs − ρl) / (9η)] · r²</div><div class=\"explain-step\">المعادلة على شكل y = الميل × x، فالميل = اللي جوه القوس.</div><div class=\"explain-equation\" dir=\"ltr\">Slope = 2g(ρs − ρl) / (9η)</div><div class=\"explain-step\">الاختيار B مقلوب (اللزوجة فوق)، والاختيار C ناقص r²، والاختيار D ناقص η.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>ميل الرسم v ضد r² = 2g(ρs − ρl)/(9η). ولو السؤال عايز اللزوجة اقلبها: η = 2g(ρs − ρl)/(9 × Slope).</div></div>"
    },
    {
      "n": 44,
      "e": "exp5",
      "q": "Why do we wait until the steel ball passes an upper mark A (placed well below the liquid surface) before starting the stopwatch to measure travel time to mark B?",
      "o": [
        "To allow the ball to reach the equilibrium state where W = Fb + Fη",
        "To allow the glycerin to cool down after the ball enters",
        "Because the buoyant force is zero near the top of the tube",
        "To dissolve the outer oxide layer of the steel ball"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">لما الكرة تدخل السائل، سرعتها مش ثابتة في الأول: الوزن أكبر من مجموع الدفع واللزوجة، فالكرة بتتسارع.</div><div class=\"explain-step\">كل ما السرعة تزيد، قوة اللزوجة تزيد معاها لحد ما القوى تتوازن.</div><div class=\"explain-equation\" dir=\"ltr\">W = F_b + F_η   ⟹   v = constant (terminal velocity)</div><div class=\"explain-step\">لو بدأنا العد من سطح السائل، الزمن هيبقى فيه جزء بتسارع وجزء بسرعة ثابتة، والسرعة المحسوبة تطلع غلط.</div><div class=\"explain-step\">عشان كده بنحط العلامة A تحت السطح بشوية، والعد يبدأ منها والكرة سابت تسارعها.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>بنبدأ العد من علامة A (تحت السطح) عشان الكرة تكون وصلت السرعة النهائية، فالزمن اللي بنقيسه يمثل سرعة ثابتة، مش مرحلة تسارع.</div></div>",
      "d": true
    },
    {
      "n": 45,
      "e": "exp5",
      "q": "If a steel sphere has a measured diameter of D = 0.40 cm and takes t = 5.0 s to fall a distance AB = 40.0 cm at terminal velocity, what are its r² and terminal velocity v?",
      "o": [
        "r² = 0.04 cm² and v = 8.0 cm/s",
        "r² = 0.16 cm² and v = 8.0 cm/s",
        "r² = 0.04 cm² and v = 200 cm/s",
        "r² = 0.20 cm² and v = 0.125 cm/s"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">أول خطوة: نصف القطر = القطر ÷ 2، وبعد كده نربّعه.</div><div class=\"explain-equation\" dir=\"ltr\">r = D/2 = 0.40/2 = 0.20 cm</div><div class=\"explain-equation\" dir=\"ltr\">r² = 0.20² = 0.04 cm²</div><div class=\"explain-step\">تاني خطوة: السرعة = المسافة ÷ الزمن.</div><div class=\"explain-equation\" dir=\"ltr\">v = AB / t = 40.0 / 5.0 = 8.0 cm/s</div><div class=\"explain-step\">الاختيار B بيستخدم D² = 0.16 بدل r²، والاختيار C بيقسم الزمن على المسافة (200) بدل المسافة على الزمن.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>في ستوكس: r = القطر ÷ 2 الأول، وبعدين r². والسرعة v = المسافة ÷ الزمن (مش العكس). أخطاء r مقابل D و v = t/AB هي الفخاخ الشائعة.</div></div>"
    },
    {
      "n": 46,
      "e": "exp5",
      "q": "In a Stokes' Law experiment using steel spheres (ρs = 7.6 g/cm³) falling in glycerin (ρ_l = 1.26 g/cm³, g = 980 cm/s²), the plotted graph of v (cm/s) versus r² (cm²) yields a slope of 150 cm⁻¹·s⁻¹. Calculate the coefficient of viscosity (η) of glycerin in Poise (g·cm⁻¹·s⁻¹).",
      "o": [
        "9.20 Poise",
        "2.15 Poise",
        "18.40 Poise",
        "0.92 Poise"
      ],
      "a": 0,
      "x": "<div class=\"explain-steps\"><div class=\"explain-step\">من ميل الرسم v ضد r² نقدر نطلع اللزوجة، بس لازم نقلب المعادلة.</div><div class=\"explain-equation\" dir=\"ltr\">Slope = 2g(ρs − ρl) / (9η)   ⟹   η = 2g(ρs − ρl) / (9 × Slope)</div><div class=\"explain-step\">فرق الكثافة = كثافة الصلب − كثافة الجليسرين = 7.6 − 1.26 = 6.34 g/cm³.</div><div class=\"explain-equation\" dir=\"ltr\">η = (2 × 980 × 6.34) / (9 × 150) = 12426.4 / 1350 ≈ 9.20 Poise</div><div class=\"explain-step\">لو استخدمت كثافة الصلب لوحدها أو نسيت القسمة على 9، الرقم يطلع غلط.</div><div class=\"explain-rule\"><span class=\"rule-tag\">إزاي تحل أي سؤال زي ده</span>لو الميل معاك: η = 2g(ρs − ρl) ÷ (9 × Slope). استخدم فرق الكثافة (ρs − ρl) مش كثافة الصلب لوحدها، والوحدات في CGS بتطلع Poise.</div></div>"
    }
  ]
};
