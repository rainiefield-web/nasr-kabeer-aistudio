import type {Translate} from './data'

export const segmentDuration = 6
export const stageNames = ['casting','preheat','extrusion','quench','stretch','saw','stacking','aging','pretreatment','powder','cure','inspection','packaging','storage']
export const sequence=(t:Translate)=>[
 [
  t('Melting & casting','الصهر والصب'),
  t('Molten aluminum flows from the furnace into water-cooled molds. As the casting table descends, cylindrical logs form.','ينساب الألومنيوم المنصهر من الفرن إلى قوالب مبرّدة بالماء. ومع هبوط طاولة الصب تتشكّل أسطوانات الألومنيوم.'),
  t('Alloy chemistry and melt cleanliness','تركيب السبيكة ونظافة المصهور'),
  t('The melt is adjusted to the required alloy composition, treated to reduce hydrogen and filtered before casting. The cast logs are homogenized before extrusion.','يُضبط تركيب المصهور وفق السبيكة المطلوبة، ويُعالج لتقليل الهيدروجين ثم يُرشّح قبل الصب. وتخضع الأسطوانات للمعالجة الحرارية للتجانس قبل البثق.')
 ],
 [
  t('Billet preheating','تسخين البليت'),
  t('The billet is heated until it can flow under pressure. It stays solid throughout extrusion.','يُسخّن البليت ليتشكّل تحت الضغط مع بقائه في الحالة الصلبة أثناء البثق.'),
  t('Billet temperature before loading','درجة حرارة البليت قبل التحميل'),
  t('The billet length is selected for the section and the press. The die is heated separately. Temperature control helps keep metal flow steady as the ram advances.','يُختار طول البليت وفقاً للمقطع والمكبس ويُسخّن القالب بشكل منفصل. ويساعد ضبط الحرارة على انتظام تدفق المعدن مع تقدّم المكبس.')
 ],
 [
  t('Extrusion','البثق'),
  t('A hydraulic ram forces the hot billet through a steel die. The opening defines the cross-section along the entire length.','يدفع المكبس الهيدروليكي البليت الساخن عبر قالب فولاذي. وتحدد فتحات القالب شكل المقطع على امتداد طوله.'),
  t('Exit temperature and section dimensions','حرارة الخروج وأبعاد المقطع'),
  t('The cutaway shows the billet inside the container. Toolmakers balance metal flow through the die so that thin walls and thicker features emerge together.','يُظهر المقطع التوضيحي البليت داخل الحاوية. ويوازن صانعو القالب تدفق المعدن عبر الفتحات حتى تخرج الأجزاء الرقيقة والسميكة معاً.')
 ],
 [
  t('Quenching & pulling','التبريد والسحب'),
  t('A puller guides the hot profile down the runout table as air or water removes heat.','يوجّه جهاز السحب المقطع الساخن على طاولة الخروج فيما يزيل الهواء أو الماء الحرارة.'),
  t('Cooling rate and puller alignment','معدل التبريد ومحاذاة جهاز السحب'),
  t('Cooling begins near the die exit. The appropriate cooling method depends on wall thickness, alloy and required temper. Water spray is shown here.','يبدأ التبريد قرب مخرج القالب. وتُختار الطريقة حسب سماكة الجدار والسبيكة وحالة المعالجة المطلوبة. يوضح المشهد التبريد برذاذ الماء.')
 ],
 [
  t('Stretch straightening','التقويم بالشد'),
  t('Opposing jaws grip the cooled extrusions. A controlled stretch corrects bow and twist before cutting.','يُثبّت فكّان متقابلان المقاطع بعد التبريد، ثم يعدّل الشد المحسوب الانحناء والالتواء قبل القص.'),
  t('Straightness and twist','الاستقامة والالتواء'),
  t('The section is supported along its length. The jaws release after stretching so the profile can be checked in its relaxed state.','يُسند المقطع على امتداد طوله. ويرخي الفكّان قبضتهما بعد الشد لفحص المقطع دون تأثير قوة الشد.')
 ],
 [
  t('Cutting to length','القص حسب الطول'),
  t('Clamps hold the profiles in position while a traveling saw cuts the row to length.','تثبّت المشابك المقاطع في مواضعها بينما يعبر المنشار الصف لقصّه بالطول المحدد.'),
  t('Length, squareness and burrs','الطول وتعامد القطع والزوائد'),
  t('The stop sets the cut length. Holding the row still helps keep the end faces square. The cut lengths transfer to the stacking station.','يحدد المصدّ طول القطع. ويساعد تثبيت الصف على تعامد الأطراف. ثم تنتقل المقاطع إلى محطة التكديس.')
 ],
 [
  t('Automatic stacking','التكديس الآلي'),
  t('The stacker lifts a complete layer, moves it over the basket and lowers it onto the supporting spacers.','يرفع جهاز التكديس طبقة كاملة، وينقلها فوق السلة ثم ينزلها على الفواصل الحاملة.'),
  t('Layer alignment and spacer position','محاذاة الطبقات ومواضع الفواصل'),
  t('Our automated loading system reduces the number of manual transfers. Supporting a layer at several points limits sliding and helps protect long, exposed surfaces.','يقلل نظام التحميل الآلي لدينا عدد مرات المناولة اليدوية. ويساعد إسناد الطبقة في عدة مواضع على تقليل الانزلاق وحماية الأسطح الطويلة الظاهرة.')
 ],
 [
  t('Artificial aging','التعتيق الاصطناعي'),
  t('Loaded baskets enter the aging oven. A controlled heat cycle develops the required strength in heat-treatable alloys.','تدخل السلال المحمّلة فرن التعتيق. وتمنح الدورة الحرارية المنضبطة السبائك القابلة للمعالجة الحرارية المقاومة المطلوبة.'),
  t('Time, temperature and hardness','الزمن ودرجة الحرارة والصلادة'),
  t('Gaps between layers help hot air circulate through the load. The aging schedule depends on the alloy and temper specified for the order.','تساعد الفراغات بين الطبقات على دوران الهواء الساخن خلال الحمولة. وتُحدد دورة التعتيق حسب السبيكة وحالة المعالجة المطلوبة.')
 ],
 [
  t('Surface preparation','تجهيز السطح'),
  t('Profiles selected for powder coating are cleaned, rinsed, pretreated and dried before entering the booth.','تُنظف المقاطع المخصصة للطلاء بالمسحوق وتُشطف وتُعالج سطحياً ثم تُجفف قبل دخول حجرة الرش.'),
  t('Clean, dry surfaces','نظافة الأسطح وجفافها'),
  t('Pretreatment removes surface contamination and prepares the metal for adhesion. The final rinse and drying stage leave the surface ready for powder application.','تزيل المعالجة الأولية ملوثات السطح وتهيئ المعدن لالتصاق الطلاء. ويُجهّز الشطف النهائي والتجفيف السطح لاستقبال المسحوق.')
 ],
 [
  t('Powder coating','الطلاء بالمسحوق'),
  t('Spray guns move vertically as the conveyor advances. Charged powder particles adhere to the grounded profiles.','تتحرّك مسدسات الرش رأسياً مع تقدّم الناقل. وتلتصق جزيئات المسحوق المشحونة بالمقاطع المؤرّضة.'),
  t('Coverage of visible faces and recesses','تغطية الأوجه الظاهرة والتجاويف'),
  t('Gun position, powder flow and conveyor speed influence coverage. Channels and corners require particular attention because they can receive less powder than flat faces.','يؤثر موضع المسدسات وتدفق المسحوق وسرعة الناقل في التغطية. وتحتاج الزوايا والمجاري إلى عناية خاصة لأن كمية المسحوق التي تصل إليها قد تكون أقل.')
 ],
 [
  t('Curing','تثبيت الطلاء حرارياً'),
  t('In the oven, the powder melts and cures into a continuous film. The profiles cool before inspection.', 'ينصهر المسحوق في الفرن ويتصلّب مكوّناً طبقة متصلة. ثم تُبرّد المقاطع قبل الفحص.'),
  t('Metal temperature and time at temperature','درجة حرارة المعدن ومدة بقائه عندها'),
  t('The curing cycle follows the powder specification. Sections with thick and thin walls can take different lengths of time to reach the required metal temperature.', 'تتبع دورة المعالجة مواصفات المسحوق. ويختلف الوقت اللازم لبلوغ درجة حرارة المعدن المطلوبة باختلاف سماكة جدران المقاطع.')
 ],
 [
  t('Quality inspection','فحص الجودة'),
  t('The cooled surface is checked against the approved sample. Coating thickness and adhesion are tested before the batch is released.', 'يُقارن السطح بعد التبريد بالعينة المعتمدة. ويُختبر سُمك الطلاء والتصاقه قبل اعتماد الدفعة.'),
  t('Surface condition, color, thickness and adhesion','حالة السطح واللون والسُمك والالتصاق'),
  t('Inspectors look for scratches, bare edges and uneven coverage. Sample checks for coating thickness and adhesion complement the visual inspection.', 'يتحقق المفتشون من خلوّ السطح من الخدوش والحواف غير المطلية وتفاوت التغطية. وتُستكمل المعاينة البصرية باختبارات سُمك الطلاء والتصاقه على عيّنات.')
 ],
 [
  t('Automated packaging','التغليف الآلي'),
  t('Protective layers separate the finished profiles. The conveyor indexes each bundle under the strapping head, securing it at intervals along its length.', 'تفصل طبقات الحماية بين المقاطع النهائية. وينقل السير كل حزمة على مراحل تحت رأس الربط الآلي لتثبيتها في عدة مواضع على امتدادها.'),
  t('Edge protection and strap tension','حماية الحواف وشدّ الأربطة'),
  t('Packing follows the surface and handling requirements of the order. Separators keep coated faces apart while edge protectors spread the load under each strap.', 'يتبع التغليف متطلبات التشطيب والمناولة لكل طلب. وتمنع الفواصل تلامس الأسطح المطلية بينما توزّع واقيات الحواف الضغط أسفل الأربطة.')
 ],
 [
  t('Automated storage','التخزين الآلي'),
  t('The handling system transfers each bundle to its assigned storage position. It retrieves the bundle when the order is ready for dispatch.', 'ينقل نظام المناولة كل حزمة إلى موقعها المحدد في المستودع، ويسترجعها عند تجهيز الطلب للشحن.'),
  t('Bundle identification and rack position','هوية الحزمة وموقعها على الرف'),
  t('Automated transfer between packaging and storage reduces the number of times finished profiles need to be lifted and set down by hand.', 'يقلّل النقل الآلي بين التغليف والتخزين الحاجة إلى رفع المقاطع النهائية وإنزالها يدوياً أثناء المناولة.')
 ]
]
