import "./style.css";
import { useAdsAuthController } from "./hooks/shared/useAdsAuthController";

const mountPoint = document.querySelector<HTMLElement>("#app");
if (!mountPoint) {
  throw new Error("App root '#app' could not be found.");
}

useAdsAuthController(mountPoint).start();
