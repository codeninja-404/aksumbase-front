import React, { useState } from "react";
import { Modal, Tag, Descriptions, Image, Button } from "antd";
import { Eye } from "lucide-react";

function PropertyViewModal({ property, isIcon = false }) {
  const [open, setOpen] = useState(false);

  if (!property) return null;

  return (
    <>
      {isIcon ? (
        <Button
          onClick={() => setOpen(true)}
          className="w-full flex items-center"
        >
          <Eye size={16} />
        </Button>
      ) : (
        <Button
          onClick={() => setOpen(true)}
          className="w-full flex items-center"
        >
          <Eye size={16} />
          <span>View</span>
        </Button>
      )}

      <Modal
        title={property.title}
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        width={700}
      >
        <div className="space-y-4">
          {/* Images */}
          {property.images?.length > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {property.images.map((img, idx) => (
                <Image
                  key={idx}
                  src={img.url}
                  alt={`Image ${idx + 1}`}
                  className="rounded-md"
                />
              ))}
            </div>
          )}

          {/* Basic Info */}
          <Descriptions
            bordered
            column={1}
            size="middle"
            className="bg-white rounded-md"
          >
            <Descriptions.Item label="Price">
              {property.price} CHF
            </Descriptions.Item>
            <Descriptions.Item label="Address">
              {property.address}, {property.zip}, {property.city}
            </Descriptions.Item>
            <Descriptions.Item label="Country">
              {property.country}
            </Descriptions.Item>
            <Descriptions.Item label="Bedrooms">
              {property.bedrooms}
            </Descriptions.Item>
            <Descriptions.Item label="Bathrooms">
              {property.bathrooms}
            </Descriptions.Item>
            <Descriptions.Item label="Size">
              {property.size} sq ft
            </Descriptions.Item>
            <Descriptions.Item label="Lot Size">
              {property.lotSize} sq ft
            </Descriptions.Item>
            <Descriptions.Item label="Year Built">
              {property.yearBuilt}
            </Descriptions.Item>
            <Descriptions.Item label="Lease Length">
              {property.leaseLength} months
            </Descriptions.Item>
            <Descriptions.Item label="Deposit">
              {property.deposit} CHF
            </Descriptions.Item>
            <Descriptions.Item label="Furnished">
              {property.furnished ? "Yes" : "No"}
            </Descriptions.Item>
            <Descriptions.Item label="Garage">
              {property.garage ? "Yes" : "No"}
            </Descriptions.Item>
            <Descriptions.Item label="Basement">
              {property.basement ? "Yes" : "No"}
            </Descriptions.Item>
            <Descriptions.Item label="Fireplace">
              {property.fireplace ? "Yes" : "No"}
            </Descriptions.Item>
            <Descriptions.Item label="Pool">
              {property.pool ? "Yes" : "No"}
            </Descriptions.Item>
            <Descriptions.Item label="Pets">{property.pet}</Descriptions.Item>
            <Descriptions.Item label="Utilities">
              {property.utilities}
            </Descriptions.Item>
            <Descriptions.Item label="Income Requirement">
              {property.income}
            </Descriptions.Item>
          </Descriptions>

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <>
              <div className="text-lg font-bold">Amenities</div>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((item, idx) => (
                  <Tag key={idx} color="blue">
                    {item}
                  </Tag>
                ))}
              </div>
            </>
          )}

          {/* Description */}
          {property.description && (
            <>
              <div className="text-lg font-bold">Description</div>
              <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{
                  __html: property.description,
                }}
              />
            </>
          )}

          {/* Status Info */}
          {/* <div className="text-lg font-bold">Status Info</div>
          <div className="flex flex-wrap gap-4">
            <Tag
              color={
                property.status === "pending"
                  ? "orange"
                  : property.status === "active"
                  ? "green"
                  : "red"
              }
            >
              {property.status}
            </Tag>
            {property.flagged && (
              <Tag color="red">Flagged: {property.flagReason}</Tag>
            )}
          </div> */}
        </div>
      </Modal>
    </>
  );
}

export default PropertyViewModal;
