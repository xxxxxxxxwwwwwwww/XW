import React from 'react';
import { Link } from 'react-router-dom';
import { courses } from '../data/courses';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-blue-600">Xww的个人页面</Link>
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">首页</Link>
            <Link to="/courses" className="text-gray-700 hover:text-blue-600 font-medium">课程</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium">关于</Link>
          </div>
        </div>
      </nav>

      {/* 个人信息区 */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-blue-100">
        <div className="container mx-auto px-4 text-center">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-blue-200 flex items-center justify-center text-4xl font-bold text-blue-600">
            Xww
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Xww</h1>
          <p className="text-xl text-gray-600 mb-4">广东科学技术职业学院 | 商学院</p>
          <p className="text-lg text-gray-600">商务数据分析与应用专业</p>
        </div>
      </section>

      {/* 课程列表区 */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">我的课程</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
              >
                <div className="p-6">
                  <div className="text-4xl mb-4">{course.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{course.name}</h3>
                  <p className="text-gray-600">{course.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-gray-800 text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <p>© 2026 Xww的个人页面</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
