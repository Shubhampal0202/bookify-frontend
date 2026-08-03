export function getErrorMessage(err) {
    // 400,401,403,404,500
  if (err.response) {
    return (
      err.response.data?.message ||
      err.response.data?.error ||
      "Something went wrong"
    );
  }

  // server down , Internet issue, Timeout , No response
  if (err.request) {
    return "Server not responding";
  }
   // Frontend/configuration error
  return err.message || "Unexpected error";
}
