module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    // Requis par react-native-reanimated 4 (sinon crash sur natif). Doit rester dernier.
    plugins: ["react-native-worklets/plugin"],
  };
};
