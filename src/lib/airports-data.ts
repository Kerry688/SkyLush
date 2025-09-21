export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  countryCode: string;
  region: string;
}

// Comprehensive airport database with major airports worldwide
export const airports: Airport[] = [
  // North America - USA
  { code: 'JFK', name: 'John F. Kennedy International Airport', city: 'New York', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'LGA', name: 'LaGuardia Airport', city: 'New York', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'EWR', name: 'Newark Liberty International Airport', city: 'Newark', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'LAX', name: 'Los Angeles International Airport', city: 'Los Angeles', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'SFO', name: 'San Francisco International Airport', city: 'San Francisco', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'ORD', name: 'O\'Hare International Airport', city: 'Chicago', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'DFW', name: 'Dallas/Fort Worth International Airport', city: 'Dallas', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'ATL', name: 'Hartsfield-Jackson Atlanta International Airport', city: 'Atlanta', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'MIA', name: 'Miami International Airport', city: 'Miami', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'SEA', name: 'Seattle-Tacoma International Airport', city: 'Seattle', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'LAS', name: 'McCarran International Airport', city: 'Las Vegas', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'PHX', name: 'Phoenix Sky Harbor International Airport', city: 'Phoenix', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'DEN', name: 'Denver International Airport', city: 'Denver', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'BOS', name: 'Logan International Airport', city: 'Boston', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'DTW', name: 'Detroit Metropolitan Airport', city: 'Detroit', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'MSP', name: 'Minneapolis-Saint Paul International Airport', city: 'Minneapolis', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'PHL', name: 'Philadelphia International Airport', city: 'Philadelphia', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'CLT', name: 'Charlotte Douglas International Airport', city: 'Charlotte', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'IAH', name: 'George Bush Intercontinental Airport', city: 'Houston', country: 'United States', countryCode: 'US', region: 'North America' },
  { code: 'MCO', name: 'Orlando International Airport', city: 'Orlando', country: 'United States', countryCode: 'US', region: 'North America' },

  // North America - Canada
  { code: 'YYZ', name: 'Toronto Pearson International Airport', city: 'Toronto', country: 'Canada', countryCode: 'CA', region: 'North America' },
  { code: 'YVR', name: 'Vancouver International Airport', city: 'Vancouver', country: 'Canada', countryCode: 'CA', region: 'North America' },
  { code: 'YUL', name: 'Montreal-Trudeau International Airport', city: 'Montreal', country: 'Canada', countryCode: 'CA', region: 'North America' },
  { code: 'YYC', name: 'Calgary International Airport', city: 'Calgary', country: 'Canada', countryCode: 'CA', region: 'North America' },
  { code: 'YEG', name: 'Edmonton International Airport', city: 'Edmonton', country: 'Canada', countryCode: 'CA', region: 'North America' },

  // North America - Mexico
  { code: 'MEX', name: 'Mexico City International Airport', city: 'Mexico City', country: 'Mexico', countryCode: 'MX', region: 'North America' },
  { code: 'CUN', name: 'Cancún International Airport', city: 'Cancún', country: 'Mexico', countryCode: 'MX', region: 'North America' },
  { code: 'GDL', name: 'Miguel Hidalgo y Costilla International Airport', city: 'Guadalajara', country: 'Mexico', countryCode: 'MX', region: 'North America' },

  // Europe - UK
  { code: 'LHR', name: 'London Heathrow Airport', city: 'London', country: 'United Kingdom', countryCode: 'GB', region: 'Europe' },
  { code: 'LGW', name: 'London Gatwick Airport', city: 'London', country: 'United Kingdom', countryCode: 'GB', region: 'Europe' },
  { code: 'STN', name: 'London Stansted Airport', city: 'London', country: 'United Kingdom', countryCode: 'GB', region: 'Europe' },
  { code: 'LTN', name: 'London Luton Airport', city: 'London', country: 'United Kingdom', countryCode: 'GB', region: 'Europe' },
  { code: 'MAN', name: 'Manchester Airport', city: 'Manchester', country: 'United Kingdom', countryCode: 'GB', region: 'Europe' },
  { code: 'BHX', name: 'Birmingham Airport', city: 'Birmingham', country: 'United Kingdom', countryCode: 'GB', region: 'Europe' },
  { code: 'EDI', name: 'Edinburgh Airport', city: 'Edinburgh', country: 'United Kingdom', countryCode: 'GB', region: 'Europe' },
  { code: 'GLA', name: 'Glasgow Airport', city: 'Glasgow', country: 'United Kingdom', countryCode: 'GB', region: 'Europe' },

  // Europe - France
  { code: 'CDG', name: 'Charles de Gaulle Airport', city: 'Paris', country: 'France', countryCode: 'FR', region: 'Europe' },
  { code: 'ORY', name: 'Orly Airport', city: 'Paris', country: 'France', countryCode: 'FR', region: 'Europe' },
  { code: 'NCE', name: 'Nice Côte d\'Azur Airport', city: 'Nice', country: 'France', countryCode: 'FR', region: 'Europe' },
  { code: 'LYS', name: 'Lyon-Saint Exupéry Airport', city: 'Lyon', country: 'France', countryCode: 'FR', region: 'Europe' },
  { code: 'MRS', name: 'Marseille Provence Airport', city: 'Marseille', country: 'France', countryCode: 'FR', region: 'Europe' },

  // Europe - Germany
  { code: 'FRA', name: 'Frankfurt Airport', city: 'Frankfurt', country: 'Germany', countryCode: 'DE', region: 'Europe' },
  { code: 'MUC', name: 'Munich Airport', city: 'Munich', country: 'Germany', countryCode: 'DE', region: 'Europe' },
  { code: 'DUS', name: 'Düsseldorf Airport', city: 'Düsseldorf', country: 'Germany', countryCode: 'DE', region: 'Europe' },
  { code: 'TXL', name: 'Berlin Tegel Airport', city: 'Berlin', country: 'Germany', countryCode: 'DE', region: 'Europe' },
  { code: 'HAM', name: 'Hamburg Airport', city: 'Hamburg', country: 'Germany', countryCode: 'DE', region: 'Europe' },

  // Europe - Italy
  { code: 'FCO', name: 'Leonardo da Vinci Airport', city: 'Rome', country: 'Italy', countryCode: 'IT', region: 'Europe' },
  { code: 'MXP', name: 'Malpensa Airport', city: 'Milan', country: 'Italy', countryCode: 'IT', region: 'Europe' },
  { code: 'LIN', name: 'Linate Airport', city: 'Milan', country: 'Italy', countryCode: 'IT', region: 'Europe' },
  { code: 'VCE', name: 'Venice Marco Polo Airport', city: 'Venice', country: 'Italy', countryCode: 'IT', region: 'Europe' },
  { code: 'FLR', name: 'Florence Airport', city: 'Florence', country: 'Italy', countryCode: 'IT', region: 'Europe' },

  // Europe - Spain
  { code: 'MAD', name: 'Adolfo Suárez Madrid-Barajas Airport', city: 'Madrid', country: 'Spain', countryCode: 'ES', region: 'Europe' },
  { code: 'BCN', name: 'Barcelona-El Prat Airport', city: 'Barcelona', country: 'Spain', countryCode: 'ES', region: 'Europe' },
  { code: 'AGP', name: 'Málaga Airport', city: 'Málaga', country: 'Spain', countryCode: 'ES', region: 'Europe' },
  { code: 'PMI', name: 'Palma de Mallorca Airport', city: 'Palma', country: 'Spain', countryCode: 'ES', region: 'Europe' },

  // Europe - Netherlands
  { code: 'AMS', name: 'Amsterdam Airport Schiphol', city: 'Amsterdam', country: 'Netherlands', countryCode: 'NL', region: 'Europe' },

  // Europe - Switzerland
  { code: 'ZUR', name: 'Zurich Airport', city: 'Zurich', country: 'Switzerland', countryCode: 'CH', region: 'Europe' },
  { code: 'GVA', name: 'Geneva Airport', city: 'Geneva', country: 'Switzerland', countryCode: 'CH', region: 'Europe' },

  // Europe - Austria
  { code: 'VIE', name: 'Vienna International Airport', city: 'Vienna', country: 'Austria', countryCode: 'AT', region: 'Europe' },

  // Europe - Belgium
  { code: 'BRU', name: 'Brussels Airport', city: 'Brussels', country: 'Belgium', countryCode: 'BE', region: 'Europe' },

  // Europe - Nordic Countries
  { code: 'CPH', name: 'Copenhagen Airport', city: 'Copenhagen', country: 'Denmark', countryCode: 'DK', region: 'Europe' },
  { code: 'ARN', name: 'Stockholm Arlanda Airport', city: 'Stockholm', country: 'Sweden', countryCode: 'SE', region: 'Europe' },
  { code: 'OSL', name: 'Oslo Airport', city: 'Oslo', country: 'Norway', countryCode: 'NO', region: 'Europe' },
  { code: 'HEL', name: 'Helsinki Airport', city: 'Helsinki', country: 'Finland', countryCode: 'FI', region: 'Europe' },

  // Europe - Ireland
  { code: 'DUB', name: 'Dublin Airport', city: 'Dublin', country: 'Ireland', countryCode: 'IE', region: 'Europe' },

  // Europe - Eastern Europe
  { code: 'WAW', name: 'Warsaw Chopin Airport', city: 'Warsaw', country: 'Poland', countryCode: 'PL', region: 'Europe' },
  { code: 'PRG', name: 'Václav Havel Airport Prague', city: 'Prague', country: 'Czech Republic', countryCode: 'CZ', region: 'Europe' },
  { code: 'BUD', name: 'Budapest Ferenc Liszt International Airport', city: 'Budapest', country: 'Hungary', countryCode: 'HU', region: 'Europe' },

  // Asia - Japan
  { code: 'HND', name: 'Tokyo Haneda Airport', city: 'Tokyo', country: 'Japan', countryCode: 'JP', region: 'Asia' },
  { code: 'NRT', name: 'Narita International Airport', city: 'Tokyo', country: 'Japan', countryCode: 'JP', region: 'Asia' },
  { code: 'KIX', name: 'Kansai International Airport', city: 'Osaka', country: 'Japan', countryCode: 'JP', region: 'Asia' },
  { code: 'NGO', name: 'Chubu Centrair International Airport', city: 'Nagoya', country: 'Japan', countryCode: 'JP', region: 'Asia' },
  { code: 'FUK', name: 'Fukuoka Airport', city: 'Fukuoka', country: 'Japan', countryCode: 'JP', region: 'Asia' },

  // Asia - South Korea
  { code: 'ICN', name: 'Incheon International Airport', city: 'Seoul', country: 'South Korea', countryCode: 'KR', region: 'Asia' },
  { code: 'GMP', name: 'Gimpo International Airport', city: 'Seoul', country: 'South Korea', countryCode: 'KR', region: 'Asia' },

  // Asia - China
  { code: 'PEK', name: 'Beijing Capital International Airport', city: 'Beijing', country: 'China', countryCode: 'CN', region: 'Asia' },
  { code: 'PVG', name: 'Shanghai Pudong International Airport', city: 'Shanghai', country: 'China', countryCode: 'CN', region: 'Asia' },
  { code: 'SHA', name: 'Shanghai Hongqiao International Airport', city: 'Shanghai', country: 'China', countryCode: 'CN', region: 'Asia' },
  { code: 'CAN', name: 'Guangzhou Baiyun International Airport', city: 'Guangzhou', country: 'China', countryCode: 'CN', region: 'Asia' },
  { code: 'SZX', name: 'Shenzhen Bao\'an International Airport', city: 'Shenzhen', country: 'China', countryCode: 'CN', region: 'Asia' },

  // Asia - Hong Kong & Taiwan
  { code: 'HKG', name: 'Hong Kong International Airport', city: 'Hong Kong', country: 'Hong Kong', countryCode: 'HK', region: 'Asia' },
  { code: 'TPE', name: 'Taiwan Taoyuan International Airport', city: 'Taipei', country: 'Taiwan', countryCode: 'TW', region: 'Asia' },

  // Asia - Southeast Asia
  { code: 'SIN', name: 'Singapore Changi Airport', city: 'Singapore', country: 'Singapore', countryCode: 'SG', region: 'Asia' },
  { code: 'BKK', name: 'Suvarnabhumi Airport', city: 'Bangkok', country: 'Thailand', countryCode: 'TH', region: 'Asia' },
  { code: 'DMK', name: 'Don Mueang International Airport', city: 'Bangkok', country: 'Thailand', countryCode: 'TH', region: 'Asia' },
  { code: 'KUL', name: 'Kuala Lumpur International Airport', city: 'Kuala Lumpur', country: 'Malaysia', countryCode: 'MY', region: 'Asia' },
  { code: 'CGK', name: 'Soekarno-Hatta International Airport', city: 'Jakarta', country: 'Indonesia', countryCode: 'ID', region: 'Asia' },
  { code: 'MNL', name: 'Ninoy Aquino International Airport', city: 'Manila', country: 'Philippines', countryCode: 'PH', region: 'Asia' },
  { code: 'SGN', name: 'Tan Son Nhat International Airport', city: 'Ho Chi Minh City', country: 'Vietnam', countryCode: 'VN', region: 'Asia' },
  { code: 'HAN', name: 'Noi Bai International Airport', city: 'Hanoi', country: 'Vietnam', countryCode: 'VN', region: 'Asia' },

  // Asia - India
  { code: 'DEL', name: 'Indira Gandhi International Airport', city: 'New Delhi', country: 'India', countryCode: 'IN', region: 'Asia' },
  { code: 'BOM', name: 'Chhatrapati Shivaji Maharaj International Airport', city: 'Mumbai', country: 'India', countryCode: 'IN', region: 'Asia' },
  { code: 'BLR', name: 'Kempegowda International Airport', city: 'Bangalore', country: 'India', countryCode: 'IN', region: 'Asia' },
  { code: 'MAA', name: 'Chennai International Airport', city: 'Chennai', country: 'India', countryCode: 'IN', region: 'Asia' },
  { code: 'CCU', name: 'Netaji Subhash Chandra Bose International Airport', city: 'Kolkata', country: 'India', countryCode: 'IN', region: 'Asia' },

  // Asia - Middle East
  { code: 'DXB', name: 'Dubai International Airport', city: 'Dubai', country: 'UAE', countryCode: 'AE', region: 'Middle East' },
  { code: 'AUH', name: 'Abu Dhabi International Airport', city: 'Abu Dhabi', country: 'UAE', countryCode: 'AE', region: 'Middle East' },
  { code: 'DOH', name: 'Hamad International Airport', city: 'Doha', country: 'Qatar', countryCode: 'QA', region: 'Middle East' },
  { code: 'RUH', name: 'King Khalid International Airport', city: 'Riyadh', country: 'Saudi Arabia', countryCode: 'SA', region: 'Middle East' },
  { code: 'JED', name: 'King Abdulaziz International Airport', city: 'Jeddah', country: 'Saudi Arabia', countryCode: 'SA', region: 'Middle East' },
  { code: 'TLV', name: 'Ben Gurion Airport', city: 'Tel Aviv', country: 'Israel', countryCode: 'IL', region: 'Middle East' },

  // Oceania - Australia
  { code: 'SYD', name: 'Sydney Kingsford Smith Airport', city: 'Sydney', country: 'Australia', countryCode: 'AU', region: 'Oceania' },
  { code: 'MEL', name: 'Melbourne Airport', city: 'Melbourne', country: 'Australia', countryCode: 'AU', region: 'Oceania' },
  { code: 'BNE', name: 'Brisbane Airport', city: 'Brisbane', country: 'Australia', countryCode: 'AU', region: 'Oceania' },
  { code: 'PER', name: 'Perth Airport', city: 'Perth', country: 'Australia', countryCode: 'AU', region: 'Oceania' },
  { code: 'ADL', name: 'Adelaide Airport', city: 'Adelaide', country: 'Australia', countryCode: 'AU', region: 'Oceania' },

  // Oceania - New Zealand
  { code: 'AKL', name: 'Auckland Airport', city: 'Auckland', country: 'New Zealand', countryCode: 'NZ', region: 'Oceania' },
  { code: 'WLG', name: 'Wellington Airport', city: 'Wellington', country: 'New Zealand', countryCode: 'NZ', region: 'Oceania' },
  { code: 'CHC', name: 'Christchurch Airport', city: 'Christchurch', country: 'New Zealand', countryCode: 'NZ', region: 'Oceania' },

  // South America - Brazil
  { code: 'GRU', name: 'São Paulo-Guarulhos International Airport', city: 'São Paulo', country: 'Brazil', countryCode: 'BR', region: 'South America' },
  { code: 'GIG', name: 'Rio de Janeiro-Galeão International Airport', city: 'Rio de Janeiro', country: 'Brazil', countryCode: 'BR', region: 'South America' },
  { code: 'BSB', name: 'Brasília International Airport', city: 'Brasília', country: 'Brazil', countryCode: 'BR', region: 'South America' },

  // South America - Argentina
  { code: 'EZE', name: 'Ministro Pistarini International Airport', city: 'Buenos Aires', country: 'Argentina', countryCode: 'AR', region: 'South America' },
  { code: 'AEP', name: 'Jorge Newbery Airfield', city: 'Buenos Aires', country: 'Argentina', countryCode: 'AR', region: 'South America' },

  // South America - Chile
  { code: 'SCL', name: 'Arturo Merino Benítez International Airport', city: 'Santiago', country: 'Chile', countryCode: 'CL', region: 'South America' },

  // South America - Colombia
  { code: 'BOG', name: 'El Dorado International Airport', city: 'Bogotá', country: 'Colombia', countryCode: 'CO', region: 'South America' },

  // South America - Peru
  { code: 'LIM', name: 'Jorge Chávez International Airport', city: 'Lima', country: 'Peru', countryCode: 'PE', region: 'South America' },

  // Africa - South Africa
  { code: 'JNB', name: 'O.R. Tambo International Airport', city: 'Johannesburg', country: 'South Africa', countryCode: 'ZA', region: 'Africa' },
  { code: 'CPT', name: 'Cape Town International Airport', city: 'Cape Town', country: 'South Africa', countryCode: 'ZA', region: 'Africa' },

  // Africa - Egypt
  { code: 'CAI', name: 'Cairo International Airport', city: 'Cairo', country: 'Egypt', countryCode: 'EG', region: 'Africa' },

  // Africa - Morocco
  { code: 'CMN', name: 'Mohammed V International Airport', city: 'Casablanca', country: 'Morocco', countryCode: 'MA', region: 'Africa' },

  // Africa - Nigeria
  { code: 'LOS', name: 'Murtala Muhammed International Airport', city: 'Lagos', country: 'Nigeria', countryCode: 'NG', region: 'Africa' },

  // Africa - Kenya
  { code: 'NBO', name: 'Jomo Kenyatta International Airport', city: 'Nairobi', country: 'Kenya', countryCode: 'KE', region: 'Africa' },

  // Additional major airports
  { code: 'IST', name: 'Istanbul Airport', city: 'Istanbul', country: 'Turkey', countryCode: 'TR', region: 'Europe' },
  { code: 'SAW', name: 'Sabiha Gökçen International Airport', city: 'Istanbul', country: 'Turkey', countryCode: 'TR', region: 'Europe' },
  { code: 'DME', name: 'Domodedovo International Airport', city: 'Moscow', country: 'Russia', countryCode: 'RU', region: 'Europe' },
  { code: 'SVO', name: 'Sheremetyevo International Airport', city: 'Moscow', country: 'Russia', countryCode: 'RU', region: 'Europe' },
  { code: 'LED', name: 'Pulkovo Airport', city: 'Saint Petersburg', country: 'Russia', countryCode: 'RU', region: 'Europe' },
];

// Helper function to get airports by country
export const getAirportsByCountry = (countryCode: string): Airport[] => {
  return airports.filter(airport => airport.countryCode === countryCode);
};

// Helper function to get airports by region
export const getAirportsByRegion = (region: string): Airport[] => {
  return airports.filter(airport => airport.region === region);
};

// Helper function to search airports
export const searchAirports = (query: string): Airport[] => {
  const searchTerm = query.toLowerCase();
  return airports.filter(airport => 
    airport.code.toLowerCase().includes(searchTerm) ||
    airport.name.toLowerCase().includes(searchTerm) ||
    airport.city.toLowerCase().includes(searchTerm) ||
    airport.country.toLowerCase().includes(searchTerm)
  );
};
