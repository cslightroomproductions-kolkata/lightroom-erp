export interface Package {
  id: number;

  name: string;

  price: number;

  coverage: string | null;

  photographers: number;

  videographers: number;

  serviceCategory: {
    id: number;
    name: string;
  };
}