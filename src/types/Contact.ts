  export interface Contact {
    id: number;
    first_name: string;
    last_name: string;
    email: string | null;
    phone: string | null;
    tag: string | null;
    is_favourite: boolean;
    created_at: string;
    updated_at: string;
  }

  export interface ContactsResponse {
    items: Contact[];
    total: number;
    limit: number;
    offset: number;
  }

  export interface ContactFormData {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    tag: string;
    is_favourite: boolean;
  }