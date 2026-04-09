import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { courses } from '../data/courses';

const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const course = courses.find(c => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50">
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
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">课程不存在</h1>
          <Link to="/" className="text-blue-600 hover:underline">返回首页</Link>
        </div>
      </div>
    );
  }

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

      {/* 课程详情 */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-6">
              <div className="text-5xl mr-4">{course.icon}</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{course.name}</h1>
                <p className="text-gray-600">{course.description}</p>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">课程内容</h2>
              <p className="text-gray-700 leading-relaxed">{course.content}</p>
            </div>
            <div className="mt-8">
              <Link to="/" className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors duration-300">
                返回首页
              </Link>
            </div>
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

export default CourseDetail;
