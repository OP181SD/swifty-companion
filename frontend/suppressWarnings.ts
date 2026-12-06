const origWarn = console.warn;
console.warn = (...args) => {
  if (typeof args[0] === "string" && args[0].includes("ImageBackground is deprecated")) return;
  origWarn(...args);
};
