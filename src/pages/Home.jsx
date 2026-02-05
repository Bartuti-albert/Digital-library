import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8 text-center">
        <div className="mb-6">
          <BookOpen className="w-20 h-20 mx-auto text-indigo-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Digital Library
        </h1>
        <p className="text-gray-600 mb-8">
          Access academic materials organized by Year, Semester, and Course
        </p>
        <Link
          to="/library"
          className="block w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
        >
          Academic Library
        </Link>
        <div className="mt-6 pt-6 border-t border-gray-200">
          <Link
            to="/lecturer/login"
            className="text-indigo-600 hover:text-indigo-800 text-sm"
          >
            Lecturer Login
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home
