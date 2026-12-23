// Single source of truth for Advanced SAP SD modules.
export const ADVANCED_CATEGORY = "Advanced SAP SD";
export const advancedLectureGroups = [
  {
    "folder": "free-goods",
    "label": "Free Goods",
    "numbers": [
      87,
      88,
      89
    ]
  },
  {
    "folder": "material-determination",
    "label": "Material Determination",
    "numbers": [
      90
    ]
  },
  {
    "folder": "revenue-account-determination",
    "label": "Revenue Account Determination",
    "numbers": [
      91,
      92
    ]
  },
  {
    "folder": "delivery-scheduling",
    "label": "Delivery Scheduling",
    "numbers": [
      93,
      94
    ]
  },
  {
    "folder": "transfer-of-requirements",
    "label": "Transfer of Requirements",
    "numbers": [
      95,
      96
    ]
  },
  {
    "folder": "availability-check",
    "label": "Availability Check (ATP)",
    "numbers": [
      97,
      98,
      99,
      100
    ]
  },
  {
    "folder": "output-determination",
    "label": "Output Determination",
    "numbers": [
      101,
      102,
      103,
      104
    ]
  },
  {
    "folder": "credit-management",
    "label": "Credit Management",
    "numbers": [
      105,
      106,
      107,
      108,
      109
    ]
  },
  {
    "folder": "copy-control",
    "label": "Copy Control",
    "numbers": [
      110,
      111,
      112,
      113
    ]
  },
  {
    "folder": "third-party",
    "label": "Third-Party Sales",
    "numbers": [
      114,
      115,
      116,
      117
    ]
  },
  {
    "folder": "individual-purchase-order",
    "label": "Individual Purchase Order (IPO)",
    "numbers": [
      118,
      119
    ]
  },
  {
    "folder": "mto-sto-intercompany",
    "label": "MTO, STO & Intercompany Sales",
    "numbers": [
      120,
      121,
      122,
      123,
      124
    ]
  },
  {
    "folder": "consignment",
    "label": "Consignment & STO Revision",
    "numbers": [
      125
    ]
  },
  {
    "folder": "ale-idoc-edi",
    "label": "ALE, IDoc & EDI",
    "numbers": [
      126,
      127,
      129,
      130,
      131
    ]
  },
  {
    "folder": "asap-methodology",
    "label": "ASAP Methodology & Support",
    "numbers": [
      128,
      132
    ]
  }
];

export const advancedModule = (number) =>
  advancedLectureGroups.find((group) => group.numbers.includes(Number(number)))?.label
  ?? ADVANCED_CATEGORY;

export const matchesLectureCategory = (selection, lesson) =>
  selection === "All" || selection === lesson.category ||
  (selection === ADVANCED_CATEGORY && lesson.slug === "freegoods");

// Legacy routes keep the "freegoods" slug, regardless of physical folder.
export const isAdvancedLectureFolder = (folder) =>
  folder === "freegoods" || advancedLectureGroups.some(group => group.folder === folder);

export const isAdvancedLecturePath = (path) =>
  isAdvancedLectureFolder(path.split("/")[1]) &&
  /\/Freegoods\d+\.jsx$/.test(path);
