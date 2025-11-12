import axiosInstance from "./axiosInstance";

export const uploadImage = async (file, type = "provider") => {
  const formData = new FormData();
  formData.append("file", file);

  console.log(
    "Uploading file:",
    file.name,
    "Type:",
    file.type,
    "Size:",
    file.size
  );
  console.log("Upload type:", type);

  try {
    const response = await axiosInstance.post(
      `/uploads?type=${type}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    console.log("Upload response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Upload error:", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Failed to upload image");
  }
};
