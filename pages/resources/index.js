import React from 'react'
import { LessonCard } from '../../components/UI/Cards/LessonCard'
import DashboardLayout from "../../Layouts/dashboard";

const lessons = [
  {
    id: '1',
    title: 'Alphabetical Order',
    thumbnail:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop',
    description: ['Working with lists', 'First letter only'],
    duration: '04:57',
    color: 'from-cyan-400 to-teal-400',
  },
  {
    id: '2',
    title: 'Common Nouns',
    thumbnail:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=300&fit=crop',
    description: [
      'Introduction to naming words',
      'Covers everyday vocabulary',
    ],
    duration: '05:15',
    color: 'from-green-400 to-emerald-400',
  },
  {
    id: '3',
    title: 'Proper Nouns',
    thumbnail:
      'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=300&fit=crop',
    description: ['Different from common nouns', 'People, places and things'],
    duration: '04:44',
    color: 'from-blue-500 to-teal-500',
  },
  {
    id: '4',
    title: 'Introduction to Verbs',
    thumbnail:
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=300&fit=crop',
    description: [
      'Concept of action or doing words',
      'Using verbs with pronouns',
    ],
    duration: '04:33',
    color: 'from-purple-400 to-pink-400',
  },
  {
    id: '5',
    title: 'Simple Present Tense',
    thumbnail:
      'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=400&h=300&fit=crop',
    description: [
      'Follows up on the video on Introduction to Verbs',
      'Introduces the concept of base form and how it changes',
    ],
    duration: '03:51',
    color: 'from-cyan-300 to-blue-400',
  },
  {
    id: '6',
    title: 'Past Tense',
    thumbnail:
      'https://images.unsplash.com/photo-1501139083538-0139583c060f?w=400&h=300&fit=crop',
    description: [
      'Follows video on Present Tense',
      'How we can change verbs from present to past',
    ],
    duration: '04:26',
    color: 'from-orange-400 to-red-400',
  },
]

function LessonGridPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Lessons</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  )
}

export default LessonGridPage

// 👇 Apply layout like ArenaDetailsPage
LessonGridPage.getLayout = function getLayout(page) {
  return <DashboardLayout>{page}</DashboardLayout>
}
