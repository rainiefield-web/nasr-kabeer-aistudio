export type Language = 'en' | 'ar'
export type Translate = (en: string, ar: string) => string
export type Page = 'home' | 'products' | 'technology' | 'sustainability' | 'news'
export const langText = (lang: Language): Translate => (en, ar) => lang === 'ar' ? ar : en
export const contact = 'Business@nkaluminum.com'
export const brochure = '/NKACO_profile_stable_layout_v14.html'
export const experience = '/experience/index.html'
export const park = 'https://www.everwin.sa/'
export const asset = (name: string) => '/site-assets/' + name + '.webp'
export const industries = ['industrial', 'architectural', 'transportation']
// Section IDs also index the corresponding technical drawings.
export const applicationOrder=['architectural','industrial','transportation'].map(id=>industries.indexOf(id))
export function navigation(t: Translate) {
  return [
    ['#about', t('About', 'عن الشركة')],
    ['#products', t('Products', 'المنتجات')],
    ['#technology', t('Technology', 'التقنية')],
    ['#sustainability', t('Sustainability', 'الاستدامة')],
    ['#news', t('News', 'الأخبار')],
    [experience, t('Experience', 'التجربة')]
  ]
}

export function families(t: Translate) {
  return [
    {
      title: t('Industrial', 'الصناعة'),
      titleLong: t('Industrial profiles', 'المقاطع الصناعية'),
      name: t('T-slot framing', 'هياكل بمقاطع ذات مجارٍ على شكل حرف T'),
      intro: t('A continuous slot takes fasteners anywhere along the rail. Machine builders can reposition guards, brackets and sensors without drilling new holes.',
        'يسمح المجرى الطولي بتركيب المثبّتات في أي موضع على السكة. ويمكن تعديل مواقع الحواجز والحوامل والحساسات من دون حفر ثقوب جديدة.'),
      examples: [t('Machine frames','هياكل الآلات'), t('Solar panel rails','قضبان الألواح الشمسية'), t('Heat sinks','مشتتات الحرارة'), t('Conveyor frames','هياكل السيور الناقلة'), t('Electronic enclosures','أغلفة الأجهزة الإلكترونية')],
      question: t('Include slot dimensions, the fastener type, cut length and any drilling or tapping positions.', 'حدد أبعاد المجرى ونوع المثبّت وطول القطع ومواقع الثقوب أو مواضع اللولبة الداخلية.'),
      focus: t('Slot width and straightness', 'عرض المجرى والاستقامة'),
      image: 'industrial',
      caption: t('Machine frames and equipment rails', 'هياكل الآلات وقضبان المعدات')
    },
    {
      title: t('Architectural', 'العمارة'),
      titleLong: t('Architectural profiles', 'المقاطع المعمارية'),
      name: t('Window and door frames', 'إطارات النوافذ والأبواب'),
      intro: t('We extrude frames, sashes and tracks for sliding and hinged systems, as well as mullions and transoms for curtain walls. Thermal breaks are available on request.',
        'نبثق مقاطع الإطارات والدرف والمسارات للأنظمة المنزلقة والمفصلية، إلى جانب القوائم والعوارض للواجهات الستائرية. وتتوفّر مقاطع بفاصل حراري عند الطلب.'),
      examples: [t('Sliding windows','النوافذ المنزلقة'), t('Casement windows','النوافذ المفصلية'), t('Doors','الأبواب'), t('Curtain walls','الواجهات الستائرية'), t('Sun louvers','كاسرات الشمس')],
      question: t('Indicate wall thickness, glazing dimensions, gasket grooves and visible faces on the drawing.', 'بيّن سماكة جدار المقطع وأبعاد الزجاج ومجاري الحشوات والأسطح الظاهرة في الرسم.'),
      focus: t('Gasket fit and surface finish', 'مطابقة الحشوات وتشطيب السطح'),
      image: 'architecture',
      caption: t('Windows, doors and facades', 'النوافذ والأبواب والواجهات')
    },
    {
      title: t('Transportation', 'النقل'),
      titleLong: t('Transportation profiles', 'مقاطع النقل'),
      name: t('Multi-cell rail', 'عارضة متعددة التجاويف'),
      intro: t('Internal webs divide a hollow rail into smaller cells. Their location changes how the part carries load and where mating parts can be attached.',
        'تقسم الأضلاع الداخلية العارضة المجوفة إلى خلايا أصغر. ويؤثر موضع الأضلاع في تحمّل الأحمال وأماكن ربط المكونات الأخرى.'),
      examples: [t('EV battery trays','حوامل بطاريات السيارات الكهربائية'), t('Rail car bodies','هياكل عربات القطارات'), t('Chassis members','عوارض الهياكل'), t('Aircraft interiors','تجهيزات الطائرات الداخلية'), t('Marine structures','الهياكل البحرية')],
      question: t('Specify the joining method, alloy and temper, mounting faces and inspection requirements.', 'حدد طريقة الربط والسبيكة وحالة المعالجة وأسطح التثبيت ومتطلبات الفحص.'),
      focus: t('Wall thickness and assembly fit', 'سماكة الجدار ودقة التجميع'),
      image: 'transport',
      caption: t('Battery enclosures and structural rails', 'حاويات البطاريات والعوارض الإنشائية')
    }
  ]
}

export type Shared = {
  t: Translate
  lang: Language
  family: number
}
