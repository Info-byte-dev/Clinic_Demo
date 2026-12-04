import type { TreatmentItem } from "@/lib/types";

export const treatments: TreatmentItem[] = [
  {
    slug: "general-checkup-and-cleaning",
    name: "General Check-up and Cleaning",
    shortName: "Check-up & Cleaning",
    category: "Preventive",
    summary:
      "Routine oral examination, digital assessment when required, and gentle ultrasonic scaling to remove plaque and tartar.",
    description:
      "Regular dental check-ups help detect early signs of tooth decay, gum inflammation, or enamel wear before they require extensive care. Professional ultrasonic cleaning removes hardened tartar from areas a toothbrush cannot reach.",
    whoIsItFor: [
      "Adults and teenagers due for a 6-month routine check-up",
      "Patients noticing bleeding gums, mild tartar build-up, or bad breath",
      "First-time visitors seeking a clear baseline oral health assessment",
    ],
    steps: [
      "Review of medical history and any tooth or gum sensitivity",
      "Visual examination of teeth, gums, and bite, plus digital X-rays only if needed",
      "Gentle ultrasonic scaling to loosen tartar and surface stains",
      "Polishing and personalised brushing and flossing guidance",
    ],
    duration: "30 – 45 minutes",
    visits: "1 visit",
    aftercare: [
      "Avoid very hot, cold, or darkly staining foods for a few hours if gums feel tender",
      "Brush twice daily with a soft-bristled brush and fluoride toothpaste",
      "Schedule routine follow-ups every 6 months or as advised by your dentist",
    ],
    faqs: [
      {
        question: "Does ultrasonic scaling weaken tooth enamel?",
        answer:
          "No. Ultrasonic scalers use gentle vibrations and water spray to dislodge tartar deposits without cutting or wearing down healthy enamel.",
      },
      {
        question: "Are X-rays taken at every check-up?",
        answer:
          "Only when clinically indicated—for example, to check between teeth or beneath an older filling.",
      },
    ],
    availableLocationIds: ["c-scheme", "vaishali-nagar", "mansarovar"],
    image: {
      src: "/images/gallery/reception-lounge.jpg",
      alt: "Dentist consulting calmly with a smiling patient during a check-up",
    },
  },
  {
    slug: "fillings",
    name: "Fillings",
    shortName: "Tooth Fillings",
    category: "Restorative",
    summary:
      "Tooth-coloured composite restorations to repair cavities, minor chips, or worn tooth surfaces naturally.",
    description:
      "When decay or minor enamel wear creates a cavity, a tooth-coloured composite filling restores the tooth's shape, strength, and natural shade while preserving healthy tooth structure.",
    whoIsItFor: [
      "Patients with early to moderate cavities or sensitivity to sweets",
      "Individuals replacing worn or fractured older fillings",
      "Minor chipped front or back tooth edges",
    ],
    steps: [
      "Clinical exam and digital X-ray if needed to check cavity depth",
      "Local numbing gel or anaesthesia when decay is close to the nerve",
      "Careful removal of decayed tooth structure and cleaning of the cavity",
      "Layered placement and light-curing of shade-matched composite resin, followed by bite polishing",
    ],
    duration: "30 – 50 minutes",
    visits: "1 visit",
    aftercare: [
      "Wait until any local numbness wears off completely before chewing",
      "Mild temperature sensitivity for a few days can be normal; contact us if your bite feels high",
      "Maintain regular brushing and flossing around the restored tooth",
    ],
    faqs: [
      {
        question: "Can I eat right after a composite filling?",
        answer:
          "Composite fillings set immediately under the curing light, so you can eat once any numbness has worn off.",
      },
      {
        question: "Will the filling match my tooth colour?",
        answer:
          "Yes, composite resin is selected from a shade guide to blend closely with your natural enamel.",
      },
    ],
    availableLocationIds: ["c-scheme", "vaishali-nagar", "mansarovar"],
    image: {
      src: "/images/gallery/treatment-suite.jpg",
      alt: "Modern dental operatory prepared for restorative care",
    },
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    shortName: "Root Canal",
    category: "Restorative",
    summary:
      "Endodontic care to relieve deep toothache, clear infection inside the root canals, and preserve your natural tooth.",
    description:
      "When deep decay, a crack, or trauma reaches the inner pulp of a tooth, root canal treatment removes the inflamed tissue, disinfects the canal system, and seals it to help save the natural tooth.",
    whoIsItFor: [
      "Patients experiencing lingering pain with hot or cold drinks",
      "Teeth with deep cavities, swelling, or tenderness when biting",
      "Fractured teeth where the inner pulp is exposed or infected",
    ],
    steps: [
      "Digital X-ray assessment to evaluate root anatomy and infection",
      "Effective local anaesthesia so the procedure remains comfortable",
      "Cleaning, shaping, and disinfection of the root canals",
      "Sealing the canals with biocompatible material and placing a temporary or permanent restoration",
    ],
    duration: "45 – 75 minutes per sitting",
    visits: "1 – 2 visits (depending on infection)",
    aftercare: [
      "Avoid chewing hard foods on the treated tooth until a protective crown is placed if advised",
      "Take prescribed medication only as directed by your dentist",
      "Return for the final crown or restoration to prevent tooth fracture",
    ],
    faqs: [
      {
        question: "Do I always need a crown after a root canal?",
        answer:
          "Back teeth (molars and premolars) usually benefit from a crown to protect them from chewing forces. Your dentist will advise based on remaining tooth structure.",
      },
      {
        question: "Can a root canal be done in a single visit?",
        answer:
          "Many uncomplicated cases can be completed in one visit, while infected teeth may need two visits with medication in between.",
      },
    ],
    availableLocationIds: ["c-scheme", "vaishali-nagar", "mansarovar"],
    image: {
      src: "/images/gallery/digital-xray.jpg",
      alt: "Dentist reviewing a digital dental X-ray with care",
    },
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    shortName: "Dental Implants",
    category: "Surgical",
    summary:
      "Biocompatible titanium tooth roots placed in the jawbone to support a natural-looking replacement crown or bridge.",
    description:
      "A dental implant replaces the root of a missing tooth and provides a stable foundation for a custom ceramic crown without relying on neighbouring healthy teeth.",
    whoIsItFor: [
      "Adults missing one or more permanent teeth",
      "Patients seeking a fixed alternative to removable partial dentures",
      "Individuals with adequate jawbone volume and good general health",
    ],
    steps: [
      "Clinical evaluation and 3D CBCT scan planning to assess bone height and density",
      "Gentle placement of the implant fixture under local anaesthesia",
      "Healing period (typically 8–12 weeks) for bone integration",
      "Digital scan and placement of the custom-matched ceramic crown",
    ],
    duration: "45 – 90 minutes for placement",
    visits: "3 – 4 visits over 2 – 4 months",
    aftercare: [
      "Follow a soft diet for the first few days after implant placement",
      "Keep the surgical site clean with gentle saltwater rinses as advised",
      "Attend scheduled hygiene checks to keep gums healthy around the implant",
    ],
    faqs: [
      {
        question: "Is everyone a candidate for dental implants?",
        answer:
          "Suitability depends on jawbone volume, gum health, and medical factors such as uncontrolled diabetes or smoking. A clinical exam and scan confirm your options.",
      },
      {
        question: "How long does the process take?",
        answer:
          "Most cases take 2 to 4 months from implant placement to the final crown to allow natural bone healing.",
      },
    ],
    availableLocationIds: ["c-scheme", "vaishali-nagar"],
    image: {
      src: "/images/locations/vaishali-nagar.jpg",
      alt: "Dental specialist explaining tooth replacement options",
    },
  },
  {
    slug: "crowns-and-bridges",
    name: "Crowns and Bridges",
    shortName: "Crowns & Bridges",
    category: "Restorative",
    summary:
      "Custom-fitted ceramic or porcelain-fused restorations that protect weakened teeth or bridge small gaps.",
    description:
      "A dental crown covers and strengthens a heavily filled, cracked, or root-canal-treated tooth. A dental bridge uses adjacent teeth for support to replace one or two missing teeth.",
    whoIsItFor: [
      "Teeth weakened by large cavities, fractures, or root canal treatment",
      "Patients wishing to replace a missing tooth with a fixed option",
      "Severely discoloured or misshapen teeth needing full coverage",
    ],
    steps: [
      "Assessment of the tooth and surrounding gums",
      "Gentle reshaping of the tooth and digital intraoral scan or impression",
      "Placement of a comfortable temporary crown while the lab crafts your restoration",
      "Trial fit, bite check, and permanent cementation of the final crown or bridge",
    ],
    duration: "45 – 60 minutes per visit",
    visits: "2 visits (about 5 – 7 days apart)",
    aftercare: [
      "Brush and floss daily; use floss threaders or interdental brushes under bridges",
      "Avoid biting ice, pens, or hard nutshells",
      "Visit if a crown ever feels loose or sensitive",
    ],
    faqs: [
      {
        question: "What materials are available for crowns?",
        answer:
          "Options include zirconia, all-ceramic (lithium disilicate), and porcelain-fused-to-metal. Your dentist will explain the pros and cons for your tooth's position.",
      },
    ],
    availableLocationIds: ["c-scheme", "vaishali-nagar", "mansarovar"],
    image: {
      src: "/images/locations/c-scheme.jpg",
      alt: "Patient smiling comfortably in a dental clinic",
    },
  },
  {
    slug: "braces-and-clear-aligners",
    name: "Braces and Clear Aligners",
    shortName: "Braces & Aligners",
    category: "Orthodontics",
    summary:
      "Structured orthodontic care using discreet clear aligners, ceramic braces, or metal braces to align teeth and bite.",
    description:
      "Orthodontic treatment gradually guides crowded, spaced, or misaligned teeth into healthier positions, improving both bite function and ease of cleaning.",
    whoIsItFor: [
      "Teenagers and adults with crowding, gaps, or bite misalignment",
      "Working professionals seeking removable, low-visibility clear aligners",
      "Children needing early jaw growth assessment (ages 7–10)",
    ],
    steps: [
      "Orthodontic consultation, photographs, X-rays, and 3D digital arch scan",
      "Review of customised treatment plan, appliance options, and estimated timeline",
      "Fitting of braces or delivery of your first set of clear aligners",
      "Periodic progress checks every 4–8 weeks, followed by retainers",
    ],
    duration: "30 – 60 minutes per visit",
    visits: "Ongoing (typically 8 – 20 months)",
    aftercare: [
      "Wear aligners for 20–22 hours daily, removing only to eat and brush",
      "Clean carefully around brackets and wires after meals",
      "Wear retainers as advised after treatment to maintain alignment",
    ],
    faqs: [
      {
        question: "Are clear aligners suitable for every orthodontic case?",
        answer:
          "Aligners work well for mild to moderate crowding and spacing; complex bite corrections may be better served by braces. Our orthodontist will guide you honestly.",
      },
    ],
    availableLocationIds: ["vaishali-nagar", "mansarovar", "c-scheme"],
    image: {
      src: "/images/gallery/aligner-studio.jpg",
      alt: "Orthodontist discussing clear aligner trays with a patient",
    },
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    shortName: "Teeth Whitening",
    category: "Cosmetic",
    summary:
      "Supervised in-clinic or take-home brightening to lift extrinsic stains from tea, coffee, and everyday foods.",
    description:
      "Professional teeth whitening uses clinically tested, dentist-supervised gels to safely lighten surface and deeper discolouration without damaging tooth enamel.",
    whoIsItFor: [
      "Adults with yellowing or staining from tea, coffee, or ageing",
      "Patients preparing for weddings or family events",
      "Individuals with healthy gums and no untreated cavities",
    ],
    steps: [
      "Pre-whitening check-up and scaling if plaque or tartar is present",
      "Shade recording and protective barrier placement over the gums",
      "Controlled application of whitening gel in 2–3 short cycles",
      "Post-treatment desensitising gel and shade comparison",
    ],
    duration: "45 – 60 minutes",
    visits: "1 visit",
    aftercare: [
      "Follow a 'white diet' (avoiding tea, coffee, turmeric, and red sauces) for 48 hours",
      "Use a desensitising toothpaste if mild temporary sensitivity occurs",
      "Results vary per person and depend on enamel thickness and habits",
    ],
    faqs: [
      {
        question: "Does whitening change the colour of existing crowns or fillings?",
        answer:
          "No. Whitening gels only lighten natural tooth enamel; existing fillings or crowns remain their original shade.",
      },
    ],
    availableLocationIds: ["c-scheme", "vaishali-nagar"],
    image: {
      src: "/images/doctors/dr-meera-kulkarni.jpg",
      alt: "Natural confident smile after a dental check-up",
    },
  },
  {
    slug: "smile-makeover",
    name: "Smile Makeover",
    shortName: "Smile Makeover",
    category: "Cosmetic",
    summary:
      "Conservative, personalised planning combining alignment, whitening, bonding, or veneers tailored to your facial proportions.",
    description:
      "A smile makeover is not a single procedure—it is a step-by-step plan that addresses chipped edges, gaps, uneven tooth shapes, or discolouration while keeping natural tooth structure intact wherever possible.",
    whoIsItFor: [
      "Patients with multiple cosmetic concerns such as gaps, wear, and staining",
      "Individuals seeking conservative composite bonding or porcelain veneers",
      "Those wanting a previewed, phased plan before starting treatment",
    ],
    steps: [
      "Detailed smile consultation, digital photographs, and 3D scan",
      "Discussion of priorities, conservative options, and phased timeline",
      "Mock-up or trial smile preview when veneers or bonding are planned",
      "Phased completion (e.g., gum health, whitening, alignment, or veneers)",
    ],
    duration: "Varies by chosen procedures",
    visits: "2 – 5 visits depending on plan",
    aftercare: [
      "Use a nightguard if you clench or grind your teeth during sleep",
      "Maintain 6-monthly polishing and hygiene visits",
      "Avoid biting hard objects with front teeth",
    ],
    faqs: [
      {
        question: "Do veneers always require heavy tooth shaving?",
        answer:
          "No. Modern conservative veneers and composite bonding aim for minimal enamel preparation, and suitability is assessed case by case.",
      },
    ],
    availableLocationIds: ["c-scheme", "vaishali-nagar"],
    image: {
      src: "/images/doctors/dr-rohan-sharma.jpg",
      alt: "Dentist discussing digital smile planning with patient",
    },
  },
  {
    slug: "paediatric-dentistry",
    name: "Paediatric Dentistry",
    shortName: "Kids Dentistry",
    category: "Paediatric",
    summary:
      "Gentle, child-paced check-ups, preventive sealants, fluoride care, and milk-tooth treatments in a welcoming setting.",
    description:
      "Early positive dental experiences help children grow up without fear of the dentist. Our paediatric dentist focuses on prevention, gentle cavity care, and guiding healthy jaw and tooth development.",
    whoIsItFor: [
      "Infants and toddlers due for their first dental check-up (around age 1)",
      "School-age children needing pit and fissure sealants or fluoride protection",
      "Children with toothache, cavities in milk teeth, or thumb-sucking habits",
    ],
    steps: [
      "Friendly tell-show-do introduction so your child feels comfortable",
      "Gentle check of milk teeth, erupting permanent teeth, and gums",
      "Preventive care (cleaning, fluoride varnish, or sealants) or gentle restoration",
      "Practical brushing and snacking tips for parents and kids",
    ],
    duration: "25 – 40 minutes",
    visits: "1 visit for check-ups",
    aftercare: [
      "Help or supervise brushing until around age 7–8",
      "Limit sticky, sugary snacks between meals",
      "Schedule 6-monthly check-ups to track tooth eruption",
    ],
    faqs: [
      {
        question: "Why treat cavities in milk teeth if they will fall out?",
        answer:
          "Healthy milk teeth hold space for permanent teeth, support clear speech and chewing, and prevent pain or infection that can affect developing adult teeth underneath.",
      },
    ],
    availableLocationIds: ["mansarovar", "c-scheme", "vaishali-nagar"],
    image: {
      src: "/images/gallery/paediatric-room.jpg",
      alt: "Child smiling during a gentle paediatric dental visit",
    },
  },
  {
    slug: "gum-treatment",
    name: "Gum Treatment",
    shortName: "Gum Care",
    category: "Preventive",
    summary:
      "Targeted deep cleaning and periodontal care to calm bleeding, swollen, or receding gums and protect tooth support.",
    description:
      "Healthy gums are the foundation of lasting teeth. When plaque settles below the gumline, it can cause gingivitis or periodontitis. Early periodontal therapy helps control inflammation and preserve bone support.",
    whoIsItFor: [
      "Patients with bleeding gums while brushing or flossing",
      "Individuals noticing persistent bad breath, gum recession, or loose teeth",
      "Patients with diabetes who need closer periodontal monitoring",
    ],
    steps: [
      "Comprehensive gum charting and pocket depth measurement",
      "Digital X-rays if needed to check supporting bone levels",
      "Deep cleaning (scaling and root planing) under local numbing if required",
      "Follow-up re-evaluation and tailored home-care routine",
    ],
    duration: "45 – 60 minutes",
    visits: "1 – 2 visits",
    aftercare: [
      "Use recommended interdental brushes or floss daily",
      "Use warm saltwater or prescribed mouthrinse briefly as instructed",
      "Attend 3–6 month periodontal maintenance cleanings",
    ],
    faqs: [
      {
        question: "Are bleeding gums normal?",
        answer:
          "No. Gums that bleed regularly during brushing are usually a sign of gum inflammation that responds well to professional cleaning and improved home care.",
      },
    ],
    availableLocationIds: ["c-scheme", "vaishali-nagar", "mansarovar"],
    image: {
      src: "/images/gallery/sterilisation-room.jpg",
      alt: "Dental hygiene tools and clean clinical workspace",
    },
  },
  {
    slug: "wisdom-tooth-removal",
    name: "Wisdom Tooth Removal",
    shortName: "Wisdom Tooth",
    category: "Surgical",
    summary:
      "Careful assessment and comfortable extraction of impacted, decayed, or painful third molars.",
    description:
      "Wisdom teeth often erupt late and may lack space, leading to food trapping, repeated gum swelling, or decay in the neighbouring molar. When removal is the healthiest option, we plan it carefully using digital X-rays.",
    whoIsItFor: [
      "Young adults with recurring pain or swelling behind the last molar",
      "Patients with partially erupted or impacted wisdom teeth",
      "Cases where a wisdom tooth is causing decay in the adjacent tooth",
    ],
    steps: [
      "Digital X-ray (IOPA or OPG) to review root shape and nerve proximity",
      "Thorough local anaesthesia to numb the tooth and surrounding gum",
      "Gentle extraction (or minor surgical sectioning if impacted) and sutures if needed",
      "Clear written post-operative instructions and follow-up check",
    ],
    duration: "30 – 60 minutes",
    visits: "1 procedure visit + 1 suture check (if sutures placed)",
    aftercare: [
      "Bite gently on the gauze pad for 30–45 minutes; avoid spitting or using straws for 24 hours",
      "Eat soft, cool-to-lukewarm foods for the first 2–3 days",
      "Apply an external ice pack intermittently on day 1 to minimise swelling",
    ],
    faqs: [
      {
        question: "Do all wisdom teeth need to be removed?",
        answer:
          "No. If a wisdom tooth erupts fully, is easy to brush, and causes no pain or decay, it can often be left alone and monitored.",
      },
    ],
    availableLocationIds: ["c-scheme", "vaishali-nagar", "mansarovar"],
    image: {
      src: "/images/gallery/digital-xray.jpg",
      alt: "Dentist discussing X-ray findings calmly with patient",
    },
  },
  {
    slug: "dentures",
    name: "Dentures",
    shortName: "Dentures",
    category: "Restorative",
    summary:
      "Well-fitted complete, partial, or flexible removable dentures designed for comfortable chewing and speech.",
    description:
      "Modern removable dentures replace multiple missing teeth to restore chewing comfort, facial support, and confidence in speaking. Careful measurements and bite trials help achieve a natural fit.",
    whoIsItFor: [
      "Seniors or adults missing several or all teeth in an arch",
      "Patients preferring a non-surgical removable tooth replacement",
      "Individuals needing replacement of old, loose, or worn dentures",
    ],
    steps: [
      "Oral check-up to ensure gums and any remaining teeth are healthy",
      "Primary and final impressions for accurate border fit",
      "Bite registration and wax try-in so you can preview tooth shade and alignment",
      "Final denture delivery and 1–2 small adjustment visits for comfort",
    ],
    duration: "30 – 45 minutes per visit",
    visits: "3 – 4 visits over 2 – 3 weeks",
    aftercare: [
      "Remove and clean dentures after meals and soak overnight in clean water or denture cleanser",
      "Gently brush your gums and tongue daily",
      "Visit us for minor easing if a sore spot develops during the first week",
    ],
    faqs: [
      {
        question: "How long does it take to get used to new dentures?",
        answer:
          "Most patients adjust over 2 to 4 weeks as cheek and tongue muscles adapt. Starting with softer foods cut into small pieces helps.",
      },
    ],
    availableLocationIds: ["c-scheme", "vaishali-nagar", "mansarovar"],
    image: {
      src: "/images/locations/mansarovar.jpg",
      alt: "Warm, reassuring dental consultation for senior patient care",
    },
  },
];

export function getTreatmentBySlug(slug: string): TreatmentItem | undefined {
  return treatments.find((t) => t.slug === slug);
}
