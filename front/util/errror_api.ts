// util/error_api.ts
export function displayError(error: any): { message: string; title: string } {
  return {
    message:
      error?.data?.message ||
      error?.error?.message ||
      error?.message ||
      "خطایی رخ داده است",
    title: error?.status ? `خطای ${error.status}` : "خطا"
  };
}
