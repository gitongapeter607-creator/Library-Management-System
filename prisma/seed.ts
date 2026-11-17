
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // 1. Create four genres
  const genreData = [
    { name: 'Fiction', description: 'Imaginative stories and novels' },
    { name: 'Science', description: 'Scientific knowledge and discoveries' },
    { name: 'Technology', description: 'Computing and technological innovation' },
    { name: 'History', description: 'Historical events and accounts' },
  ];

  const genres = await Promise.all(
    genreData.map((genre) =>
      prisma.genre.upsert({
        where: { name: genre.name },
        update: { description: genre.description },
        create: genre,
      }),
    ),
  );

  // 2. Create sixteen books
  const books = [
    {
      title: 'The Silent Horizon',
      author: 'James Carter',
      isbn: '9781000000001',
      publishedYear: 2021,
      availableCopies: 5,
      genreId: genres[0].id,
    },
    {
      title: 'Beyond the River',
      author: 'Sarah Mitchell',
      isbn: '9781000000002',
      publishedYear: 2019,
      availableCopies: 3,
      genreId: genres[0].id,
    },
    {
      title: 'The Forgotten Path',
      author: 'Daniel Brooks',
      isbn: '9781000000003',
      publishedYear: 2020,
      availableCopies: 4,
      genreId: genres[0].id,
    },
    {
      title: 'Shadows of Tomorrow',
      author: 'Emily Parker',
      isbn: '9781000000004',
      publishedYear: 2023,
      availableCopies: 6,
      genreId: genres[0].id,
    },
    {
      title: 'Introduction to Physics',
      author: 'Robert Wilson',
      isbn: '9781000000005',
      publishedYear: 2022,
      availableCopies: 7,
      genreId: genres[1].id,
    },
    {
      title: 'The Living Universe',
      author: 'Mary Adams',
      isbn: '9781000000006',
      publishedYear: 2021,
      availableCopies: 4,
      genreId: genres[1].id,
    },
    {
      title: 'Exploring Chemistry',
      author: 'Peter Morgan',
      isbn: '9781000000007',
      publishedYear: 2020,
      availableCopies: 5,
      genreId: genres[1].id,
    },
    {
      title: 'Discovering Biology',
      author: 'Linda Scott',
      isbn: '9781000000008',
      publishedYear: 2024,
      availableCopies: 8,
      genreId: genres[1].id,
    },
    {
      title: 'Learning Python',
      author: 'Michael Reed',
      isbn: '9781000000009',
      publishedYear: 2023,
      availableCopies: 10,
      genreId: genres[2].id,
    },
    {
      title: 'Modern Web Development',
      author: 'Grace Turner',
      isbn: '9781000000010',
      publishedYear: 2022,
      availableCopies: 6,
      genreId: genres[2].id,
    },
    {
      title: 'Database Systems',
      author: 'David Clark',
      isbn: '9781000000011',
      publishedYear: 2021,
      availableCopies: 5,
      genreId: genres[2].id,
    },
    {
      title: 'Cybersecurity Fundamentals',
      author: 'Alex Bennett',
      isbn: '9781000000012',
      publishedYear: 2024,
      availableCopies: 9,
      genreId: genres[2].id,
    },
    {
      title: 'Ancient Civilizations',
      author: 'Thomas Evans',
      isbn: '9781000000013',
      publishedYear: 2018,
      availableCopies: 3,
      genreId: genres[3].id,
    },
    {
      title: 'The World Wars',
      author: 'Helen Foster',
      isbn: '9781000000014',
      publishedYear: 2020,
      availableCopies: 4,
      genreId: genres[3].id,
    },
    {
      title: 'History of Africa',
      author: 'George Martin',
      isbn: '9781000000015',
      publishedYear: 2022,
      availableCopies: 7,
      genreId: genres[3].id,
    },
    {
      title: 'The Industrial Revolution',
      author: 'Susan Wright',
      isbn: '9781000000016',
      publishedYear: 2019,
      availableCopies: 5,
      genreId: genres[3].id,
    },
  ];

  // 3. Insert books without creating duplicates
  for (const book of books) {
    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {
        title: book.title,
        author: book.author,
        publishedYear: book.publishedYear,
        availableCopies: book.availableCopies,
        genreId: book.genreId,
      },
      create: book,
    });
  }

  console.log('Database seeding completed successfully!');
  console.log(`Genres processed: ${genres.length}`);
  console.log(`Books processed: ${books.length}`);
}

main()
  .catch((error) => {
    console.error('Seeding failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
