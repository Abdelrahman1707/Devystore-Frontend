export interface IAddress {
    label: string;
    address: string;
    isDefault: boolean;
}

export interface IUser {
    _id: string;
    name: string;
    role: string;
    email: string;
    phone?: string;
    addresses?: IAddress[];
}
export interface IUsersRes{
    message:string;
    data:IUser[];
}