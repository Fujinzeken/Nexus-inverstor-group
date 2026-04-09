// Country dial codes for the phone input. Curated list of ~85 countries —
// covers CIS (priority for the Uzbek audience), Europe, North America, Middle
// East, major Asia, Latin America, key African markets, and Oceania.
//
// `iso` is the ISO 3166-1 alpha-2 code, used as the React list key.
// `flag` is the regional indicator emoji pair, which renders as the flag on
// platforms with emoji support — no image assets required.

export type Country = {
  iso: string;
  name: string;
  dial: string;
  flag: string;
};

export const COUNTRIES: Country[] = [
  // CIS / Central Asia (priority block)
  { iso: "UZ", name: "Uzbekistan", dial: "998", flag: "🇺🇿" },
  { iso: "KZ", name: "Kazakhstan", dial: "7", flag: "🇰🇿" },
  { iso: "KG", name: "Kyrgyzstan", dial: "996", flag: "🇰🇬" },
  { iso: "TJ", name: "Tajikistan", dial: "992", flag: "🇹🇯" },
  { iso: "TM", name: "Turkmenistan", dial: "993", flag: "🇹🇲" },
  { iso: "RU", name: "Russia", dial: "7", flag: "🇷🇺" },
  { iso: "BY", name: "Belarus", dial: "375", flag: "🇧🇾" },
  { iso: "UA", name: "Ukraine", dial: "380", flag: "🇺🇦" },
  { iso: "GE", name: "Georgia", dial: "995", flag: "🇬🇪" },
  { iso: "AZ", name: "Azerbaijan", dial: "994", flag: "🇦🇿" },
  { iso: "AM", name: "Armenia", dial: "374", flag: "🇦🇲" },
  { iso: "MD", name: "Moldova", dial: "373", flag: "🇲🇩" },

  // Western Europe
  { iso: "GB", name: "United Kingdom", dial: "44", flag: "🇬🇧" },
  { iso: "IE", name: "Ireland", dial: "353", flag: "🇮🇪" },
  { iso: "FR", name: "France", dial: "33", flag: "🇫🇷" },
  { iso: "DE", name: "Germany", dial: "49", flag: "🇩🇪" },
  { iso: "ES", name: "Spain", dial: "34", flag: "🇪🇸" },
  { iso: "PT", name: "Portugal", dial: "351", flag: "🇵🇹" },
  { iso: "IT", name: "Italy", dial: "39", flag: "🇮🇹" },
  { iso: "NL", name: "Netherlands", dial: "31", flag: "🇳🇱" },
  { iso: "BE", name: "Belgium", dial: "32", flag: "🇧🇪" },
  { iso: "LU", name: "Luxembourg", dial: "352", flag: "🇱🇺" },
  { iso: "CH", name: "Switzerland", dial: "41", flag: "🇨🇭" },
  { iso: "AT", name: "Austria", dial: "43", flag: "🇦🇹" },
  { iso: "SE", name: "Sweden", dial: "46", flag: "🇸🇪" },
  { iso: "NO", name: "Norway", dial: "47", flag: "🇳🇴" },
  { iso: "DK", name: "Denmark", dial: "45", flag: "🇩🇰" },
  { iso: "FI", name: "Finland", dial: "358", flag: "🇫🇮" },
  { iso: "IS", name: "Iceland", dial: "354", flag: "🇮🇸" },

  // Central / Eastern Europe
  { iso: "PL", name: "Poland", dial: "48", flag: "🇵🇱" },
  { iso: "CZ", name: "Czech Republic", dial: "420", flag: "🇨🇿" },
  { iso: "SK", name: "Slovakia", dial: "421", flag: "🇸🇰" },
  { iso: "HU", name: "Hungary", dial: "36", flag: "🇭🇺" },
  { iso: "RO", name: "Romania", dial: "40", flag: "🇷🇴" },
  { iso: "BG", name: "Bulgaria", dial: "359", flag: "🇧🇬" },
  { iso: "GR", name: "Greece", dial: "30", flag: "🇬🇷" },
  { iso: "HR", name: "Croatia", dial: "385", flag: "🇭🇷" },
  { iso: "RS", name: "Serbia", dial: "381", flag: "🇷🇸" },
  { iso: "SI", name: "Slovenia", dial: "386", flag: "🇸🇮" },
  { iso: "EE", name: "Estonia", dial: "372", flag: "🇪🇪" },
  { iso: "LV", name: "Latvia", dial: "371", flag: "🇱🇻" },
  { iso: "LT", name: "Lithuania", dial: "370", flag: "🇱🇹" },
  { iso: "TR", name: "Turkey", dial: "90", flag: "🇹🇷" },

  // Middle East
  { iso: "AE", name: "United Arab Emirates", dial: "971", flag: "🇦🇪" },
  { iso: "SA", name: "Saudi Arabia", dial: "966", flag: "🇸🇦" },
  { iso: "QA", name: "Qatar", dial: "974", flag: "🇶🇦" },
  { iso: "KW", name: "Kuwait", dial: "965", flag: "🇰🇼" },
  { iso: "BH", name: "Bahrain", dial: "973", flag: "🇧🇭" },
  { iso: "OM", name: "Oman", dial: "968", flag: "🇴🇲" },
  { iso: "JO", name: "Jordan", dial: "962", flag: "🇯🇴" },
  { iso: "LB", name: "Lebanon", dial: "961", flag: "🇱🇧" },
  { iso: "IL", name: "Israel", dial: "972", flag: "🇮🇱" },
  { iso: "IR", name: "Iran", dial: "98", flag: "🇮🇷" },
  { iso: "IQ", name: "Iraq", dial: "964", flag: "🇮🇶" },

  // Asia
  { iso: "CN", name: "China", dial: "86", flag: "🇨🇳" },
  { iso: "HK", name: "Hong Kong", dial: "852", flag: "🇭🇰" },
  { iso: "TW", name: "Taiwan", dial: "886", flag: "🇹🇼" },
  { iso: "JP", name: "Japan", dial: "81", flag: "🇯🇵" },
  { iso: "KR", name: "South Korea", dial: "82", flag: "🇰🇷" },
  { iso: "MN", name: "Mongolia", dial: "976", flag: "🇲🇳" },
  { iso: "IN", name: "India", dial: "91", flag: "🇮🇳" },
  { iso: "PK", name: "Pakistan", dial: "92", flag: "🇵🇰" },
  { iso: "BD", name: "Bangladesh", dial: "880", flag: "🇧🇩" },
  { iso: "LK", name: "Sri Lanka", dial: "94", flag: "🇱🇰" },
  { iso: "AF", name: "Afghanistan", dial: "93", flag: "🇦🇫" },
  { iso: "SG", name: "Singapore", dial: "65", flag: "🇸🇬" },
  { iso: "MY", name: "Malaysia", dial: "60", flag: "🇲🇾" },
  { iso: "ID", name: "Indonesia", dial: "62", flag: "🇮🇩" },
  { iso: "TH", name: "Thailand", dial: "66", flag: "🇹🇭" },
  { iso: "VN", name: "Vietnam", dial: "84", flag: "🇻🇳" },
  { iso: "PH", name: "Philippines", dial: "63", flag: "🇵🇭" },

  // North America
  { iso: "US", name: "United States", dial: "1", flag: "🇺🇸" },
  { iso: "CA", name: "Canada", dial: "1", flag: "🇨🇦" },
  { iso: "MX", name: "Mexico", dial: "52", flag: "🇲🇽" },

  // Latin America
  { iso: "BR", name: "Brazil", dial: "55", flag: "🇧🇷" },
  { iso: "AR", name: "Argentina", dial: "54", flag: "🇦🇷" },
  { iso: "CL", name: "Chile", dial: "56", flag: "🇨🇱" },
  { iso: "CO", name: "Colombia", dial: "57", flag: "🇨🇴" },
  { iso: "PE", name: "Peru", dial: "51", flag: "🇵🇪" },
  { iso: "VE", name: "Venezuela", dial: "58", flag: "🇻🇪" },
  { iso: "UY", name: "Uruguay", dial: "598", flag: "🇺🇾" },

  // Africa
  { iso: "EG", name: "Egypt", dial: "20", flag: "🇪🇬" },
  { iso: "MA", name: "Morocco", dial: "212", flag: "🇲🇦" },
  { iso: "DZ", name: "Algeria", dial: "213", flag: "🇩🇿" },
  { iso: "TN", name: "Tunisia", dial: "216", flag: "🇹🇳" },
  { iso: "ZA", name: "South Africa", dial: "27", flag: "🇿🇦" },
  { iso: "NG", name: "Nigeria", dial: "234", flag: "🇳🇬" },
  { iso: "KE", name: "Kenya", dial: "254", flag: "🇰🇪" },
  { iso: "ET", name: "Ethiopia", dial: "251", flag: "🇪🇹" },
  { iso: "GH", name: "Ghana", dial: "233", flag: "🇬🇭" },
  { iso: "TZ", name: "Tanzania", dial: "255", flag: "🇹🇿" },
  { iso: "UG", name: "Uganda", dial: "256", flag: "🇺🇬" },

  // Oceania
  { iso: "AU", name: "Australia", dial: "61", flag: "🇦🇺" },
  { iso: "NZ", name: "New Zealand", dial: "64", flag: "🇳🇿" },
];

export const DEFAULT_COUNTRY: Country =
  COUNTRIES.find((c) => c.iso === "UZ") ?? COUNTRIES[0];
