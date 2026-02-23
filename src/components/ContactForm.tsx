import { useState, useEffect } from 'react';
import type { Contact, ContactFormData } from '../types/Contact';

interface Props {
contact?: Contact | null;
onSave: (data: ContactFormData) => void;
onCancel: () => void;
loading: boolean;
error: string | null;
}

const empty: ContactFormData = {
first_name: '',
last_name: '',
email: '',
phone: '',
tag: '',
is_favourite: false,
};

export function ContactForm({ contact, onSave, onCancel, loading, error }: Props) {
const [form, setForm] = useState<ContactFormData>(empty);
const [validationErrors, setValidationErrors] = useState<Partial<ContactFormData>>({});

useEffect(() => {
    if (contact) {
    setForm({
        first_name: contact.first_name,
        last_name: contact.last_name,
        email: contact.email ?? '',
        phone: contact.phone ?? '',
        tag: contact.tag ?? '',
        is_favourite: contact.is_favourite,
    });
    } else {
    setForm(empty);
    }
}, [contact]);

function validate(): boolean {
    const errors: Partial<ContactFormData> = {};
    if (!form.first_name.trim()) errors.first_name = 'Required';
    if (!form.last_name.trim()) errors.last_name = 'Required';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
}

function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onSave(form);
}

return (
    <div className="modal-overlay">
    <div className="modal">
        <h2>{contact ? 'Edit Contact' : 'Add Contact'}</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
        <label>First name
            <input value={form.first_name} onChange={e => setForm({ ...form, first_name: e.target.value
})} />
            {validationErrors.first_name && <span className="error">{validationErrors.first_name}</span>}
        </label>
        <label>Last name
            <input value={form.last_name} onChange={e => setForm({ ...form, last_name: e.target.value })}
/>
            {validationErrors.last_name && <span className="error">{validationErrors.last_name}</span>}
        </label>
        <label>Email
            <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </label>
        <label>Phone
            <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        </label>
        <label>Tag
            <select value={form.tag} onChange={e => setForm({ ...form, tag: e.target.value })}
            style={{ padding: '0.4rem 0.6rem', border: '1px solid #333', borderRadius: '4px', background: '#000',
        color: '#fff' }}>
            <option value="">-- None --</option>
            <option value="Work">Work</option>
            <option value="Dev">Dev</option>
            <option value="Academic">Academic</option>
            </select>
        </label>
        <label>
            <input type="checkbox" checked={form.is_favourite} onChange={e => setForm({ ...form,
is_favourite: e.target.checked })} />
            Favourite
        </label>
        <div className="modal-actions">
            <button type="button" onClick={onCancel} disabled={loading}>Cancel</button>
            <button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
        </div>
        </form>
    </div>
    </div>
);
}