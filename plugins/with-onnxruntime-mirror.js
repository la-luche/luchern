const { withPodfile } = require('@expo/config-plugins');

const marker = '# Luche ONNX Runtime download mirror';
const pods = `  ${marker}
  pod 'onnxruntime-c', :podspec => '../modules/face-blur/ios/podspecs/onnxruntime-c.podspec.json'
  pod 'onnxruntime-objc', :podspec => '../modules/face-blur/ios/podspecs/onnxruntime-objc.podspec.json'`;

function addMirrorPods(contents) {
  if (contents.includes(marker)) return contents;
  const anchor = '  use_expo_modules!';
  if (!contents.includes(anchor)) {
    throw new Error('Could not find use_expo_modules! while configuring the ONNX Runtime mirror.');
  }
  return contents.replace(anchor, `${anchor}\n\n${pods}`);
}

function withOnnxruntimeMirror(config) {
  return withPodfile(config, (modConfig) => {
    modConfig.modResults.contents = addMirrorPods(modConfig.modResults.contents);
    return modConfig;
  });
}

module.exports = withOnnxruntimeMirror;
module.exports.addMirrorPods = addMirrorPods;
