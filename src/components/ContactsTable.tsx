  import type { Contact } from '../types/Contact';

  interface Props {
    contacts: Contact[];
    onEdit: (contact: Contact) => void;
    onDelete: (contact: Contact) => void;
    onToggleFavourite: (contact: Contact) => void;
  }

  export function ContactsTable({ contacts, onEdit, onDelete, onToggleFavourite }: Props) {
    return (
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Tag</th>
            <th>★</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c.id}>
              <td>{c.first_name} {c.last_name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.tag}</td>
              <td>
                <button onClick={() => onToggleFavourite(c)}>
                  {c.is_favourite ? '★' : '☆'}
                </button>
              </td>
              <td>
                <button onClick={() => onEdit(c)}>Edit</button>
                <button onClick={() => onDelete(c)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }