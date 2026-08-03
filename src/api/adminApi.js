import api from "./axios";

export async function getBooks({ currentPage, limit, search, category }) {
  const res = await api.get("/book", {
    params: {
      currentPage,
      limit: limit,
      search,
      category,
    },
  });
  return res.data;
}

export async function addBook(formData) {
  const response = await api.post("/admin/book", formData);

  return response.data;
}

export async function updateBook(id, formData) {
  const response = await api.patch(`/admin/book/${id}`, formData);
  return response.data;
}
export async function deleteBook(bookId) {
  const response = await api.delete(`/admin/book/${bookId}`);
  return response.data;
}