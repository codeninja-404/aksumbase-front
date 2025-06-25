import React, { useEffect, useState } from "react";
import {
  Card,
  Input,
  Button,
  Upload,
  Skeleton,
  Divider,
  message,
  Modal,
} from "antd";
import { UploadOutlined, CheckCircleOutlined } from "@ant-design/icons";
import Swal from "sweetalert2";
import { TagIcon } from "@heroicons/react/24/outline";
import apiRequest from "../../../../lib/apiRequest";

const SellerResources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState({});
  const [previews, setPreviews] = useState({});

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const res = await apiRequest.get("/seller-resources");
        if (res.data.success) {
          const normalized = res.data.data.map((r) => ({
            id: r.id,
            title: typeof r.title === "string" ? r.title : "",
            description: Array.isArray(r.description) ? r.description : [""],
            image: r.image || null,
            items: Array.isArray(r.items) ? r.items : [],
          }));
          setResources(normalized);
          const initPreviews = {};
          normalized.forEach((r) => {
            if (r.image) initPreviews[r.id] = r.image;
          });
          setPreviews(initPreviews);
        }
      } catch (err) {
        message.error("Failed to load seller resources.");
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, []);

  const handleImageUpload = (file, id) => {
    const reader = new FileReader();
    reader.onload = () => {
      setPreviews((prev) => ({ ...prev, [id]: reader.result }));
    };
    reader.readAsDataURL(file);
    setResources((prev) =>
      prev.map((r) => (r.id === id ? { ...r, image: file } : r))
    );
    return false;
  };

  const handleChange = (id, field, value) => {
    setResources((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const handleArrayChange = (id, field, index, value) => {
    setResources((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const updated = [...r[field]];
          updated[index] = value;
          return { ...r, [field]: updated };
        }
        return r;
      })
    );
  };

  const handleAddArrayItem = (id, field) => {
    setResources((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: [...r[field], ""] } : r))
    );
  };

  const handleDeleteArrayItem = (id, field, index) => {
    setResources((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const updated = r[field].filter((_, i) => i !== index);
          return { ...r, [field]: updated };
        }
        return r;
      })
    );
  };

  const handleSave = async (resource) => {
    setUpdating((prev) => ({ ...prev, [resource.id]: true }));

    const formData = new FormData();
    formData.append("title", resource.title || "");
    formData.append("id", resource.id || "");
    formData.append("description", JSON.stringify(resource.description || []));
    if (resource.image instanceof File) {
      formData.append("image", resource.image);
    }
    formData.append("itemContent", JSON.stringify(resource.items || []));

    Modal.confirm({
      title: "Save Changes?",
      icon: null, // You can add icon={<ExclamationCircleOutlined />} if you want
      okText: "Yes, save it!",
      cancelText: "Cancel",
      async onOk() {
        try {
          await apiRequest.put(`/seller-resources`, formData);
          message.success("Resource updated");
        } catch (error) {
          message.error("Update failed");
        }
        setUpdating((prev) => ({ ...prev, [resource.id]: false }));
      },
      onCancel() {
        setUpdating((prev) => ({ ...prev, [resource.id]: false }));
      },
    });
  };

  return (
    <div className="sm:p-3 space-y-6 max-w-6xl mx-auto">
      <div>
        <div className="flex items-center gap-2 text-lg font-semibold">
          <TagIcon className="h-6 w-6 text-[#416577]" />
          <span>Seller Resources</span>
        </div>
        <Divider />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {(loading || resources.length === 0 ? [1, 2] : resources).map(
            (resource, idx) => (
              <Card
                key={resource?.id || idx}
                style={{ border: "2px solid #b7b2b2" }}
                title={loading ? <Skeleton.Input active /> : resource.title}
                extra={
                  !loading && (
                    <Button
                      size="small"
                      type="primary"
                      onClick={() => handleSave(resource)}
                      loading={updating[resource?.id]}
                      disabled={updating[resource?.id]}
                    >
                      Save
                    </Button>
                  )
                }
              >
                {loading ? (
                  <Skeleton active paragraph={{ rows: 4 }} />
                ) : (
                  <>
                    <Input
                      placeholder="Title"
                      value={resource.title}
                      onChange={(e) =>
                        handleChange(resource.id, "title", e.target.value)
                      }
                      className="mb-2"
                    />

                    {/* Description List */}
                    <div className="mt-2">
                      <b>Description Items</b>
                      {(resource?.description || []).map((desc, i) => (
                        <div key={i} className="flex items-center gap-2 mt-2">
                          <CheckCircleOutlined className="text-blue-500" />
                          <Input
                            value={desc}
                            onChange={(e) =>
                              handleArrayChange(
                                resource.id,
                                "description",
                                i,
                                e.target.value
                              )
                            }
                            className="flex-grow"
                            size="small"
                          />
                          <Button
                            size="small"
                            danger
                            onClick={() =>
                              handleDeleteArrayItem(
                                resource.id,
                                "description",
                                i
                              )
                            }
                          >
                            Delete
                          </Button>
                        </div>
                      ))}
                      <Button
                        size="small"
                        className="mt-2"
                        type="dashed"
                        onClick={() =>
                          handleAddArrayItem(resource.id, "description")
                        }
                      >
                        + Add Description Item
                      </Button>
                    </div>

                    {/* Image Upload */}
                    <Upload
                      beforeUpload={(file) =>
                        handleImageUpload(file, resource.id)
                      }
                      showUploadList={false}
                      accept="image/*"
                    >
                      <Button icon={<UploadOutlined />} className="mt-4">
                        Upload Image
                      </Button>
                    </Upload>
                    {previews[resource.id] && (
                      <img
                        src={previews[resource.id]}
                        alt="Preview"
                        className="mt-3 rounded"
                        style={{ height: 100, objectFit: "cover" }}
                      />
                    )}

                    {/* Items List */}
                    <div className="mt-4">
                      <b>Items</b>
                      {(resource.items || []).map((item, i) => (
                        <div key={i} className="flex items-center gap-2 mt-2">
                          <CheckCircleOutlined className="text-green-500" />
                          <Input
                            value={item}
                            onChange={(e) =>
                              handleArrayChange(
                                resource.id,
                                "items",
                                i,
                                e.target.value
                              )
                            }
                            className="flex-grow"
                            size="small"
                          />
                          <Button
                            size="small"
                            danger
                            onClick={() =>
                              handleDeleteArrayItem(resource.id, "items", i)
                            }
                          >
                            Delete
                          </Button>
                        </div>
                      ))}
                      <Button
                        size="small"
                        className="mt-2"
                        type="dashed"
                        onClick={() => handleAddArrayItem(resource.id, "items")}
                      >
                        + Add Item
                      </Button>
                    </div>
                  </>
                )}
              </Card>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerResources;
