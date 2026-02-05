import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { ArrowLeft, Download, Eye, Search, BookOpen } from 'lucide-react'

function Library() {
  const [years, setYears] = useState([])
  const [selectedYear, setSelectedYear] = useState('')
  const [selectedSemester, setSelectedSemester] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [courses, setCourses] = useState([])
  const [materials, setMaterials] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(false)

  // Fetch unique years from courses
  useEffect(() => {
    fetchYears()
  }, [])

  // Fetch courses when year and semester change
  useEffect(() => {
    if (selectedYear && selectedSemester) {
      fetchCourses(selectedYear, selectedSemester)
      setSelectedCourse('')
      setMaterials([])
    }
  }, [selectedYear, selectedSemester])

  // Fetch materials when course changes
  useEffect(() => {
    if (selectedCourse) {
      fetchMaterials(selectedCourse)
    } else {
      setMaterials([])
    }
  }, [selectedCourse])

  // Search functionality
  useEffect(() => {
    if (searchQuery && searchQuery.length > 2) {
      searchMaterials(searchQuery)
    } else if (!searchQuery && selectedCourse) {
      fetchMaterials(selectedCourse)
    } else if (!searchQuery && !selectedCourse) {
      setMaterials([])
    }
  }, [searchQuery, selectedCourse])

  const fetchYears = async () => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('year')
        .order('year', { ascending: true })

      if (error) throw error

      const uniqueYears = [...new Set(data.map(c => c.year))].sort()
      setYears(uniqueYears)
    } catch (error) {
      console.error('Error fetching years:', error)
    }
  }

  const fetchCourses = async (year, semester) => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('year', year)
        .eq('semester', semester)
        .order('name', { ascending: true })

      if (error) throw error
      setCourses(data || [])
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchMaterials = async (courseId) => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('materials')
        .select('*')
        .eq('course_id', courseId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setMaterials(data || [])
    } catch (error) {
      console.error('Error fetching materials:', error)
    } finally {
      setLoading(false)
    }
  }

  const searchMaterials = async (query) => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('materials')
        .select('*, courses(*)')
        .or(`title.ilike.%${query}%,description.ilike.%${query}%,courses.name.ilike.%${query}%`)
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error
      
      // If search is active, show search results instead of filtered materials
      if (query) {
        setMaterials(data || [])
      }
    } catch (error) {
      console.error('Error searching materials:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async (material) => {
    try {
      // Extract file path from URL
      const fileUrl = material.file_url
      if (fileUrl) {
        window.open(fileUrl, '_blank')
      }
    } catch (error) {
      console.error('Error downloading file:', error)
      alert('Error downloading file. Please try again.')
    }
  }

  const handleView = (material) => {
    if (material.file_url) {
      window.open(material.file_url, '_blank')
    }
  }

  const semesters = ['Semester 1', 'Semester 2', 'Semester 3']

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center text-indigo-600 hover:text-indigo-800">
              <ArrowLeft className="w-5 h-5 mr-2" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center">
              <BookOpen className="w-6 h-6 mr-2" />
              Academic Library
            </h1>
            <div className="w-24"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by course name, book title, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Year
              </label>
              <select
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(e.target.value)
                  setSelectedSemester('')
                  setSelectedCourse('')
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">Select Year</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Semester
              </label>
              <select
                value={selectedSemester}
                onChange={(e) => {
                  setSelectedSemester(e.target.value)
                  setSelectedCourse('')
                }}
                disabled={!selectedYear}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">Select Semester</option>
                {semesters.map((sem) => (
                  <option key={sem} value={sem}>
                    {sem}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course / Class
              </label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                disabled={!selectedSemester}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">Select Course</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Materials List */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Materials'}
          </h2>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              <p className="mt-2 text-gray-600">Loading...</p>
            </div>
          ) : materials.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600">
                {searchQuery
                  ? 'No materials found matching your search.'
                  : selectedCourse
                  ? 'No materials available for this course yet.'
                  : 'Please select Year, Semester, and Course to view materials.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {materials.map((material) => (
                <div
                  key={material.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-800 mb-1">
                        {material.title}
                      </h3>
                      {material.courses && (
                        <p className="text-sm text-gray-600 mb-2">
                          Course: {material.courses.name}
                        </p>
                      )}
                      {material.description && (
                        <p className="text-sm text-gray-600 mb-2">
                          {material.description}
                        </p>
                      )}
                      <p className="text-xs text-gray-500">
                        Uploaded: {new Date(material.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => handleView(material)}
                        className="flex items-center gap-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                      <button
                        onClick={() => handleDownload(material)}
                        className="flex items-center gap-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Library
