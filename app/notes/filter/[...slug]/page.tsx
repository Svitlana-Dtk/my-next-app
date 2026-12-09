// // app/notes/filter/[...slug]/page.tsx

// const NotesByCategory = () => {
//     return <div>NotesByCategory</div>;
//   };
  
//   export default NotesByCategory;

// app/notes/filter/[...slug]/page.tsx

import { getNotes } from '@/src/lib/api';
import NoteList from '@/components/NoteList/NoteList';
import css from './FilterPage.module.css';

type Props = {
  params: Promise<{ slug: string[] }>;
};

const NotesByCategory = async ({ params }: Props) => {
  const { slug } = await params;
  const category = slug[0] === 'all' ? undefined : slug[0];
  console.log(category);
  
  const response = await getNotes(category);

  return (
    <main className={css.page}>
      <h1 className={css.title}>Notes List</h1>
      {response?.notes?.length > 0 && <NoteList notes={response.notes} />}
      </main>
  );
};

export default NotesByCategory;