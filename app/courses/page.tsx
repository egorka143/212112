import Link from 'next/link'

interface Course {
  slug: string
  title: string
}

export default function CoursesPage() {
  const courses: Course[] = [
    { slug: 'react', title: 'React с нуля' },
    { slug: 'nextjs', title: 'Next.js App Router' },
    { slug: 'typescript', title: 'TypeScript на практике' },
  ]

  return (
    <div>
      <h1>Курсы</h1>
      <ul>
        {courses.map((course) => (
          <li key={course.slug}>
            <Link href={`/courses/${course.slug}`}>{course.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
