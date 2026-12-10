// app/notes/[id]/page.tsx

// type Props = {
//     params: Promise<{ id: string }>;
//   };

//   const NoteDetails = async ({ params }: Props) => {
//     const { id } = await params;

//     console.log('note id:', id);

//     return <div>NoteDetails</div>;
//   };

//   export default NoteDetails;

//==========================

// import { getSingleNote } from "@/src/lib/api";

// type Props = {
//   params: Promise<{ id: string }>;
// };

// const NoteDetails = async ({ params }: Props) => {
//   const { id } = await params;
//   const note = await getSingleNote(id);
//   console.log(note);

//   return <div>NoteDetails</div>;
// };

// export default NoteDetails;

//========================

// app/notes/[id]/page.tsx

// import { getSingleNote } from "@/src/lib/api";

// type Props = {
//   params: Promise<{ id: string }>;
// };

// const NoteDetails = async ({ params }: Props) => {
//   const { id } = await params;
//   const note = await getSingleNote(id);

// //   const formattedDate = note.updatedAt
// //     ? `Updated at: ${note.updatedAt}`
// //     : `Created at: ${note.createdAt}`;

//   return (
//     <div>
//       <h2>{note.title}</h2>
//       <p>{note.content}</p>
//       <button>Edit</button>
//       {/* <p>{formattedDate}</p> */}
//     </div>
//   );
// };

// export default NoteDetails;

//====================

// app/notes/[id]/page.tsx

// app/notes/[id]/page.tsx

import { Metadata } from 'next';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { getSingleNote } from '@/src/lib/api';
import NoteDetailsClient from './NoteDetails.client';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const note = await getSingleNote(id);
  return {
    title: `Note: ${note.title}`,
    description: note.content.slice(0, 30),
    openGraph: {
      title: `Note: ${note.title}`,
      description: note.content.slice(0, 100),
      url: `https://my-next-app-mauve-nine.vercel.app/notes/${id}`,
      siteName: 'NoteHub',
      images: [
        {
          url: 'https://ac.goit.global/fullstack/react/og-meta.jpg',
          width: 1200,
          height: 630,
          alt: note.title,
        },
      ],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${note.title}`,
      description: note.content.slice(0, 3),
      images: ['https://ac.goit.global/fullstack/react/og-meta.jpg'],
    },
  };
}

const NoteDetails = async ({ params }: Props) => {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['note', id],
    queryFn: () => getSingleNote(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
};

export default NoteDetails;
