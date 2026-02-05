import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { LogOut, Upload, FileText, Trash2, Plus } from 'lucide-react'
import CreateCourseModal from '../components/CreateCourseModal'

function LecturerDashboard({ user }) {
  const [years, setYears] = useState([])
  const [selectedYear, setSelectedYear] = useState('')
  const [selectedSemester, setSelectedSemester] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [courses, setCourses] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [myMaterials, setMyMaterials] = useState([])
  const [loadingMaterials, setLoadingMaterials] = useState(false)
  const [showCreateCourseModal, setShowCreateCourseModal] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    fetchYears()
    fetchMyMaterials()
  }, [])

  useEffect(() => {
    if (selectedYear && selectedSemester) {
      fetchCourses(selectedYear, selectedSemester)
      setSelectedCourse('')
    }
  }, [selectedYear, selectedSemester])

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
    }
  }

  const handleCourseCreated = () => {
    // Refresh courses list if year and semester are selected
    if (selectedYear && selectedSemester) {
      fetchCourses(selectedYear, selectedSemester)
    }
    // Refresh years list
    fetchYears()
  }

  const fetchMyMaterials = async () => {
    setLoadingMaterials(true)
    try {
      const { data, error } = await supabase
        .from('materials')
        .select('*, courses(*)')
        .eq('uploaded_by', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setMyMaterials(data || [])
    } catch (error) {
      console.error('Error fetching materials:', error)
    } finally {
      setLoadingMaterials(false)
    }
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleUpload = async (e) => {
    e.preventDefault()

    if (!selectedCourse || !title || !file) {
      alert('Please fill in all required fields and select a file.')
      return
    }

    setUploading(true)

    try {
      // Upload file to Supabase Storage
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`
      const filePath = `materials/${selectedCourse}/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('materials')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('materials')
        .getPublicUrl(filePath)

      // Save material record to database
      const { error: dbError } = await supabase
        .from('materials')
        .insert({
          course_id: selectedCourse,
          title,
          description,
          file_url: publicUrl,
          uploaded_by: user.id,
        })

      if (dbError) throw dbError

      // Reset form
      setTitle('')
      setDescription('')
      setFile(null)
      setSelectedCourse('')
      alert('Material uploaded successfully!')
      fetchMyMaterials()
    } catch (error) {
      console.error('Error uploading material:', error)
      alert('Error uploading material: ' + error.message)
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (materialId) => {
    if (!confirm('Are you sure you want to delete this material?')) {
      return
    }

    try {
      const { error } = await supabase
        .from('materials')
        .delete()
        .eq('id', materialId)
        .eq('uploaded_by', user.id)

      if (error) throw error

      alert('Material deleted successfully!')
      fetchMyMaterials()
    } catch (error) {
      console.error('Error deleting material:', error)
      alert('Error deleting material: ' + error.message)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  const semesters = ['Semester 1', 'Semester 2', 'Semester 3']

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">Lecturer Dashboard</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user.email}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Form */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Upload className="w-5 h-5 mr-2" />
              Upload Material
            </h2>

            <form onSubmit={handleUpload} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Year *
                  </label>
                  <select
                    value={selectedYear}
                    onChange={(e) => {
                      setSelectedYear(e.target.value)
                      setSelectedSemester('')
                      setSelectedCourse('')
                    }}
                    required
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Semester *
                  </label>
                  <select
                    value={selectedSemester}
                    onChange={(e) => {
                      setSelectedSemester(e.target.value)
                      setSelectedCourse('')
                    }}
                    required
                    disabled={!selectedYear}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-100"
                  >
                    <option value="">Select Semester</option>
                    {semesters.map((sem) => (
                      <option key={sem} value={sem}>
                        {sem}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-sm font-medium text-gray-700">
                    Course / Class *
                  </label>
                  {selectedSemester && (
                    <button
                      type="button"
                      onClick={() => setShowCreateCourseModal(true)}
                      className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800"
                    >
                      <Plus className="w-3 h-3" />
                      Create New
                    </button>
                  )}
                </div>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  required
                  disabled={!selectedSemester}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-100"
                >
                  <option value="">Select Course</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="e.g., Lecture Notes Week 1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Brief description of the material..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  File (PDF, DOC, PPT, etc.) *
                </label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  required
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                {file && (
                  <p className="mt-1 text-sm text-gray-600">Selected: {file.name}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={uploading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {uploading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Upload Material
                  </>
                )}
              </button>
            </form>
          </div>

          {/* My Materials */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              My Uploads
            </h2>

            {loadingMaterials ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              </div>
            ) : myMaterials.length === 0 ? (
              <div className="text-center py-8 text-gray-600">
                No materials uploaded yet.
              </div>
            ) : (
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {myMaterials.map((material) => (
                  <div
                    key={material.id}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">
                          {material.title}
                        </h3>
                        {material.courses && (
                          <p className="text-sm text-gray-600 mt-1">
                            {material.courses.name} - {material.courses.year} {material.courses.semester}
                          </p>
                        )}
                        {material.description && (
                          <p className="text-sm text-gray-600 mt-1">
                            {material.description}
                          </p>
                        )}
                        <p className="text-xs text-gray-500 mt-2">
                          {new Date(material.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDelete(material.id)}
                        className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Course Modal */}
      <CreateCourseModal
        isOpen={showCreateCourseModal}
        onClose={() => setShowCreateCourseModal(false)}
        onCourseCreated={handleCourseCreated}
      />
    </div>
  )
}

export default LecturerDashboard
