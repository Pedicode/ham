import { Platform } from "react-native";

export class Media {
  private _getType = Platform.OS;
  width(w: number) {
    return w;
  }
  height(h: number) {
    return h;
  }
  isWeb() {
    return Platform.OS === "web";
  }

  isMobile() {
    return Platform.OS === "android" || Platform.OS === "ios";
  }

  isTablet(width: number) {
    return width >= 481 && width <= 768;
  }

  isDesktop(width: number) {
    return width > 768;
  }

  isIOS() {
    return Platform.OS === "ios";
  }

  isAndroid() {
    return Platform.OS === "android";
  }

  getType(width: number) {
    switch (this._getType) {
      case "web":
        return width >= 481 && width <= 768
          ? "tablet"
          : width <= 480
          ? "mobile"
          : "desktop";
      case "android":
      case "ios":
        return "mobile";
      default:
        return "desktop";
    }
  }

  getHeight(height: number, width: number) {
    return this.getType(width) === "mobile" ? height / 1.7 : height;
  }
}

// Usage Example
