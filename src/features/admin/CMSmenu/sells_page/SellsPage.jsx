import { useEffect, useState } from "react";
import {
  Button,
  Card,
  Input,
  Typography,
  Upload,
  Skeleton,
  message,
  Divider,
} from "antd";
import { UploadOutlined, CheckCircleOutlined } from "@ant-design/icons";
import Swal from "sweetalert2";
import { CheckIcon, TagIcon } from "@heroicons/react/24/outline";
import useGetSellBanner from "../../../../shared/hooks/useGetSellBanner";
import apiRequest from "../../../../lib/apiRequest";

const { Title } = Typography;
const { TextArea } = Input;

const SellsPage = () => {
  const { sellBanner, sellTypes, loading } = useGetSellBanner();

  const [banner, setBanner] = useState(null);
  const [types, setTypes] = useState([]);
  const [bannerLoading, setBannerLoading] = useState(false);
  const [typesLoading, setTypesLoading] = useState({});

  // Preview URLs
  const [bannerPreview, setBannerPreview] = useState(null);
  const [typePreviews, setTypePreviews] = useState({});

  // Load from API
  useEffect(() => {
    if (sellBanner) {
      setBanner({ ...sellBanner });
      setBannerPreview(sellBanner.image);
    }
    if (sellTypes) {
      setTypes(sellTypes);
      const previews = {};
      sellTypes.forEach((type) => {
        previews[type.id] = type.image;
      });
      setTypePreviews(previews);
    }
  }, [sellBanner, sellTypes]);

  // Sell Banner Image Upload
  const handleBannerImage = (file) => {
    const reader = new FileReader();
    reader.onload = () => setBannerPreview(reader.result);
    reader.readAsDataURL(file);
    setBanner((prev) => ({ ...prev, image: file }));
    return false; // prevent auto upload
  };

  // Sell Type Image Upload
  const handleTypeImage = (file, typeId) => {
    const reader = new FileReader();
    reader.onload = () =>
      setTypePreviews((prev) => ({ ...prev, [typeId]: reader.result }));
    reader.readAsDataURL(file);

    setTypes((prev) =>
      prev.map((t) => (t.id === typeId ? { ...t, image: file } : t))
    );
    return false; // prevent auto upload
  };

  const handleBannerSave = async () => {
    if (!banner) {
      message.error("No banner to save");
      return;
    }
    setBannerLoading(true);

    const formData = new FormData();
    formData.append("id", banner.id);
    formData.append("title", banner.title || "");
    formData.append("description", banner.description || "");
    if (banner.image instanceof File) {
      formData.append("image", banner.image);
    }

    const confirm = await Swal.fire({
      title: "Update Banner?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Save",
    });

    if (confirm.isConfirmed) {
      try {
        await apiRequest.put("/sell-banner", formData);
        message.success("Banner updated");
      } catch {
        message.error("Failed to update banner");
      }
    }
    setBannerLoading(false);
  };

  // Handle Sell Type Save
  const handleTypeSave = async (type) => {
    if (!type) {
      message.error("No type to save");
      return;
    }
    setTypesLoading((prev) => ({ ...prev, [type.id]: true }));

    const formData = new FormData();
    formData.append("id", type.id);
    formData.append("title", type.title || "");
    formData.append("description", type.description || "");
    if (type.image instanceof File) {
      formData.append("image", type.image);
    }
    if (Array.isArray(type.items)) {
      formData.append("items", JSON.stringify(type.items));
    }

    const confirm = await Swal.fire({
      title: "Update Sell Type?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Save",
    });

    if (confirm.isConfirmed) {
      try {
        await apiRequest.put(`/sell-types/${type.id}`, formData);
        message.success("Sell type updated");
      } catch {
        message.error("Failed to update sell type");
      }
    }

    setTypesLoading((prev) => ({ ...prev, [type.id]: false }));
  };

  return (
    <div className="sm:p-3 space-y-6 max-w-6xl mx-auto">
      {/* SELL BANNER */}
      <Card
        title={
          <div className="flex items-center gap-2">
            <TagIcon className="h-6 w-6 text-[#416577]" />
            <span>Sell Banner</span>
          </div>
        }
        bordered={false}
      >
        {loading || !banner ? (
          <Skeleton active />
        ) : (
          <>
            <Input
              placeholder="Title"
              value={banner.title}
              onChange={(e) =>
                setBanner((prev) => ({ ...prev, title: e.target.value }))
              }
              className="mb-3"
            />
            <TextArea
              placeholder="Description"
              value={banner.description}
              onChange={(e) =>
                setBanner((prev) => ({ ...prev, description: e.target.value }))
              }
              className="mb-3"
              rows={3}
            />
            <Upload
              beforeUpload={handleBannerImage}
              showUploadList={false}
              accept="image/*"
            >
              <Button icon={<UploadOutlined />}>Upload Image</Button>
            </Upload>
            {bannerPreview && (
              <img
                src={bannerPreview}
                alt="Banner"
                className="mt-3 rounded"
                style={{ height: 120 }}
              />
            )}
            <Button
              type="primary"
              className="mt-4"
              onClick={handleBannerSave}
              loading={bannerLoading}
              disabled={bannerLoading}
            >
              <CheckIcon className="h-4 w-4 mr-1" />
              Save Changes
            </Button>
          </>
        )}
      </Card>

      {/* SELL TYPES */}
      <div>
        <div className="flex items-center gap-2 text-lg font-semibold">
          <TagIcon className="h-6 w-6 text-[#416577]" />
          <span>Sell Types</span>
        </div>
        <Divider />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {(loading || types.length === 0 ? [1, 2] : types).map((type, idx) => (
            <Card
              key={type?.id || idx}
              title={loading ? <Skeleton.Input active /> : type.title}
              extra={
                !loading && (
                  <Button
                    size="small"
                    type="primary"
                    onClick={() => handleTypeSave(type)}
                    loading={typesLoading[type?.id]}
                    disabled={typesLoading[type?.id]}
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
                    value={type.title}
                    onChange={(e) =>
                      setTypes((prev) =>
                        prev.map((t) =>
                          t.id === type.id ? { ...t, title: e.target.value } : t
                        )
                      )
                    }
                    className="mb-2"
                  />
                  <TextArea
                    placeholder="Description"
                    value={type.description}
                    onChange={(e) =>
                      setTypes((prev) =>
                        prev.map((t) =>
                          t.id === type.id
                            ? { ...t, description: e.target.value }
                            : t
                        )
                      )
                    }
                    rows={3}
                    className="mb-2"
                  />
                  <Upload
                    beforeUpload={(file) => handleTypeImage(file, type.id)}
                    showUploadList={false}
                    accept="image/*"
                  >
                    <Button icon={<UploadOutlined />}>Upload Image</Button>
                  </Upload>
                  {typePreviews[type.id] && (
                    <img
                      src={typePreviews[type.id]}
                      alt="Preview"
                      className="mt-3 rounded"
                      style={{ height: 100 }}
                    />
                  )}

                  {/* Items Editing Section */}
                  {(Array.isArray(type.items) || type.items == null) && (
                    <div className="mt-3">
                      <b>Items</b>
                      {(type.items || []).map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="flex items-center mb-2 space-x-2"
                        >
                          <CheckCircleOutlined className="text-green-600" />
                          <Input
                            value={item}
                            onChange={(e) => {
                              const newItems = [...(type.items || [])];
                              newItems[itemIndex] = e.target.value;
                              setTypes((prev) =>
                                prev.map((t) =>
                                  t.id === type.id
                                    ? { ...t, items: newItems }
                                    : t
                                )
                              );
                            }}
                            style={{ flexGrow: 1 }}
                            size="small"
                          />
                          <Button
                            size="small"
                            danger
                            onClick={() => {
                              const newItems = (type.items || []).filter(
                                (_, i) => i !== itemIndex
                              );
                              setTypes((prev) =>
                                prev.map((t) =>
                                  t.id === type.id
                                    ? { ...t, items: newItems }
                                    : t
                                )
                              );
                            }}
                          >
                            Delete
                          </Button>
                        </div>
                      ))}
                      <Button
                        size="small"
                        type="dashed"
                        onClick={() => {
                          const newItems = [...(type.items || []), ""];
                          setTypes((prev) =>
                            prev.map((t) =>
                              t.id === type.id ? { ...t, items: newItems } : t
                            )
                          );
                        }}
                      >
                        + Add Item
                      </Button>
                    </div>
                  )}
                </>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SellsPage;
