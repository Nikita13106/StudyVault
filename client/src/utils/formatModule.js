export const formatModules = (modules) => {
  if (!modules || modules.length === 0) return "";

  const sorted = [...modules].sort((a, b) => a - b); // ✅ sort ascending
  if (sorted.length === 6) return "All Modules";

  return `Module No : ${sorted.join(",")}`;
};
