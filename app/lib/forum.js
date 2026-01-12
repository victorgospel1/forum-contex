import api from "./api";

export const getForums = async () => {
  const res = await api.get("/forums");
  return res.data;
};

export const getForum = async (id) => {
  const res = await api.get(`/forums/${id}`);
  return res.data;
};

export const getComments = async (forumId) => {
  const res = await api.get(`/forums/${forumId}/comments`);
  return res.data;
};

export const voteComment = async (commentId) => {
  await api.post(`/comments/${commentId}/vote`);
};
WRW3;
