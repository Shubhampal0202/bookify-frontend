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

export async function getBookDetails(id) {
  const res = await api.get(`/book/${id}`);
  return res.data;
}

export async function getlatestBooks() {
  const res = await api.get("/latest-books");
  return res.data;
}