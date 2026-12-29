/**
 * Lets "Do you deliver to Germany?" find "We ship worldwide", but not "We ship to the UK
 * and Ireland only". Without this, any country the text doesn't name looks unanswered.
 */

/** Other names for one country sit on the same line. */
const countries = `afghanistan
albania
algeria
andorra
angola
argentina
armenia
australia
austria
azerbaijan
bahamas
bahrain
bangladesh
barbados
belarus
belgium
belize
benin
bhutan
bolivia
bosnia
botswana
brazil
brunei
bulgaria
burkina faso
burundi
cambodia
cameroon
canada
chad
chile
china
colombia
costa rica
croatia
cuba
cyprus
czech republic|czechia
denmark
dominican republic
ecuador
egypt
el salvador
eritrea
estonia
ethiopia
fiji
finland
france
gabon
gambia
georgia
germany
ghana
greece
guatemala
guinea
guyana
haiti
honduras
hong kong
hungary
iceland
india
indonesia
iran
iraq
ireland
israel
italy
ivory coast
jamaica
japan
jordan
kazakhstan
kenya
kosovo
kuwait
kyrgyzstan
laos
latvia
lebanon
lesotho
liberia
libya
liechtenstein
lithuania
luxembourg
madagascar
malawi
malaysia
maldives
mali
malta
mauritania
mauritius
mexico
moldova
monaco
mongolia
montenegro
morocco
mozambique
myanmar|burma
namibia
nepal
netherlands|holland
new zealand
nicaragua
niger
nigeria
north macedonia|macedonia
norway
oman
pakistan
palestine
panama
papua new guinea
paraguay
peru
philippines
poland
portugal
qatar
romania
russia
rwanda
saudi arabia
senegal
serbia
seychelles
sierra leone
singapore
slovakia
slovenia
somalia
south africa
south korea|korea
spain
sri lanka
sudan
suriname
sweden
switzerland
syria
taiwan
tajikistan
tanzania
thailand
togo
trinidad
tunisia
turkey|turkiye
uganda
ukraine
united arab emirates|uae|dubai
united kingdom|uk|great britain|britain|england|scotland|wales|northern ireland
united states|usa|america
uruguay
uzbekistan
venezuela
vietnam
yemen
zambia
zimbabwe`
  .split("\n")
  // Longest first, so "northern ireland" is read before "ireland".
  .map((line) => line.split("|").sort((a, b) => b.length - a.length));

const plain = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/\bu\.?s\.?a\.?(?=\W|$)/g, "usa").replace(/\bu\.k\.?/g, "uk");
const word = (names: string[]) => new RegExp(`\\b(?:${names.join("|")})\\b`);

const patterns = countries.map(word);
const anyCountry = word(countries.flat().sort((a, b) => b.length - a.length));

const aboutDelivery = /\b(?:deliver|ship|post|send|courier|dispatch)/;
const worldwide =
  /\b(?:worldwide|world-wide|internationally|international|globally|overseas|abroad|(?:all|every|any)(?: over)? (?:the )?(?:world|countr(?:y|ies))|anywhere in the world|around the world)\b/;
/** "to EU countries only", "we only ship", "only to", "only within" */
const limited =
  /\b(?:to|within|in|inside)\b[^.]*\bonly\b|\bonly (?:deliver|ship|post|send|to|within|in)\b|\blimited to\b/;

const sentences = (text: string) => plain(text).split(/(?<=[.!?])\s+|\n/);

export type Destination = {
  /** The question without the country, so the country isn't counted as an unknown word. */
  rest: string;
  /** True if the text names this country, or says delivery is worldwide. */
  isCovered: (text: string) => boolean;
};

/** The country a delivery question asks about, or null for any other question. */
export function findDestination(question: string): Destination | null {
  // "US" is a country only in capitals. In "send it to us", it isn't.
  const asked = plain(question.replace(/\bU\.?S\.?(?=\W|$)/g, "USA"));
  const name = anyCountry.exec(asked)?.[0];
  if (!name || !aboutDelivery.test(asked)) return null;
  const country = patterns[countries.findIndex((names) => names.includes(name))];

  return {
    rest: asked.replace(name, " "),
    isCovered: (text) =>
      country.test(plain(text.replace(/\bU\.?S\.?(?=\W|$)/g, "USA"))) ||
      (aboutDelivery.test(plain(text)) &&
        sentences(text).some((sentence) => worldwide.test(sentence) && !limited.test(sentence))),
  };
}

/** The words that made a text count as worldwide, for highlighting. */
export const worldwideWords =
  "worldwide internationally international globally overseas abroad world".split(" ");
