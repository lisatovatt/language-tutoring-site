// One topic, /topics/<slug>: the other side of the many-to-many. It lists
// every tutor that covers it, read through the join on topics (src/collections/Topics.ts).
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findTopic = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'topics', where: { slug: { equals: slug } } })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = await findTopic((await params).slug)
  return topic ? { title: topic.name } : {}
}

export default async function TopicPage({ params }: Props) {
  const topic = await findTopic((await params).slug)
  if (!topic) notFound()
  const tutors = (topic.clinics?.docs ?? []).filter((tutor) => typeof tutor === 'object')

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title={topic.name} intro={topic.description} />
      <section aria-labelledby="tutors" className="grid gap-3 px-6 sm:px-10 lg:px-14">
        <h2 id="tutors" className="text-2xl">{tutors.length === 0 ? 'No tutor covers this yet' : 'Tutors'}</h2>
        <ul className="grid gap-1">
          {tutors.map((tutor) => (
            <li key={tutor.id}>
              <Link href={`/tutors/${tutor.slug}`}>{tutor.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
