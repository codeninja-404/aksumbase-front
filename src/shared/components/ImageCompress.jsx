import { Upload, message } from "antd";
import { compressImage, getBase64 } from "@/utils/imageUtils";

export const beforeUpload = async (file, handleUploadChange) => {
  const allowedTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/gif",
    "image/svg+xml",
  ];

  const isValidType = allowedTypes.includes(file.type);
  if (!isValidType) {
    message.error("You can only upload JPG, JPEG, PNG, GIF, or SVG files!");
    return Upload.LIST_IGNORE;
  }

  const sizeBytes = file.size;

  if (sizeBytes > 500 * 1024) {
    try {
      const compressedFile = await compressImage(file);

      if (compressedFile.size > 500 * 1024) {
        message.error("Even after compression, image exceeds 500KB.");
        return Upload.LIST_IGNORE;
      }

      if (compressedFile.size < 100 * 1024) {
        message.error("Compressed image is too small (under 100KB).");
        return Upload.LIST_IGNORE;
      }

      const base64 = await getBase64(compressedFile);

      compressedFile.url = base64;
      compressedFile.originFileObj = compressedFile;
      compressedFile.uid = file.uid;
      compressedFile.name = file.name;

      handleUploadChange(compressedFile);

      return Upload.LIST_IGNORE;
    } catch (error) {
      console.error(error);
      message.error("Image compression failed.");
      return Upload.LIST_IGNORE;
    }
  } else {
    if (sizeBytes < 100 * 1024) {
      message.error("Image must be at least 100KB for good quality.");
      return Upload.LIST_IGNORE;
    }

    const base64 = await getBase64(file);
    file.url = base64;
    file.originFileObj = file;

    handleUploadChange(file);

    return Upload.LIST_IGNORE;
  }
};
