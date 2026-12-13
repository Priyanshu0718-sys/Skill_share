import { DEMO_CURRENT_USER_ID, INITIAL_USERS } from '../data/mockUsers';
import { INITIAL_REQUESTS, INITIAL_SKILLS } from '../data/mockSkills';

/**
 * Storage abstraction layer.
 * Designed with clean repository-style functions so Supabase queries
 * can replace LocalStorage persistence without rewriting UI components.
 */
const STORAGE_KEYS = {
  users: 'skillswap_v1_users',
  skills: 'skillswap_v1_skills',
  requests: 'skillswap_v1_requests',
  sessionUserId: 'skillswap_v1_session_user_id',
};

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export const storageService = {
  initializeStore() {
    const users = readJson(STORAGE_KEYS.users, null);
    if (!Array.isArray(users) || users.length === 0) {
      writeJson(STORAGE_KEYS.users, INITIAL_USERS);
    }

    const skills = readJson(STORAGE_KEYS.skills, null);
    if (!Array.isArray(skills) || skills.length === 0) {
      writeJson(STORAGE_KEYS.skills, INITIAL_SKILLS);
    }

    const requests = readJson(STORAGE_KEYS.requests, null);
    if (!Array.isArray(requests)) {
      writeJson(STORAGE_KEYS.requests, INITIAL_REQUESTS);
    }

    const sessionUserId = readJson(STORAGE_KEYS.sessionUserId, undefined);
    if (sessionUserId === undefined) {
      // Start with the demo account signed in so dashboard & proposals work immediately,
      // while still allowing sign out and demo login/registration flows.
      writeJson(STORAGE_KEYS.sessionUserId, DEMO_CURRENT_USER_ID);
    }

    return {
      users: readJson(STORAGE_KEYS.users, INITIAL_USERS),
      skills: readJson(STORAGE_KEYS.skills, INITIAL_SKILLS),
      requests: readJson(STORAGE_KEYS.requests, INITIAL_REQUESTS),
      sessionUserId: readJson(STORAGE_KEYS.sessionUserId, DEMO_CURRENT_USER_ID),
    };
  },

  saveUsers(users) {
    writeJson(STORAGE_KEYS.users, users);
  },

  saveSkills(skills) {
    writeJson(STORAGE_KEYS.skills, skills);
  },

  saveRequests(requests) {
    writeJson(STORAGE_KEYS.requests, requests);
  },

  saveSessionUserId(userId) {
    writeJson(STORAGE_KEYS.sessionUserId, userId);
  },

  resetDemoData() {
    writeJson(STORAGE_KEYS.users, INITIAL_USERS);
    writeJson(STORAGE_KEYS.skills, INITIAL_SKILLS);
    writeJson(STORAGE_KEYS.requests, INITIAL_REQUESTS);
    writeJson(STORAGE_KEYS.sessionUserId, DEMO_CURRENT_USER_ID);
    return {
      users: INITIAL_USERS,
      skills: INITIAL_SKILLS,
      requests: INITIAL_REQUESTS,
      sessionUserId: DEMO_CURRENT_USER_ID,
    };
  },
};
