// app/notes/filter/@sidebar/default.tsx

// import Link from 'next/link';
// import { getCategories } from '@/src/lib/api';

// const NotesSidebar = async () => {
//   const categories = await getCategories();

//   return (
//     <ul>
//       <li>
//         <Link href={`/notes/filter/all`}>All notes</Link>
//       </li>
//       {categories.map((category) => (
//         <li key={category.id}>
//           <Link href={`/notes/filter/${category.id}`}>{category.name}</Link>
//         </li>
//       ))}
//     </ul>
//   );
// };

// export default NotesSidebar;

import Link from 'next/link';
import { getCategories } from '@/src/lib/api';

import css from './Sidebar.module.css';

const NotesSidebar = async () => {
  const categories = await getCategories();

  return (
    <nav className={css.sidebar}>
      <Link href='/notes/action/create' className={css.createLink}>
        Create note
      </Link>
      <ul className={css.list}>
        <li className={css.item}>
          <Link href='/notes/filter/all' className={css.link}>
            All notes
          </Link>
        </li>

        {categories.map(category => (
          <li key={category.id} className={css.item}>
            <Link href={`/notes/filter/${category.id}`} className={css.link}>
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NotesSidebar;
