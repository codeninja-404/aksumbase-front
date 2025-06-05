import { useTranslation } from 'react-i18next';
import { availableLanguages, languageCountryMap } from '../config/countryLanguageMap';

const LanguageSwitcher = ({ onCountryChange }) => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    // Update country when language changes
    if (onCountryChange && languageCountryMap[lng]) {
      onCountryChange(languageCountryMap[lng]);
    }
  };

  return (
    <select
      className="bg-[#2e261d] text-white border border-[#8cb4d4]/20 rounded-md py-1 px-2 focus:border-[#c99133]"
      value={i18n.language}
      onChange={(e) => changeLanguage(e.target.value)}
    >
      {availableLanguages.map((lang) => (
        <option key={lang.code} value={lang.code}>
          {lang.name}
        </option>
      ))}
    </select>
  );
};

export default LanguageSwitcher; 