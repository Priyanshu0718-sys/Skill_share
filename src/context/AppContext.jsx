import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { storageService } from '../services/storage';
import { findMutualMatches } from '../services/matching';
import { DEMO_CURRENT_USER_ID } from '../data/mockUsers';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [initialState] = useState(() => storageService.initializeStore());
  const [users, setUsers] = useState(initialState.users);
  const [skills, setSkills] = useState(initialState.skills);
  const [requests, setRequests] = useState(initialState.requests);
  const [sessionUserId, setSessionUserId] = useState(initialState.sessionUserId);
  const [toast, setToast] = useState(null);
  const [swapModalTarget, setSwapModalTarget] = useState(null);

  useEffect(() => {
    storageService.saveUsers(users);
  }, [users]);

  useEffect(() => {
    storageService.saveSkills(skills);
  }, [skills]);

  useEffect(() => {
    storageService.saveRequests(requests);
  }, [requests]);

  useEffect(() => {
    storageService.saveSessionUserId(sessionUserId);
  }, [sessionUserId]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showNotification = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  };

  const currentUser = useMemo(
    () => users.find((u) => u.id === sessionUserId) || null,
    [users, sessionUserId]
  );

  const mutualMatches = useMemo(
    () => findMutualMatches(currentUser, users, skills),
    [currentUser, users, skills]
  );

  const incomingRequests = useMemo(() => {
    if (!currentUser) return [];
    return requests
      .filter((r) => r.toUserId === currentUser.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [requests, currentUser]);

  const outgoingRequests = useMemo(() => {
    if (!currentUser) return [];
    return requests
      .filter((r) => r.fromUserId === currentUser.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [requests, currentUser]);

  const getUserById = (userId) => users.find((u) => u.id === userId) || null;

  const demoLogin = ({ email }) => {
    const normalized = email.trim().toLowerCase();
    const existing = users.find((u) => u.email.toLowerCase() === normalized);
    if (existing) {
      setSessionUserId(existing.id);
      showNotification(`Welcome back, ${existing.name}!`);
      return existing;
    }

    // Fallback to Maya Lin demo account for any valid demo email
    const fallbackDemo = users.find((u) => u.id === DEMO_CURRENT_USER_ID) || users[0];
    setSessionUserId(fallbackDemo.id);
    showNotification(`Signed in with demo account (${fallbackDemo.name}).`);
    return fallbackDemo;
  };

  const demoRegister = ({ name, email, teachSkill, wantSkill }) => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const existing = users.find((u) => u.email.toLowerCase() === trimmedEmail);
    if (existing) {
      setSessionUserId(existing.id);
      showNotification(`Account already exists — signed in as ${existing.name}.`);
      return existing;
    }

    const newUser = {
      id: `u-${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      role: 'Community Member',
      location: 'Remote / Online',
      preference: 'Online',
      experienceLevel: 'Intermediate',
      bio: 'Joined SkillSwap to trade practical skills and learn with peers.',
      avatarColor: '#1D3F32',
      avatarAccent: '#D9F27A',
      skillsOffered: teachSkill ? [teachSkill] : ['Python programming'],
      skillsWanted: wantSkill ? [wantSkill] : ['Guitar'],
      swapsCompleted: 0,
      memberSince: '2026-12',
    };

    setUsers((prev) => [newUser, ...prev]);
    setSessionUserId(newUser.id);
    showNotification(`Welcome to SkillSwap, ${trimmedName}!`);
    return newUser;
  };

  const logout = () => {
    setSessionUserId(null);
    showNotification('Signed out of demo session.', 'info');
  };

  const createSkillOffer = ({
    title,
    category,
    experienceLevel,
    description,
    wantInReturn,
    preference,
  }) => {
    if (!currentUser) return null;

    const newSkill = {
      id: `s-${Date.now()}`,
      userId: currentUser.id,
      title: title.trim(),
      category,
      experienceLevel,
      description: description.trim(),
      wantInReturn: wantInReturn.trim(),
      preference,
      location: currentUser.location || 'Online',
      featured: false,
      createdAt: new Date().toISOString(),
    };

    setSkills((prev) => [newSkill, ...prev]);
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        const nextOffered = Array.from(new Set([...(u.skillsOffered || []), newSkill.title]));
        const nextWanted = newSkill.wantInReturn
          ? Array.from(new Set([...(u.skillsWanted || []), newSkill.wantInReturn]))
          : u.skillsWanted;
        return {
          ...u,
          skillsOffered: nextOffered,
          skillsWanted: nextWanted,
        };
      })
    );

    showNotification(`Published "${newSkill.title}" to Explore Skills!`);
    return newSkill;
  };

  const sendSwapRequest = ({ toUserId, requestedSkill, offeredSkill, message }) => {
    if (!currentUser) {
      showNotification('Please sign in first to propose a skill swap.', 'error');
      return null;
    }

    const newRequest = {
      id: `r-${Date.now()}`,
      fromUserId: currentUser.id,
      toUserId,
      offeredSkill,
      requestedSkill,
      message: message.trim(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    setRequests((prev) => [newRequest, ...prev]);
    const recipient = getUserById(toUserId);
    showNotification(`Swap proposal sent to ${recipient ? recipient.name : 'member'}!`);
    return newRequest;
  };

  const updateRequestStatus = (requestId, status) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === requestId ? { ...req, status } : req))
    );
    showNotification(
      status === 'accepted'
        ? 'Swap request accepted! You can coordinate sessions now.'
        : 'Swap request declined.',
      status === 'accepted' ? 'success' : 'info'
    );
  };

  const addPersonalSkillTag = (type, skillName) => {
    if (!currentUser || !skillName.trim()) return;
    const clean = skillName.trim();
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        const field = type === 'teach' ? 'skillsOffered' : 'skillsWanted';
        const updated = Array.from(new Set([...(u[field] || []), clean]));
        return { ...u, [field]: updated };
      })
    );
    showNotification(`Added "${clean}" to your profile.`);
  };

  const resetDemoData = () => {
    const fresh = storageService.resetDemoData();
    setUsers(fresh.users);
    setSkills(fresh.skills);
    setRequests(fresh.requests);
    setSessionUserId(fresh.sessionUserId);
    showNotification('Demo data restored to defaults.', 'info');
  };

  const openSwapModal = (target) => {
    if (!currentUser) {
      showNotification('Sign in with the demo account to propose a swap.', 'info');
      return false;
    }
    setSwapModalTarget(target);
    return true;
  };

  const closeSwapModal = () => setSwapModalTarget(null);

  const value = {
    users,
    skills,
    requests,
    currentUser,
    mutualMatches,
    incomingRequests,
    outgoingRequests,
    toast,
    swapModalTarget,
    getUserById,
    demoLogin,
    demoRegister,
    logout,
    createSkillOffer,
    sendSwapRequest,
    updateRequestStatus,
    addPersonalSkillTag,
    resetDemoData,
    openSwapModal,
    closeSwapModal,
    showNotification,
    dismissToast: () => setToast(null),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
