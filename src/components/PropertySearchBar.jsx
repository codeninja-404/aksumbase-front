import { useState } from "react";
import { apiRequest } from "../lib/apiRequest";
import {
  Input,
  Dropdown,
  Button,
  Select,
  Checkbox,
  Space,
  AutoComplete,
  Slider,
} from "antd";
import { DownOutlined, FilterOutlined } from "@ant-design/icons";
import PropertyFiltersPanel from "./PropertyFiltersPanel";

const { Option } = Select;

const bedOptions = [1, 2, 3, 4, 5, 6, 7, 8];

const PropertySearchBar = ({
  onSearch,
  filters,
  setFilters,
  onSaveSearch,
  onResetFilters,
}) => {
  const [suggestions, setSuggestions] = useState([]);
  const [priceOpen, setPriceOpen] = useState(false);
  const [bedsOpen, setBedsOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Temporary states for dropdowns, with fallback to valid defaults
  const [tempMinPrice, setTempMinPrice] = useState(filters.minPrice || 0);
  const [tempMaxPrice, setTempMaxPrice] = useState(
    filters.maxPrice || 100000000
  );
  const [tempBeds, setTempBeds] = useState(filters.bedrooms || "");
  const [tempFurnished, setTempFurnished] = useState(
    filters.furnished || false
  );

  // Format price display for button
  const formatPriceDisplay = () => {
    const min = filters.minPrice || 0;
    const max = filters.maxPrice || 100000000;
    if (min === 0 && max === 100000000) {
      return "Price";
    }
    return `${min === 0 ? "Any" : `$${min.toLocaleString()}`} - ${
      max === 100000000 ? "Any" : `$${max.toLocaleString()}`
    }`;
  };

  // Format bedrooms display for button
  const formatBedsDisplay = () => {
    return filters.bedrooms ? `${filters.bedrooms}+ Beds` : "Bedrooms";
  };

  // Handle search query input with suggestions
  const handleInputChange = async (value) => {
    setFilters((f) => ({ ...f, search: value }));
    if (value.length > 2) {
      try {
        const res = await apiRequest.get(
          `/posts/suggestions?query=${encodeURIComponent(value)}`
        );
        setSuggestions((res.data.data || []).map((s) => ({ value: s })));
      } catch (err) {
        console.error("Error fetching suggestions:", err);
        setSuggestions([]);
      }
    } else {
      setSuggestions([]);
    }
  };

  // Handle min price change
  const handleMinPriceChange = (value) => {
    setTempMinPrice(value);
    if (value > tempMaxPrice) {
      setTempMaxPrice(value);
    }
  };

  // Handle max price change
  const handleMaxPriceChange = (value) => {
    setTempMaxPrice(value);
    if (value < tempMinPrice) {
      setTempMinPrice(value);
    }
  };

  // Apply price filter
  const applyPrice = () => {
    setFilters((f) => ({
      ...f,
      minPrice: tempMinPrice,
      maxPrice: tempMaxPrice,
    }));
    setPriceOpen(false);
  };

  // Apply bedrooms filter
  const applyBeds = () => {
    setFilters((f) => ({
      ...f,
      bedrooms: tempBeds,
    }));
    setBedsOpen(false);
  };

  // Handle property type change
  const handlePropertyTypeChange = (value) => {
    setFilters((f) => ({ ...f, property: value }));
  };

  // Handle furnished toggle
  const handleFurnishedChange = (e) => {
    const checked = e.target.checked;
    setTempFurnished(checked);
    setFilters((f) => ({ ...f, furnished: checked }));
  };

  // Price Dropdown Content
  const priceDropdownContent = (
    <div className="bg-white rounded-lg p-4 w-80 shadow-lg">
      <div className="font-semibold mb-2">Monthly Rent Range</div>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Minimum Price</label>
        <Slider
          min={0}
          max={100000000}
          step={1000}
          value={tempMinPrice}
          onChange={handleMinPriceChange}
          tipFormatter={(value) => `$${value.toLocaleString()}`}
          style={{ marginBottom: 8 }}
        />
        <div className="text-sm">Min: ${tempMinPrice.toLocaleString()}</div>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Maximum Price</label>
        <Slider
          min={0}
          max={100000000}
          step={1000}
          value={tempMaxPrice}
          onChange={handleMaxPriceChange}
          tipFormatter={(value) => `$${value.toLocaleString()}`}
          style={{ marginBottom: 8 }}
        />
        <div className="text-sm">Max: ${tempMaxPrice.toLocaleString()}</div>
      </div>
      <Button
        type="primary"
        block
        onClick={applyPrice}
        style={{ marginTop: 8 }}
      >
        Apply
      </Button>
    </div>
  );

  // Bedrooms Dropdown Content
  const bedsDropdownContent = (
    <div className="bg-white rounded-lg p-4 w-72 shadow-lg">
      <div className="font-semibold mb-2">Bedrooms</div>
      <Space wrap>
        {bedOptions.map((b) => (
          <Button
            key={b}
            type={tempBeds == b ? "primary" : "default"}
            onClick={() => setTempBeds(b)}
          >
            {b}+
          </Button>
        ))}
      </Space>
      <Button
        type="primary"
        block
        onClick={applyBeds}
        style={{ marginTop: 16 }}
      >
        Apply
      </Button>
    </div>
  );

  // Filters Dropdown Content
  const filtersDropdownContent = (
    <PropertyFiltersPanel
      filters={filters}
      setFilters={setFilters}
      onClose={() => setShowFilters(false)}
    />
  );

  return (
    <div className="flex flex-wrap items-center gap-2 bg-white p-4 border-b border-gray-200 sticky top-0 z-10">
      {/* Search Input */}
      <AutoComplete
        options={suggestions}
        onChange={handleInputChange}
        value={filters.search || ""}
        placeholder="Address, neighborhood, city, ZIP"
        style={{ flex: 1, minWidth: 220 }}
      >
        <Input />
      </AutoComplete>

      {/* Price Dropdown */}
      <Dropdown
        open={priceOpen}
        onOpenChange={setPriceOpen}
        dropdownRender={() => priceDropdownContent}
        trigger={["click"]}
      >
        <Button>
          {formatPriceDisplay()} <DownOutlined />
        </Button>
      </Dropdown>

      {/* Bedrooms Dropdown */}
      <Dropdown
        open={bedsOpen}
        onOpenChange={setBedsOpen}
        dropdownRender={() => bedsDropdownContent}
        trigger={["click"]}
      >
        <Button>
          {formatBedsDisplay()} <DownOutlined />
        </Button>
      </Dropdown>

      {/* Property Type */}
      <Select
        value={filters.property || ""}
        onChange={handlePropertyTypeChange}
        placeholder="Property Type"
        style={{ width: 150 }}
      >
        <Option value="">Property Type</Option>
        <Option value="house">House</Option>
        <Option value="apartment">Apartment</Option>
        <Option value="condo">Condo</Option>
        <Option value="townhome">Townhome</Option>
        <Option value="multi-family">Multi-family</Option>
      </Select>

      {/* Furnished Toggle */}
      <div className="border p-1 rounded-md border-gray-300">
        <Checkbox checked={tempFurnished} onChange={handleFurnishedChange}>
          Furnished
        </Checkbox>
      </div>

      {/* More Filters Dropdown */}
      <Dropdown
        open={showFilters}
        onOpenChange={setShowFilters} // Removed restrictive condition
        dropdownRender={() => filtersDropdownContent}
        trigger={["click"]}
        getPopupContainer={(trigger) => trigger}
      >
        <Button icon={<FilterOutlined />} onClick={() => setShowFilters(true)}>
          More
        </Button>
      </Dropdown>

      {/* Search & Save Buttons */}
      <Button type="primary" onClick={onSearch}>
        Search
      </Button>
      <Button type="primary" onClick={onSaveSearch}>
        Save Search
      </Button>
      <Button onClick={onResetFilters}>Reset</Button>
    </div>
  );
};

export default PropertySearchBar;
