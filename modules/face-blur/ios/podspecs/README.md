# ONNX Runtime 1.28.0 CocoaPods mirror

Microsoft's `download.onnxruntime.ai` currently serves an invalid TLS certificate and cannot supply these packages. The Expo config plugin uses these local podspecs with immutable, SHA-256-pinned GitHub release archives instead.

The archives were repacked from the existing Luche CocoaPods installation on 2026-12-08. All 25 Objective-C source/license files were checked byte-for-byte against the official `microsoft/onnxruntime` v1.28.0 Git tree. Every XCFramework slice reports version 1.28.0. The C archive preserves the iOS device, iOS simulator, and macOS slices and symlinks. Both archives include Microsoft's MIT license.

These specs preserve the upstream 1.28.0 runtime settings; only download URLs/checksums change. The Objective-C unit-test subspec is omitted because CocoaPods does not retain upstream test fixtures in its installed runtime cache. App source, inference runtime version, and Android dependencies are unchanged.

To replace the mirror, first verify the replacement archives, then update both specs and their SHA-256 checksums. Never disable TLS verification.
