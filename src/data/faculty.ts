/**
 * ====== بيانات كلية الهندسة التكنولوجية - جامعة البلقاء التطبيقية ======
 * المصدر: موقع الجامعة (صفحات الكلية وأقسامها). لتعديل أي اسم أو تخصص عدّل السطر مباشرة.
 * آخر تحديث للهيئة التدريسية: مستخرج من صفحات "الكادر الأكاديمي" على موقع BAU.
 */

// ---------- التخصصات ----------
export type Major = {
  id: string;
  name: string;
  dept?: string;
  isNew?: boolean;
  desc: string;
  hours: string;
  topics: string[];
  careers: string[];
};
export type DegreeKey = 'bachelor' | 'technical' | 'diploma';

const MECH = 'الهندسة الميكانيكية';
const ELEC = 'الهندسة الكهربائية';
const CIVIL = 'الهندسة المدنية';
const CHEM = 'الهندسة الكيميائية';
const MECHA = 'هندسة الميكاترونكس';
const BSC_HOURS = 'حوالي 160 ساعة معتمدة (حسب الخطة الدراسية)';
const BSC_PHYS_HOURS = 'حوالي 132 ساعة معتمدة (حسب الخطة الدراسية)';
const TECH_HOURS = 'حوالي 132 ساعة معتمدة (حسب الخطة الدراسية)';
const DIP_HOURS = 'حوالي 72 ساعة معتمدة (حسب الخطة الدراسية)';

export const DEGREES: { key: DegreeKey; title: string; hint: string; majors: Major[] }[] = [
  {
    key: 'bachelor',
    title: 'بكالوريوس',
    hint: 'برامج البكالوريوس الهندسية',
    majors: [
      { id: 'me-bsc', name: 'الهندسة الميكانيكية (عام)', dept: MECH, desc: 'يركّز على تصميم وتحليل وتصنيع الأنظمة الميكانيكية، ودراسة القوى والحركة والطاقة والمواد وطرق الإنتاج.', hours: BSC_HOURS, topics: ['الستاتيكا والديناميكا وميكانيكا المواد', 'الديناميكا الحرارية وانتقال الحرارة', 'ميكانيكا الموائع', 'تصميم عناصر الآلات والتصنيع', 'الاهتزازات وأنظمة التحكم', 'الرسم الهندسي والـ CAD'], careers: ['مهندس تصميم ميكانيكي', 'مهندس صيانة وتشغيل مصانع', 'مهندس إنتاج وتصنيع', 'مهندس أنظمة تكييف وطاقة', 'القطاع الصناعي والخدمي'] },
      { id: 'me-thermal-hydraulic', name: 'هندسة الآلات الحرارية والهيدروليكية', dept: MECH, desc: 'يهتم بأنظمة الطاقة الحرارية والموائع والآلات الهيدروليكية مثل المضخات والتوربينات وأنظمة التدفئة والتبريد.', hours: BSC_HOURS, topics: ['الديناميكا الحرارية المتقدمة وانتقال الحرارة', 'ميكانيكا الموائع والآلات الهيدروليكية', 'المضخات والتوربينات والضواغط', 'أنظمة التدفئة والتبريد والتكييف', 'محطات القدرة والطاقة', 'تصميم وصيانة الأنظمة الحرارية'], careers: ['مهندس أنظمة حرارية/تبريد', 'مهندس محطات طاقة', 'مهندس مضخات وأنظمة موائع', 'صيانة المعدات الهيدروليكية', 'شركات الطاقة والصناعة'] },
      { id: 'me-autotronics', name: 'هندسة الأوتوترونكس', dept: MECH, desc: 'يجمع بين الميكانيك والإلكترونيات في أنظمة المركبات الحديثة، مثل التحكم الإلكتروني بالمحرك وأنظمة السلامة والأنظمة الكهربائية.', hours: BSC_HOURS, topics: ['أنظمة المركبات والمحركات', 'إلكترونيات السيارات والحساسات', 'أنظمة التحكم الإلكتروني بالمركبة (ECU)', 'أنظمة النقل والفرامل والأنظمة الكهربائية', 'تشخيص الأعطال والأنظمة المدمجة', 'المركبات الكهربائية والهجينة'], careers: ['مهندس أنظمة مركبات', 'تشخيص وصيانة مركبات حديثة', 'شركات السيارات ووكلاءها', 'مهندس أنظمة كهربائية للمركبات', 'مراكز الفحص والخدمة'] },
      { id: 'elec-power', name: 'هندسة القوى الكهربائية', dept: ELEC, desc: 'يتناول توليد الطاقة الكهربائية ونقلها وتوزيعها، وتصميم أنظمة القدرة الكهربائية وحمايتها وتشغيلها بكفاءة.', hours: BSC_HOURS, topics: ['دوائر وتحليل أنظمة القدرة', 'الآلات الكهربائية والمحوّلات', 'توليد ونقل وتوزيع الطاقة', 'حماية الأنظمة الكهربائية', 'الطاقة المتجددة وجودة القدرة', 'تحكم وأنظمة قوى'], careers: ['مهندس قوى كهربائية', 'شركات التوليد والتوزيع', 'مهندس صيانة كهربائية صناعية', 'تصميم لوحات وأنظمة كهربائية', 'مشاريع الطاقة المتجددة'] },
      { id: 'elec-comm', name: 'هندسة الاتصالات', dept: ELEC, desc: 'يركّز على أنظمة نقل المعلومات سلكياً ولاسلكياً، مثل الشبكات والاتصالات الخلوية ومعالجة الإشارات.', hours: BSC_HOURS, topics: ['معالجة الإشارات الرقمية والتناظرية', 'أنظمة الاتصالات السلكية واللاسلكية', 'الاتصالات الخلوية وشبكات البيانات', 'الهوائيات وانتشار الموجات', 'إلكترونيات الاتصالات', 'شبكات الحاسوب وأمنها الأساسي'], careers: ['مهندس اتصالات', 'شركات الاتصالات ومزوّدي الخدمة', 'مهندس شبكات', 'مهندس أنظمة لاسلكية', 'دعم وتشغيل أنظمة الاتصال'] },
      { id: 'elec-computer', name: 'هندسة الحاسوب', dept: ELEC, desc: 'يجمع بين عتاد الحاسوب والبرمجيات، ويشمل تصميم المعالجات والأنظمة المدمجة والشبكات وتطوير البرمجيات.', hours: BSC_HOURS, topics: ['بنية الحاسوب والمعالجات', 'الأنظمة المدمجة والميكروكنترولر', 'البرمجة وهياكل البيانات', 'شبكات الحاسوب', 'أنظمة التشغيل وقواعد البيانات', 'تصميم الدوائر الرقمية'], careers: ['مهندس برمجيات/أنظمة مدمجة', 'مهندس شبكات وحاسوب', 'تطوير عتاد وبرمجيات', 'شركات تقنية وتكنولوجيا معلومات', 'إنترنت الأشياء والأنظمة الذكية'] },
      { id: 'elec-network-security', name: 'هندسة أنظمة وأمن الشبكات', dept: ELEC, desc: 'يهتم بتصميم وإدارة شبكات الحاسوب وحمايتها، ويشمل أمن المعلومات ومراقبة الشبكات والتصدي للتهديدات السيبرانية.', hours: BSC_HOURS, topics: ['أساسيات الشبكات وبروتوكولاتها', 'أمن الشبكات والتشفير', 'إدارة أنظمة وخوادم', 'اختبار الاختراق ومراقبة التهديدات', 'جدران الحماية وأنظمة الكشف', 'أمن التطبيقات والبنى التحتية'], careers: ['مهندس أمن شبكات', 'محلل أمن معلومات', 'إدارة شبكات وبنى تحتية', 'مراكز عمليات أمن (SOC)', 'شركات الاتصالات وتكنولوجيا المعلومات'] },
      { id: 'mecha-bsc', name: 'هندسة الميكاترونكس', dept: MECHA, desc: 'تخصص تكاملي يجمع الميكانيك والإلكترونيات والتحكم والبرمجة لتصميم الأنظمة الذكية والروبوتات وخطوط الإنتاج المؤتمتة.', hours: BSC_HOURS, topics: ['التحكم الآلي وأنظمة التحكم', 'الحساسات والمشغلات', 'المتحكمات الدقيقة والأنظمة المدمجة', 'الروبوتات والأتمتة الصناعية', 'تصميم ميكاتروني متكامل', 'الـ PLC والقيادة الكهربائية'], careers: ['مهندس ميكاترونكس/أتمتة', 'مهندس روبوتات', 'تشغيل وصيانة خطوط إنتاج ذكية', 'تصميم أنظمة تحكم صناعية', 'المصانع وشركات التكنولوجيا'] },
      { id: 'chem-industries', name: 'هندسة الصناعات الكيميائية', dept: CHEM, desc: 'يركّز على العمليات الصناعية التي تحول المواد الخام إلى منتجات مفيدة، مثل الصناعات الدوائية والبترولية والمواد والبتروكيماويات.', hours: BSC_HOURS, topics: ['موازنة المادة والطاقة', 'عمليات الوحدة والانتقال', 'الديناميكا الحرارية الكيميائية', 'تصميم المفاعلات والمعدات', 'هندسة التآكل والمواد', 'التحكم بالعمليات الصناعية'], careers: ['مهندس صناعات كيميائية', 'مصانع الأدوية والبتروكيماويات', 'محطات معالجة المياه والصناعة', 'مراقبة جودة وإنتاج', 'شركات الطاقة والمواد'] },
      { id: 'civil-roads-bridges', name: 'هندسة الطرق والجسور', dept: CIVIL, desc: 'يهتم بتخطيط وتصميم وتنفيذ وصيانة الطرق والجسور ومرافق النقل، مع مراعاة السلامة والمواد والتربة وحركة المرور.', hours: BSC_HOURS, topics: ['مساحة وطرق', 'مواد إنشائية وميكانيكا تربة', 'تصميم الطرق والتقاطعات', 'تصميم الجسور والمنشآت الخرسانية', 'هندسة المرور والنقل', 'إدارة وصيانة مشاريع النقل'], careers: ['مهندس طرق وجسور', 'وزارات الأشغال والبلديات', 'شركات مقاولات وبنية تحتية', 'الإشراف على مشاريع النقل', 'مختبرات مواد وتربة'] },
      { id: 'physics', name: 'الفيزياء', dept: 'العلوم الأساسية العلمية', desc: 'يدرس القوانين الأساسية التي تحكم المادة والطاقة، ويبني أساساً علمياً في الميكانيك والكهرباء والمغناطيسية والفيزياء الحديثة.', hours: BSC_PHYS_HOURS, topics: ['ميكانيك كلاسيكي وكهرومغناطيسية', 'فيزياء حديثة وكمّية', 'بصريات وإلكترونيات', 'فيزياء حرارية وإحصائية', 'مختبرات فيزيائية متقدمة', 'طرق رياضية في الفيزياء'], careers: ['التعليم والبحث العلمي', 'مختبرات وضبط جودة', 'دعم فني وتقني علمي', 'استكمال دراسات عليا', 'تطبيقات صناعية وطاقية'] },
    ],
  },
  {
    key: 'technical',
    title: 'تقني',
    hint: 'برامج البكالوريوس التقني',
    majors: [
      { id: 'elec-energy-tech', name: 'تكنولوجيا الطاقة الكهربائية', dept: ELEC, desc: 'برنامج تطبيقي يركّز على تشغيل وصيانة أنظمة الطاقة الكهربائية والمعدات الكهربائية في المنشآت الصناعية.', hours: TECH_HOURS, topics: ['تركيبات وأنظمة كهربائية', 'آلات كهربائية ومحولات', 'حماية وتشغيل شبكات', 'طاقة متجددة تطبيقية', 'لوحات تحكم ومقاولات', 'سلامة كهربائية'], careers: ['فني/مهندس تقني طاقة كهربائية', 'صيانة منشآت صناعية', 'شركات توزيع كهرباء', 'تركيب أنظمة شمسية', 'مشرف أنظمة كهربائية'] },
      { id: 'me-ev-hybrid-tech', name: 'تكنولوجيا خدمة المركبات الكهربائية والهجينة', dept: MECH, desc: 'يؤهل الطلبة لصيانة وتشخيص أنظمة المركبات الكهربائية والهجينة، بما فيها البطاريات والمحركات وأنظمة الشحن والتحكم.', hours: TECH_HOURS, topics: ['أنظمة الدفع الكهربائي والهجين', 'بطاريات وإدارة طاقة', 'محركات كهربائية للمركبات', 'أنظمة شحن', 'تشخيص أعطال إلكتروني', 'سلامة الجهد العالي'], careers: ['تقني مركبات كهربائية/هجينة', 'وكلاء سيارات ومراكز خدمة', 'تركيب وصيانة شواحن', 'دعم فني لمركبات الطاقة الجديدة', 'ورش متخصصة'] },
      { id: 'me-hydraulic-heavy-tech', name: 'تكنولوجيا الأنظمة الهيدروليكية في الآلات الثقيلة', dept: MECH, desc: 'يركّز على تشغيل وصيانة الأنظمة الهيدروليكية والهوائية في الآلات الثقيلة والمعدات الإنشائية والزراعية.', hours: TECH_HOURS, topics: ['دوائر هيدروليك ونيوماتيك', 'مضخات وصمامات ومشغلات', 'صيانة آليات ثقيلة', 'أنظمة نقل قدرة', 'تشخيص أعطال المعدات', 'سلامة تشغيل المعدات'], careers: ['تقني هيدروليك وآليات ثقيلة', 'شركات مقاولات وإنشاءات', 'صيانة معدات زراعية وصناعية', 'مشرف ورش معدات', 'شركات معدات ثقيلة'] },
      { id: 'civil-interior-tech', name: 'تكنولوجيا العمارة الداخلية', dept: CIVIL, isNew: true, desc: 'يهتم بتصميم وتنفيذ الفراغات الداخلية من الناحية الوظيفية والجمالية، مع دراسة المواد والإضاءة والتشطيبات والبرامج التصميمية.', hours: TECH_HOURS, topics: ['أساسيات التصميم الداخلي', 'مواد وتشطيبات', 'إضاءة وألوان', 'رسم معماري وبرامج تصميم (CAD/3D)', 'أثاث وتفاصيل تنفيذية', 'إعداد مخططات وكميات'], careers: ['مصمم/تقني تصميم داخلي', 'شركات ديكور وتشطيب', 'مكاتب هندسية ومعمارية', 'إشراف تنفيذ داخلي', 'عمل حر في التصميم'] },
    ],
  },
  {
    key: 'diploma',
    title: 'دبلوم',
    hint: 'الدبلوم (الشهادة الجامعية المتوسطة)',
    majors: [
      { id: 'me-ac-refrigeration', name: 'التكييف والتبريد', dept: MECH, desc: 'يؤهل الطالب لتركيب وصيانة أنظمة التكييف والتبريد والتجميد، وفهم دورات التبريد ومكونات الأنظمة.', hours: DIP_HOURS, topics: ['دورات التبريد والتكييف', 'تركيب وحدات تكييف', 'صيانة أعطال التبريد', 'كهرباء تكييف وتحكم', 'وسائط تبريد وسلامة'], careers: ['فني تكييف وتبريد', 'شركات صيانة وتركيب', 'المشاغل والمنشآت', 'العمل الحر'] },
      { id: 'me-electromech-maint', name: 'الصيانة الكهروميكانيكية', dept: MECH, desc: 'يركّز على صيانة المعدات التي تجمع بين الأجزاء الميكانيكية والكهربائية في المصانع والمنشآت.', hours: DIP_HOURS, topics: ['صيانة ميكانيكية وكهربائية', 'محركات وأنظمة نقل حركة', 'قراءة مخططات', 'تشخيص أعطال', 'سلامة مهنية'], careers: ['فني صيانة كهروميكانيكية', 'مصانع ومنشآت', 'فرق صيانة ميدانية', 'مشرف صيانة'] },
      { id: 'me-ev-maint', name: 'صيانة المركبات الكهربائية والهجينة', dept: MECH, desc: 'يعلّم أساسيات صيانة المركبات الكهربائية والهجينة وتشخيص أعطالها والتعامل مع أنظمة البطاريات والمحركات الكهربائية.', hours: DIP_HOURS, topics: ['أساسيات المركبات الكهربائية', 'بطاريات وأنظمة شحن', 'محركات كهربائية', 'تشخيص أعطال', 'سلامة الجهد العالي'], careers: ['فني مركبات كهربائية', 'مراكز خدمة ووكلاء', 'ورش متخصصة', 'دعم فني شواحن'] },
      { id: 'me-hydraulic-heavy-diploma', name: 'هندسة النظم الهيدروليكية والآليات الثقيلة', dept: MECH, desc: 'يقدّم مهارات عملية في تشغيل وصيانة النظم الهيدروليكية والآليات الثقيلة المستخدمة في البناء والنقل.', hours: DIP_HOURS, topics: ['هيدروليك أساسي', 'صيانة آليات ثقيلة', 'دوائر قدرة موائع', 'تشخيص أعطال', 'تشغيل معدات'], careers: ['فني آليات ثقيلة', 'شركات مقاولات', 'ورش معدات', 'مواقع إنشاءات'] },
      { id: 'me-renewable-energy', name: 'تكنولوجيا الطاقة المتجددة', dept: MECH, desc: 'يتناول أساسيات أنظمة الطاقة الشمسية والرياح والطاقة المتجددة، مع تطبيقات عملية في التركيب والتشغيل.', hours: DIP_HOURS, topics: ['خلايا وأنظمة شمسية', 'تخزين طاقة وبطاريات', 'تركيب وتشغيل', 'كفاءة طاقة', 'سلامة أنظمة الطاقة'], careers: ['فني طاقة شمسية', 'شركات طاقة متجددة', 'تركيب أنظمة منزلية/تجارية', 'صيانة أنظمة طاقة'] },
      { id: 'elec-networks-diploma', name: 'الاتصالات وشبكات الحاسوب', dept: ELEC, desc: 'يركّز على تركيب وتشغيل شبكات الحاسوب وأنظمة الاتصالات الأساسية وصيانتها.', hours: DIP_HOURS, topics: ['أساسيات شبكات', 'تمديد وتركيب شبكات', 'أجهزة سويتش/راوتر', 'اتصالات أساسية', 'صيانة ودعم فني'], careers: ['فني شبكات', 'دعم فني IT', 'شركات اتصالات', 'تركيب شبكات مؤسسية'] },
      { id: 'elec-energy-diploma', name: 'تكنولوجيا الطاقة', dept: ELEC, desc: 'يقدّم معرفة عملية في مجال الطاقة الكهربائية ومصادرها وتشغيل المعدات الكهربائية الأساسية.', hours: DIP_HOURS, topics: ['أساسيات كهرباء وقدرة', 'معدات كهربائية', 'تمديدات', 'قياسات كهربائية', 'سلامة'], careers: ['فني كهرباء/طاقة', 'منشآت صناعية', 'شركات خدمات كهربائية', 'صيانة عامة'] },
      { id: 'elec-installations', name: 'المعدات والتركيبات الكهربائية', dept: ELEC, desc: 'يهتم بتمديدات وتركيبات الأنظمة الكهربائية في المباني والمنشآت، وقراءة المخططات وتنفيذ أعمال الصيانة.', hours: DIP_HOURS, topics: ['تمديدات منزلية وصناعية', 'قراءة مخططات كهربائية', 'لوحات توزيع', 'حماية وتأريض', 'صيانة كهربائية'], careers: ['فني تركيبات كهربائية', 'مقاولات كهرباء', 'صيانة مباني', 'مشرف أعمال كهربائية'] },
      { id: 'elec-ai-robotics', name: 'هندسة الذكاء الاصطناعي والروبوتات', dept: ELEC, desc: 'يعرّف الطالب بأساسيات الذكاء الاصطناعي والروبوتات والأنظمة الذكية وتطبيقاتها العملية.', hours: DIP_HOURS, topics: ['أساسيات روبوتات', 'حساسات ومتحكمات', 'مبادئ ذكاء اصطناعي', 'برمجة تطبيقية', 'أنظمة ذكية'], careers: ['فني روبوتات/أنظمة ذكية', 'دعم مشاريع أتمتة', 'مختبرات تقنية', 'استكمال دراسة'] },
      { id: 'civil-arch-interior', name: 'هندسة العمارة والتصميم الداخلي', dept: CIVIL, desc: 'يجمع بين أساسيات التصميم المعماري والتصميم الداخلي، وإعداد الرسومات والتشطيبات للمباني والفراغات.', hours: DIP_HOURS, topics: ['رسم معماري', 'تصميم داخلي أساسي', 'مواد وتشطيبات', 'برامج رسم', 'تفاصيل تنفيذ'], careers: ['رسّام معماري/مصمم داخلي مساعد', 'مكاتب هندسية', 'شركات تشطيب وديكور', 'إشراف موقع'] },
      { id: 'civil-building-tech', name: 'تكنولوجيا إنشاء وصيانة المباني', dept: CIVIL, desc: 'يركّز على طرق تنفيذ المباني ومواد البناء وأعمال الصيانة والإشراف الميداني على المشاريع.', hours: DIP_HOURS, topics: ['مواد بناء', 'تنفيذ مباني', 'قراءة مخططات', 'حصر كميات أساسي', 'صيانة مباني'], careers: ['فني إنشاء مباني', 'شركات مقاولات', 'إشراف ميداني', 'صيانة منشآت'] },
      { id: 'civil-surveying', name: 'مساحة الطرق وحصر الكميات', dept: CIVIL, desc: 'يؤهل الطالب لأعمال المساحة والرفع المساحي وحساب كميات المواد وإعداد كشوف الكميات للمشاريع.', hours: DIP_HOURS, topics: ['مساحة ورفع مساحي', 'استخدام أجهزة مساحة', 'حصر كميات', 'جداول كميات ومواصفات', 'تطبيقات طرق'], careers: ['فني مساحة', 'مكاتب هندسية ومقاولات', 'مشاريع طرق وبنية تحتية', 'حساب كميات'] },
      { id: 'chem-industries-diploma', name: 'تكنولوجيا الصناعات الكيميائية', dept: CHEM, desc: 'يقدّم أساسيات العمليات الكيميائية الصناعية والعمل المخبري وتشغيل وحدات الإنتاج في المصانع الكيميائية.', hours: DIP_HOURS, topics: ['عمليات كيميائية أساسية', 'مختبرات صناعية', 'تشغيل وحدات إنتاج', 'سلامة كيميائية', 'مراقبة جودة'], careers: ['فني صناعات كيميائية', 'مصانع ومواد', 'مختبرات جودة', 'محطات معالجة'] },
      { id: 'industrial-control-tech', name: 'تكنولوجيا التحكم الصناعي', desc: 'يركّز على أنظمة التحكم الصناعي والحساسات والمشغلات والمتحكمات المنطقية القابلة للبرمجة (PLC) المستخدمة في المصانع.', hours: DIP_HOURS, topics: ['PLC وتحكم صناعي', 'حساسات ومشغلات', 'كهرباء صناعية', 'دوائر تحكم', 'تشخيص أعطال'], careers: ['فني تحكم صناعي', 'مصانع وخطوط إنتاج', 'صيانة أنظمة أتمتة', 'لوحات تحكم'] },
      { id: 'industrial-cim', name: 'التكنولوجيا الصناعية المحوسبة', desc: 'يهتم باستخدام الحاسوب في تشغيل ومراقبة العمليات الصناعية وتحسين الإنتاج ضمن بيئات التصنيع الحديثة.', hours: DIP_HOURS, topics: ['تصنيع محوسب', 'تشغيل آلات CNC أساسي', 'مراقبة عمليات', 'رسم وتصميم مساعد', 'جودة إنتاج'], careers: ['فني تصنيع محوسب', 'مصانع حديثة', 'تشغيل خطوط إنتاج', 'دعم فني صناعي'] },
      { id: 'aero-structures-engines', name: 'هندسة هياكل ومحركات الطائرات', desc: 'يتناول أساسيات هياكل الطائرات ومحركاتها وأنظمة الصيانة والفحص وفق متطلبات سلامة الطيران.', hours: DIP_HOURS, topics: ['هياكل طائرات', 'محركات طائرات أساسيات', 'مواد طيران', 'فحص وصيانة', 'سلامة طيران'], careers: ['فني هياكل/محركات طائرات', 'شركات صيانة طيران', 'دعم فني جوي', 'ورش معتمدة'] },
      { id: 'aero-nav-comm', name: 'هندسة نظم الملاحة والاتصالات في الطائرات', desc: 'يركّز على أنظمة الملاحة والاتصالات الإلكترونية في الطائرات ومبادئ تشغيلها وصيانتها.', hours: DIP_HOURS, topics: ['أنظمة ملاحة جوية', 'اتصالات طيران', 'إلكترونيات طائرة', 'فحص وصيانة أنظمة', 'إجراءات سلامة'], careers: ['فني إلكترونيات/اتصالات طيران', 'صيانة أنظمة طائرات', 'شركات طيران وخدمات أرضية', 'دعم فني أنظمة ملاحة'] },
    ],
  },
];

export const majorSlug = (id: string) => encodeURIComponent(id.trim());

export const findMajor = (slug: string): { major: Major; degree: { key: DegreeKey; title: string; hint: string } } | undefined => {
  const id = decodeURIComponent(slug).trim();
  for (const d of DEGREES) {
    const major = d.majors.find((m) => m.id === id || m.name === id);
    if (major) return { major, degree: { key: d.key, title: d.title, hint: d.hint } };
  }
  return undefined;
};

export type GroupKey = 'eng' | 'sci' | 'hum';
export type RankKey = 'prof' | 'assoc' | 'asst' | 'lect' | 'ta' | 'dr';
export type Teacher = { name: string; rank: RankKey; dept: string; group: GroupKey; role?: string; profile?: string; photo?: string };

export const GROUPS: { key: GroupKey; title: string }[] = [
  { key: 'eng', title: 'الأقسام الهندسية (العلمية)' },
  { key: 'sci', title: 'العلوم الأساسية العلمية' },
  { key: 'hum', title: 'العلوم الأساسية الإنسانية' },
];

export const RANK_LABEL: Record<RankKey, string> = {
  prof: 'أستاذ',
  assoc: 'أستاذ مشارك',
  asst: 'أستاذ مساعد',
  lect: 'مدرس',
  ta: 'مدرس مساعد',
  dr: 'دكتور',
};

type Row = [RankKey, string, string?, string?, string?]; // [الرتبة، الاسم، منصب، رابط الملف الأكاديمي، صورة]
const make = (group: GroupKey, dept: string, rows: Row[]): Teacher[] =>
  rows.map(([rank, name, role, profile, photo]) => ({
    name,
    rank,
    dept,
    group,
    ...(role ? { role } : {}),
    ...(profile ? { profile } : {}),
    ...(photo ? { photo } : {}),
  }));

export const teacherSlug = (name: string) => encodeURIComponent(name.trim());

export const findTeacher = (slug: string): Teacher | undefined => {
  const name = decodeURIComponent(slug).trim();
  return TEACHERS.find((t) => t.name === name);
};

export const TEACHERS: Teacher[] = [
  ...make('eng', 'قسم الهندسة الميكانيكية', [
    ['prof', 'عمر بدران', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=nVG3/Srq57xSbaqApgXoEA=='],
    ['prof', 'محمد الحسن', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=b4xqVQDP684qLD8oF3L3lQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=QCHCdyVy+4MHEFMELBBDZxSf2pkxrtHqctXJU+/9vqQ=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'جمال جابر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=PWKBVSg9tgobekqyVPQjpQ=='],
    ['prof', 'غازي المراحله', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=6hSy+KqlpR5b/zJdC0c4WQ=='],
    ['prof', 'ممدوح البصول', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=IwD8DDtiAaGyhy8xzJi50Q==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=eTtZRsFMvrWiQuEdwmwAKmkM69SV8rjbNBAf5sIgK30=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'فراس القرعان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=u6Ge0g/nXywTERGdRG5saQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=yOXwhzOMTFr5+JMTSOW9W79Alz5fL4m+tVjy961tBU4=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'خليل ابوشقير', 'تكليف قائم بأعمال مدير مركز الرصد البيئي', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qprSp8Z2of9dxOLcvdX9mw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=iWUsFAzZLJSD3RiV+Wxu7EcSeIkaZpOwbPjNNkvF/wk=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'محمد الدباس', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kCOqjaVjEwTuH1kdwK8V4g=='],
    ['prof', 'محمد غيث', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=R2j+IVNV+gsGLF4+FUX+cA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=g/EkmY2b541jdbKDGoMt1wbUso9xrYhjzyE0ccJiySE=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'احمد عيال عواد', 'عميد أكاديمية الامير الحسين بن عبدالله الثاني للحماية المدنية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=WDt+Uj2bEm1FRYsKinbsTA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=BB6BklvYHiNdNEbR5zO9TFJ2rveU4e+JeA+5CWt49TI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'عبدالرزاق الشقيرات', 'عميد كلية الهندسة التكنولوجية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=UWYYfMAJIe6pJi2FshZghg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=mDuRotwMrUUh4/SvpMkhuuWU8HsJGek9PoyQ3J9wcKI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'سليمان ابوعين', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=RPw9ZVgf94vRNu5UtIH6TQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=+gwRvfWrC3Z8wr1A/NpldaMvxL3CUUr8raWh+ZKjV5E=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'وليد المومني', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=aMaIEq8AdcPN1CVklW22rw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=92JsT59mIiqvRO9kqqp3/T+tB2h/Ls8sd9n0JwZCex0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'ايمن العلاوين', 'تكليفه مدير مركز التطوير وضمان الجودة', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=T2g1cA1+uvpKsbrSh1AQLA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=k1m4igwVqZc7HaFzqetTJlkLYTvD1Ex6ax9IbZ2GYhE=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'تيسير ابو رحمه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=+TdWG7ltet11h5PkCkxOvA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=UFMopIa4P5nB66lbJH80zKYQQzcqaih/WR3GhQ6Fiao=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'جميل حداد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=n/RaMutu3iKEl1zbTXo7HQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Es0koTMXUkxiIuoN1XAU15IESKApw9W6IoebIK780BU=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'فادي الفقس', 'تكليفه مساعد عميد البحث العلمي والابتكار لشؤون لتطوير والجودة', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=2/aDRZJCy5ca0JHyrsvL3g==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=15Jf0imUFXCYwdJCS+SCKPOMZqYk4R0oAuXjaOyHb9k=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'عبدالله عليمات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=i0fLVJmlZuGzI2JwYtE4Aw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=pgVPTo2QHpefRY1F17oSKsuCPrigRpkoYNC8jU9NaKA=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'حسين المعايطة', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=bB4iFve04j1mSPoFjRSogA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=zmAD1IWmSi5X8cF+xws/kjU3iVWCRRxav3QSMm/lLus=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'عبدالسلام الصباغ', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=FKcrhtfXb2Dwgy/AzvZJwQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=CC518UUB4FCmifwwNDnRV92IEuNDulgxYfh3sBI/td0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'عمر القرعان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=PmKN7tlrQmd9Bkammq5TQw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=rLWJAXn1yIW5IColrV1D8w0n9KGH8WpFbMwTWVikdxs=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'مهند الرواشده', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qfWPlzbbujYKrZE77F/ICQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=yZBN4sPAfXF6JXX6an6ApRR3gr9ky8g1VeCGydAEBfI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'دانا خادم الجامع', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=DfVeB5JPP4j7HtB1NiTgFw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=E0QBON4KbHTs8pkJ/LD7jYRXJ3SPfKEd5CgeYHKvUn8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'عاصم الكراسنه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=jWBwsfE9nQpkWJwk6LwVyg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=8kVgqhgQgS31gXoAeNVioOujmb3ovB3aAojJYtmjhmQ=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'صخر العقباوى', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=GmuGg8ys2DRQVpCJCPVr/Q=='],
    ['ta', 'عبدالله الجبور', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=cPonGqLLFeU6wmkz9LTaKg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=a3D3kdtVA+YD4aC3PR8BKFBewd7TIc5brv/qiy+2eRg=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'هشام المجفت', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Eo1YnZV7ffqcnwJhmOb7vQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Rk6xGYjGVvs2RtkREz6r3H+raD9L2pqE6YqlZK9OfWg=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'محمدنور الشريفين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=+vTNaQJeXY4PXG/Y4VqprQ=='],
    ['ta', 'ابراهيم خريس', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=mNvZAaZJDNEDLqHuqgtGkQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=TyXQlUGrBso1mn8KCUgAkp73axPCkRO3rq+PYwU+/BI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
  ]),
  ...make('eng', 'قسم الهندسة الكهربائية', [
    ['prof', 'يوسف الطوس', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=b3HyrJ5wBQomX5Zb+IDJMA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=5B594zW9gdS9s3Hd5ZVqMQON0pJbBBrbM7LUO9x7Stw=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'عبدالرحمن الزبيدي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=RLYJ9tUmOL0ZdOTqxk/kpQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=JSxOiGMhJG3buSznd5ovyF6eiIVkj8cKQTaD9837flg=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'جميل العزه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=ILthC9iDG1Dnp6s/UpWrFA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=HPOzyl2IsIOfe+IZNrxiqBn84sHGs1eEaah9s/BosfM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'ماجد الدويري', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=W8CayB26AdDOzv8vWZlgzw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=QH3nIuS1huW6mzcDCECtBn5qrIPuAP7c5PO3agM3AYg=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'علي الدلابيح', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=CbEQx6mibvQzdDyq/g7t5w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=uUev58TgkkeWl00HZEOmEDZgKAAGp/bKc6pjGLRXBOg=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'احمد شرادقه', 'نائب عميدكلية الهندسة التكنولوجية للشؤون الادارية والمالية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=TERM9I4sNcxh67qws/DlEw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Iy+2TElVH/lRzyhjy/1bDTX59Y3MiJmJnTl+NjA/gpI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'بلال ايوب', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=XM4qNpkUzDTfLCEBL9nVKQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=FrGbpYUoSD+pm8dNsUB9Q7crK6JGmLBTa9G/78y7eQc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'ايمن الرواشده', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qUlh0E7I5goNZxS2a6f6WQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=JNLmJd3vr+FeA6Nr0RKw5ljnrWVq1wYeT+liW1g/Brs=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'فاروق الطويل', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=9Bieu37g0SnSPsek9SAvyg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=aiZV4iI7oOX+b4VNN1fkQVU1Cj9oQlAh8Hyk5JydCGs=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'رشاد رصرص', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=wOVLwjrf5+Zuog+ktszDMg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=bfWN2tfvk5FmVus4vKBA200UWMQA2UhtJB8Zg3oKaig=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'انس قطيشات', 'مساعد عميد كلية الهندسة التكنولوجية للتكنولوجيا والذكاء الاصطناعي والتعليم التقني', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Muq0xZz0E3pz4/wvOwtF+w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=dJ5S5QimfsUzS5/A2aL9rzrzHov7WYAYdohCuCigkSU=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'عماد عوادة', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=krdO44dbZT+nQsFTOB8MlA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=TSXdc6ZRNRjsDu4gmcGazoeV0pMf/3gFwwZ2MHN8hL0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'جهاد عبدالجليل', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kmklGJqwP/8soEVLatmw0A==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=kb3wBnmAgGvspJ9hDl3Z8mOaQLYIHXKtVGK/IFTHuPc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'خلف الزيود', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=CusJwh9/X5ZJH7HQ1X1HpQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Fpu9pOSbCmhkx4ifhS+xBZzTRkgjaub8jACx59TjIjo=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'مهدي نصيرات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=4ZOwQNtXfcIVyXIGZ/g62A==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=upssMgoIsbegPXSJIeGMW6yCKxv7tdAusHc53vEJRxU=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'امجد هندي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=mywsBXo/peZHanAVqxDuqQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=nK5xaxA5nZNE+uWWpVZkR3m0Tpiy3985exjKWufxtNs=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'طارق علاونه', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=a5AHXAWx9gCzeEq8ZcwQgA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Pw/GygLXxbin0qSbI/o3O4am3Gm4OCooxMhLKxERL28=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'فايق الربيع', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=7GbMBvyTNK6tuTPnCKpl0w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=GU8xwnCoF1JvG2vuKMjsvX6L2LcyoxRyVSchsRfx++8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'اشرف الشرعه', 'تكليفه مساعد عميد كلية الهندسة التكنولوجية للشؤون الطلابية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=ngL+GCdzruMxwUN+MtFTPw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=MHTP+LFkmkE1k5rmYsYUl4NbSOURM+XKS7IJPV5yCns=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'جودت الكساسبه', 'تكليفه مدير المركز الوطني للتدريب وتأهيل المدربين', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=NX5SiqHBrXFRb2sjosxP7g==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=kwGM4hbrQajzdfZSuXXisXUkMA0O7JYOupcJ1tJQ/bs=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'لؤي السباتين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Ou91IVfpRUHRMvEbral0hw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=0cmJ+RXMc2t6C+wL86bbj7CJ1xf1LHJU6bAd1Ey4Aec=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'علي محمد علي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=I6VEZ95HzewoM99pu8BUAQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=NnNadvKFxLH5zOY8gkTQktHaKCxFZ5HjNbssX8TSpQE=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'عماد النوافعه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=oa7hV9vrzfNsGERECLdftg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=2o+Ax0UYbRX7S1Gg7NRuVTF1Sat6+WtEg+2R1TqDEpo=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'محمد عتوم', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=5kdSLKH7hfrFCydlx/sQsg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=cnlaOiUIzfsmS1d3VmzYh0Tk80Ku1j8HHKnzZ6AfCsc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'احمد ابو خضره', 'تكليفه مساعد العميد لشؤون التطوير والتدريب والجودة', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=EGfBlx31A1NGQjj0nmt1sA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=PgrKW5OnPdBKdkhEDvoC0edFro0fvNEoPgj97mWfPPI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'ياسين الشبول', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=6DrT0AVfTHvLcJDMBixc6w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=o/zsZhqra2atPrnuArRgTluEat2xt60JlCc5WxG0/zM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'انور الفليح', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=5b87TAOiKJaKz3JfRyYvbg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=a/IjAnF0Jk/qwr6aBJNl5KD2n0GovLlfeQ/W46L4U/w=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'رفيده شمروخ', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=KfSJJusUivHemtR938nFUA=='],
    ['lect', 'خوله عمر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Ne4+7okafgCCPlGK1SvtIg=='],
    ['lect', 'روز القاسم', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=QXMotFHC4I578gSob8P7kQ=='],
    ['lect', 'مازن ابو زاهر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=b1Q9wXRHnjWnlPSC8PDMbg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=6mUHcOiTRtVxBcnDqXjJTiKaxsJVSjbooRoACrDa8N8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'سماح مساعده', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Mfuh4h4nxzcnSFMa1JQkiQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=L0GWTHmBiLqH1cppX/RADQbj9fKI4Duz3E+tYs5atVk=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'نوال الزبن', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=TfS/PB86ZNJ7nFt2a0BdVw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=xlTq7tiRLfbTExawGn1KgJdD/hTZSHjISJiu9n0FmV8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'سارا العمري', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=tnq7n7lH7kvORrKr72aJDQ=='],
    ['ta', 'مازن حمدان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=/776gs6YBUZNJit3pTWvnQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=OlH/fppokRbtaLxFLPliLnLweo75zui/nDX2nBovu7s=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'بسام صبيح', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=WBxjeE70Z/7N/upFweasQw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=4ikrAWHLVTxDit/AeaZZtOXB4vLutdXsLMXFeb54RpM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'عبدالله الزعبي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=23uC7uHFepCHdglENWjqOA=='],
    ['ta', 'صفاء المقبل', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=3k4Fmt03HWCLHs4MB7DXNA=='],
    ['ta', 'الفيرا الدويري', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=EmQfXjf9f9V/wzKPxK0eDQ=='],
  ]),
  ...make('eng', 'قسم الهندسة المدنية', [
    ['prof', 'زياد ابوحمته', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=2mVd2VhL7Cnl7ScpDkd4Ew==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=lg6ii9HoMcPKttiFlmn9/Arh61Fo5UQ63zQP+P/wof0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'وليد بني سلامه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=vGL/tKygKvVx5rPsiQpbFQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=cX7Vw9PcjdAh0aThJPvB5u16EAy3zN3y0igZkZHhHnQ=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'رائد الشرع', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=RNRpng+jRGmnAIlCRuGGaA=='],
    ['prof', 'نافذ عبدالهادي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=98QlIAAb5R9UVOlzlkzh7w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=7LnmSOG2XS3Dim+m2cZLTK0xohWNcnzK0oGqzTsID8Q=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'محمد عواد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=OO7IHqcs356wsau5LgU0mA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=wMrVJTTACdfKuMMx7PhEakbRwK6L25q9BEdRDq8Ylsc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'امجد ياسين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=luNF/WzPIybslZtcldu5tg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=VkKSL1oa5oKg7WnSu4yJ/4Zo5uHVq3lC1YhQ5bJqxjM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'عمر قطيشات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=D1TFYf5GLMuWcKE0oInQOg=='],
    ['assoc', 'عيد السهاونه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=1MFxcn+MNFT0hxP1Qls/+Q==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=V2wGRkn0RonDgMM+Qqwj/pkjLIsHjsD4ZiBq17XH3hw=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'جمال العدوان', 'تكليفه مدير دائرة الهندسة في وحدة اللوازم والاشغال', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=d05Vn7W5AFrLHE+U8Fp/zw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=JVtWU3kayjEzRBE0WOp5T2IjfM8Oa5B1dRxTqgYesto=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'احمد ملكاوي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=gU1H+jHkRbVn1XMgyOR6UQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=hV3Uc66dKGhG2zan73cnarvLD47WBeU6TFOXXnfkRgc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'دانا ابو ديه', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=I2dmOxaaPhcKw2czkFWeNw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=TemgPQVByYfqVQqepIsqsM9QDWIQreyT1OZmrcglyiQ=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'فاروق مرقه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=jrnByQeZsTJ5so+BTPkmNw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=laiaTcO613L0R6ZokUYXpXZS92qkn3P8KT/Wc3Ii3XU=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'يسرى الحديدى', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=9cTHOBOKwadLXFxe+zRJdQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=o9inST7Rj3VOr9nrBbfhlPAasxxEGDO23Ioya0n0cE0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'اماني الطعامسه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=cf30VJ1uS0RuHAnV0qDDNA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=ZJuOaoqrBtvFKKu0sVBtt7XwCE/y2FHEBpnJeYL8eQc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'سلام الكساسبة', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=1mEQ1hVp3q3By0vfSWCrFg=='],
    ['lect', 'دانا عبد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=DEytxmjKNFhDOaZSJljHZg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=pJgZ9gysgsaC5V/NjnQI1pAbTKXDmoyZkOk1f2tLt4Q=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'اسلام الخرابشة', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=/IW0Wa8R0CZy1MteVCumDQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=tul/UZUPqt7L+7AKTkcE48v7WKyiqYz8RTLmeGIOcpY=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'علي المحاميد', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=SUDsEL53ZAQ/GOdqVev2PQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=RVWBWvphA1PUzS/l19CNzmweOq8akJni1bgn3Zr4+Tw=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'الاء ابو رمان', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=l307cf6WMZdirU0fnhVpmg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=js4QFJeOSyfGaT8L83JJ4YmnkwX5fQt/LcpC6sCOaJ8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'انس الزيود', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=2b3P2TmWTz3KLvAa+RQuMA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=DBzIkyztarT+n6BkIkAhxal/HPz30niAVlj4WjxyA9U=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'رهف الحناقطه', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=VcuLU9+164bDaG5A6E3Hsg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=TNLctM4eKtJ/YZSw/lFD0S+EuC6Z9ff+Pb1bU410VY4=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'هدى قبلان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=ym+M7QGivUgp1MYqpce0Gg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=RLsrTB9ivqZsyfCpR4caUozderlU8YDMFxN7oIIqAyM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
  ]),
  ...make('eng', 'قسم الهندسة الكيميائية', [
    ['dr', 'زكريا القضاه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kXALbkxHoJBAdoyib4FyrQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=P/G64zhxuSUnsvYlZrXSNxNFvg+jCCgK2behRs+S8Cw=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'وعيد عمر', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Up6ZzSsxlyx5NmQk6yREaw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=/ScNHrPsLLy5nLoSNxGtx2A9Ty41/VBsyc3cpMep7H0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'محمد ابوديه معتوق', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=yNS0A2QVFUraQlM0l92/SQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=ie69mW75e2lDshe7ty5hYlxbvbZo7doipYcr16GBpbM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'احمد شواقفه', 'نائب عميد كلية الهندسة التكنولوجية للشؤون الاكاديمية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qMH5uZ1sYxr5r/bWJi5clA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=emY0lXezb2rNnCxjfA1XGRLXU+/bPA9orrq+6zz+wSc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'مازن ابوخضر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=nYysYqEZz14n/cw6UDEkBA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Ikfvi45c3e1btfaa6alDp71ahwsDWIz2N5PFArWeCI0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'زيد العنبر', 'نائب رئيس للشؤون الاكاديمية والتعليم التقني', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Kh8AJVLCe0BtGEL5VnAl2A=='],
    ['prof', 'عمر العايد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=1ouifUY4NlK6efX8qMx/lw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=JfMn4tX9sAaHhaEIvuJ0+IJfcNVmLvITctABQm4XW3c=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'بنان هديب', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=0dAb0wqh8TLhjZ8mJu2gEg=='],
    ['assoc', 'ابراهيم سليمان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=z5YYWOxdwKAt1l2e21WRbg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=/rMTRk6HezeUgWkhXl9MPFiPXeSeoXzzIo1l4ie9dcE=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'انشراح دعنا', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=VjjFXDx9AXQXSXuG1R0cjw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=qV1xUPzPZy0+NbNJCn4uF3nDreZKnccoJR/BUFE2XrM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'مها الرجبي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=8St3DY5d+574rmTD9Xv8fw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=MMTrE9BPTbpkCEW/vLvQUbkSK+bB8sOVqdQw26IzjmY=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'اسماء عيسخان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=73Rd3DtC4XHAey5aXC55Iw=='],
    ['lect', 'ياسر عبدالهادي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=YejL/ze5/qNN9P3NLHA/8w=='],
    ['ta', 'بسام ملكاوي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=vRxA8lMHgxhu8HH5hSoONQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=TnV7mVvE/UyNbyMqIbFjZleIarfFQ+MfUUhG4zFKF2k=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
  ]),
  ...make('eng', 'قسم هندسة الميكاترونكس', [
    ['prof', 'مهدي الشماسين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=c4KSnlHknetOWwNuA9Se2w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Wsg0IVgukKh/LD94BCllduX+vnPEOjswoSBNnNjbDeA=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'زائر ابو حمور', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=AaDVXwdZivf2v/acWQe1qw=='],
    ['prof', 'طارق يونس', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=CNicmh+lJBUgJG4foBvNBg=='],
    ['prof', 'ابراهيم العدوان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=vhuyGn/xWwW9c2c01JNfUA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=iccFuUl57LQ4yZNjDVKWu94S0TwfOLkX6eW03rO86JY=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'محمد الخوالده', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=p6HtnwPXIBV+LZ5C0Yc6aQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=PBXmC3/Xiu9Bzkh5BITGs+SOgbYVOywPyXOKqegD25k=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'غازي القريوتي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=rgAu14+i/Aujob79o0M27g=='],
    ['assoc', 'محمد خريسات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Gt0B03+CiqffD7jiLosDUA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=KXSvktlfjI+BwmKv/1EhupwQwbn6hTl1GXOeFKTt8/o=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'زياد الاسمر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=4L4UbM1fuA48zTr4/RKJ3w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=gOLsCf4vs+/T3D+cYngG072yF8C5e9ZhSBI53+Sa+rc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'منذر كنعان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Pg9LJOKGsoeM5S+P/4nxeQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=H4pWQxQBLL1oZOor10zUMu6QoBY9Ln10Ef51FlRYKLk=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
  ]),
  ...make('sci', 'قسم العلوم الأساسية العلمية', [
    ['prof', 'زياد العليمات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=J+eanuTbXY1D+AOXIm6iuQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=rzRjntMQ3X1ASqCk6D5vnbZZvR4WnWLZnqWjyAtPbnk=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'جعفر العمري', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=FypJwcKrFenmjlgMEFPivw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=+22cmRY7gbEXxxT/rk6RsMztVugGFl/J/IbsznUcdAI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'مفلح الحميديين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=0YXT2rLoBwaTymY7rYVVcg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=ktrM8any5A7bxYYU9AJqtb5BqAk57HkdGEXSQHn+ab0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'منصور نواصره', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=TxKjlc4bvPmTSpRfyBEzzg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=YmN4brxV0UUmbsgvzmZeU4hRXgFJK5kl9NKqmydw5s4=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'علي الشوابكه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=B9Wctiu3bpZxp2tDTX9rbw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=NfbkJ2EoNJkIsrYehrnEJgxvtQ3XGDXdJhZjy9SzW3E=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'محمد ناصر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Q3VK4oFgmEpqYXTS4bsCRg=='],
    ['prof', 'غالب جمعه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=POuOrTYPQdqeUfzHVtBzVQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=W8GDFzJ3IFv5eOFEU3U9EpgjRETW/RXQCpzi3sbYYX8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'وسن ال غربه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=I/8JUcynKHEpiQEwdIFF4A=='],
    ['assoc', 'عمر بدير', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=zOUQ8K8zQwXfpKgwXoI2Tw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=NWF6N8O67MzlAI5DkX5vQKZsDuuAEK6K55PETOBJclc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'عمر العبيدات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=t/kH3cIJopHS6SA06Lzdhw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Ytc+W3Ng3MmzOtMX7LyujG561I/Qm90DLCi7Srr6VAE=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'مأمون الحرايزه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=WYCQvKqoj5kRKsuAijeH+Q=='],
    ['asst', 'سكينه الرواشده', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=h4ofbbnNp6VS+3m+HRHEwA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=3CLheTDwe0hxniYN3nbMsZbc6jRAZx75B1NYpsVOrJY=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'ايمان ابو التين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=DcL2w5ZhKuxapUf2yTLrHg=='],
    ['asst', 'ريم دبايبه', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=HFtrHNdkKW0OR4PDwXkqgA=='],
    ['lect', 'شادي شواقفه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=7uazB30e2Q5gFmyNk4sPiw=='],
    ['lect', 'عمار عيسى', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=BXO0dyYfoou9b6jqr/utRA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=IaF7wg/My3YC4u3JopJ59tywh6mJM7O1/JRTO1ViA3Y=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'كامل فليفل', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kzJfsBPK1kB9PTBiQlx1jA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=OyoY3STt/+J4Zp80HYexv2V/J5oe576XU6AqwAppTiY=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'هبه العمايره', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qRkcfAKClbTbHd4f6NrwSg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=dMo7ffsWBglmREfQzt8aqRtYGLaLas+v+9wu92BEo7o=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'احمد ابوزايد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=6PAKUqu4Hmbp0yBfd6+hCw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=pP0AeXJEzx2erZayE3WKSLFRWxbCniVi3wiSlQTU0o0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
  ]),
  ...make('hum', 'قسم العلوم الأساسية الإنسانية', [
    ['prof', 'احمد الربابعه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Y2BzQ/mn4Rh1ptC2sh6Ufg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=HFwBJl8lTq9DRS+UQTrKJsyX0tgOFtUTuC+Es2H1xeI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'احمد النعيمي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=QEzJbfRsKJygKJ+Frr7vgQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=WDa2Io5fCiIeBgGGMOgvFC7JmCh1hNIEBHbjSb3d3Yw=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'عبدالرحمن الفواز', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=MiooAzn8r0kzbrx6uErT4g==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=z7fRaUnwZvZ3Uwm9qUsN+Ux1od42qaJ6dk8Vfgf8rJ8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'نايف الجبور', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=wbvYFHoeE020Df0IHCSlyA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=VJN1nSOVHZzmSp+KisG/3QfsGGTdKUwJpd0N6JHd2iA=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'محمد خطاب', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Yxr6o3X9xY+X0BdEUpko1Q==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=34jKjsiSefLs/VKoDDAtUI5KMCy57ekm9o3LS6t/W2I=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'محمد الذنيبات', 'رئيس قسم اكاديمي', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kwBHiJDpOldeaTZegMYXCw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=oMHsEXaSlLPXQAkxYP46c4OM4hpM69cjLDBqrJz9dJ0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'ايمان القبيلات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=HWhFq+8PZxTs2Zp9g88xJA=='],
    ['lect', 'نبيهه الشروع', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=eIP6lpxy9cHyEFjGLIMFew==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=vcGeWGs0YM5Z9lkdxjWhOhqfHaBlbrh5ftx5rmcJcK8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'نضال المساعيد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=UvxTsIjKLAJyjqM61hdCdw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=OywWduptSU/y5Wc3cwx/3ZA85u5WLVOaDsZmVUyC17E=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'كوثر الرقاد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=zOtvOzZmkY4BuAQttklW0A==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=kX1IhJChnKMoADvElsu/d0rds1/riRDFPwMh/EcIwPk=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
  ]),
];
