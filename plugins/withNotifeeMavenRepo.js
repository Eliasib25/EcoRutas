const { withProjectBuildGradle } = require("@expo/config-plugins");
const generateCode = require("@expo/config-plugins/build/utils/generateCode");

/**
 * Config plugin para agregar repositorio Maven local de notifee
 * Resuelve: Could not find any matches for app.notifee:core:+
 * Fuente: https://github.com/invertase/notifee/issues/1262
 */
const withNotifeeMavenRepo = (config) => {
  return withProjectBuildGradle(config, async (config) => {
    if (config.modResults.language === "groovy") {
      const notifeeRepo = `maven { url "$rootDir/../node_modules/@notifee/react-native/android/libs" }`;

      const { contents } = generateCode.mergeContents({
        newSrc: notifeeRepo,
        tag: "notifeeMavenRepo",
        src: config.modResults.contents,
        anchor: /maven\s*\{\s*url\s*'https:\/\/www\.jitpack\.io'\s*\}/,
        comment: "//",
        offset: 1,
      });

      config.modResults.contents = contents;
    }

    return config;
  });
};

module.exports = withNotifeeMavenRepo;
