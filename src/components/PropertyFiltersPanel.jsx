import { useState } from "react";
import { Form, Input, Select, Checkbox, Space, Button } from "antd";
import { FilterOutlined } from "@ant-design/icons";

const { Option } = Select;

const PropertyFiltersPanel = ({ filters, setFilters, onClose, open }) => {
  // Temporary state for filters
  const [tempFilters, setTempFilters] = useState({ ...filters });

  // Apply filters
  const applyFilters = () => {
    setFilters(tempFilters);
    onClose();
  };

  // Reset filters
  const resetFilters = () => {
    const clearedFilters = {
      type: filters.type || "",
      search: "",
      city: "",
      state: "",
      zip: "",
      property: "",
      minPrice: "",
      maxPrice: "",
      bedrooms: "",
      furnished: false,
      garage: false,
      pool: false,
      listingType: "",
      listingStatus: "",
      amenities: [],
    };
    setTempFilters(clearedFilters);
    setFilters(clearedFilters);
    onClose();
  };

  // Handle input changes
  const handleChange = (key, value) => {
    setTempFilters((f) => ({ ...f, [key]: value }));
  };

  // Handle checkbox changes
  const handleCheckboxChange = (key) => {
    setTempFilters((f) => ({ ...f, [key]: !f[key] }));
  };

  // Handle amenities (array)
  const handleAmenityChange = (amenity) => {
    setTempFilters((f) => {
      const amenities = f.amenities || [];
      if (amenities.includes(amenity)) {
        return { ...f, amenities: amenities.filter((a) => a !== amenity) };
      } else {
        return { ...f, amenities: [...amenities, amenity] };
      }
    });
  };

  return (
    <div className="bg-white rounded-lg p-4 min-w-80 shadow-lg">
      <h2 className="text-base font-semibold mb-1 text-left">More Filters</h2>
      <Form layout="vertical">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
          {/* City */}
          <Form.Item label="City">
            <Input
              value={tempFilters.city || ""}
              onChange={(e) => handleChange("city", e.target.value)}
              placeholder="e.g. Dhaka"
              size="small"
            />
          </Form.Item>
          {/* State */}
          <Form.Item label="State">
            <Input
              value={tempFilters.state || ""}
              onChange={(e) => handleChange("state", e.target.value)}
              placeholder="e.g. Dhaka"
              size="small"
            />
          </Form.Item>
          {/* ZIP Code */}
          <Form.Item label="ZIP Code">
            <Input
              value={tempFilters.zip || ""}
              onChange={(e) => handleChange("zip", e.target.value)}
              placeholder="e.g. 1207"
              size="small"
            />
          </Form.Item>
          {/* Listing Type */}
          <Form.Item label="Listing Type">
            <Select
              value={tempFilters.listingType || ""}
              onChange={(value) => handleChange("listingType", value)}
              size="small"
            >
              <Option value="">Any</Option>
              <Option value="agent">By Agent</Option>
              <Option value="fsbo">For Sale By Owner</Option>
            </Select>
          </Form.Item>
          {/* Listing Status */}
          <Form.Item label="Listing Status">
            <Select
              value={tempFilters.listingStatus || ""}
              onChange={(value) => handleChange("listingStatus", value)}
              size="small"
            >
              <Option value="">Any</Option>
              <Option value="active">Active</Option>
              <Option value="pending">Pending</Option>
            </Select>
          </Form.Item>
        </div>
        <div className="">
          {/* Amenities */}
          <Form.Item label="Amenities">
            <Space size="small" wrap className="border p-2 rounded w-full">
              {["Gym", "Parking", "Laundry", "AC"].map((amenity) => (
                <Checkbox
                  key={amenity}
                  checked={(tempFilters.amenities || []).includes(amenity)}
                  onChange={() => handleAmenityChange(amenity)}
                >
                  {amenity}
                </Checkbox>
              ))}
            </Space>
          </Form.Item>
          {/* Features */}
          <Form.Item label="Features">
            <Space size="small" wrap className="border p-2 rounded w-full">
              <Checkbox
                checked={tempFilters.garage || false}
                onChange={() => handleCheckboxChange("garage")}
              >
                Garage
              </Checkbox>
              <Checkbox
                checked={tempFilters.pool || false}
                onChange={() => handleCheckboxChange("pool")}
              >
                Pool
              </Checkbox>
            </Space>
          </Form.Item>
        </div>
        {/* Actions */}
        <Form.Item>
          <div className="flex justify-end gap-1">
            <Button type="primary" size="small" onClick={applyFilters}>
              Apply
            </Button>
            <Button size="small" onClick={resetFilters}>
              Reset
            </Button>
            <Button size="small" onClick={onClose}>
              Close
            </Button>
          </div>
        </Form.Item>
      </Form>
    </div>
  );
};

export default PropertyFiltersPanel;
