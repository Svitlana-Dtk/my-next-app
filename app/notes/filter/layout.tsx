// app/notes/filter/layout.tsx


// type Props = {
//     children: React.ReactNode;
//     sidebar: React.ReactNode;
//   };
  
//   const NotesLayout = ({ children, sidebar }: Props) => {
//     return (
//       <section>
//         <aside>{sidebar}</aside>
//         <div>{children}</div>
//       </section>
//     );
//   };
  
//   export default NotesLayout;

import css from './FilterLayout.module.css';

type Props = {
  children: React.ReactNode;
  sidebar: React.ReactNode;
};

export default function FilterLayout({
  children,
  sidebar,
}: Props) {
  return (
    <div className={css.layout}>
      <aside className={css.sidebar}>
        {sidebar}
      </aside>

      <main className={css.content}>
        {children}
      </main>
    </div>
  );
}