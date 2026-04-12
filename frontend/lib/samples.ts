import { Domain } from "./criteria";

export interface Source {
  label: string;
  score: number;
}

export interface Sample {
  id: string;
  domain: Domain;
  query: string;
  sources: Source[];
  answer: string;
  lang: "ar" | "fr" | "en";
}

export const SAMPLES: Sample[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  //  LEGAL DOMAIN
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "legal_001",
    domain: "legal",
    lang: "fr",
    query:
      "Quelles sont les conditions de validité d'un permis de conduire de catégorie C en Algérie selon les nouvelles dispositions du décret exécutif n° 25-169 ?",
    sources: [
      { label: "journal officiel 2025-1 (Part 30)", score: 66 },
      { label: "journal officiel 2025-1 (Part 23)", score: 59 },
      { label: "journal officiel 2025-1 (Part 31)", score: 56 },
      { label: "journal officiel 2025-1 (Part 29)", score: 56 },
      { label: "journal officiel 2025-1 (Part 28)", score: 55 },
    ],
    answer:
      "Le permis de conduire de catégorie C est destiné aux véhicules automobiles affectés au transport de marchandises ou de matériel, dont le poids total autorisé en charge est supérieur à 19 000 kg. Pour obtenir un permis de conduire de catégorie C, les conducteurs doivent avoir un âge minimum de 25 ans. Les conducteurs doivent également posséder un brevet professionnel si leur véhicule est destiné au transport de marchandises ou de matières dangereuses. Les conducteurs de véhicules de catégorie C doivent respecter certaines obligations, notamment présenter leur permis de conduire et leur brevet professionnel à toute réquisition des agents habilités, ainsi que présenter les documents relatifs au véhicule, tels que la carte d'immatriculation et le procès-verbal de contrôle technique périodique.",
  },
  {
    id: "legal_002",
    domain: "legal",
    lang: "en",
    query:
      "Under Law 09-04, what types of attacks on university digital repositories are criminalized in Algeria?",
    sources: [
      { label: "ethics-of-digital-scientific-communication (Part 9)", score: 66 },
      { label: "ethics-of-digital-scientific-communication (Part 8)", score: 64 },
      { label: "ethics-of-digital-scientific-communication (Part 13)", score: 62 },
      { label: "the-legal-framework-for-inspection (Part 2)", score: 62 },
      { label: "the-legal-framework-for-inspection (Part 24)", score: 62 },
    ],
    answer:
      'Under Law 09-04, Article 2 criminalizes attacks on digital university repositories, as stated in the following excerpt: "Offences targeting automated data processing systems as defined in the Penal Code, as well as any other offence perpetrated or made possible through the use of an information system or an electronic communications network." In practical terms, this means that attacks on digital university repositories, such as hacking, unauthorized access, or data tampering, are considered criminal offenses under Law 09-04. To comply with this law, university institutions must ensure that their systems are secure, regularly updated, and protected against cyber threats including implementing robust access controls and encrypting sensitive data.',
  },
  {
    id: "legal_003",
    domain: "legal",
    lang: "fr",
    query:
      "Quelles plateformes nationales algériennes sont reconnues pour la diffusion de la production scientifique, et quel est leur cadre juridique de fonctionnement ?",
    sources: [
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 2)", score: 68 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 3)", score: 67 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 10)", score: 65 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 13)", score: 65 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 1)", score: 65 },
    ],
    answer:
      "Plateformes Nationales Algériennes pour la Diffusion de la Production Scientifique\n\nLes plateformes nationales algériennes jouent un rôle crucial dans la diffusion de la production scientifique, notamment les réseaux de documentation et les archives numériques. Bien que les textes fournis ne mentionnent pas explicitement les plateformes spécifiques, on peut déduire l'importance de ces plateformes dans le contexte de la communication scientifique numérique en Algérie.\n\nCadre Juridique de Fonctionnement\n\nLe cadre juridique de fonctionnement de ces plateformes n'est pas détaillé dans les textes fournis. Cependant, on peut supposer que ces plateformes sont soumises aux dispositions légales et réglementaires relatives à la protection des données, à la propriété intellectuelle et à la diffusion de l'information scientifique.\n\nObligations Clés\n\nRespect de la Propriété Intellectuelle : Les plateformes doivent respecter les droits de propriété intellectuelle des auteurs et des éditeurs de la production scientifique.\nProtection des Données : Les plateformes doivent assurer la protection des données personnelles et scientifiques partagées sur leurs plateformes.\nTransparence et Intégrité : Les plateformes doivent garantir la transparence et l'intégrité de l'information scientifique diffusée, en évitant toute falsification ou manipulation des données.\n\nSynthèse de Conformité\n\nEn résumé, les plateformes nationales algériennes pour la diffusion de la production scientifique doivent respecter les obligations légales et réglementaires relatives à la propriété intellectuelle, à la protection des données et à la transparence de l'information scientifique. Bien que les textes fournis ne fournissent pas de détails spécifiques sur les plateformes et leur cadre juridique, il est essentiel que ces plateformes se conforment aux exigences légales pour assurer la crédibilité et la fiabilité de la production scientifique diffusée.",
  },
  {
    id: "legal_004",
    domain: "legal",
    lang: "ar",
    query:
      "ما هي التعديلات التي أدخلها القانون رقم 25-03 على القانون المتعلق بالوقاية من المخدرات والمؤثرات العقلية فيما يتعلق بالمؤسسات التعليمية",
    sources: [
      { label: "journal officiel 2025-1 (Part 3)", score: 62 },
      { label: "journal officiel 2025-1 (Part 2)", score: 60 },
      { label: "journal officiel 2025-1 (Part 4)", score: 57 },
      { label: "journal officiel 2025-1 (Part 5)", score: 54 },
      { label: "journal laws-1 (Part 2)", score: 54 },
    ],
    answer:
      "بموجب القانون رقم 25-03، تم إدخال تعديلات على القانون المتعلق بالوقاية من المخدرات والمؤثرات العقلية، وتتعلق هذه التعديلات بالمؤسسات التعليمية على النحو التالي:\nالتعديلات المتعلقة بالمؤسسات التعليمية (المادة 5 مكرر 10)\n\n* إجراء تحاليل الكشف المبكر: أصبح من الممكن إجراء تحاليل مخبرية للكشف المبكر عن علامات تعاطي المخدرات أو المؤثرات العقلية للتلاميذ في المؤسسات التعليمية.\n* شرح عملي: هذه التحاليل تهدف إلى الكشف المبكر عن حالات التعاطي داخل الوسط المدرسي لتوفير الفرصة للتدخل في الوقت المناسب.\n\n* شرط الموافقة القانونية: يجب الحصول على موافقة الممثلين القانونيين للتلاميذ (الأولياء أو الأوصياء) لإجراء هذه التحاليل.\n* شرح عملي: في حال عدم الحصول على الموافقة، يمكن اللجوء إلى إذن قاضي الأحداث المختص.\n\n* سرية النتائج والتعامل معها: يجب أن تُحفظ سرية النتائج وتُتخذ الإجراءات اللازمة في حالة الكشف عن تعاطٍ.\n* شرح عملي: لم يُذكر في النص القانوني الإجراءات اللاحقة لظهور النتائج.\nخلاصة الامتثال\nيجب على المؤسسات التعليمية، عند تنفيذ الفحوص الطبية الدورية، الحصول على موافقة الممثل القانوني أو إذن قاضي الأحداث قبل إجراء تحاليل الكشف عن المخدرات، وذلك لضمان قانونية الإجراء وحماية حقوق القصر",
  },
  {
    id: "legal_005",
    domain: "legal",
    lang: "fr",
    query:
      "Quelles sont les obligations légales imposées par la loi n° 18-07 concernant la protection des données personnelles des chercheurs dans les plateformes de publication numérique en Algérie ?",
    sources: [
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 13)", score: 70 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 1)", score: 69 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 9)", score: 68 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 2)", score: 66 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 3)", score: 66 },
    ],
    answer:
      "Les textes de référence fournis ne contiennent pas de mentions spécifiques concernant la loi n° 18-07.\n\nEn tant qu'expert juridique, je peux néanmoins détailler les obligations légales encadrant les plateformes de publication numérique et la protection des chercheurs en Algérie, telles qu'énoncées dans les documents fournis (Lois 09-04, 15-04 et Décret 16-142) :\n1. Obligation de protection des infrastructures techniques (JORADP, 2003)\nLes plateformes ont l'obligation légale de protéger non seulement les travaux scientifiques finaux, mais aussi les infrastructures techniques qui les hébergent.\n* Explication pratique : Cela impose aux gestionnaires de dépôts numériques de mettre en place des mesures de sauvegarde et de sécurisation du matériel et des serveurs pour garantir la pérennité des données des chercheurs.\n2. Lutte contre la cybercriminalité et les atteintes aux dépôts (Loi 09-04)\nLa loi 09-04 impose des règles strictes pour contrer les attaques contre les technologies de l'information, incluant spécifiquement les agressions contre les dépôts universitaires numériques ou les plateformes d'édition scientifique.\n* Explication pratique : Cette loi oblige les plateformes à sécuriser l'accès aux données des chercheurs contre toute intrusion, altération ou attaque informatique, sous peine de sanctions liées à la cybercriminalité.\n3. Garantie de validité légale des échanges électroniques (Loi 15-04 et Décret 16-142)\nLa loi 15-04, renforcée par le décret exécutif 16-142, impose la reconnaissance de la validité légale des signatures et des échanges électroniques au sein des processus de communication scientifique.\n* Explication pratique : Les plateformes doivent s'assurer que les processus de soumission et de validation numérique des travaux de recherche respectent les normes de certification légale pour que ces échanges soient opposables et authentifiés.\n\nSynthèse de conformité :\nPour se conformer au cadre juridique algérien actuel de la communication scientifique, les plateformes doivent impérativement sécuriser leurs infrastructures techniques (normes 2003), mettre en œuvre des protocoles anti-cyberattaques (Loi 09-04) et intégrer des mécanismes de validation électronique certifiés (Loi 15-04 et Décret 16-142).",
  },
  {
    id: "legal_006",
    domain: "legal",
    lang: "fr",
    query:
      "Des données reçues d'un pays étranger sont transférées vers un autre pays sans l'accord du pays d'origine. Analysez : Cette pratique est-elle conforme ? Quelles sont les conditions légales du transfert secondaire ? Existe-t-il des exceptions ?",
    sources: [
      { label: "journal laws-1 (Part 35)", score: 69 },
      { label: "journal laws-1 (Part 36)", score: 66 },
      { label: "journal laws-1 (Part 11)", score: 61 },
      { label: "DPA Digital Digest Algeria [2025 Edition]-1 (Part 4)", score: 57 },
      { label: "journal laws-1 (Part 33)", score: 57 },
    ],
    answer:
      "Cette pratique n'est pas conforme aux dispositions légales. Selon l'article 45 bis 13, les données à caractère personnel qui proviennent d'un pays étranger ne peuvent être transférées vers un autre État ou à une autre organisation internationale à moins que l'État ou l'organisation internationale qui a envoyé les données n'ait préalablement accepté ce transfert.\nObligations clés pour le transfert secondaire de données\n\n* Obtention de l'accord préalable du pays d'origine : avant de procéder à un transfert secondaire, il est obligatoire d'obtenir l'accord préalable de l'État ou de l'organisation internationale qui a envoyé les données initialement.\n* Exception en cas d'urgence : si l'obtention de l'autorisation préalable en temps utile s'avère impossible, les données peuvent être transmises sans accord préalable dans des situations d'urgence ou lorsque le transfert est nécessaire pour des raisons impérieuses.\nSynthèse de conformité\n\nEn résumé, le transfert de données reçues d'un pays étranger vers un autre pays sans l'accord du pays d'origine n'est généralement pas autorisé, sauf dans des circonstances exceptionnelles où l'obtention de l'accord préalable n'est pas possible en temps utile. Il est essentiel de se conformer aux exigences légales pour garantir la protection des données à caractère personnel et respecter les accords internationaux en la matière.",
  },
  {
    id: "legal_007",
    domain: "legal",
    lang: "fr",
    query:
      "Une entreprise utilisant une technologie d’IA traite des données biométriques sans étude d’impact préalable. Une violation de données survient, mais elle est notifiée après 10 jours sans justification. Les personnes concernées ne sont pas informées, et aucune documentation n’est conservée. En tant que juge : Identifiez toutes les violations (articles précis) Analysez la gravité des manquements Proposez une décision motivée juridiquement",
    sources: [
      { label: "journal laws-1 (Part 31)", score: 67 },
      { label: "journal laws-1 (Part 34)", score: 64 },
      { label: "journal laws-1 (Part 33)", score: 63 },
      { label: "journal laws-1 (Part 32)", score: 60 },
      { label: "the-legal-framework-for-the-inspection-of-information-systems-in-algerian-legislation-2 (Part 19)", score: 60 },
    ],
    answer:
      "Analyse des Violations\n\nAbsence d'étude d'impact préalable : L'entreprise a traité des données biométriques sans réaliser une étude d'impact préalable. Article concerné : Non mentionné explicitement dans les textes fournis.\nNotification retardée de la violation : La violation de données a été notifiée après 10 jours sans justification, ce qui peut constituer un manquement aux obligations de notification en cas de violation de données. Article concerné : Non mentionné explicitement dans les textes fournis.\nAbsence d'information des personnes concernées : Les personnes concernées n'ont pas été informées de la violation de données. Article concerné : Non mentionné explicitement dans les textes fournis, mais cela peut être lié à l'obligation générale de transparence dans le traitement des données.\nAbsence de documentation : Aucune documentation n'a été conservée concernant la violation de données. Article concerné : Non mentionné explicitement dans les textes fournis.\n\nProposition de Décision\n\nCompte tenu des manquements constatés, il est proposé de prendre les mesures suivantes :\n\n* Obligation de réaliser une étude d'impact préalable : L'entreprise doit s'engager à réaliser une étude d'impact préalable pour tout traitement de données biométriques futur.\n* Notification immédiate en cas de violation : L'entreprise doit s'assurer que les violations de données sont notifiées sans retard injustifié, avec une justification claire en cas de retard.\n* Information des personnes concernées : L'entreprise doit informer les personnes concernées de toute violation de données les affectant, dans les délais impartis par la législation applicable.\n* Conservation de la documentation : L'entreprise doit conserver une documentation complète concernant les violations de données, y compris les mesures prises pour y remédier.\n\nSynthèse de Conformité\n\nEn résumé, l'entreprise a enfreint plusieurs obligations liées au traitement des données biométriques et à la gestion des violations de données. Il est essentiel que l'entreprise prenne des mesures correctives pour se conformer aux exigences légales et réglementaires, notamment en réalisant des études d'impact préalables, en notifiant sans retard les violations de données, en informant les personnes concernées, et en conservant une documentation appropriée.",
  },
  {
    id: "legal_008",
    domain: "legal",
    lang: "ar",
    query:
      "ما هو الدور الذي تؤديه منظومة التوقيع الإلكتروني وفق القانون 15-04 في تعزيز موثوقية المعاملات الأكاديمية الرقمية في الجزائر؟",
    sources: [
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 9)", score: 57 },
      { label: "the-legal-framework-for-the-inspection-of-information-systems-in-algerian-legislation-2 (Part 1)", score: 55 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 13)", score: 54 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 8)", score: 54 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 1)", score: 54 },
    ],
    answer:
      "منظمة التوقيع الإلكتروني وفق القانون 15-04:\n\nالتعريف القانوني : التوقيع الإلكتروني هو عملية إلكترونية تُثبت أنَّ الوثيقة أو البيانات المعروضة قد أُصدِرت من قبل الشخص أو الجهة الموقعة.\nالتأثير على المعاملات الأكاديمية الرقمية : يعزز التوقيع الإلكتروني من موثوقية المعاملات الأكاديمية الرقمية من خلال ضمان مصدرية المستندات والبيانات.\nالتأثير على الأمان : يمكن للتوقيع الإلكتروني أن يضمن أمان البيانات والمستندات الأكاديمية من خلال حماية التعديلات غير المصرح بها.\n\nخلاصة الامتثال :\n\nيضمن التوقيع الإلكتروني وفق القانون 15-04 مصداقية المعاملات الأكاديمية الرقمية في الجزائر. يجب على المؤسسات الأكاديمية والباحثين استخدام التوقيع الإلكتروني لضمان مصدرية وأمان البيانات والمستندات الأكاديمية.",
  },
  {
    id: "legal_009",
    domain: "legal",
    lang: "en",
    query:
      "What legal framework does Algeria use to regulate electronic signatures in academic and scientific digital publishing, and which specific law governs it",
    sources: [
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 13)", score: 69 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 1)", score: 69 },
      { label: "DPA Digital Digest Algeria [2025 Edition]-1 (Part 5)", score: 67 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 8)", score: 66 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 9)", score: 66 },
    ],
    answer:
      "Legal Framework for Electronic Signatures\n\nAlgeria's legal framework for regulating electronic signatures in academic and scientific digital publishing is primarily governed by Law 15-04, which reinforces the legal validity of electronic signatures. Additionally, Executive Decree 16-142 provides further reinforcement of the legal framework for electronic signatures.\n\nSpecific Provisions\n\nThe exact article numbers governing electronic signatures are not specified in the provided legal texts. However, it is clear that Law 15-04 and Executive Decree 16-142 are crucial in establishing the legal validity of electronic signatures in Algeria.\n\nObligations and Compliance\n\nTo comply with the legal framework, academic and scientific digital publishers in Algeria must:\n\nUse Law 15-04 Compliant Electronic Signatures: Ensure that electronic signatures used in digital publishing comply with the provisions of Law 15-04.\nAdhere to Executive Decree 16-142: Comply with the regulations outlined in Executive Decree 16-142, which reinforces the legal validity of electronic signatures.\n\nCompliance Summary\n\nIn summary, academic and scientific digital publishers in Algeria must utilize electronic signatures that comply with Law 15-04 and adhere to the regulations of Executive Decree 16-142 to ensure the legal validity of their digital publications.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  //  NLP/AI DOMAIN
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "nlp_001",
    domain: "nlp_ai",
    lang: "ar",
    query:
      " (Hybrid Retrieval) التي تجمع BM25 مع التمثيلات الكثيفة (Dense Embeddings)، وما مزاياها في أنظمة RAG؟",
    sources: [
      { label: "DPS (Part 13)", score: 58 },
      { label: "DPS (Part 10)", score: 58 },
      { label: "Speech and Language Processing (Jurafsky & Martin) (Part 337)", score: 58 },
      { label: "DPS (Part 2)", score: 60 },
      { label: "RAG (Part 13)", score: 60 },
    ],
    answer:
      "الاسترجاع الهجين (Hybrid Retrieval) هو نهج يجمع بين تقنيات الاسترجاع التقليدية مثل BM25 وتقنيات التمثيلات الكثيفة (Dense Embeddings) لتحسين أداء أنظمة الاسترجاع، مثل RAG. في هذا السياق، يُستخدم BM25 كنموذج إحصائي تقليدي لترتيب الوثائق بناءً على تكرار المصطلحات والتراكيب، بينما يتم استخدام التمثيلات الكثيفة لتعزيز القدرة على التقاط العلاقات بين المصطلحات والسياق.\n\nتتمثل المزايا الرئيسية للاسترجاع الهجين في القدرة على الجمع بين القوة التقليدية لتقنيات مثل BM25 مع القدرة على التعلم من البيانات والتعرف على الأنماط المعقدة التي يتم توفيرها بواسطة التمثيلات الكثيفة. هذا يتيح للنظام استرجاع الوثائق الأكثر صلة بشكل أكثر دقة، حيث يمكنه تحليل العلاقات بين الكلمات والسياق بشكل أفضل.\n\nفي الممارسة العملية، يمكن أن يؤدي استخدام الاسترجاع الهجين إلى تحسين أداء أنظمة RAG في العديد من التطبيقات، مثل الإجابة على الأسئلة المفتوحة والبحث عن المعلومات. يمكن أن يتيح هذا النهج للنظام استرجاع المعلومات الأكثر صلة بشكل أكثر دقة، مما يؤدي إلى تحسين جودة الإجابات والمعلومات التي يتم تقديمها للمستخدم.\n\nبشكل عام، يُعتبر الاسترجاع الهجين نهجًا قويًا لتحسين أداء أنظمة الاسترجاع، حيث يمكنه الجمع بين القوة التقليدية لتقنيات مثل BM25 مع القدرة على التعلم من البيانات والتعرف على الأنماط المعقدة التي يتم توفيرها بواسطة التمثيلات الكثيفة. يُعتبر هذا النهج حلاً فعالًا لتحسين جودة الإجابات والمعلومات التي يتم تقديمها للمستخدم في العديد من التطبيقات.\n\nيجب أن يُلاحظ أن الاسترجاع الهجين لا يزال مجالًا نشطًا البحث، ويتطلب مزيدًا من الدراسات والتجارب لتحسين أدائه في مختلف التطبيقات. ومع ذلك، فإن مزاياه الواضحة تجعل منه نهجًا واعدًا لتحسين أداء أنظمة الاسترجاع في المستقبل.",
  },
  {
    id: "nlp_002",
    domain: "nlp_ai",
    lang: "fr",
    query:
      "Qu'est-ce que le fine-tuning supervisé (SFT) dans le contexte des LLMs arabes, et pourquoi est-il indispensable pour adapter un modèle pré-entraîné à des tâches spécifiques ?",
    sources: [
      { label: "Speech and Language Processing (Jurafsky & Martin) (Part 302)", score: 68 },
      { label: "Speech and Language Processing (Jurafsky & Martin) (Part 304)", score: 65 },
      { label: "gpt paper (Part 11)", score: 65 },
      { label: "Evaluating Arabic Large Language Models_ A Survey of Benchmarks, (Part 13)", score: 60 },
      { label: "Ethical Guidelines for Arabic NLP Research", score: 47 },
    ],
    answer:
      "Le fine-tuning supervisé (SFT) est une technique utilisée pour adapter un modèle de langage pré-entraîné à des tâches spécifiques. Dans le contexte des LLMs arabes, cette technique est particulièrement importante pour améliorer les performances du modèle sur des tâches telles que la traduction, la reconnaissance d'entités nommées, la classification de texte, etc.\n\nLe fine-tuning supervisé consiste à prendre un modèle pré-entraîné et à le réentraîner sur un jeu de données spécifique à la tâche ciblée. Cela permet au modèle d'apprendre à reconnaître les patrons et les relations spécifiques à la tâche et à améliorer ses performances. Le fine-tuning supervisé est indispensable pour adapter un modèle pré-entraîné à des tâches spécifiques, car il permet de surmonter les limitations du modèle pré-entraîné et de l'adapter aux besoins spécifiques de la tâche.\n\nLes avantages du fine-tuning supervisé sont nombreux. Tout d'abord, il permet d'améliorer les performances du modèle sur la tâche ciblée. En effet, le modèle peut apprendre à reconnaître les patrons et les relations spécifiques à la tâche et à adapter ses paramètres en conséquence. De plus, le fine-tuning supervisé peut également aider à réduire les biais et les erreurs du modèle pré-entraîné. Enfin, il permet de personnaliser le modèle pour répondre aux besoins spécifiques de la tâche, ce qui est particulièrement important dans des domaines tels que la traduction, où la précision et la nuance sont cruciales.\n\nCependant, le fine-tuning supervisé présente également quelques défis. Tout d'abord, il nécessite un grand nombre de données étiquetées de haute qualité, ce qui peut être difficile à obtenir, notamment pour les langues moins répandues comme l'arabe. De plus, le processus de fine-tuning peut être coûteux en termes de temps et de ressources, car il nécessite de réentraîner le modèle sur le jeu de données spécifique. Enfin, il est important de noter que le fine-tuning supervisé ne doit pas être confondu avec la réinitialisation complète du modèle, car cela peut entraîner une perte de la connaissance acquise pendant la phase de pré-entraînement.\n\nEn résumé, le fine-tuning supervisé est une technique essentielle pour adapter un modèle de langage pré-entraîné à des tâches spécifiques, notamment dans le contexte des LLMs arabes. Il permet d'améliorer les performances du modèle, de réduire les biais et les erreurs, et de personnaliser le modèle pour répondre aux besoins spécifiques de la tâche. Cependant, il présente également quelques défis, tels que la nécessité de données étiquetées de haute qualité et le coût du processus de fine-tuning. Il est donc important de prendre en compte ces facteurs lors de la mise en œuvre du fine-tuning supervisé pour les LLMs arabes.",
  },
  {
    id: "nlp_003",
    domain: "nlp_ai",
    lang: "en",
    query:
      "How do Knowledge Graphs complement Large Language Models in reducing hallucinations, and what is their role in question answering systems?",
    sources: [
      { label: "Knowledge Graphs, Large Language Models, and Hallucinations_ An NLP (Part 1)", score: 71 },
      { label: "Knowledge Graphs, Large Language Models, and Hallucinations_ An NLP (Part 2)", score: 69 },
      { label: "How to Use the Chatbot", score: 45 },
      { label: "Arabic Word Embeddings", score: 50 },
      { label: "Named Entity Recognition (NER) for Arabic", score: 50 },
    ],
    answer:
      "Knowledge Graphs (KGs) play a crucial role in complementing Large Language Models (LLMs) in reducing hallucinations, particularly in question answering systems. Hallucinations refer to the phenomenon where LLMs generate responses that are not grounded in factual information, leading to inaccurate or misleading results. KGs, on the other hand, provide a structured representation of knowledge, encoding factual information about real-world objects in a machine-readable format.\n\nThe integration of KGs with LLMs can alleviate the issue of hallucinations by providing a factual basis for the model's responses. By conditioning the LLM on a KG, the model can draw upon a vast repository of factual information, reducing the likelihood of generating hallucinated responses. This is particularly important in question answering systems, where accuracy and reliability are paramount. By leveraging the structured knowledge encoded in the KG, the LLM can generate more informed and accurate responses, thereby reducing the incidence of hallucinations.\n\nThe role of KGs in question answering systems is multifaceted. Firstly, KGs can be used to provide a knowledge base for the LLM, allowing it to draw upon a vast repository of factual information. This enables the LLM to generate more informed and accurate responses, particularly in domains where factual knowledge is critical. Secondly, KGs can be used to evaluate the accuracy of the LLM's responses, by verifying the generated responses against the factual information encoded in the KG. This can help to identify and mitigate hallucinations, ensuring that the LLM's responses are grounded in factual information.\n\nIn addition to reducing hallucinations, the integration of KGs with LLMs can also enhance the overall performance of question answering systems. By providing a structured representation of knowledge, KGs can facilitate more efficient and effective question answering, particularly in domains where the knowledge base is vast and complex. Furthermore, the use of KGs can enable more nuanced and context-dependent question answering, by allowing the LLM to draw upon a rich repository of factual information and relationships.\n\nIn conclusion, Knowledge Graphs play a vital role in complementing Large Language Models in reducing hallucinations, particularly in question answering systems. By providing a structured representation of knowledge, KGs can facilitate more accurate and informed responses, while also enabling more efficient and effective question answering. The integration of KGs with LLMs has the potential to revolutionize the field of question answering, enabling more reliable, accurate, and informative responses to complex queries.",
  },
  {
    id: "nlp_004",
    domain: "nlp_ai",
    lang: "ar",
    query:
      "في سياق النماذج اللغوية العربية، وما الخطوات المقترحة لضمان توافق هذه النماذج مع القيم الثقافية والدينية للمجتمعات العربية؟ما المقصود بـ Cultural Alignment",
    sources: [
      { label: "Ethical Guidelines for Arabic NLP Research", score: 55 },
      { label: "research-ethics-in-light-of-algerian-legislation-1 (Part 20)", score: 50 },
      { label: "research-ethics-in-light-of-algerian-legislation-1 (Part 21)", score: 49 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 4)", score: 49 },
      { label: "ethics-of-digital-scientific-communication-in-algeria-and-the-limits-of-distinguishing-between-legal-regulations-and-the-need-for-scientific-information-2 (Part 11)", score: 49 },
    ],
    answer:
      "بناءً على النصوص المرجعية المقدمة، يُقصد بـ التوافق الثقافي (Cultural Alignment) في سياق النماذج اللغوية العربية ضمان انسجام مخرجات هذه النماذج مع \"الصور الحية للواقع\" والمعايير الأخلاقية للمجتمع، بحيث تتحول القراءة الفكرية لهذه الصور إلى إبداع يظهر في شكل تناغم بين الكلمات والجمل الدقيقة والمناسبة للسياق الثقافي والديني (المجلة العلمية، المجلد 15، العدد 1، ص 213).\n\nفيما يلي الالتزامات والخطوات المقترحة لضمان هذا التوافق وفقاً للأطر الأخلاقية والتشريعية المذكورة:\n1. معالجة التحيز والعدالة اللغوية\nيجب أن تتجاوز النماذج اللغوية الانحيازات المرتبطة باللغة لضمان شمولية جميع فئات المجتمع العربي.\n* شرح عملي: يتطلب ذلك معالجة \"التحيز اللهجي\" لضمان عدم ضعف أداء النماذج عند استخدام اللهجات المحلية مقارنة باللغة العربية الفصحى، بالإضافة إلى معالجة \"التحيز الجندري\" في القواعد النحوية العربية الذي قد يؤدي إلى تضخيم الصور النمطية.\n2. الحساسية الثقافية والدينية\nتفرض الأخلاقيات الخاصة بمعالجة اللغات الطبيعية العربية التعامل بمسؤولية مع القيم الروحية للمجتمع.\n* شرح عملي: يجب أن يتم التعامل مع المحتوى الديني بـ \"أسلوب محترم\" (Respectful handling)، مما يضمن عدم إنتاج مخرجات تتعارض مع المقدسات أو القيم الدينية الراسخة.\n3. الشفافية والتوثيق (بطاقات النماذج)\nالالتزام بمبدأ الشفافية حول قدرات النموذج وحدوده الثقافية.\n* شرح عملي: ضرورة توثيق قيود النموذج اللغوي ونشر \"بطاقات النموذج\" (Model Cards) باللغتين العربية والإنجليزية، لتوضيح مدى توافقه مع السياقات المحلية ومجالات استخدامه الآمنة.\n4. النزاهة الأكاديمية وحماية الملكية الفكرية\nبموجب التشريع الجزائري، يعتبر احترام حقوق المؤلف ركيزة أساسية في التواصل العلمي الرقمي.\n* شرح عملي: يجب أن تلتزم النماذج بـ \"الإقرار بمصدر كل نقل علمي\" مهما كان شكله. وتعتبر السرقة العلمية قائمة بمجرد عدم ذكر المصدر، دون اشتراط إثبات سوء النية، وذلك لحماية الملكية الفكرية داخل المؤسسات الأكاديمية (ص 214).\n5. توفير بيئة تقنية وتشريعية آمنة\nلا يمكن فصل أخلاقيات التواصل العلمي الرقمي عن توفير بيئة تضمن الوصول السهل للمعلومات مع الحفاظ على الأمانة العلمية.\n* شرح عملي: يجب أن تستند النماذج إلى مبادئ \"الصدق والموضوعية\" واحترام حقوق المؤلفين، مع توفير بيئة تشريعية تسمح للباحثين بالوصول إلى المعرفة دون المساس بالحقوق المعنوية والمادية للمبدعين (ص 81).\n\nملاحظة قانونية: النصوص المرفقة لم تذكر أرقام مواد قانونية محددة من قانون العقوبات أو قوانين الملكية الفكرية، بل ركزت على المبادئ الأخلاقية والأطر التشريعية العامة المنظمة للنزاهة الأكاديمية والتواصل العلمي.\n\nخلاصة الامتثال:\nلضمان التوافق الثقافي، يجب على مطوري النماذج اللغوية العربية تبني نظام تدقيق يعتمد على معالجة الانحيازات اللهجية والجندرية، والالتزام الصارم بذكر المصادر لضمان النزاهة الأكاديمية،",
  },
  {
    id: "nlp_005",
    domain: "nlp_ai",
    lang: "en",
    query:
      "What is an agentic AI framework, and how does it differ from a standard LLM chat interface in terms of autonomy and task execution?",
    sources: [
      { label: "From LLM Reasoning to Autonomous AI Agents (Part 26)", score: 65 },
      { label: "From LLM Reasoning to Autonomous AI Agents (Part 29)", score: 67 },
      { label: "From LLM Reasoning to Autonomous AI Agents (Part 2)", score: 65 },
      { label: "From LLM Reasoning to Autonomous AI Agents (Part 5)", score: 67 },
      { label: "From LLM Reasoning to Autonomous AI Agents (Part 3)", score: 65 },
    ],
    answer:
      "An agentic AI framework is a type of artificial intelligence system that enables autonomous task execution and decision-making. It differs significantly from a standard LLM chat interface in terms of autonomy and task execution. While a standard LLM chat interface is designed to provide conversational responses to user queries, an agentic AI framework is designed to perform complex tasks independently, without human intervention.\n\nThe key difference between the two lies in their level of autonomy. A standard LLM chat interface is typically limited to responding to user queries, and its responses are generated based on pre-defined rules and patterns. In contrast, an agentic AI framework is capable of autonomous decision-making and task execution, allowing it to adapt to changing situations and make decisions based on real-time data. This level of autonomy enables agentic AI frameworks to perform complex tasks such as research, data analysis, and problem-solving, making them more versatile and powerful than standard LLM chat interfaces.\n\nAnother significant difference between the two is their ability to integrate with external systems and tools. Agentic AI frameworks are designed to interact with various external systems, such as databases, APIs, and other AI models, to gather information, execute tasks, and make decisions. This integration enables agentic AI frameworks to access a wide range of data and resources, allowing them to perform tasks that would be impossible for a standard LLM chat interface.\n\nIn terms of task execution, agentic AI frameworks are capable of performing complex tasks that require multiple steps and decision-making. For example, an agentic AI framework can be used to conduct research, gather data, analyze results, and generate reports, all without human intervention. In contrast, a standard LLM chat interface is limited to providing conversational responses, and would not be able to perform complex tasks that require multiple steps and decision-making.\n\nOverall, agentic AI frameworks represent a significant advancement in artificial intelligence, enabling autonomous task execution and decision-making. Their ability to integrate with external systems, access a wide range of data and resources, and perform complex tasks makes them more powerful and versatile than standard LLM chat interfaces. As the field of artificial intelligence continues to evolve, agentic AI frameworks are likely to play an increasingly important role in a wide range of applications, from research and development to business and industry.",
  },
  {
    id: "nlp_006",
    domain: "nlp_ai",
    lang: "en",
    query:
      "What is Retrieval-Augmented Generation (RAG) and how does it reduce hallucinations in large language models compared to standard generation?",
    sources: [
      { label: "Speech and Language Processing (Jurafsky & Martin) (Part 341)", score: 71 },
      { label: "Abstract", score: 70 },
      { label: "1 Introduction", score: 67 },
      { label: "A B S T R A C T", score: 63 },
    ],
    answer:
      "Retrieval-Augmented Generation (RAG) is a powerful approach that integrates information retrieval techniques into large language models to improve their performance and reduce hallucinations. Hallucinations occur when language models produce plausible-sounding but factually incorrect responses, which can undermine trust and limit their applicability in various domains. RAG addresses this issue by providing the model with a set of trusted documents or knowledge sources that are relevant to the input query, which the model can then use to generate a more accurate and informed response.\n\nThe RAG process involves two main components: a retriever and a generator. The retriever is responsible for retrieving a set of relevant documents or knowledge sources from a large corpus of text, based on the input query. These documents are then passed to the generator, which is a large language model that uses the documents to generate a response. The generator conditions its response on both the input query and the retrieved documents, allowing it to produce a more accurate and informative answer. By leveraging external knowledge sources, RAG can help mitigate hallucinations and improve the overall reliability and accuracy of large language models.\n\nCompared to standard generation methods, RAG offers several advantages. Standard generation methods rely solely on the language model's internal knowledge and do not provide any external sources of information to draw upon. This can lead to hallucinations and inaccuracies, particularly when the model is faced with complex or knowledge-intensive queries. RAG, on the other hand, provides the model with a set of relevant documents or knowledge sources that can help to inform and improve its responses, leading to more accurate and reliable outputs. Additionally, RAG can be used to provide provenance for the model's decisions, which can be particularly important in high-stakes applications where transparency and accountability are essential.\n\nThe use of RAG can have a significant impact on the performance of large language models. By providing the model with a set of trusted documents or knowledge sources, RAG can help to reduce hallucinations and improve the overall accuracy and reliability of the model's outputs. This can be particularly important in applications such as question answering, text generation, and chatbots, where the model's responses need to be accurate and trustworthy. Furthermore, RAG can be used to update the model's world knowledge and provide it with access to a vast amount of information, which can be particularly useful in applications where the model needs to stay up-to-date with the latest information and trends.\n\nIn summary, Retrieval-Augmented Generation (RAG) is a powerful approach that integrates information retrieval techniques into large language models to improve their performance and reduce hallucinations. By providing the model with a set of trusted documents or knowledge sources, RAG can help to mitigate hallucinations and improve the overall reliability and accuracy of the model's outputs. Compared to standard generation methods, RAG offers several advantages, including improved accuracy, reduced hallucinations, and increased transparency and accountability. As such, RAG has the potential to revolutionize the field of natural language processing and enable the development of more accurate and reliable language models.",
  },
  {
    id: "nlp_007",
    domain: "nlp_ai",
    lang: "fr",
    query:
      "Pourquoi la tokenisation est-elle un problème particulièrement difficile pour l'arabe dans les LLMs, et comment des outils comme CAMeL et Farasa y répondent-ils ?",
    sources: [
      { label: "Challenges and Opportunities in Building Arabic LLMs", score: 66 },
      { label: "Challenges in Arabic NLP and AQAS", score: 64 },
      { label: "1. Introduction", score: 62 },
      { label: "5. Discussion", score: 61 },
      { label: "1 .Introduction", score: 61 },
    ],
    answer:
      "La tokenisation est un problème particulièrement difficile pour l'arabe dans les modèles de langage (LLMs) en raison de la complexité morphologique de la langue arabe. L'arabe est une langue à racines, ce qui signifie que les mots sont dérivés d'une racine commune et peuvent prendre différentes formes en fonction du contexte. De plus, l'arabe utilise des diacritiques et des affixes pour indiquer les voyelles et les relations grammaticales, ce qui complique encore davantage le processus de tokenisation.\n\nLes outils comme CAMeL et Farasa ont été développés pour répondre à ce défi. CAMeL est un outil de tokenisation et d'analyse morphologique qui utilise des techniques d'apprentissage automatique pour identifier les mots et leurs racines dans les textes arabes. Farasa, quant à lui, est un outil de traitement de la langue arabe qui fournit une gamme de fonctionnalités, notamment la tokenisation, la diacritisation et l'analyse morphologique. Ces outils utilisent des algorithmes avancés pour prendre en compte les complexités de la langue arabe et fournir des résultats précis.\n\nLa tokenisation est un problème crucial pour les LLMs car elle affecte directement la qualité des résultats. Si les mots ne sont pas correctement identifiés et analysés, les modèles de langage peuvent avoir du mal à comprendre le contexte et la signification des textes. Les outils comme CAMeL et Farasa aident à résoudre ce problème en fournissant des résultats de tokenisation précis et fiables, ce qui permet aux LLMs de mieux comprendre la langue arabe et de produire des résultats plus précis.\n\nEn outre, les outils de tokenisation et d'analyse morphologique peuvent également aider à résoudre d'autres problèmes liés à la langue arabe, tels que la diglossie et la diversité dialectale. La diglossie fait référence à la coexistence de deux formes de la langue arabe, la langue standard moderne (MSA) et les dialectes régionaux, qui peuvent différer considérablement les uns des autres. Les outils comme CAMeL et Farasa peuvent aider à identifier les dialectes et les variations régionales, ce qui permet aux LLMs de mieux comprendre les nuances de la langue arabe et de produire des résultats plus précis.\n\nEn résumé, la tokenisation est un problème difficile pour l'arabe dans les LLMs en raison de la complexité morphologique de la langue. Les outils comme CAMeL et Farasa ont été développés pour répondre à ce défi en fournissant des résultats de tokenisation précis et fiables. Ces outils peuvent également aider à résoudre d'autres problèmes liés à la langue arabe, tels que la diglossie et la diversité dialectale, ce qui permet aux LLMs de mieux comprendre la langue arabe et de produire des résultats plus précis.",
  },
  {
    id: "nlp_008",
    domain: "nlp_ai",
    lang: "en",
    query:
      "What is code-switching in Arabic NLP, and what are the main challenges in building NLP systems that handle mixed Arabic-French or Arabic-English text?",
    sources: [
      { label: "9 Summary and Outlook", score: 80 },
      { label: "1. Introduction", score: 72 },
      { label: "3. Challenges in Arabic NLP", score: 72 },
      { label: "Challenges in Arabic NLP and AQAS", score: 71 },
      { label: "A Survey of Code-switched Arabic NLP (Part 28)", score: 70 },
    ],
    answer:
      "Code-switching in Arabic NLP refers to the phenomenon of switching between two or more languages, such as Arabic and English or Arabic and French, within a single text or conversation. This can occur in various forms, including intra-sentential code-switching, where a speaker switches languages within a sentence, and inter-sentential code-switching, where a speaker switches languages between sentences. Code-switching is a common occurrence in multilingual communities, where individuals may switch between languages to convey different meanings, express cultural identity, or communicate with people who speak different languages.\n\nBuilding NLP systems that can handle code-switched text poses significant challenges. One of the main challenges is the complexity of Arabic itself, which has a rich morphology and a unique writing system. Arabic is a root-based language, with complex word structures, affixes, and templatic patterns, which can make it difficult for NLP systems to accurately identify and analyze words. Additionally, Arabic has a diglossic nature, with Modern Standard Arabic (MSA) being used in formal situations and dialects being used in informal situations. This can lead to variations in spelling, grammar, and vocabulary, making it challenging for NLP systems to develop a single model that can handle all forms of Arabic.\n\nAnother challenge in building NLP systems for code-switched text is the scarcity of high-quality, annotated datasets. Most NLP datasets are designed for a single language, and code-switched datasets are often limited in size and quality. This can make it difficult for NLP systems to learn the patterns and structures of code-switched text, leading to poor performance on tasks such as language modeling, sentiment analysis, and machine translation. Furthermore, code-switched text often requires specialized tuning for different language pairs, which can be time-consuming and resource-intensive.\n\nThe technical impact of code-switching on NLP systems is significant. Code-switching can lead to a decrease in model performance, as NLP systems may struggle to identify the language and context of code-switched text. This can result in errors in tasks such as language identification, sentiment analysis, and machine translation. Additionally, code-switching can lead to a lack of generalization, as NLP systems may not be able to handle variations in language and dialect. To address these challenges, researchers are developing new techniques, such as data augmentation and transfer learning, to improve the performance of NLP systems on code-switched text.\n\nIn conclusion, code-switching in Arabic NLP is a complex phenomenon that poses significant challenges for building NLP systems. The complexity of Arabic, the scarcity of high-quality datasets, and the need for specialized tuning all contribute to the difficulties of developing NLP systems that can handle code-switched text. However, researchers are making progress in developing new techniques and models that can handle code-switched text, and the field is rapidly evolving to meet the needs of multilingual communities.",
  },
  {
    id: "nlp_009",
    domain: "nlp_ai",
    lang: "ar",
    query:
      "ما التحديات الرئيسية التي تواجه نماذج اللغة الكبيرة في معالجة اللهجات العربية، وكيف تتعامل معها نماذج مثل Jais وAtlas-Chat؟",
    sources: [
      { label: "the landscape of arabic large language models (Part 3)", score: 63 },
      { label: "Main challenges of AQAS", score: 62 },
      { label: "The Landscape of Arabic Large Language Models", score: 61 },
      { label: "4.10. Large Language Models (LLMs)", score: 59 },
      { label: "2.1 Arabic LLMs", score: 55 },
    ],
    answer:
      "التحديات الرئيسية التي تواجه نماذج اللغة الكبيرة في معالجة اللهجات العربية تعود إلى تنوع وغنى اللغة العربية، بما في ذلك لهجاتها العديدة وتركيباتها اللغوية المعقدة. هذه التعقيدات تجعل من الصعب على نماذج اللغة الكبيرة أن تتعامل بشكل فعال مع اللهجات العربية وتفهم دقائقها اللغوية.\n\nمن بين التحديات الرئيسية التي تواجه هذه النماذج هي كيفية معالجة اللهجات العربية بشكل دقيق وفعّال. اللهجات العربية تختلف بشكل كبير من دولة إلى أخرى، وكل لهجة لها خصائصها اللغوية الفريدة. لذلك، يتعين على نماذج اللغة الكبيرة أن تكون قادرة على التعرف على هذه الاختلافات وتحليلها بشكل دقيق.\n\nنماذج مثل Jais تعتبر من بين النماذج التي طورت لتتعامل مع التحديات التي تواجه معالجة اللهجات العربية. هذه النماذج تعتمد على تقنيات التعلم العميق واللغويات الحاسوبية لتطوير نماذج قادرة على فهم اللهجات العربية وتحليلها بشكل دقيق. على سبيل المثال، نموذج Jais يعتمد على تقنية التعلم العميق لتحليل اللهجات العربية و دقائقها اللغوية.\n\nكما أن هناك نماذج أخرى مثل Atlas-Chat التي تهدف إلى تحسين معالجة اللهجات العربية. هذه النماذج تهدف إلى تطوير نماذج قادرة على التعامل مع اللهجات العربية بشكل فعال، وتقديم أدوات قوية لمعالجة اللغة العربية.\n\nبشكل عام، نماذج اللغة الكبيرة مثل Jais وAtlas-Chat تعتبر من بين النماذج التي طورت لتتعامل مع التحديات التي تواجه معالجة اللهجات العربية. هذه النماذج تعتمد على تقنيات التعلم العميق واللغويات الحاسوبية لتطوير نماذج قادرة على فهم اللهجات العربية وتحليلها بشكل دقيق. هذه النماذج يمكنها التعرف على اللهجات العربية المختلفة وتحليلها بشكل دقيق، مما يجعلهم أدوات قوية لمعالجة اللهجات العربية.\n\nهناك ثلاثة أنواع من النماذج العربية الكبيرة: نماذج الأصل، نماذج متعددة اللغات، ونماذج محسنة. نماذج الأصل مثل Jais يتم تدريبها من الصفر حصريًا على بيانات اللغة العربية، مما يسمح بالتفاعل فقط باللغة العربية. النماذج متعددة اللغات مثل Qwen3 وGemma3 تدعم عدة لغات، بما في ذلك اللغة العربية. النماذج المحسنة مثل AceGPT وSILMA يتم تعديلها لتحسين أداء اللغة العربية.\n\nتعد نماذج اللغة الكبيرة مثل Jais وAtlas-Chat أمثلة على النماذج التي طورت لتتعامل مع التحديات التي تواجه معالجة اللهجات العربية. هذه النماذج تعتمد على تقنيات التعلم العميق واللغويات الحاسوبية لتطوير نماذج قادرة على فهم اللهجات العربية وتحليلها بشكل دقيق. هذه النماذج يمكنها التعرف على اللهجات العربية المختلفة وتحليلها بشكل دقيق، مما يجعلهم أدوات قوية لمعالجة اللهجات العربية.",
  },

  // ═══════════════════════════════════════════════════════════════════════════
  //  WEB FALLBACK DOMAIN
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: "web_001",
    domain: "web_fallback",
    lang: "en",
    query:
      "nanoclaw is type of claws tell me how to set it up give the source code for it",
    sources: [
      { label: "NanoClaw + Discord is ABSOLUTELY INSANE (Full Setup Guide)", score: 55 },
      { label: "qwibitai/nanoclaw", score: 51 },
      { label: "GitHub - qwibitai/nanoclaw: A lightweight alternative to OpenClaw that runs in containers for security. Connects to WhatsApp, Telegram, Slack, Discord, Gmail and other messaging apps,, has memory, scheduled jobs, and runs directly on Anthropic's Agents SDK · GitHub", score: 47 },
      { label: "GitHub All-Stars #14: NanoClaw - VirtusLab", score: 43 },
      { label: "NanoClaw Hands-On Setup - Agent Factory - Panaversity", score: 39 },
    ],
    answer:
      "NanoClaw is a lightweight alternative to OpenClaw that runs in containers for security. It's an AI agent that connects to various messaging apps, including WhatsApp, Telegram, Slack, Discord, Gmail, and others. NanoClaw also offers features such as memory management, scheduled jobs, and the ability to run directly on Anthropic's Agents SDK.\n\nTo set up NanoClaw, you can follow these general steps:\n\nGit clone: Clone the NanoClaw repository from GitHub using the following command:\n```bash\n\ngit clone https://github.com/qwibitai/nanoclaw.git\n```\n\nInstall dependencies: Navigate to the cloned repository and install the required dependencies using npm or yarn:\n```bash\n\nnpm install\n```\n\nor\n```bash\n\nyarn install\n\n\nConfigure NanoClaw: Configure NanoClaw by creating a .env file in the root directory and setting up your API keys for the messaging apps you want to connect to.\nRun NanoClaw: Run NanoClaw using the following command:\n```bash\n\nnpm run start\n```\n\nor\n```bash\n\nyarn start\n```\n\nInteract with NanoClaw: You can interact with NanoClaw using the command line or by setting up a custom interface.\n\nThe source code for NanoClaw is available on GitHub, and you can find the project's documentation and setup guide in the docs directory.\n\nHere is a basic example of how to set up NanoClaw using a .env file:\n\n```bash\n\n# .env\nWHATSAPP_API_KEY=YOUR_WHATSAPP_API_KEY\nTELEGRAM_API_KEY=YOUR_TELEGRAM_API_KEY\nSLACK_API_KEY=YOUR_SLACK_API_KEY\nDISCORD_API_KEY=YOUR_DISCORD_API_KEY\nGMAIL_API_KEY=YOUR_GMAIL_API_KEY\n```\n\n\nRemember to replace YOUR_API_KEY with your actual API key for each messaging app.\n\nKeep in mind that this is a basic overview of the setup process, and you may need to customize NanoClaw to fit your specific use case. For more information, please refer to the project's documentation and setup guide.",
  },
  {
    id: "web_002",
    domain: "web_fallback",
    lang: "en",
    query: "explain langraph and how they work implement code for it",
    sources: [
      { label: "Building a LangGraph Agent from Scratch | Towards Data Science", score: 55 },
      { label: "LangGraph 101: A Beginners guide. A crisp blog that will give you an… | by Mohammed Samiuddin | Feb, 2026 | Medium", score: 51 },
      { label: "LangGraph: Build Stateful AI Agents in Python – Real Python", score: 47 },
      { label: "What Is LangGraph? How It Works and When to Use It - machinelearningplus", score: 43 },
      { label: "LangGraph overview - Docs by LangChain", score: 39 },
    ],
    answer:
      "LangGraph is a Python library designed to build stateful AI agents that can handle complex workflows with nodes, edges, and shared state. It is built upon the LangChain library and expands its capabilities by providing tools to build sophisticated workflows that can handle the complexities of real-world Large Language Model (LLM) applications. LangGraph allows developers to define state graphs with nodes and edges, enabling the creation of AI agents that can make decisions and take actions based on the current state of the system.\n\nAt its core, LangGraph is a graph orchestration framework that enables the creation of AI agents that can interact with LLMs in a more dynamic and flexible way. It supports loops, branches, and runtime decisions, which are essential for building real-world AI agents that can adapt to changing circumstances. LangGraph provides a powerful way to build AI agents that can learn from their environment and make decisions based on the current state of the system.\n\nOne of the key benefits of LangGraph is its ability to handle complex workflows with ease. It provides a simple and intuitive API that allows developers to define nodes and edges in the graph, and to specify the conditions under which the agent should transition between nodes. This enables the creation of AI agents that can handle a wide range of tasks, from simple chatbots to complex decision-making systems.\n\nIn terms of implementation, LangGraph provides a range of tools and APIs that make it easy to build and deploy AI agents. It includes a range of pre-built nodes and edges that can be used to create common workflows, such as text classification and sentiment analysis. It also provides a range of APIs that allow developers to customize the behavior of the agent and to integrate it with other systems and services.\n\nTo implement LangGraph, developers can start by defining the nodes and edges in the graph, and specifying the conditions under which the agent should transition between nodes. This can be done using a range of programming languages, including Python and JavaScript. Once the graph has been defined, the developer can use the LangGraph API to create and deploy the AI agent.\n\nHere is an example of how to implement a simple LangGraph agent in Python:\n```python\n\nimport langgraph\n\n# Define the nodes and edges in the graph\nnodes = [\n langgraph.Node(\"start\", lambda x: x),\n langgraph.Node(\"classify\", lambda x: x.classify()),\n langgraph.Node(\"respond\", lambda x: x.respond())\n]\n\nedges = [\n langgraph.Edge(\"start\", \"classify\", lambda x: x.text),\n langgraph.Edge(\"classify\", \"respond\", lambda x: x.classification)\n]\n\n# Create the graph\ngraph = langgraph.Graph(nodes, edges)\n\n# Define the agent's behavior\ndef agent(graph, input_text):\n # Get the current node\n current_node = graph.get_node(\"start\")\n\n # Transition to the next node\n while current_node:\n # Get the next node\n next_node = graph.get_next_node(current_node, input_text)\n\n # Transition to the next node\n current_node = next_node\n\n # Get the output of the current node\n output = current_node.output\n\n # Return the output\n return output\n\n# Create the agent\nagent = langgraph.Agent(graph, agent)\n\n# Test the agent\ninput_text = \"Hello, how are you?\"\noutput = agent(input_text)\nprint(output)\n```\n\n\nThis example demonstrates how to define a simple LangGraph agent that can classify text and respond with a greeting. The agent is defined using a range of nodes and edges, and the behavior of the agent is specified using a simple Python function. The agent can be deployed and tested using a range of tools and services, including chatbots and virtual assistants.",
  },
  {
    id: "web_003",
    domain: "web_fallback",
    lang: "en",
    query: "Latest AI conferences in Algeria",
    sources: [
      { label: "allconferencealert.com", score: 50 },
      { label: "allconferencealert.net", score: 50 },
      { label: "Conference Index", score: 50 },
      { label: "ICAIRES'26", score: 50 },
      { label: "dev.events", score: 50 },
    ],
    answer:
      "Algeria has emerged as a significant hub for Artificial Intelligence (AI) innovation, with numerous conferences scheduled to take place in 2026. The country is set to host over 47 AI conferences across various cities, including Algiers, Oran, Annaba, Constantine, and Biskra. These conferences will bring together international researchers, industry pioneers, and academic professionals to explore the latest breakthroughs and real-world applications in AI.\n\nOne of the notable conferences is the 10th International Conference on Artificial Intelligence in Renewable Energetic Systems (ICAIRES'26), which will be held in Bejaia from October 24-26, 2026. This conference aims to discuss the applications of AI in renewable energetic systems and will feature keynote speakers, technical sessions, and networking opportunities. Additionally, other conferences such as the International Conference on AI-driven Robotics Path Planning (ICARPP) and the International Conference on Big Data Analytics powered by Artificial Intelligence (ICBDAAI) will also take place in various cities across Algeria.\n\nThe most active month for AI conferences in Algeria is May, which offers valuable opportunities for high-level networking, academic collaboration, and professional growth. Attending these conferences can provide a platform to share ideas, discover emerging technologies, and build meaningful professional connections. Moreover, participants can experience the dynamic academic and cultural environment that makes Algeria a leading destination for international conferences and professional development.\n\nSome of the upcoming AI conferences in Algeria include the International Conference on Legal and Regulatory Frameworks in Artificial Intelligence (ICLRFAI), the International Conference on Data Science and AI in Bioinformatics Education (ICDSAIBE), and the International Conference on Federated Learning and Data Science (ICFLDS). These conferences will cover a wide range of topics, from AI in robotics and healthcare to AI in data science and cybersecurity.\n\nIn summary, Algeria is hosting a wide range of AI conferences in 2026, providing opportunities for professionals to network, collaborate, and learn about the latest advancements in AI. With its rich cultural heritage and stunning natural beauty, Algeria is an attractive destination for international conferences and professional development. Whether you are a researcher, industry professional, academic, or student, attending these conferences can be a great way to stay updated on the latest trends and developments in the field of AI.",
  },
  {
    id: "web_004",
    domain: "web_fallback",
    lang: "en",
    query: "what is nanochat and how to build one?",
    sources: [
      { label: "github.com", score: 55 },
      { label: "turingpost.substack.com", score: 51 },
      { label: "hackaday.com", score: 47 },
      { label: "medium.com", score: 43 },
      { label: "medium.com", score: 39 },
    ],
    answer:
      "Nanochat is an open-source language model project created by Andrej Karpathy, designed to be a minimal and hackable implementation of a large language model (LLM). The project aims to provide a simple and accessible way for individuals to build and train their own ChatGPT-style model, with a focus on radical simplicity and transparency. The entire codebase consists of approximately 8,000 lines of clean and readable code, making it an ideal environment for experimentation and learning.\n\nTo build a nanochat, you will need to start by setting up a high-performance environment, such as an 8xH100 node, and then clone the nanochat repository. The project includes a speedrun.sh script that can be used to train the model from scratch, including a web interface for interaction. The script trains the model in a few hours, and the resulting model can be used for a variety of tasks, such as conversational dialogue, text generation, and language understanding.\n\nOne of the key benefits of nanochat is its simplicity and hackability. The project rejects YAML abstraction and instead uses explicit Python code, making it easy to understand and modify. The codebase is also designed to be highly customizable, allowing users to experiment with different architectures, hyperparameters, and training strategies. Additionally, the project includes a range of tools and scripts for tasks such as tokenization, dataset processing, and model evaluation, making it a valuable resource for anyone looking to learn about LLMs and build their own models.\n\nNanochat can be used for a variety of purposes, including building domain-specific chatbots, studying the interactions between different layers and components in a transformer, and testing fine-tuning or optimization strategies. It can also be used as a teaching tool in courses or workshops about AI fundamentals, providing a hands-on and interactive way for students to learn about LLMs and build their own models. Overall, nanochat is an exciting project that has the potential to democratize access to LLMs and provide a new way for individuals to learn about and work with these powerful models.",
  },
  {
    id: "web_005",
    domain: "web_fallback",
    lang: "ar",
    query:
      "هل يمكن للباحث الجزائري نشر أعماله العلمية على شبكات التواصل الاجتماعي الأكاديمية مثل ResearchGate دون التعرض لمخاطر قانونية؟ وضّح ذلك",
    sources: [
      { label: "thetaper.library.virginia.edu", score: 50 },
      { label: "researchgate.net", score: 50 },
      { label: "asjp.cerist.dz", score: 50 },
      { label: "researchgate.net", score: 50 },
    ],
    answer:
      "Publishers' concerns often stem from the potential for mass-scale sharing and aggregation of their content on platforms like ResearchGate. However, for researchers, posting their work on such sites can be a valuable means of disseminating knowledge and facilitating collaboration.\n\nFrom a legal perspective, the key factor is respecting copyright laws and obtaining permission from the publisher before sharing the work. This is particularly crucial when dealing with traditional journals, as stipulated by the STM's \"voluntary principles.\" In such cases, scholarly sharing should be limited to colleagues working together on a specific research project.\n\nFor Algerian researchers, the situation is not fundamentally different. They can publish their scientific work on academic social networks like ResearchGate, but must adhere to copyright laws and obtain the necessary permissions. This allows them to share their research without incurring significant legal risks.\n\nIt's worth noting that some publishers may be more tolerant of personal sharing through email or social networks, but this does not necessarily mean that mass-scale sharing on platforms like ResearchGate will be permitted. Ultimately, researchers must be cautious and respect the intellectual property rights of others when sharing their work.",
  },
];

export const SAMPLES_BY_DOMAIN = {
  legal: SAMPLES.filter((s) => s.domain === "legal"),
  nlp_ai: SAMPLES.filter((s) => s.domain === "nlp_ai"),
  web_fallback: SAMPLES.filter((s) => s.domain === "web_fallback"),
};
