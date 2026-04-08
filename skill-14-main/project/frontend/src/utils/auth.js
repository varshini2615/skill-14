// Store logged-in user info
export const saveUser = (user) => {
  localStorage.setItem('authUser', JSON.stringify(user));
};

// Retrieve logged-in user info
export const getUser = () => {
  const data = localStorage.getItem('authUser');
  return data ? JSON.parse(data) : null;
};

// Remove user from storage (logout)
export const clearUser = () => {
  localStorage.removeItem('authUser');
};

// Check if a user is logged in
export const isLoggedIn = () => !!getUser();
