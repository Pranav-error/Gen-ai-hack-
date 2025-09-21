import axios from 'axios';
import { Award, BookOpen, CheckCircle, FileText, Film, Globe, Lightbulb, PenTool, Play, Star, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const ResourcesHub = ({ user, onLogout }) => {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [selectedType, setSelectedType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  // State for the course modal
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [testAnswer, setTestAnswer] = useState('');
  const [testResult, setTestResult] = useState(null); // null, 'correct', or 'incorrect'
  const [courseState, setCourseState] = useState({ loading: false, completed: false, error: null });

  const resourceTypes = [
    { key: 'all', label: 'All Resources', icon: Globe },
    { key: 'course', label: 'Courses', icon: Award },
    { key: 'blog', label: 'Blogs', icon: BookOpen },
    { key: 'article', label: 'Articles', icon: FileText },
    { key: 'video', label: 'Videos', icon: Play },
    { key: 'movie', label: 'Movies', icon: Film },
    { key: 'journal', label: 'Journals', icon: PenTool }
  ];

  useEffect(() => {
    fetchResources();
  }, []);
  
  const fetchResources = async () => {
    try {
      const response = await axios.get('/api/resources');
      const sampleCourse = {
          id: 'course-1',
          title: 'Foundations of Financial Literacy',
          type: 'course',
          description: 'Learn the basics of budgeting, saving, and investing.',
          duration: '5 min read',
          rating: 4.9,
          credits: 50,
          lesson: "A budget is a plan for how you will spend your money. Creating a budget helps you see where your money goes and allows you to make a plan to achieve your financial goals.",
          test: {
              question: "What is a plan for how you will spend your money called?",
              options: ["A credit score", "A budget", "A savings account"],
              correctAnswer: "A budget"
          }
      };
      setResources([sampleCourse, ...response.data]);
      setFilteredResources([sampleCourse, ...response.data]);
    } catch (error) {
      console.error('Failed to fetch resources:', error);
    }
  };
  
  useEffect(() => {
    let filtered = resources;
    if (selectedType !== 'all') {
      filtered = filtered.filter(resource => resource.type === selectedType);
    }
    if (searchTerm) {
      filtered = filtered.filter(resource =>
        resource.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredResources(filtered);
  }, [resources, selectedType, searchTerm]);

  const handleCompleteCourse = async (courseId, credits) => {
    setCourseState({ loading: true, completed: false, error: null });
    try {
        await axios.post('/api/complete-course', {
            course_id: courseId,
            credits_awarded: credits
        });
        setCourseState({ loading: false, completed: true, error: null });
        setTimeout(() => {
            setIsCourseModalOpen(false);
            setTestResult(null);
            setTestAnswer('');
        }, 2000); // Close modal after 2 seconds
    } catch (error) {
        setCourseState({ loading: false, completed: false, error: 'Failed to award credits.' });
    }
  };
  
  const handleTestSubmit = (e) => {
    e.preventDefault();
    if (testAnswer === selectedCourse.test.correctAnswer) {
        setTestResult('correct');
        handleCompleteCourse(selectedCourse.id, selectedCourse.credits);
    } else {
        setTestResult('incorrect');
    }
  };

  const openCourseModal = (course) => {
    setSelectedCourse(course);
    setIsCourseModalOpen(true);
    setTestAnswer('');
    setTestResult(null);
    setCourseState({ loading: false, completed: false, error: null });
  };
  
  const getResourceIcon = (type) => ({ course: Award, blog: BookOpen, article: FileText, video: Play, movie: Film, journal: PenTool }[type] || BookOpen);
  const getResourceColor = (type) => ({ course: 'bg-indigo-500', blog: 'bg-blue-500', article: 'bg-green-500', video: 'bg-red-500', movie: 'bg-purple-500', journal: 'bg-orange-500' }[type] || 'bg-gray-500');

  const ResourceCard = ({ resource }) => {
    const IconComponent = getResourceIcon(resource.type);
    const colorClass = getResourceColor(resource.type);

    return (
      <div className="bg-white rounded-xl shadow-sm border p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-start space-x-4 mb-4">
            <div className={`p-3 rounded-lg ${colorClass}`}><IconComponent className="h-6 w-6 text-white" /></div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">{resource.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{resource.description}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
            {resource.duration && <span>{resource.duration}</span>}
            {resource.rating && <div className="flex items-center"><Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />{resource.rating}</div>}
          </div>
        </div>
        <div>
          {resource.type === 'course' ? (
            <div className="space-y-3">
              <div className="text-center font-bold text-indigo-600">Awards +{resource.credits} Credits</div>
              <button onClick={() => openCourseModal(resource)} className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700">Start Course</button>
            </div>
          ) : (
             <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700">View Resource</button>
          )}
        </div>
      </div>
    );
  };

  const CourseModal = () => {
    if (!selectedCourse) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-8 relative">
          <button onClick={() => setIsCourseModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X className="h-6 w-6" /></button>
          <div className="flex items-center space-x-4 mb-6">
            <div className="bg-indigo-100 p-3 rounded-lg"><Lightbulb className="h-8 w-8 text-indigo-600" /></div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{selectedCourse.title}</h2>
              <p className="text-gray-600">Complete the lesson and test to earn {selectedCourse.credits} credits.</p>
            </div>
          </div>
          
          <div className="bg-gray-50 border rounded-lg p-6 mb-6">
            <h3 className="font-bold text-lg text-gray-800 mb-3">Lesson:</h3>
            <p className="text-gray-700">{selectedCourse.lesson}</p>
          </div>

          <div>
            <h3 className="font-bold text-lg text-gray-800 mb-3">Knowledge Check:</h3>
            <form onSubmit={handleTestSubmit}>
              <p className="text-gray-700 mb-4">{selectedCourse.test.question}</p>
              <div className="space-y-3 mb-6">
                {selectedCourse.test.options.map(option => (
                  <label key={option} className="flex items-center p-3 border rounded-lg hover:bg-gray-100 cursor-pointer">
                    <input type="radio" name="test-answer" value={option} checked={testAnswer === option} onChange={(e) => setTestAnswer(e.target.value)} className="mr-3" />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              
              {!courseState.completed && (
                <button type="submit" disabled={!testAnswer || courseState.loading} className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50">
                  {courseState.loading ? 'Submitting...' : 'Submit Answer'}
                </button>
              )}

              {testResult === 'incorrect' && <div className="text-red-600 text-sm text-center mt-3">That's not quite right. Please try again.</div>}
              {courseState.completed && <div className="text-green-600 font-semibold text-center mt-4 p-4 bg-green-50 rounded-lg flex items-center justify-center"><CheckCircle className="h-5 w-5 mr-2"/>Correct! +{selectedCourse.credits} credits have been added to your account.</div>}
              {courseState.error && <div className="text-red-600 text-sm text-center mt-3">{courseState.error}</div>}
            </form>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar user={user} onLogout={onLogout} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} onLogout={onLogout}/>
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Resources & Courses</h1>
            <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
                {resourceTypes.map((type) => (
                  <button key={type.key} onClick={() => setSelectedType(type.key)} className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedType === type.key ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border'}`}>
                    <type.icon className="h-4 w-4" />
                    <span>{type.label}</span>
                  </button>
                ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredResources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          </div>
        </main>
      </div>
      {isCourseModalOpen && <CourseModal />}
    </div>
  );
};

export default ResourcesHub;

