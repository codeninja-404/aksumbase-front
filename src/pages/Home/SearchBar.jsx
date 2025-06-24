import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CiLocationOn } from "react-icons/ci";
import { InputLocation } from "../../features/settings/pages/AddProperty";
import { Form } from "antd";

const SearchBar = () => {
  const [searchType, setSearchType] = useState("buy");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const setCoordinates = ({ lat, lng }) => {
    form.setFieldsValue({
      latitude: lat.toString(),
      longitude: lng.toString(),
    });
  };

  const setAddressDetails = ({ city, state, zip }) => {
    form.setFieldsValue({ city, state, zip });
  };

  const handleViewAllProperties = () => {
    navigate(`/${searchType}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <div className="flex flex-col md:flex-row">
        {/* Buy/Rent Toggle */}
        <div className="flex mb-4 md:mb-0">
          <button
            type="button"
            onClick={() => setSearchType("buy")}
            className={`px-4 py-2 text-sm font-medium rounded-l-md ${
              searchType === "buy"
                ? "bg-[#1e498c] text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Buy
          </button>
          <button
            type="button"
            onClick={() => setSearchType("rent")}
            className={`px-4 py-2 text-sm font-medium rounded-r-md ${
              searchType === "rent"
                ? "bg-[#1e498c] text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Rent
          </button>
        </div>

        {/* Input Field */}
        <div className="flex-grow relative">
          <InputLocation
            setLocation={setLocation}
            setCoordinates={setCoordinates}
            setAddressDetails={setAddressDetails}
            className="w-full h-10 text-base"
          />
        </div>
      </div>

      {/* View All Link */}
      <div className="mt-4 flex justify-between text-sm">
        <button
          onClick={handleViewAllProperties}
          className="text-[#1e498c] hover:underline"
        >
          View all {searchType === "buy" ? "properties for sale" : "rentals"}
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
