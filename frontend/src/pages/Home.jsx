import { Link } from 'react-router-dom';
import { FiCheckCircle, FiLock, FiZap } from 'react-icons/fi';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero Section */}
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Manage Your Tasks
            <span className="text-primary-600"> Efficiently</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A modern, secure task management application. 
            Organize your tasks, boost productivity, and stay on top of your to-do list with ease.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/register" className="btn btn-primary text-lg px-8 py-3">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-secondary text-lg px-8 py-3">
              Sign In
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
              <FiCheckCircle size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Task Management</h3>
            <p className="text-gray-600">
              Create, update, and delete tasks with ease. Filter by status, priority, and search.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-4">
              <FiLock size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure Authentication</h3>
            <p className="text-gray-600">
              JWT-based authentication with password hashing and protected routes.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full mb-4">
              <FiZap size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Fast & Responsive</h3>
            <p className="text-gray-600">
              Built with modern technologies for a smooth and responsive user experience.
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-24 text-center">
          <h2 className="text-3xl font-bold mb-8">Built With Modern Technologies</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="bg-white px-6 py-3 rounded-lg shadow">React</div>
            <div className="bg-white px-6 py-3 rounded-lg shadow">Node.js</div>
            <div className="bg-white px-6 py-3 rounded-lg shadow">Express</div>
            <div className="bg-white px-6 py-3 rounded-lg shadow">MongoDB</div>
            <div className="bg-white px-6 py-3 rounded-lg shadow">TailwindCSS</div>
            <div className="bg-white px-6 py-3 rounded-lg shadow">JWT</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
