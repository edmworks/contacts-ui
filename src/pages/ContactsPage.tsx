  import { useState } from 'react';
  import type { Contact, ContactFormData } from '../types/Contact';
  import { useContacts } from '../hooks/useContacts';
  import { ContactsTable } from '../components/ContactsTable';
  import { ContactForm } from '../components/ContactForm';
  import { ConfirmDialog } from '../components/ConfirmDialog';
  import { createContact, updateContact, deleteContact, toggleFavourite } from '../api/contactsApi';

  export function ContactsPage() {
    const { data, loading, error, filters, setFilters, refresh } = useContacts();
    const [showForm, setShowForm] = useState(false);
    const [editContact, setEditContact] = useState<Contact | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<Contact | null>(null);
    const [formLoading, setFormLoading] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    async function handleSave(formData: ContactFormData) {
      setFormLoading(true);
      setFormError(null);
      try {
        if (editContact) {
          await updateContact(editContact.id, formData);
        } else {
          await createContact(formData);
        }
        setShowForm(false);
        setEditContact(null);
        refresh();
      } catch (e: any) {
        const code = e?.response?.data?.detail?.error?.code;
        if (code === 'CONFLICT') {
          setFormError('That email address is already in use.');
        } else {
          setFormError('Something went wrong. Please try again.');
        }
      } finally {
        setFormLoading(false);
      }
    }

    async function handleDelete() {
      if (!deleteTarget) return;
      setDeleteLoading(true);
      try {
        await deleteContact(deleteTarget.id);
        setDeleteTarget(null);
        refresh();
      } catch {
        setDeleteTarget(null);
      } finally {
        setDeleteLoading(false);
      }
    }

    async function handleToggleFavourite(contact: Contact) {
      try {
        await toggleFavourite(contact.id, !contact.is_favourite);
        refresh();
      } catch {
        alert('Failed to update favourite.');
      }
    }

    const totalPages = data ? Math.ceil(data.total / filters.limit) : 0;
    const currentPage = Math.floor(filters.offset / filters.limit) + 1;

    return (
      <div className="page">
        <h1>Contacts</h1>

        <div className="toolbar">
          <input
            placeholder="Search..."
            value={filters.q}
            onChange={e => setFilters({ ...filters, q: e.target.value, offset: 0 })}
          />
          <select value={filters.tag} onChange={e => setFilters({ ...filters, tag: e.target.value, offset: 0
   })}>
            <option value="">All tags</option>
            <option value="Work">Work</option>
            <option value="Dev">Dev</option>
            <option value="Academic">Academic</option>
          </select>
          <select value={filters.favourite} onChange={e => setFilters({ ...filters, favourite:
  e.target.value, offset: 0 })}>
            <option value="">All</option>
            <option value="true">Favourites</option>
            <option value="false">Non-favourites</option>
          </select>
          <button onClick={() => { setEditContact(null); setShowForm(true); }}>+ Add</button>
        </div>

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}

        {data && (
          <>
            <ContactsTable
              contacts={data.items}
              onEdit={c => { setEditContact(c); setShowForm(true); }}
              onDelete={c => setDeleteTarget(c)}
              onToggleFavourite={handleToggleFavourite}
            />
            <div className="pagination">
              <span>Showing {filters.offset + 1}–{Math.min(filters.offset + filters.limit, data.total)} of
  {data.total}</span>
              <button disabled={currentPage === 1} onClick={() => setFilters({ ...filters, offset:
  filters.offset - filters.limit })}>Prev</button>
              <span>{currentPage} / {totalPages}</span>
              <button disabled={currentPage === totalPages} onClick={() => setFilters({ ...filters, offset:
  filters.offset + filters.limit })}>Next</button>
            </div>
          </>
        )}

        {showForm && (
          <ContactForm
            contact={editContact}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditContact(null); setFormError(null); }}
            loading={formLoading}
            error={formError}
          />
        )}

        {deleteTarget && (
          <ConfirmDialog
            message={`Delete ${deleteTarget.first_name} ${deleteTarget.last_name}? This cannot be undone.`}
            onConfirm={handleDelete}
            onCancel={() => setDeleteTarget(null)}
            loading={deleteLoading}
          />
        )}
      </div>
    );
  }