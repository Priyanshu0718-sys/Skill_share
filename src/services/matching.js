/**
 * Reciprocal matching service.
 *
 * A user is a mutual match with the current user when:
 *   currentUser wants a skill that candidate offers
 *   AND
 *   candidate wants a skill that currentUser offers
 */

function normalizeSkill(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9+#/\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function skillsMatch(skillA, skillB) {
  const a = normalizeSkill(skillA);
  const b = normalizeSkill(skillB);
  if (!a || !b) return false;
  if (a === b) return true;
  if (a.length >= 4 && b.length >= 4 && (a.includes(b) || b.includes(a))) {
    return true;
  }
  return false;
}

function getUserOfferedSkills(user, allSkills) {
  const fromProfile = Array.isArray(user.skillsOffered) ? user.skillsOffered : [];
  const fromListings = allSkills
    .filter((skill) => skill.userId === user.id)
    .map((skill) => skill.title);
  return Array.from(new Set([...fromProfile, ...fromListings]));
}

function getUserWantedSkills(user, allSkills) {
  const fromProfile = Array.isArray(user.skillsWanted) ? user.skillsWanted : [];
  const fromListings = allSkills
    .filter((skill) => skill.userId === user.id && skill.wantInReturn)
    .map((skill) => skill.wantInReturn);
  return Array.from(new Set([...fromProfile, ...fromListings]));
}

export function findMutualMatches(currentUser, users, skills = []) {
  if (!currentUser) return [];

  const myOffered = getUserOfferedSkills(currentUser, skills);
  const myWanted = getUserWantedSkills(currentUser, skills);

  if (myOffered.length === 0 || myWanted.length === 0) return [];

  const matches = [];

  for (const candidate of users) {
    if (candidate.id === currentUser.id) continue;

    const theirOffered = getUserOfferedSkills(candidate, skills);
    const theirWanted = getUserWantedSkills(candidate, skills);

    const theyCanTeachMe = theirOffered.filter((theirSkill) =>
      myWanted.some((wanted) => skillsMatch(theirSkill, wanted))
    );

    const iCanTeachThem = myOffered.filter((mySkill) =>
      theirWanted.some((wanted) => skillsMatch(mySkill, wanted))
    );

    if (theyCanTeachMe.length > 0 && iCanTeachThem.length > 0) {
      matches.push({
        user: candidate,
        theyCanTeachMe,
        iCanTeachThem,
        matchScore: theyCanTeachMe.length + iCanTeachThem.length,
      });
    }
  }

  return matches.sort((a, b) => b.matchScore - a.matchScore);
}

export function isMutualMatchWithUser(currentUser, targetUser, skills = []) {
  if (!currentUser || !targetUser || currentUser.id === targetUser.id) {
    return null;
  }
  const results = findMutualMatches(currentUser, [currentUser, targetUser], skills);
  return results[0] || null;
}
