const USERS_KEY = "transitos_users";
const CURRENT_USER_KEY = "transitos_current_user";
export const USER_UPDATED_EVENT = "transitos-user-updated";

const ITERATIONS = 310000;

// Convert bytes into Base64
function toBase64(bytes) {
  return btoa(String.fromCharCode(...bytes));
}

// Convert Base64 into bytes
function fromBase64(value) {
  return Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
}

// Generate a salted password hash using Web Crypto
async function hashPassword(password, salt) {
  const encoder = new TextEncoder();

  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const hashBuffer = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    256
  );

  return toBase64(new Uint8Array(hashBuffer));
}

// Read registered accounts
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

// Register a new account
export async function registerUser({
  fullName,
  companyName,
  email,
  password,
}) {
  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = users.find(
    (user) => user.email === normalizedEmail
  );

  if (existingUser) {
    return {
      success: false,
      message: "An account with this email already exists.",
    };
  }

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const passwordHash = await hashPassword(password, salt);

  const newUser = {
    id: crypto.randomUUID(),
    fullName: fullName.trim(),
    companyName: companyName.trim(),
    email: normalizedEmail,
    salt: toBase64(salt),
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return {
    success: true,
    message: "Account created successfully! You can now sign in.",
  };
}

// Sign in an existing user
export async function loginUser(email, password, rememberMe = false) {
  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const user = users.find(
    (account) => account.email === normalizedEmail
  );

  if (!user) {
    return {
      success: false,
      message: "No account found with this email address.",
    };
  }

  const salt = fromBase64(user.salt);
  const enteredPasswordHash = await hashPassword(password, salt);

  if (enteredPasswordHash !== user.passwordHash) {
    return {
      success: false,
      message: "Incorrect password. Please try again.",
    };
  }

  // Never include the password or password hash in the login session.
  const currentUser = {
    id: user.id,
    fullName: user.fullName,
    companyName: user.companyName,
    email: user.email,
  };

  // Clear any previous session
  localStorage.removeItem(CURRENT_USER_KEY);
  sessionStorage.removeItem(CURRENT_USER_KEY);

  // Remember me controls where the session is stored.
  const storage = rememberMe ? localStorage : sessionStorage;

  storage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));

  return {
    success: true,
    user: currentUser,
  };
}

// Get the currently signed-in user's profile
export function getCurrentUser() {
  try {
    const savedUser =
      localStorage.getItem(CURRENT_USER_KEY) ||
      sessionStorage.getItem(CURRENT_USER_KEY);

    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    return null;
  }
}

// Update the currently signed-in user's full name without altering credentials
export function updateCurrentUserProfile(fullName) {
  const trimmedName = typeof fullName === "string" ? fullName.trim() : "";

  if (!trimmedName) {
    return {
      success: false,
      message: "Full name cannot be empty.",
    };
  }

  const inLocalStorage = localStorage.getItem(CURRENT_USER_KEY);
  const inSessionStorage = sessionStorage.getItem(CURRENT_USER_KEY);

  const targetStorage = inLocalStorage
    ? localStorage
    : inSessionStorage
      ? sessionStorage
      : null;

  const rawSession = inLocalStorage || inSessionStorage;

  if (!targetStorage || !rawSession) {
    return {
      success: false,
      message: "No active user session found.",
    };
  }

  try {
    const currentUser = JSON.parse(rawSession);
    const users = getUsers();

    const updatedUsers = users.map((account) => {
      const isMatch =
        (currentUser.id && account.id === currentUser.id) ||
        (currentUser.email && account.email === currentUser.email);

      return isMatch ? { ...account, fullName: trimmedName } : account;
    });

    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

    const updatedSessionUser = {
      ...currentUser,
      fullName: trimmedName,
    };

    targetStorage.setItem(
      CURRENT_USER_KEY,
      JSON.stringify(updatedSessionUser)
    );

    window.dispatchEvent(
      new CustomEvent(USER_UPDATED_EVENT, { detail: updatedSessionUser })
    );

    return {
      success: true,
      user: updatedSessionUser,
      message: "Profile updated successfully.",
    };
  } catch (error) {
    console.error("Unable to update user profile:", error);
    return {
      success: false,
      message: "Unable to update profile. Please try again.",
    };
  }
}

// Sign out
export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
  sessionStorage.removeItem(CURRENT_USER_KEY);
}
