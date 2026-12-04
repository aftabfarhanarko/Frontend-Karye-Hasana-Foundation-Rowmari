import axios from "axios";

export type UploadFolder =
  | "hero"
  | "donation-funds"
  | "beneficiary-stories"
  | "activities"
  | "advisors"
  | "payment-methods"
  | "donation-proofs"
  | "general";

export interface ImgbbUploadResult {
  url: string;
  displayUrl: string;
  deleteUrl?: string;
  thumbnailUrl?: string;
}

export function validateImageFile(
  file: File,
  maxSizeMB = 10,
): { valid: boolean; error?: string } {
  const allowedMimeTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "image/svg+xml",
  ];

  if (!allowedMimeTypes.includes(file.type)) {
    return {
      valid: false,
      error: "শুধুমাত্র JPG, PNG, WEBP অথবা GIF ফরম্যাটের ছবি গ্রহণযোগ্য।",
    };
  }

  const maxBytes = maxSizeMB * 1024 * 1024;
  if (file.size > maxBytes) {
    return {
      valid: false,
      error: `ছবির সাইজ সর্বোচ্চ ${maxSizeMB}MB হতে পারে। বর্তমান সাইজ: ${(file.size / (1024 * 1024)).toFixed(1)}MB`,
    };
  }

  return { valid: true };
}

export async function uploadToImgbb(
  image: File | Blob | string,
  options?: { name?: string; expiration?: number },
): Promise<ImgbbUploadResult> {
  const formData = new FormData();
  if (typeof image === "string") {
    const cleanBase64 = image.includes(",") ? image.split(",")[1] : image;
    formData.append("image", cleanBase64);
  } else {
    formData.append("image", image);
  }

  if (options?.name) formData.append("name", options.name);
  if (options?.expiration) formData.append("expiration", String(options.expiration));

  try {
    const response = await axios.post<{
      success: boolean;
      data?: ImgbbUploadResult;
      message?: string;
    }>("/api/upload", formData, { timeout: 30000 });

    if (response.data?.success && response.data?.data?.url) {
      return response.data.data;
    }

    throw new Error(
      response.data?.message ||
        "ছবি আপলোড ব্যর্থ হয়েছে। আপনি বিকল্প হিসেবে ছবির সরাসরি লিঙ্ক পেস্ট করতে পারেন।",
    );
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const msg = (error.response?.data as { message?: string } | undefined)?.message;
      throw new Error(
        msg ||
          error.message ||
          "ছবি আপলোড ব্যর্থ হয়েছে। আপনি বিকল্প হিসেবে ছবির সরাসরি লিঙ্ক পেস্ট করতে পারেন।",
      );
    }
    throw error instanceof Error
      ? error
      : new Error("ছবি আপলোড ব্যর্থ হয়েছে।");
  }
}

export async function uploadImage(
  file: File | Blob | string,
  options?: { name?: string },
): Promise<string> {
  const result = await uploadToImgbb(file, options);
  return result.url;
}

export async function uploadAdminImage(file: File): Promise<string> {
  const check = validateImageFile(file);
  if (!check.valid) {
    throw new Error(check.error);
  }
  return uploadImage(file);
}

export async function uploadPaymentProof(file: File): Promise<{ url: string }> {
  const check = validateImageFile(file);
  if (!check.valid) {
    throw new Error(check.error);
  }
  const url = await uploadImage(file);
  return { url };
}

export default uploadToImgbb;
