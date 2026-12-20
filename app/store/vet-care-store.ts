export interface VetServiceItem {
  id: number;
  name: string;
  price: number;
  selected: boolean;
}

export interface VetCareState {
  items: VetServiceItem[];
  lastPhotoPath: string;
  lastNotification: string;
}

const initialState: VetCareState = {
  items: [
    { id: 1, name: "Consulta General", price: 350, selected: false },
    { id: 2, name: "Vacuna Refuerzo", price: 280, selected: false },
    { id: 3, name: "Desparasitación", price: 190, selected: false },
    { id: 4, name: "Limpieza Dental", price: 650, selected: false }
  ],
  lastPhotoPath: "",
  lastNotification: ""
};

export const TOGGLE_ITEM = "TOGGLE_ITEM";
export const SET_PHOTO = "SET_PHOTO";
export const SET_NOTIFICATION = "SET_NOTIFICATION";

export function toggleItemAction(id: number) {
  return { type: TOGGLE_ITEM, payload: id };
}

export function setPhotoAction(photoPath: string) {
  return { type: SET_PHOTO, payload: photoPath };
}

export function setNotificationAction(message: string) {
  return { type: SET_NOTIFICATION, payload: message };
}

export function vetCareReducer(
  state: VetCareState = initialState,
  action: { type: string; payload?: any }
): VetCareState {
  switch (action.type) {
    case TOGGLE_ITEM:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload ? { ...item, selected: !item.selected } : item
        )
      };
    case SET_PHOTO:
      return {
        ...state,
        lastPhotoPath: action.payload || ""
      };
    case SET_NOTIFICATION:
      return {
        ...state,
        lastNotification: action.payload || ""
      };
    default:
      return state;
  }
}

export function createVetStore(
  reducer = vetCareReducer,
  preloadedState = initialState
) {
  let currentState = preloadedState;
  const listeners: Array<() => void> = [];

  return {
    getState: () => currentState,
    dispatch: (action: { type: string; payload?: any }) => {
      currentState = reducer(currentState, action);
      listeners.forEach((listener) => listener());
      return action;
    },
    subscribe: (listener: () => void) => {
      listeners.push(listener);
      return () => {
        const idx = listeners.indexOf(listener);
        if (idx >= 0) listeners.splice(idx, 1);
      };
    }
  };
}

export const store = createVetStore();
