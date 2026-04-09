import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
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

      {/* 关于内容 */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">关于我</h1>
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">个人简介</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                我是Xww，广东科学技术职业学院商学院商务数据分析与应用专业的学生。我热爱数据分析，擅长使用Python进行数据处理和分析。
              </p>
              <p className="text-gray-700 leading-relaxed">
                在校期间，我学习了多门与数据分析相关的课程，包括Python基础、数据分析技术、数据采集与处理、供应链数据分析、数据库原理与应用等。我希望通过这个个人页面展示我的学习成果和专业能力。
              </p>
            </div>
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">技能特长</h2>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Python</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">数据分析</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">数据可视化</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">SQL</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Excel</span>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">联系方式</h2>
              <p className="text-gray-700 mb-2">邮箱：example@example.com</p>
              <p className="text-gray-700">电话：12345678901</p>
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

export default About;
