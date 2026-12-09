// components/NoteItem/NoteItem.tsx

// import { Note } from "@/src/lib/api";

// type Props = {
//   item: Note;
// };

// const NoteItem = ({ item }: Props) => {
//   return (
//     <li>
//       <p>{item.title}</p>
//     </li>
//   );
// }


// export default NoteItem;

// components/NoteItem/NoteItem.tsx

import Link from 'next/link';
import { Note } from '@/src/lib/api';
import css from './NoteItem.module.css';

type Props = {
  item: Note;
};

const NoteItem = ({ item }: Props) => {
  return (
    <li className={css.item}>
      <Link href={`/notes/${item.id}`} className={css.title}>{item.title}</Link>
    </li>
  );
};

export default NoteItem;