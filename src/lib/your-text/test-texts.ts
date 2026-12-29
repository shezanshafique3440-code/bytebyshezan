/**
 * Five invented businesses, each with 6 questions, 2 of them without an answer. They
 * check that the search works on text it wasn't written for, laid out in different ways.
 */
export type TestText = {
  name: string;
  text: string;
  questions: {
    question: string;
    /** Words that only the right passage contains. Null means the text has no answer. */
    answer: string | null;
    /** The search is known to miss this one, because the question uses other words. */
    missed?: true;
  }[];
};

export const testTexts: TestText[] = [
  {
    name: "Bakery, with Markdown headings",
    text: `# Crumb & Co, a made-up bakery

## Ordering a cake
Order celebration cakes at least 4 days ahead. We take a 50% deposit when you order and the rest when you collect. Wedding cakes need 6 weeks.

## Allergens
Our kitchen handles nuts, milk, eggs and wheat every day. We bake gluten-free loaves on Mondays only, but we can't promise there are no traces.

## Opening times
We open from 7am to 3pm, Tuesday to Sunday. We're closed on Mondays to customers.

## Collecting and delivery
Collect your order from the shop on Mill Lane. We deliver within 5 miles for $6.

## Changing or cancelling
You can change or cancel a cake up to 48 hours before collection and get your deposit back. After that we keep the deposit.`,
    questions: [
      { question: "How early do I need to order a birthday cake?", answer: "4 days ahead" },
      { question: "Do your products contain nuts?", answer: "handles nuts" },
      { question: "Can I cancel my order and get a refund?", answer: "up to 48 hours before" },
      { question: "How much do you charge for delivery?", answer: "for $6" },
      { question: "Do you run baking classes for children?", answer: null },
      { question: "Is there parking near the shop?", answer: null },
    ],
  },
  {
    name: "Clinic, with short plain headings",
    text: `Opening hours

Monday to Friday, 8:30am to 6pm. Saturday, 9am to 1pm. The clinic is closed on Sundays and public holidays.

Booking an appointment

Phone the front desk or book on our website. New patients should arrive 15 minutes early to fill in a form.

Missed appointments

Tell us at least 24 hours before if you can't come. We charge $25 for a missed appointment.

Repeat prescriptions

Ask for a repeat prescription 3 working days before you run out. We don't take prescription requests by phone.

Test results

Results are usually ready within 7 days. A nurse will ring you if the doctor needs to see you.`,
    questions: [
      { question: "Are you open on Saturday?", answer: "9am to 1pm" },
      { question: "What happens if I miss my appointment?", answer: "$25 for a missed" },
      { question: "How do I get more of my regular prescription?", answer: "3 working days before" },
      { question: "When will I hear about my blood test?", answer: "within 7 days", missed: true },
      { question: "Do you have a dentist?", answer: null },
      { question: "Can I bring my dog?", answer: null },
    ],
  },
  {
    name: "Software product, as questions and answers",
    text: `Q: How do I reset my password?
A: Select "Forgot password" on the sign-in page. We email you a link that works for 30 minutes.

Q: Can I export my data?
A: Yes. Go to Settings, then Export, and choose CSV or JSON. Large exports can take an hour.

Q: What does Tallybird cost?
A: The Solo plan is $9 a month. The Team plan is $24 a month for up to 10 people.

Q: How do I cancel my subscription?
A: Open Billing and select Cancel plan. You keep access until the end of the month you've paid for.

Q: Which browsers do you support?
A: The latest two versions of Chrome, Firefox, Safari and Edge.

Q: Is my data backed up?
A: We back up every account each night and keep the copies for 30 days.`,
    questions: [
      { question: "I forgot my password, what now?", answer: "works for 30 minutes" },
      { question: "What is the price for a team?", answer: "$24 a month" },
      { question: "Can I download my information as a spreadsheet?", answer: "CSV or JSON", missed: true },
      { question: "does it work in firefox", answer: "latest two versions" },
      { question: "Do you have an Android app?", answer: null },
      { question: "Does it connect to Slack?", answer: null },
    ],
  },
  {
    name: "Hotel, as paragraphs with no headings",
    text: `Check-in starts at 3pm and check-out is by 11am. If you'd like to arrive early or leave late, ask reception and we'll do our best.

Breakfast is served in the garden room from 7am to 10am and is included in every room rate. Tell us the night before if you need a vegan or gluten-free breakfast.

Dogs are welcome in our ground-floor rooms for $15 a night. Please don't leave them alone in the room. We can't take other pets.

Parking is free for guests, and there are two charging points for electric cars behind the main building.

You can cancel free of charge up to 72 hours before you arrive. After that we charge for the first night.

Wi-Fi is free in all rooms. The network name and code are on the card beside your bed.`,
    questions: [
      { question: "What time can I check in?", answer: "starts at 3pm" },
      { question: "Can I bring my cat?", answer: "can't take other pets" },
      { question: "Where can I leave my car?", answer: "Parking is free" },
      { question: "Is brekfast included?", answer: "garden room" },
      { question: "Do you have a swimming pool?", answer: null },
      { question: "Can you arrange a taxi from the airport?", answer: null },
    ],
  },
  {
    name: "Clothing shop, with capital headings and lists",
    text: `RETURNS
- Send clothes back within 28 days for a full refund.
- Labels must still be attached.
- Underwear and earrings can't be returned.

DELIVERY
- Standard delivery takes 2 to 4 days and costs $4.
- Next-day delivery costs $9 if you order before 2pm.
- We ship to the UK and Ireland only.

SIZE HELP
- Our jeans come up small, so go up one size.
- Each product page has a chart in centimetres.

GIFT CARDS
- Gift cards last for 2 years from the day you buy them.
- They can't be exchanged for cash.

LOOKING AFTER YOUR CLOTHES
- Wash knitwear by hand in cool water and dry it flat.
- Turn printed t-shirts inside out before washing.`,
    questions: [
      { question: "How long have I got to return a jumper?", answer: "within 28 days" },
      { question: "Do you post to Ireland?", answer: "UK and Ireland only" },
      { question: "When does my gift card expire?", answer: "last for 2 years" },
      { question: "How should I wash a wool sweater?", answer: "knitwear by hand", missed: true },
      { question: "Do you do student discounts?", answer: null },
      { question: "Can you alter a dress to fit me?", answer: null },
    ],
  },
];
