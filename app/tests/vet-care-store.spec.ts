import {
  createVetStore,
  toggleItemAction,
  setPhotoAction,
  setNotificationAction
} from "../store/vet-care-store";

describe("Vet Care Redux Store", () => {
  it("debe alternar la selección de un servicio veterinario", () => {
    const testStore = createVetStore();
    expect(testStore.getState().items[0].selected).toBe(false);

    testStore.dispatch(toggleItemAction(1));
    expect(testStore.getState().items[0].selected).toBe(true);

    testStore.dispatch(toggleItemAction(1));
    expect(testStore.getState().items[0].selected).toBe(false);
  });

  it("debe guardar la ruta de la foto de la mascota", () => {
    const testStore = createVetStore();
    testStore.dispatch(setPhotoAction("/sdcard/gato.jpg"));
    expect(testStore.getState().lastPhotoPath).toBe("/sdcard/gato.jpg");
  });

  it("debe guardar el mensaje de notificación veterinaria", () => {
    const testStore = createVetStore();
    testStore.dispatch(setNotificationAction("Cita confirmada"));
    expect(testStore.getState().lastNotification).toBe("Cita confirmada");
  });
});
