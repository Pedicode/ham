import axiosInstance from "@/config/axios"; // یا هر چیزی که استفاده می‌کنی

export async function getProfileFromToken(token: string) {
  const res = await axiosInstance.get("/user/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return res.data; // فرض بر اینکه توی `res.data` پروفایل هست
}
