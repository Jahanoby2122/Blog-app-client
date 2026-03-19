export interface Route {
  title: string;
  items: {
    title: string;
    url: string;
  }[];
}

// This defines Routes as an array of Route
export type Routes = Route[];