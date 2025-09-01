// helper to persist/get logged-in user and token
export const saveUser = (data) => {
  localStorage.setItem('jellyUser', JSON.stringify(data));
};

export const getUser = () => {
  const stored = localStorage.getItem('jellyUser');
  return stored ? JSON.parse(stored) : null;
};

export const getToken = () => {
  const user = getUser();
  return user?.token || '';
};
