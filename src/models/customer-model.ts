export type CustomerResponse = {
    id: number;
    nama: string;
    phoneNumber: string;
    createdAt: Date;
    updatedAt: Date;
}

export type CreateCustomerRequest = {
    nama: string;
    phoneNumber: string;
}

export type UpdateCustomerRequest = {
    id: number;
    nama?: string;
    phoneNumber?: string;
}