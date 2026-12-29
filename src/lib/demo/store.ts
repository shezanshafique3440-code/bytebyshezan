/** Everything the demo knows. "Demo Shoe Store" and its products are made up. */
export type Entry = {
  id: string;
  title: string;
  text: string;
  /** Other words visitors use for the same thing. They help the search, not the answer. */
  alsoCalled: string;
};

export const storeName = "Demo Shoe Store";

export const entries: Entry[] = [
  {
    id: "returns",
    title: "Returns",
    text: "You can return unworn shoes within 30 days of delivery. They must be in their original box. Return postage is free.",
    alsoCalled: "send back give policy change mind",
  },
  {
    id: "worn-items",
    title: "Worn shoes",
    text: "Shoes that have been worn outside can’t be returned or exchanged, even once. Trying them on indoors is fine.",
    alsoCalled: "used wear wore return exchange send back",
  },
  {
    id: "faulty-items",
    title: "Faulty shoes",
    text: "If the sole, stitching or zip fails within 6 months, we repair the shoes, replace them or refund you. Worn shoes are covered.",
    alsoCalled: "broke broken damaged defective fault fell apart hole warranty guarantee",
  },
  {
    id: "refunds",
    title: "Refunds",
    text: "We refund the card you paid with within 5 working days of receiving your return. Cash orders are refunded by bank transfer.",
    alsoCalled: "money back reimburse",
  },
  {
    id: "delivery-times",
    title: "Delivery times",
    text: "Standard delivery takes 3 to 5 working days. Express delivery takes 1 to 2 working days. We don’t deliver on Sundays.",
    alsoCalled: "shipping ship arrive long fast when dispatch",
  },
  {
    id: "delivery-costs",
    title: "Delivery costs",
    text: "Standard delivery costs $5 and is free on orders over $60. Express delivery costs $12.",
    alsoCalled: "shipping ship price fee charge much postage",
  },
  {
    id: "exchanges",
    title: "Exchanges",
    text: "You can exchange unworn shoes for another size or colour within 30 days. The first exchange on each order is free.",
    alsoCalled: "swap switch different wrong",
  },
  {
    id: "sizes",
    title: "Sizes",
    text: "We stock UK sizes 3 to 12, with half sizes up to 9. If you are between two sizes, choose the larger one.",
    alsoCalled: "fit big small large measure",
  },
  {
    id: "payment",
    title: "Payment",
    text: "We accept debit cards, credit cards and cash on delivery. We don’t offer payment in instalments.",
    alsoCalled: "pay method monthly instalment",
  },
  {
    id: "leather-care",
    title: "Leather care",
    text: "Wipe leather with a damp cloth and let it dry away from heat. Polish it once a month. Never put leather shoes in a washing machine.",
    alsoCalled: "clean wash boot look after mud stain",
  },
  {
    id: "harbour-runner",
    title: "Harbour Runner, $70",
    text: "A light running shoe with a mesh upper. It comes in navy and white. Hand wash it in cold water.",
    alsoCalled: "trainer sneaker jogging run sport cost price clean",
  },
  {
    id: "mill-boot",
    title: "Mill Boot, $120",
    text: "A leather ankle boot with a rubber sole. It comes in brown and black. It resists light rain but isn’t waterproof.",
    alsoCalled: "winter wet cost price water",
  },
];

/** Replies written in advance, to show how a full chatbot would sound. */
export const examples: { question: string; answer: string; sources: string[] }[] = [
  {
    question: "Can I return shoes I’ve worn once?",
    answer:
      "No. Shoes that have been worn outside can’t be returned or exchanged, even once. If you’ve only tried them on indoors, that’s fine.",
    sources: ["worn-items"],
  },
  {
    question: "How much is express delivery, and how long does it take?",
    answer: "Express delivery costs $12 and takes 1 to 2 working days. There’s no delivery on Sundays.",
    sources: ["delivery-costs", "delivery-times"],
  },
  {
    question: "Is the Mill Boot waterproof?",
    answer: "No. It resists light rain, but it isn’t waterproof.",
    sources: ["mill-boot"],
  },
  {
    question: "Do you repair handbags?",
    answer: "",
    sources: [],
  },
];

/** Written by a person and sent without calling the model. */
export const fixedReply =
  "I couldn’t find that in the store’s information. In a real store, I’d pass you to a person here.";

export const maxQuestionLength = 300;
export const questionsPerHour = 10;
export const modelCallsPerDay = 200;

export type DemoReply =
  /** The best matching entry, word for word. Used when no AI provider is connected. */
  | { kind: "entry"; source: string; score: number }
  /** Written by the model from the listed entries. */
  | { kind: "answer"; answer: string; sources: string[]; score: number }
  /** The fixed reply. `modelCalled` is true if the model found no answer in the entries. */
  | { kind: "not-found"; answer: string; score: number; modelCalled: boolean }
  /** Nothing was answered: a limit was reached or something failed. */
  | { kind: "problem"; message: string };
