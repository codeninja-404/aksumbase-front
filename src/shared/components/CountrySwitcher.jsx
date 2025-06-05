
const CountrySwitcher = ({ selectedCountry, onCountryChange, onLanguageChange }) => {
  const handleCountryChange = (country) => {
    onCountryChange(country);
    // Update language when country changes
    if (countryLanguageMap[country]?.languages?.[0]) {
      onLanguageChange(countryLanguageMap[country].languages[0]);
    }
  };

    const countryLanguageMap = {
    'Switzerland': { code: 'ch', languages: ['de', 'fr', 'it'] },
    'Germany': { code: 'de', languages: ['de'] },
    'France': { code: 'fr', languages: ['fr'] },
    'Italy': { code: 'it', languages: ['it'] },
    'Spain': { code: 'es', languages: ['es'] },
    'United Kingdom': { code: 'gb', languages: ['en'] },
    'Ethiopia': { code: 'et', languages: ['am'] },  
    'United States': { code: 'us', languages: ['en'] },
    'Canada': { code: 'ca', languages: ['en'] },
    'Australia': { code: 'au', languages: ['en'] },
    'New Zealand': { code: 'nz', languages: ['en'] },
    'South Africa': { code: 'za', languages: ['en'] },
    'India': { code: 'in', languages: ['en'] },
    'Brazil': { code: 'br', languages: ['pt'] },
    'Argentina': { code: 'ar', languages: ['es'] },
    'Mexico': { code: 'mx', languages: ['es'] },
    'Chile': { code: 'cl', languages: ['es'] },
    'Peru': { code: 'pe', languages: ['es'] },
    'Colombia': { code: 'co', languages: ['es'] },
    'Venezuela': { code: 've', languages: ['es'] },
    'China': { code: 'cn', languages: ['zh'] },
    'Japan': { code: 'jp', languages: ['ja'] },
    'Korea': { code: 'kr', languages: ['ko'] },
    'Vietnam': { code: 'vn', languages: ['vi'] },
    'Thailand': { code: 'th', languages: ['th'] },
    'Indonesia': { code: 'id', languages: ['id'] },
    'Philippines': { code: 'ph', languages: ['en'] }, 
    'Nigeria': { code: 'ng', languages: ['en'] },
    'Egypt': { code: 'eg', languages: ['ar'] },
    'Kenya': { code: 'ke', languages: ['en'] },
    'Ghana': { code: 'gh', languages: ['en'] },
    'Uganda': { code: 'ug', languages: ['en'] },  
    'Morocco': { code: 'ma', languages: ['ar'] },
    'Algeria': { code: 'dz', languages: ['ar'] },
    'Tunisia': { code: 'tn', languages: ['ar'] },
    'Saudi Arabia': { code: 'sa', languages: ['ar'] },
    'Kuwait': { code: 'kw', languages: ['ar'] },
    'Qatar': { code: 'qa', languages: ['ar'] },
    'United Arab Emirates': { code: 'ae', languages: ['ar'] },
    'Turkey': { code: 'tr', languages: ['tr'] },
    
  };

  return (
    <select
      className="bg-[#2e261d] text-white border border-[#8cb4d4]/20 rounded-md py-1 px-2 focus:border-[#c99133]"
      value={selectedCountry}
      onChange={(e) => handleCountryChange(e.target.value)}
    >
      {Object.keys(countryLanguageMap).map((country) => (
        <option key={country} value={country}>
          {country}
        </option>
      ))}
    </select>
  );
};

export default CountrySwitcher; 