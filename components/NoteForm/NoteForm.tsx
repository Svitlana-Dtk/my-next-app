// components/NoteForm/NoteForm.tsx

'use client';

import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { Category, createNote, NewNoteData } from '@/src/lib/api';
import { useNoteDraftStore } from '@/src/lib/stores/noteStore';

import css from './NoteForm.module.css';

type Props = {
  categories: Category[];
};

const NoteForm = ({ categories }: Props) => {
  const router = useRouter();
  //2. Викликаємо хук і отримуємо значення
  const { draft, setDraft, clearDraft } = useNoteDraftStore();

  // 3. Оголошуємо функцію для onChange щоб при зміні будь-якого
  // елемента форми оновити чернетку нотатки в сторі
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    // 4. Коли користувач змінює будь-яке поле форми — оновлюємо стан
    setDraft({
      ...draft,
      [event.target.name]: event.target.value,
    });
  };

  const handleCancel = () => router.push('/notes/filter/all');

  const { mutate } = useMutation({
    mutationFn: createNote,
    // 5. При успішному створенні нотатки очищуємо чернетку
    onSuccess: () => {
      clearDraft();
      router.push('/notes/filter/all');
    },
  });

  const handleSubmit = (formData: FormData) => {
    const values = Object.fromEntries(formData) as NewNoteData;
    mutate(values);
  };

  // 6. До кожного елемента додаємо defaultValue та onChange
  // щоб задати початкове значення із чернетки
  // та при зміні оновити чернетку в сторі

  return (
    <form action={handleSubmit} className={css.form}>
      <h1 className={css.title}>Create note</h1>

      <label className={css.field}>
        Title
        <input
          className={css.input}
          type='text'
          name='title'
          defaultValue={draft?.title}
          onChange={handleChange}
          placeholder='Enter note title'
          required
        />
      </label>

      <label className={css.field}>
        Content
        <textarea
          className={css.textarea}
          name='content'
          defaultValue={draft?.content}
          onChange={handleChange}
          placeholder='Write your note here...'
          required
        />
      </label>

      <label className={css.field}>
        Category
        <select
          className={css.select}
          name='categoryId'
          defaultValue={draft?.categoryId}
          onChange={handleChange}
        >
          {categories.map(category => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <div className={css.actions}>
        <button className={css.button} type='submit'>
          Create
        </button>

        <button className={css.cancelButton} type='button' onClick={handleCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default NoteForm;
