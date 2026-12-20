import { store, setNotificationAction } from "../store/vet-care-store";

declare const com: any;

export function initVetFirebase(onToast?: (msg: string) => void) {
  try {
    const messagingModule = require("@nativescript/firebase-messaging");
    if (!messagingModule || !messagingModule.messaging) {
      return;
    }

    const msg = messagingModule.messaging();

    if (typeof msg.requestPermission === "function") {
      msg.requestPermission().catch(() => {});
    }

    if (typeof msg.getToken === "function") {
      msg.getToken().catch(() => {});
    }

    if (typeof msg.onMessage === "function") {
      msg.onMessage((message: any) => {
        const body =
          message?.notification?.body ||
          message?.data?.body ||
          "Nueva notificación de Vet Care";
        store.dispatch(setNotificationAction(body));
        if (onToast) {
          onToast(body);
        }
      });
    }
  } catch (_) {
    // Seguro si se revisa el repo sin compilación nativa de Firebase
  }
}
