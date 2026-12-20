import { EventData, Page, Observable, Switch } from "@nativescript/core";
import { takePicture, requestPermissions } from "@nativescript/camera";
import { shareText } from "@nativescript/social-share";
import { Toasty } from "@triniwiz/nativescript-toasty";
import {
  store,
  toggleItemAction,
  setPhotoAction,
  setNotificationAction
} from "./store/vet-care-store";

declare const com: any;

export function onLoaded(args: EventData) {
  const page = args.object as Page;
  const viewModel = new Observable();

  const syncViewModel = () => {
    const state = store.getState();
    viewModel.set("items", state.items);
    viewModel.set("lastPhotoPath", state.lastPhotoPath || "Ninguna");
    viewModel.set("lastNotification", state.lastNotification || "Sin avisos");
  };

  syncViewModel();
  store.subscribe(syncViewModel);
  page.bindingContext = viewModel;

  initFirebaseMessaging();
  setupVetMapMarker(page);
}

export function onToggleItem(args: EventData) {
  const sw = args.object as Switch;
  const item = sw.bindingContext as { id?: number };
  if (item && typeof item.id === "number") {
    store.dispatch(toggleItemAction(item.id));
  }
}

export async function onTakePhoto() {
  try {
    await requestPermissions();
    const imageAsset = await takePicture({ width: 600, height: 600, keepAspectRatio: true });
    if (imageAsset) {
      const path =
        (imageAsset as any).android || (imageAsset as any).ios || "mascota_expediente.jpg";
      store.dispatch(setPhotoAction(String(path)));
      showToast("Foto de mascota guardada");
    }
  } catch (_) {
    showToast("No se pudo abrir la cámara");
  }
}

export function onShareCarePlan() {
  const selectedNames = store
    .getState()
    .items.filter((i) => i.selected)
    .map((i) => i.name);

  const message =
    selectedNames.length > 0
      ? `Plan Vet Care: ${selectedNames.join(", ")}.`
      : "¡Agenda tu revisión preventiva en Vet Care!";

  shareText(message, "Compartir desde Vet Care");
}

export function onShowToast() {
  const msg = "¡Recordatorio: toca revisar la cartilla de vacunación!";
  store.dispatch(setNotificationAction(msg));
  showToast(msg);
}

function showToast(text: string) {
  try {
    new Toasty({ text }).show();
  } catch (_) {
    // Fallback cuando no hay contexto nativo de toast
  }
}

function initFirebaseMessaging() {
  try {
    const messagingModule = require("@nativescript/firebase-messaging");
    if (messagingModule && messagingModule.messaging) {
      const msgService = messagingModule.messaging();
      if (msgService && typeof msgService.onMessage === "function") {
        msgService.onMessage((message: any) => {
          const body = message?.notification?.body || "Nuevo aviso de Vet Care";
          store.dispatch(setNotificationAction(body));
          showToast(body);
        });
      }
    }
  } catch (_) {
    // Ignorado fuera de un build nativo con Firebase
  }
}

function setupVetMapMarker(page: Page) {
  try {
    const container = page.getViewById("mapContainer") as any;
    if (
      container &&
      container.android &&
      typeof com !== "undefined" &&
      com.google?.android?.gms?.maps
    ) {
      const context = container._context;
      const mapView = new com.google.android.gms.maps.MapView(context);
      mapView.onCreate(null);
      mapView.onResume();
      mapView.getMapAsync(
        new com.google.android.gms.maps.OnMapReadyCallback({
          onMapReady: (googleMap: any) => {
            const vetLatLng = new com.google.android.gms.maps.model.LatLng(25.3315, -97.8139);
            const markerOptions = new com.google.android.gms.maps.model.MarkerOptions()
              .position(vetLatLng)
              .title("Vet Care");
            googleMap.addMarker(markerOptions);
            googleMap.moveCamera(
              com.google.android.gms.maps.CameraUpdateFactory.newLatLngZoom(vetLatLng, 15)
            );
          }
        })
      );
      container.addChild(mapView);
    }
  } catch (_) {
    // Mantiene la vista segura si no hay Google Play Services
  }
}
