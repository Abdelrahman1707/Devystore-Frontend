export interface IPage {
  _id?: string;
  slug: string;
  title: string;
  content: string;
  createdAt?: Date;
  updatedAt?: Date;
}
